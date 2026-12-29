'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

interface FloatingSaplingProps {
  modelUrl?: string;
}

export function FloatingSapling({
  modelUrl = '/models/sapling.glb',
}: FloatingSaplingProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerJumpRef = useRef<(() => void) | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  const playCuteJumpSound = () => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }

      const now = ctx.currentTime;

      // Soft cute bouncy hop sweep ("bloop!")
      const hopOsc = ctx.createOscillator();
      const hopGain = ctx.createGain();
      hopOsc.type = 'sine';
      hopOsc.frequency.setValueAtTime(420, now);
      hopOsc.frequency.exponentialRampToValueAtTime(860, now + 0.13);
      hopGain.gain.setValueAtTime(0.0001, now);
      hopGain.gain.linearRampToValueAtTime(0.13, now + 0.02);
      hopGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
      hopOsc.connect(hopGain);
      hopGain.connect(ctx.destination);
      hopOsc.start(now);
      hopOsc.stop(now + 0.2);

      // Tiny sparkling harmonic pop right after
      const sparkleOsc = ctx.createOscillator();
      const sparkleGain = ctx.createGain();
      sparkleOsc.type = 'triangle';
      sparkleOsc.frequency.setValueAtTime(880, now + 0.05);
      sparkleOsc.frequency.exponentialRampToValueAtTime(1240, now + 0.14);
      sparkleGain.gain.setValueAtTime(0.0001, now + 0.05);
      sparkleGain.gain.linearRampToValueAtTime(0.055, now + 0.07);
      sparkleGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
      sparkleOsc.connect(sparkleGain);
      sparkleGain.connect(ctx.destination);
      sparkleOsc.start(now + 0.05);
      sparkleOsc.stop(now + 0.24);
    } catch {
      // Silently ignore if audio is unavailable/blocked
    }
  };
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [collapsed, setCollapsed] = useState(false);
  const [name, setName] = useState('Sapling');
  const [draftName, setDraftName] = useState('Sapling');
  const [isEditingName, setIsEditingName] = useState(false);

  // Load saved custom companion name
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('sapling_companion_name');
      if (saved && saved.trim()) {
        setName(saved.trim());
        setDraftName(saved.trim());
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  useEffect(() => {
    if (isEditingName) {
      nameInputRef.current?.focus();
      nameInputRef.current?.select();
    }
  }, [isEditingName]);

  const commitName = () => {
    const cleaned = draftName.trim().slice(0, 18) || 'Sapling';
    setName(cleaned);
    setDraftName(cleaned);
    setIsEditingName(false);
    try {
      window.localStorage.setItem('sapling_companion_name', cleaned);
    } catch {
      // Ignore storage access errors
    }
  };

  // Free drag-anywhere position offset (in px relative to initial top-right anchor)
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const dragStateRef = useRef<{
    dragging: boolean;
    moved: boolean;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  }>({ dragging: false, moved: false, startX: 0, startY: 0, originX: 0, originY: 0 });

  useEffect(() => {
    if (collapsed) return;
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setStatus('error');
      return;
    }

    const width = container.clientWidth || 140;
    const height = container.clientHeight || 140;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Camera on +Z so the cute smiling face looks straight at the visitor
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.1, 5.6);
    camera.lookAt(0, 0, 0);

    // Exact bright pastel lighting that preserved the Sketchfab look
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.15);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xf2e4ea, 0.55);
    scene.add(hemiLight);

    const frontKey = new THREE.DirectionalLight(0xfffaf6, 0.95);
    frontKey.position.set(2.5, 4.5, 5.5);
    scene.add(frontKey);

    const softBack = new THREE.DirectionalLight(0xf3e8ff, 0.4);
    softBack.position.set(-3, 2, -4);
    scene.add(softBack);

    // Pivot wrapper for smooth cursor-tracking tilt & gentle scroll sway
    const pivot = new THREE.Group();
    scene.add(pivot);

    let mixer: THREE.AnimationMixer | null = null;
    let loadedRoot: THREE.Object3D | null = null;
    let idleAction: THREE.AnimationAction | null = null;
    let jumpAction: THREE.AnimationAction | null = null;
    let cancelled = false;

    const pointer = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let targetScrollTilt = 0;
    let lastScrollY = window.scrollY;
    const onScroll = () => {
      const dy = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      targetScrollTilt = THREE.MathUtils.clamp(dy * 0.004, -0.18, 0.18);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const loader = new GLTFLoader();
    loader.load(
      modelUrl,
      (gltf) => {
        if (cancelled) return;
        const root = gltf.scene;
        loadedRoot = root;

        root.traverse((obj) => {
          if ((obj as THREE.SkinnedMesh).isSkinnedMesh) {
            obj.frustumCulled = false;
          }
          if ((obj as THREE.Mesh).isMesh) {
            const mesh = obj as THREE.Mesh;
            const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
            mats.forEach((m) => {
              const std = m as THREE.MeshStandardMaterial;
              if (std.map) {
                std.map.colorSpace = THREE.SRGBColorSpace;
                std.map.needsUpdate = true;
              }
              std.side = THREE.DoubleSide;
              std.roughness = 0.78;
              std.metalness = 0.0;
              std.needsUpdate = true;
            });
          }
        });

        pivot.add(root);
        root.updateMatrixWorld(true);

        const box = new THREE.Box3().setFromObject(root);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        const validBounds =
          Number.isFinite(size.y) && size.y > 0.1 && size.y < 100 && Number.isFinite(center.x);
        const cx = validBounds ? center.x : 0.3;
        const cy = validBounds ? center.y : 1.42;
        const cz = validBounds ? center.z : 0;
        const maxDim = validBounds ? Math.max(size.x, size.y, size.z) : 2.8;

        // Center inside pivot so rotations feel natural
        root.position.set(-cx, -cy, -cz);
        pivot.position.set(0, 0, 0);

        const fovRad = THREE.MathUtils.degToRad(camera.fov);
        const fitDist = Math.max(4.1, Math.min(8.0, (maxDim * 0.84) / Math.tan(fovRad / 2)));
        camera.position.set(0, 0.1, fitDist);
        camera.lookAt(0, 0, 0);

        if (gltf.animations && gltf.animations.length > 0 && !prefersReducedMotion) {
          mixer = new THREE.AnimationMixer(root);
          const idleClip =
            gltf.animations.find((c) => c.name.toLowerCase() === 'idle') ||
            gltf.animations[0];
          const jumpClip = gltf.animations.find((c) => c.name.toLowerCase() === 'jump');

          idleAction = mixer.clipAction(idleClip);
          idleAction.play();

          if (jumpClip) {
            jumpAction = mixer.clipAction(jumpClip);
            jumpAction.setLoop(THREE.LoopOnce, 1);
            jumpAction.clampWhenFinished = false;

            const onFinished = (e: THREE.Event & { action: THREE.AnimationAction }) => {
              if (e.action === jumpAction && idleAction) {
                jumpAction.fadeOut(0.2);
                idleAction.reset().fadeIn(0.2).play();
              }
            };
            mixer.addEventListener('finished', onFinished);

            triggerJumpRef.current = () => {
              if (!jumpAction || !idleAction) return;
              idleAction.fadeOut(0.15);
              jumpAction.reset().fadeIn(0.15).play();
            };
          }
        }

        setStatus('ready');
      },
      undefined,
      (err) => {
        console.error('Failed to load sapling.glb:', err);
        if (!cancelled) setStatus('error');
      }
    );

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const delta = Math.min(clock.getDelta(), 0.05);
      if (mixer) mixer.update(delta);

      if (!prefersReducedMotion) {
        // Curious gentle head/body look toward cursor (camera is on +Z)
        const targetRotY = pointer.x * 0.28;
        const targetRotX = pointer.y * 0.14 + targetScrollTilt;
        pivot.rotation.y = THREE.MathUtils.lerp(pivot.rotation.y, targetRotY, 0.06);
        pivot.rotation.x = THREE.MathUtils.lerp(pivot.rotation.x, targetRotX, 0.06);
        targetScrollTilt = THREE.MathUtils.lerp(targetScrollTilt, 0, 0.08);
      }

      renderer.render(scene, camera);
    };
    animate();

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(1, entry.contentRect.width);
        const h = Math.max(1, entry.contentRect.height);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    return () => {
      cancelled = true;
      triggerJumpRef.current = null;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      resizeObserver.disconnect();
      if (loadedRoot) {
        loadedRoot.traverse((obj) => {
          if ((obj as THREE.Mesh).isMesh) {
            const mesh = obj as THREE.Mesh;
            mesh.geometry?.dispose();
            const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
            mats.forEach((m) => m?.dispose());
          }
        });
      }
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [modelUrl, collapsed]);

  if (status === 'error') return null;

  if (collapsed) {
    return (
      <button
        type="button"
        onClick={() => setCollapsed(false)}
        aria-label="Show sapling companion"
        title="Show sapling companion"
        className="fixed top-20 right-4 z-40 w-9 h-9 rounded-full bg-white/90 dark:bg-[#241B38]/90 border border-[#DFD2F7] dark:border-[#4B3B6B] shadow-md flex items-center justify-center text-[#7D58C9] dark:text-[#C4B5FD] hover:scale-105 transition-transform"
      >
        <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" aria-hidden="true">
          <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      </button>
    );
  }

  return (
    <div
      style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
      className="fixed top-[74px] right-2 sm:top-20 sm:right-5 z-40 group select-none"
    >
      {/* Hide/collapse mini pill on hover */}
      <button
        type="button"
        onClick={() => setCollapsed(true)}
        aria-label="Hide sapling companion"
        title="Tuck away sapling"
        className="absolute top-1 right-1 z-50 w-6 h-6 rounded-full bg-white/85 dark:bg-[#241B38]/85 border border-[#DFD2F7] dark:border-[#4B3B6B] flex items-center justify-center text-[#6D5A88] dark:text-[#C4B5FD] opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity shadow-sm"
      >
        <svg viewBox="0 0 24 24" fill="none" className="w-3 h-3" aria-hidden="true">
          <path d="M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* Interactive draggable & clickable 3D sapling companion */}
      <div
        ref={containerRef}
        role="button"
        tabIndex={0}
        aria-label="Sapling companion — click to jump or drag to move anywhere"
        title="Click to jump · Drag to move"
        onPointerDown={(e) => {
          dragStateRef.current = {
            dragging: true,
            moved: false,
            startX: e.clientX,
            startY: e.clientY,
            originX: offset.x,
            originY: offset.y,
          };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const st = dragStateRef.current;
          if (!st.dragging) return;
          const dx = e.clientX - st.startX;
          const dy = e.clientY - st.startY;
          if (Math.hypot(dx, dy) > 4) st.moved = true;
          const nextX = THREE.MathUtils.clamp(st.originX + dx, -window.innerWidth + 180, 20);
          const nextY = THREE.MathUtils.clamp(st.originY + dy, -65, window.innerHeight - 210);
          setOffset({ x: nextX, y: nextY });
        }}
        onPointerUp={(e) => {
          const st = dragStateRef.current;
          st.dragging = false;
          if (e.currentTarget.hasPointerCapture(e.pointerId)) {
            e.currentTarget.releasePointerCapture(e.pointerId);
          }
          if (!st.moved) {
            playCuteJumpSound();
            triggerJumpRef.current?.();
          }
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            playCuteJumpSound();
            triggerJumpRef.current?.();
          }
        }}
        className="w-[152px] h-[152px] sm:w-[192px] sm:h-[192px] cursor-grab active:cursor-grabbing touch-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B7CE3] rounded-full"
      />

      {/* Cute Editable Name Tag */}
      <div className="flex justify-center -mt-2">
        {isEditingName ? (
          <input
            ref={nameInputRef}
            type="text"
            value={draftName}
            maxLength={18}
            onChange={(e) => setDraftName(e.target.value)}
            onBlur={commitName}
            onKeyDown={(e) => {
              if (e.key === 'Enter') commitName();
              if (e.key === 'Escape') {
                setDraftName(name);
                setIsEditingName(false);
              }
            }}
            aria-label="Name your sapling companion"
            className="w-28 px-2.5 py-0.5 rounded-full text-center text-[11px] font-mono font-semibold bg-white dark:bg-[#241B38] text-[#2E2042] dark:text-[#F5F0FF] border border-[#9B7CE3] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#9B7CE3]/50"
          />
        ) : (
          <button
            type="button"
            onClick={() => {
              setDraftName(name);
              setIsEditingName(true);
            }}
            title="Click to name your sapling"
            aria-label={`Companion name: ${name}. Click to rename.`}
            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-white/88 dark:bg-[#241B38]/88 text-[#4C3570] dark:text-[#E6DCFC] border border-[#DFD2F7] dark:border-[#4B3B6B] shadow-sm backdrop-blur-sm hover:border-[#9B7CE3] transition-colors"
          >
            <span className="max-w-[110px] truncate">{name}</span>
            <svg viewBox="0 0 24 24" fill="none" className="w-2.5 h-2.5 opacity-60" aria-hidden="true">
              <path d="M12 20h9M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5Z" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
