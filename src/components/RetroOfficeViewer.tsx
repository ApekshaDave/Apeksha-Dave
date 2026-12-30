'use client';

import { useEffect, useRef, useState } from 'react';
import { useTheme } from 'next-themes';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RetroDesktopOverlay, type ScreenRect } from './RetroDesktopOverlay';

type MonitorFocus = 'none' | 'white' | 'dark';

interface RetroOfficeViewerProps {
  modelUrl?: string;
}

let sharedAudioCtx: AudioContext | null = null;
function getAudioCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new Ctx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function playDrawerSound(opening: boolean) {
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const duration = 0.34;

  // Filtered noise simulating a smooth desk/cabinet drawer slide
  const sampleCount = Math.floor(ctx.sampleRate * duration);
  const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < sampleCount; i++) {
    data[i] = (Math.random() * 2 - 1) * 0.55;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.Q.setValueAtTime(2.6, now);
  if (opening) {
    filter.frequency.setValueAtTime(340, now);
    filter.frequency.exponentialRampToValueAtTime(760, now + duration);
  } else {
    filter.frequency.setValueAtTime(720, now);
    filter.frequency.exponentialRampToValueAtTime(280, now + duration);
  }

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.14, now + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  noise.start(now);
  noise.stop(now + duration);

  // Soft wooden/metal stop thud at the end
  const osc = ctx.createOscillator();
  const thudGain = ctx.createGain();
  osc.type = 'triangle';
  const thudTime = now + (opening ? 0.27 : 0.25);
  osc.frequency.setValueAtTime(opening ? 145 : 108, thudTime);
  osc.frequency.exponentialRampToValueAtTime(48, thudTime + 0.08);
  thudGain.gain.setValueAtTime(0.001, thudTime);
  thudGain.gain.linearRampToValueAtTime(opening ? 0.08 : 0.16, thudTime + 0.012);
  thudGain.gain.exponentialRampToValueAtTime(0.001, thudTime + 0.09);
  osc.connect(thudGain);
  thudGain.connect(ctx.destination);
  osc.start(thudTime);
  osc.stop(thudTime + 0.1);
}

function createLiveMonitorTexture(variant: 'white' | 'dark'): THREE.CanvasTexture {
  const w = 512;
  const h = 384;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  const isDark = variant === 'dark';

  const bg = ctx.createLinearGradient(0, 0, w, h);
  if (isDark) {
    bg.addColorStop(0, '#18102B');
    bg.addColorStop(1, '#322052');
  } else {
    bg.addColorStop(0, '#FBEAF3');
    bg.addColorStop(0.5, '#F2E8FE');
    bg.addColorStop(1, '#FFF5EE');
  }
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Top bar
  ctx.fillStyle = isDark ? '#251940' : '#FFFFFF';
  ctx.fillRect(0, 0, w, 34);
  ctx.fillStyle = isDark ? '#E9DFFE' : '#4C336B';
  ctx.font = 'bold 16px monospace';
  ctx.fillText(isDark ? 'DARK_CRT_OS' : '♡ PASTEL_OS', 16, 23);

  // Retro window inside screen
  ctx.fillStyle = isDark ? 'rgba(20,14,33,0.92)' : 'rgba(255,255,255,0.92)';
  ctx.fillRect(46, 72, 420, 240);
  ctx.strokeStyle = isDark ? '#9B7CE3' : '#C8B4EB';
  ctx.lineWidth = 3;
  ctx.strokeRect(46, 72, 420, 240);

  ctx.fillStyle = isDark ? '#3B2861' : '#EDE3FC';
  ctx.fillRect(46, 72, 420, 34);
  ctx.fillStyle = isDark ? '#FFFFFF' : '#3F2466';
  ctx.font = 'bold 15px monospace';
  ctx.fillText('apeksha_projects.exe', 62, 95);

  const lines = [
    '> Dr. Owl · Medical RAG',
    '> HackDecoded · AI Cyber',
    '> Agent 8 · Sec Checkup',
    '[ CLICK TO EXPLORE → ]',
  ];
  ctx.font = 'bold 17px monospace';
  lines.forEach((line, i) => {
    ctx.fillStyle =
      i === 3
        ? isDark
          ? '#F2A6C4'
          : '#7D58C9'
        : isDark
        ? '#E6DCFC'
        : '#3F2466';
    ctx.fillText(line, 64, 152 + i * 38);
  });

  // Subtle scanlines
  ctx.fillStyle = isDark ? 'rgba(0,0,0,0.16)' : 'rgba(92,59,136,0.04)';
  for (let y = 0; y < h; y += 6) {
    ctx.fillRect(0, y, w, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.flipY = false;
  return tex;
}

// Lift a dark baked color map to bright neutral grayscale so mat.color produces
// accurate pastel/white colors WHILE preserving 100% of the original grain & detail!
const liftedTexCache = new WeakMap<THREE.Texture, THREE.CanvasTexture>();
function liftTextureToLightLuma(srcTex: THREE.Texture | null): THREE.Texture | null {
  if (!srcTex || !srcTex.image) return srcTex;
  const cached = liftedTexCache.get(srcTex);
  if (cached) return cached;
  try {
    const img = srcTex.image as HTMLImageElement | ImageBitmap;
    const w = Math.min(512, (img as HTMLImageElement).width || 256);
    const h = Math.min(512, (img as HTMLImageElement).height || 256);
    if (w <= 0 || h <= 0) return srcTex;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return srcTex;
    ctx.drawImage(img as CanvasImageSource, 0, 0, w, h);
    const imgData = ctx.getImageData(0, 0, w, h);
    const d = imgData.data;
    for (let i = 0; i < d.length; i += 4) {
      const gray = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
      // Preserve real texture contrast while lifting dark bases to neutral bright range
      const lifted = Math.min(255, Math.round(188 + (gray / 255) * 67));
      d[i] = lifted;
      d[i + 1] = lifted;
      d[i + 2] = lifted;
    }
    ctx.putImageData(imgData, 0, 0);
    const nextTex = new THREE.CanvasTexture(canvas);
    nextTex.colorSpace = THREE.SRGBColorSpace;
    nextTex.flipY = srcTex.flipY;
    nextTex.wrapS = srcTex.wrapS;
    nextTex.wrapT = srcTex.wrapT;
    nextTex.repeat.copy(srcTex.repeat);
    nextTex.offset.copy(srcTex.offset);
    nextTex.needsUpdate = true;
    liftedTexCache.set(srcTex, nextTex);
    return nextTex;
  } catch {
    return srcTex;
  }
}

// Morning palette: #F7E9E4, #EBC5C5, #DDB7CE, #CDBBD9, #D8B58D
// Night palette:   #211B32, #342747, #584268, #A477A8, #E7B4D0
const WEBSITE_THEME_PALETTE: Record<string, { light: string; dark?: string }> = {
  Floor: { light: '#CDBBD9', dark: '#342747' },
  Table: { light: '#F7E9E4', dark: '#584268' },
  'Office_Chair_Leather.001': { light: '#EBC5C5', dark: '#E7B4D0' },
  'Office_Chair_Plastic.001': { light: '#CDBBD9', dark: '#A477A8' },
  'Office_Chair_Metal.001': { light: '#F7E9E4', dark: '#A477A8' },
  DefaultMaterial: { light: '#CDBBD9', dark: '#584268' },

  'Monitor Cream': { light: '#F7E9E4', dark: '#A477A8' },
  'Monitor White': { light: '#F7E9E4', dark: '#E7B4D0' },
  'Monitor Plastic': { light: '#584268', dark: '#211B32' },
  'PC Cream': { light: '#F7E9E4', dark: '#A477A8' },
  'PC White': { light: '#F7E9E4', dark: '#E7B4D0' },
  'PC.001': { light: '#584268', dark: '#211B32' },
  'PC_Front Cream': { light: '#EBC5C5', dark: '#A477A8' },
  'Ucupaint PC White Front new': { light: '#F7E9E4', dark: '#E7B4D0' },
  'Ucupaint PC Black Front': { light: '#342747', dark: '#211B32' },
  'Keyboard White': { light: '#EBC5C5', dark: '#E7B4D0' },
  'Ucupaint Keyboard Creme': { light: '#EBC5C5', dark: '#E7B4D0' },
  'Keyboard Black': { light: '#342747', dark: '#211B32' },
  'Keyboard Black.001': { light: '#342747', dark: '#211B32' },
  'Mouse Cream': { light: '#EBC5C5', dark: '#E7B4D0' },
  'Mouse White': { light: '#F7E9E4', dark: '#E7B4D0' },
  'Mouse Black': { light: '#342747', dark: '#211B32' },
  'Mouse Black.001': { light: '#342747', dark: '#211B32' },

  'Cabinet Metal': { light: '#CDBBD9', dark: '#584268' },
  'Printer Base': { light: '#DDB7CE', dark: '#584268' },
  'Printer Top': { light: '#CDBBD9', dark: '#A477A8' },
  'Printer Base White': { light: '#F7E9E4', dark: '#A477A8' },
  'Printer Top White': { light: '#EBC5C5', dark: '#E7B4D0' },
  'Pc Feet': { light: '#342747', dark: '#211B32' },
  Cooler: { light: '#F7E9E4', dark: '#584268' },
  Phone: { light: '#584268', dark: '#342747' },
  'Trash can': { light: '#DDB7CE', dark: '#342747' },
  'Fan_Metal': { light: '#CDBBD9', dark: '#584268' },
  'Fan_Metal.001': { light: '#CDBBD9', dark: '#584268' },
  'Fan_Head': { light: '#EBC5C5', dark: '#A477A8' },

  'Creme Lamp': { light: '#F4C2D7', dark: '#E7B4D0' },
  'White Lamp': { light: '#F7E9E4', dark: '#E7B4D0' },
  'Black Lamp': { light: '#D4C0E8', dark: '#A477A8' },

  'Binder red': { light: '#F4B6CC', dark: '#D18BA7' },
  'Binder Blue': { light: '#C7D2FE', dark: '#8FA0DC' },
  'Binder Black': { light: '#B9A3D1', dark: '#7E6899' },
  Mug: { light: '#EBC5C5', dark: '#E7B4D0' },
  'Mug 2': { light: '#CDBBD9', dark: '#A477A8' },
  'Mug 3': { light: '#F7E9E4', dark: '#E7B4D0' },
  'Mug 4': { light: '#DDB7CE', dark: '#A477A8' },
  Pot: { light: '#D8B58D', dark: '#A477A8' },
  'Clock Back': { light: '#584268', dark: '#342747' },
  'Cardboard Box': { light: '#D8B58D', dark: '#584268' },
  'Cardboard Box White': { light: '#F7E9E4', dark: '#A477A8' },
  Note: { light: '#FCE1EC', dark: '#E7B4D0' },
  'Note.001': { light: '#E7D8F5', dark: '#B9A3D1' },
  Files: { light: '#F6D1DF', dark: '#D9A7BE' },
  'Files.001': { light: '#D7E6F5', dark: '#9FB4CF' },
  Black: { light: '#342747', dark: '#211B32' },
  'Black.001': { light: '#342747', dark: '#211B32' },
};

export function RetroOfficeViewer({
  modelUrl = '/models/90s-retro-office-pack.glb',
}: RetroOfficeViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const resetViewRef = useRef<(() => void) | null>(null);
  const focusMonitorRef = useRef<((which: MonitorFocus, deep?: boolean) => void) | null>(null);
  const desktopOpenRef = useRef(false);
  const activeMonitorRef = useRef<MonitorFocus>('none');
  const { setTheme } = useTheme();
  const toggleThemeRef = useRef<() => void>(() => {});
  toggleThemeRef.current = () => {
    const isDarkNow = document.documentElement.classList.contains('dark');
    setTheme(isDarkNow ? 'light' : 'dark');
  };

  // Default /projects to Night Mode on load (user can still toggle via lamps or Sun/Moon button)
  useEffect(() => {
    setTheme('dark');
  }, [setTheme]);

  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [progress, setProgress] = useState<number>(0);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [activeMonitor, setActiveMonitor] = useState<MonitorFocus>('none');
  const [desktopOpen, setDesktopOpen] = useState(false);
  const [screenRect, setScreenRect] = useState<ScreenRect | null>(null);
  const [hoverTip, setHoverTip] = useState<{ text: string; x: number; y: number } | null>(null);

  const headerHidden = activeMonitor !== 'none' || desktopOpen;

  useEffect(() => {
    desktopOpenRef.current = desktopOpen;
    if (!desktopOpen) setScreenRect(null);
  }, [desktopOpen]);

  useEffect(() => {
    activeMonitorRef.current = activeMonitor;
  }, [activeMonitor]);

  useEffect(() => {
    if (headerHidden) {
      document.documentElement.dataset.monitorFocus = 'true';
    } else {
      delete document.documentElement.dataset.monitorFocus;
    }
    window.dispatchEvent(new Event('resize'));
    return () => {
      delete document.documentElement.dataset.monitorFocus;
    };
  }, [headerHidden]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setStatus('error');
      setErrorMsg('WebGL is not available in this browser.');
      return;
    }

    const HEADER_H = 80;
    const width = window.innerWidth;
    const height = Math.max(1, window.innerHeight - HEADER_H);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.62;

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.05, 500);
    camera.position.set(8.2, 3.2, 7.2);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.enablePan = true;
    controls.enableZoom = true;
    controls.maxPolarAngle = Math.PI * 0.495;
    controls.update();

    let goalCamPos: THREE.Vector3 | null = null;
    let goalTarget: THREE.Vector3 | null = null;
    controls.addEventListener('start', () => {
      goalCamPos = null;
      goalTarget = null;
    });

    const hemiLight = new THREE.HemisphereLight(0xfaf5ff, 0xd8c7e8, 1.18);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff5fb, 1.42);
    keyLight.position.set(10, 14, 12);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.camera.left = -6;
    keyLight.shadow.camera.right = 6;
    keyLight.shadow.camera.top = 6;
    keyLight.shadow.camera.bottom = -6;
    keyLight.target.position.set(4.89, 0.6, 3.86);
    scene.add(keyLight);
    scene.add(keyLight.target);

    const fillLight = new THREE.DirectionalLight(0xd8c7fc, 0.8);
    fillLight.position.set(-2, 6, -2);
    scene.add(fillLight);

    // Subtle real screen glow lights hitting each keyboard & desk (matched intensity)
    const whiteScreenGlow = new THREE.PointLight(0xe9dffe, 0.45, 1.8, 2);
    whiteScreenGlow.position.set(5.52, 1.02, 4.11);
    scene.add(whiteScreenGlow);

    const darkScreenGlow = new THREE.PointLight(0xc4b5fd, 0.45, 1.8, 2);
    darkScreenGlow.position.set(4.35, 1.02, 3.52);
    scene.add(darkScreenGlow);

    // Warm yellow desk lamp lights — OFF in light mode, ON in night mode
    const lampLight1 = new THREE.PointLight(0xffd86b, 0, 4.0, 1.8);
    lampLight1.position.set(5.57, 1.08, 3.42);
    scene.add(lampLight1);

    const lampLight2 = new THREE.PointLight(0xffd86b, 0, 4.0, 1.8);
    lampLight2.position.set(4.71, 1.08, 4.25);
    scene.add(lampLight2);

    const whiteScreenTex = createLiveMonitorTexture('white');
    const darkScreenTex = createLiveMonitorTexture('dark');

    // Painted morning sunrise sky gradient background (used in light mode only)
    const skyCanvas = document.createElement('canvas');
    skyCanvas.width = 512;
    skyCanvas.height = 512;
    const skyCtx = skyCanvas.getContext('2d')!;
    const skyGrad = skyCtx.createLinearGradient(0, 0, 0, 512);
    skyGrad.addColorStop(0, '#C7E6FF');
    skyGrad.addColorStop(0.45, '#FBEFE2');
    skyGrad.addColorStop(0.8, '#FFE1C6');
    skyGrad.addColorStop(1, '#F6C8BE');
    skyCtx.fillStyle = skyGrad;
    skyCtx.fillRect(0, 0, 512, 512);
    // Soft glowing morning sun orb in top-right sky
    const sunGrad = skyCtx.createRadialGradient(420, 95, 10, 420, 95, 190);
    sunGrad.addColorStop(0, 'rgba(255, 249, 224, 0.95)');
    sunGrad.addColorStop(0.35, 'rgba(255, 223, 166, 0.55)');
    sunGrad.addColorStop(1, 'rgba(255, 223, 166, 0)');
    skyCtx.fillStyle = sunGrad;
    skyCtx.fillRect(0, 0, 512, 512);
    const morningSkyTex = new THREE.CanvasTexture(skyCanvas);
    morningSkyTex.colorSpace = THREE.SRGBColorSpace;

    // Painted starry night sky gradient background (used in dark mode only)
    const nightCanvas = document.createElement('canvas');
    nightCanvas.width = 512;
    nightCanvas.height = 512;
    const nCtx = nightCanvas.getContext('2d')!;
    const nightGrad = nCtx.createLinearGradient(0, 0, 0, 512);
    nightGrad.addColorStop(0, '#140F24');
    nightGrad.addColorStop(0.42, '#241C3A');
    nightGrad.addColorStop(0.76, '#3C2A52');
    nightGrad.addColorStop(1, '#583C68');
    nCtx.fillStyle = nightGrad;
    nCtx.fillRect(0, 0, 512, 512);
    const nightSkyTex = new THREE.CanvasTexture(nightCanvas);
    nightSkyTex.colorSpace = THREE.SRGBColorSpace;

    // Gentle floating golden morning dust motes around the desks (light mode only)
    const moteCount = 70;
    const motePositions = new Float32Array(moteCount * 3);
    const moteBaseY = new Float32Array(moteCount);
    const motePhase = new Float32Array(moteCount);
    for (let i = 0; i < moteCount; i++) {
      const x = 3.6 + Math.random() * 2.8;
      const y = 0.4 + Math.random() * 1.9;
      const z = 2.6 + Math.random() * 2.6;
      motePositions[i * 3] = x;
      motePositions[i * 3 + 1] = y;
      motePositions[i * 3 + 2] = z;
      moteBaseY[i] = y;
      motePhase[i] = Math.random() * Math.PI * 2;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePositions, 3));
    const moteMat = new THREE.PointsMaterial({
      color: 0xffe8a3,
      size: 0.045,
      transparent: true,
      opacity: 0.8,
      depthWrite: false,
    });
    const morningMotes = new THREE.Points(moteGeo, moteMat);
    scene.add(morningMotes);

    let loadedRoot: THREE.Object3D | null = null;
    let cancelled = false;
    let whiteGlassMat: THREE.MeshStandardMaterial | null = null;
    let darkGlassMat: THREE.MeshStandardMaterial | null = null;
    const lampMaterials: THREE.MeshStandardMaterial[] = [];
    const lampClickable: THREE.Object3D[] = [];
    const themedMaterials: THREE.MeshStandardMaterial[] = [];
    const customOverrideMaterials: Array<{
      mat: THREE.MeshStandardMaterial;
      light: string;
      dark: string;
    }> = [];

    // Cozy pastel wood-plank diorama floor right underneath the office setup
    const createFloorTexture = () => {
      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 512;
      const ctx = c.getContext('2d')!;
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, 512, 512);
      const plankH = 64;
      for (let row = 0; row < 8; row++) {
        const y = row * plankH;
        const shade = row % 2 === 0 ? 248 : 238;
        ctx.fillStyle = `rgb(${shade}, ${shade - 4}, ${shade - 8})`;
        ctx.fillRect(0, y, 512, plankH);
        // Subtle wood grain lines
        ctx.fillStyle = 'rgba(180, 155, 165, 0.14)';
        for (let g = 0; g < 6; g++) {
          ctx.fillRect(0, y + 6 + g * 9, 512, 1.5);
        }
        // Horizontal plank seam
        ctx.fillStyle = 'rgba(120, 96, 118, 0.18)';
        ctx.fillRect(0, y, 512, 2);
        // Staggered vertical seam
        const vx = ((row * 173 + 90) % 440) + 36;
        ctx.fillRect(vx, y, 2, plankH);
      }
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(3, 3);
      return tex;
    };
    const floorTex = createFloorTexture();
    const floorTopMat = new THREE.MeshStandardMaterial({
      map: floorTex,
      color: '#F5E4DC',
      roughness: 0.78,
      metalness: 0.04,
    });
    const floorSideMat = new THREE.MeshStandardMaterial({
      color: '#DFC5D2',
      roughness: 0.85,
      metalness: 0.02,
    });
    const floorGeo = new THREE.BoxGeometry(4.2, 0.07, 4.2);
    const floorMesh = new THREE.Mesh(floorGeo, [
      floorSideMat,
      floorSideMat,
      floorTopMat,
      floorSideMat,
      floorSideMat,
      floorSideMat,
    ]);
    floorMesh.receiveShadow = true;
    floorMesh.visible = false;
    scene.add(floorMesh);
    const whiteMonitorMeshes: THREE.Object3D[] = [];
    const darkMonitorMeshes: THREE.Object3D[] = [];
    const drawerItems: Array<{
      obj: THREE.Object3D;
      basePos: THREE.Vector3;
      openPos: THREE.Vector3;
      isOpen: boolean;
      papers: Array<{
        obj: THREE.Object3D;
        basePos: THREE.Vector3;
        openPos: THREE.Vector3;
      }>;
    }> = [];
    const whiteGlassBox = new THREE.Box3();
    const darkGlassBox = new THREE.Box3();
    const whiteMonitorBox = new THREE.Box3();
    const darkMonitorBox = new THREE.Box3();
    const officeBox = new THREE.Box3();
    const fullBox = new THREE.Box3();

    const applyTheme = () => {
      const darkNow = document.documentElement.classList.contains('dark');
      if (darkNow) {
        // Dreamy starry night atmosphere with moonlight & glowing yellow lamps
        scene.background = nightSkyTex;
        scene.fog = null;
        morningMotes.visible = true;
        moteMat.color.set(0xe7c8ff);
        moteMat.opacity = 0.72;
        hemiLight.color.set('#E7B4D0');
        hemiLight.groundColor.set('#342747');
        hemiLight.intensity = 0.9;
        keyLight.color.set('#D8C7FF');
        keyLight.position.set(12, 8.5, 9);
        keyLight.intensity = 0.95;
        fillLight.color.set('#A477A8');
        fillLight.intensity = 0.68;
        renderer.toneMappingExposure = 1.06;
      } else {
        // Bright golden sunrise morning atmosphere
        scene.background = morningSkyTex;
        scene.fog = null;
        morningMotes.visible = true;
        moteMat.color.set(0xffe8a3);
        moteMat.opacity = 0.8;
        hemiLight.color.set('#DDF0FF');
        hemiLight.groundColor.set('#E8BE8B');
        hemiLight.intensity = 1.15;
        keyLight.color.set('#FFCF80');
        keyLight.position.set(13, 6.5, 8);
        keyLight.intensity = 2.1;
        fillLight.color.set('#FFC4C8');
        fillLight.intensity = 0.55;
        renderer.toneMappingExposure = 1.16;
      }
      // Turn desk lamps ON with warm yellow light in night mode, OFF in day mode
      const lampIntensity = darkNow ? 2.6 : 0;
      lampLight1.intensity = lampIntensity;
      lampLight2.intensity = lampIntensity;
      lampMaterials.forEach((mat) => {
        if (darkNow) {
          mat.emissive.set('#FFE066');
          mat.emissiveIntensity = 3.5;
        } else {
          mat.emissiveIntensity = 0;
        }
        mat.needsUpdate = true;
      });
      const sharedGlowIntensity = darkNow ? 0.85 : 0.45;
      const sharedEmissiveIntensity = darkNow ? 0.6 : 0.48;
      whiteScreenGlow.intensity = sharedGlowIntensity;
      darkScreenGlow.intensity = sharedGlowIntensity;
      if (whiteGlassMat) {
        whiteGlassMat.emissiveIntensity = sharedEmissiveIntensity;
        whiteGlassMat.needsUpdate = true;
      }
      if (darkGlassMat) {
        darkGlassMat.emissiveIntensity = sharedEmissiveIntensity;
        darkGlassMat.needsUpdate = true;
      }

      themedMaterials.forEach((mat) => {
        const entry = WEBSITE_THEME_PALETTE[mat.name];
        if (entry) {
          mat.color.set(darkNow && entry.dark ? entry.dark : entry.light);
          mat.needsUpdate = true;
        }
      });

      customOverrideMaterials.forEach(({ mat, light, dark }) => {
        mat.color.set(darkNow ? dark : light);
        mat.needsUpdate = true;
      });

      // Match diorama floor planks to morning/night themes
      floorTopMat.color.set(darkNow ? '#342747' : '#F6E6DF');
      floorSideMat.color.set(darkNow ? '#211B32' : '#DFC3D0');
      floorTopMat.needsUpdate = true;
      floorSideMat.needsUpdate = true;
    };

    applyTheme();

    const themeObserver = new MutationObserver(() => {
      applyTheme();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    const isInsideOfficeCluster = (obj: THREE.Object3D): boolean => {
      const b = new THREE.Box3().setFromObject(obj);
      if (b.isEmpty()) return false;
      const c = new THREE.Vector3();
      b.getCenter(c);
      return c.x >= 3.0 && c.x <= 7.0 && c.z >= 1.9 && c.z <= 6.2;
    };

    let maxZoomOutDistance = 6;
    const animateToBox = (
      box: THREE.Box3,
      distFactor: number,
      dirX: number,
      dirY: number,
      dirZ: number,
      immediate = false,
      isFullSetup = false
    ) => {
      const size = new THREE.Vector3();
      const center = new THREE.Vector3();
      box.getSize(size);
      box.getCenter(center);

      const maxDim = Math.max(size.x, size.y, size.z) || 3;
      const fovRad = THREE.MathUtils.degToRad(camera.fov);
      const aspect = camera.aspect || 1;
      const responsiveScale = aspect < 1 ? Math.min(1.42, 1 / Math.max(aspect, 0.7)) : 1;
      const fitDist = (maxDim * distFactor * responsiveScale) / Math.tan(fovRad / 2);

      camera.near = Math.max(0.02, maxDim / 500);
      camera.far = Math.max(150, maxDim * 20);
      camera.updateProjectionMatrix();

      const nextTarget = center.clone();
      const nextCam = new THREE.Vector3(
        center.x + dirX * fitDist,
        center.y + dirY * fitDist,
        center.z + dirZ * fitDist
      );

      if (isFullSetup) {
        maxZoomOutDistance = nextCam.distanceTo(nextTarget);
      }

      controls.minDistance = 0.2;
      controls.maxDistance = maxZoomOutDistance;

      if (immediate) {
        controls.target.copy(nextTarget);
        camera.position.copy(nextCam);
        goalCamPos = null;
        goalTarget = null;
        controls.update();
      } else {
        goalTarget = nextTarget;
        goalCamPos = nextCam;
      }
    };

    const loader = new GLTFLoader();
    loader.load(
      modelUrl,
      (gltf) => {
        if (cancelled) return;
        const root = gltf.scene;
        loadedRoot = root;

        scene.add(root);
        root.updateMatrixWorld(true);

        fullBox.setFromObject(root);

        root.children.forEach((child) => {
          const inOffice = isInsideOfficeCluster(child);
          if (!inOffice) {
            child.visible = false;
            return;
          }
          officeBox.expandByObject(child);

          const b = new THREE.Box3().setFromObject(child);
          if (b.isEmpty()) return;
          const c = new THREE.Vector3();
          b.getCenter(c);
          const nm = (child.name || '').toLowerCase();

          if (nm.includes('monitor') && !nm.includes('glass')) {
            if (c.x >= 5.0) {
              child.userData.monitorType = 'white';
              whiteMonitorMeshes.push(child);
              whiteMonitorBox.expandByObject(child);
            } else if (c.x >= 4.0 && c.x < 4.95) {
              child.userData.monitorType = 'dark';
              darkMonitorMeshes.push(child);
              darkMonitorBox.expandByObject(child);
            }
          }

          if (nm.includes('lamp')) {
            if (c.x >= 5.0) {
              lampLight1.position.set(c.x, b.min.y + (b.max.y - b.min.y) * 0.72, c.z);
            } else {
              lampLight2.position.set(c.x, b.min.y + (b.max.y - b.min.y) * 0.72, c.z);
            }
          }
        });

        // Traverse the full hierarchy so nested drawers & printer inside Node_* wrappers are found!
        const isAncestorVisible = (obj: THREE.Object3D): boolean => {
          let curr: THREE.Object3D | null = obj;
          while (curr) {
            if (!curr.visible) return false;
            curr = curr.parent;
          }
          return true;
        };

        const computeLocalOffsetPos = (
          obj: THREE.Object3D,
          worldOffset: THREE.Vector3
        ): THREE.Vector3 => {
          const wp = new THREE.Vector3();
          obj.getWorldPosition(wp);
          wp.add(worldOffset);
          return obj.parent ? obj.parent.worldToLocal(wp) : wp;
        };

        const drawerByName = new Map<
          string,
          { index: number; worldOffset: THREE.Vector3 }
        >();
        const foundPapers: Array<{ cleanNm: string; node: THREE.Object3D }> = [];

        root.traverse((node) => {
          if (!isAncestorVisible(node)) return;
          const cleanNm = (node.name || '').toLowerCase().replace(/\./g, '').replace(/\s+/g, '');
          if (!cleanNm) return;

          const wp = new THREE.Vector3();
          node.getWorldPosition(wp);
          if (wp.x < 3.0 || wp.x > 7.0 || wp.z < 1.9 || wp.z > 6.2) return;

          // Collect drawer papers so we can link them to their exact drawer
          if (/^(plane002|plane007|plane008|plane010|plane011)$/.test(cleanNm)) {
            foundPapers.push({ cleanNm, node });
          }

          // Collect desk lamps inside Node_* wrappers so clicking toggles night/morning mode
          if (cleanNm.includes('lamp')) {
            node.userData.isLamp = true;
            lampClickable.push(node);
          }

          // Interactive desk & filing cabinet drawers (slide straight in/out along world X)
          const isDeskDrawer =
            cleanNm === 'bottom_drawer001' ||
            cleanNm === 'bottom_drawer002' ||
            cleanNm === 'top_drawer001' ||
            cleanNm === 'top_drawer002';
          const isCabinetDrawer =
            /^(cube033|cube034|cube036|cube038|cube040|cube041)$/.test(cleanNm);
          if (isDeskDrawer || isCabinetDrawer) {
            const slideDir = wp.x >= 5.0 ? 1 : -1;
            const slideDist = isDeskDrawer ? 0.24 : 0.26;
            const worldOffset = new THREE.Vector3(slideDir * slideDist, 0, 0);
            const basePos = node.position.clone();
            const openPos = computeLocalOffsetPos(node, worldOffset);
            const index = drawerItems.length;
            node.userData.drawerIndex = index;
            drawerItems.push({ obj: node, basePos, openPos, isOpen: false, papers: [] });
            drawerByName.set(cleanNm, { index, worldOffset });
          }
        });

        // Attach each paper inside a drawer so it moves in lockstep with its drawer
        const paperToDrawerMap: Record<string, string> = {
          plane010: 'bottom_drawer001',
          plane002: 'top_drawer002',
          plane011: 'top_drawer002',
          plane007: 'cube033',
          plane008: 'cube036',
        };
        foundPapers.forEach(({ cleanNm, node }) => {
          const drawerKey = paperToDrawerMap[cleanNm];
          const drawerInfo = drawerKey ? drawerByName.get(drawerKey) : undefined;
          if (!drawerInfo) return;
          const paperBase = node.position.clone();
          const paperOpen = computeLocalOffsetPos(node, drawerInfo.worldOffset);
          drawerItems[drawerInfo.index].papers.push({
            obj: node,
            basePos: paperBase,
            openPos: paperOpen,
          });
        });

        if (whiteMonitorBox.isEmpty()) {
          whiteMonitorBox.setFromCenterAndSize(
            new THREE.Vector3(5.3, 1.01, 4.11),
            new THREE.Vector3(0.45, 0.42, 0.45)
          );
        }
        if (darkMonitorBox.isEmpty()) {
          darkMonitorBox.setFromCenterAndSize(
            new THREE.Vector3(4.57, 1.01, 3.52),
            new THREE.Vector3(0.45, 0.42, 0.45)
          );
        }

        // Apply website pastel theme & turn BOTH physical 3D monitor glass meshes ON with glowing screen textures
        const seenMats = new Set<THREE.MeshStandardMaterial>();
        root.traverse((obj) => {
          if ((obj as THREE.Mesh).isMesh) {
            const mesh = obj as THREE.Mesh;
            mesh.castShadow = true;
            mesh.receiveShadow = true;

            const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
            mats.forEach((m) => {
              const std = m as THREE.MeshStandardMaterial;
              if (!std) return;

              // Turn on live glowing screen on the real monitor glass surfaces!
              if (std.name === 'Monitor_Glass.001') {
                whiteGlassMat = std;
                std.map = whiteScreenTex;
                std.emissiveMap = whiteScreenTex;
                std.emissive.set('#FFFFFF');
                std.emissiveIntensity = 0.48;
                std.roughness = 0.14;
                std.needsUpdate = true;
                if (mesh.visible) {
                  const gb = new THREE.Box3().setFromObject(mesh);
                  const gc = new THREE.Vector3();
                  gb.getCenter(gc);
                  if (gc.x >= 5.0) whiteGlassBox.expandByObject(mesh);
                }
                return;
              }
              if (std.name === 'Monitor Glass') {
                darkGlassMat = std;
                std.map = darkScreenTex;
                std.emissiveMap = darkScreenTex;
                std.emissive.set('#FFFFFF');
                std.emissiveIntensity = 0.48;
                std.roughness = 0.14;
                std.needsUpdate = true;
                if (mesh.visible) {
                  const gb = new THREE.Box3().setFromObject(mesh);
                  const gc = new THREE.Vector3();
                  gb.getCenter(gc);
                  if (gc.x >= 4.0 && gc.x < 4.95) darkGlassBox.expandByObject(mesh);
                }
                return;
              }

              // Override the WHITE-MONITOR side desk (white) & chair (pinkish) directly by world position
              // (placed BEFORE seenMats check so traversal order never skips it!)
              if (
                mesh.visible &&
                std.color &&
                (std.name === 'Table' ||
                  std.name === 'Office_Chair_Leather.001' ||
                  std.name === 'Office_Chair_Plastic.001')
              ) {
                const mb = new THREE.Box3().setFromObject(mesh);
                const mc = new THREE.Vector3();
                mb.getCenter(mc);
                if (mc.x >= 5.0 && mc.x <= 7.0 && mc.z >= 1.9 && mc.z <= 6.2) {
                  // Keep ALL original texture maps (normalMap, roughnessMap, bumpMap) and lift
                  // the base color map to neutral light grayscale so pastel/white tints truly show!
                  const cloned = std.clone();
                  if (cloned.map) {
                    cloned.map = liftTextureToLightLuma(cloned.map);
                  }
                  if (std.name === 'Table') {
                    customOverrideMaterials.push({
                      mat: cloned,
                      light: '#FFFFFF',
                      dark: '#ECE6F2',
                    });
                  } else if (std.name === 'Office_Chair_Leather.001') {
                    customOverrideMaterials.push({
                      mat: cloned,
                      light: '#FFC2DC',
                      dark: '#F59AC4',
                    });
                  } else if (std.name === 'Office_Chair_Plastic.001') {
                    customOverrideMaterials.push({
                      mat: cloned,
                      light: '#F7B4D1',
                      dark: '#E68FB8',
                    });
                  }
                  if (Array.isArray(mesh.material)) {
                    const nextArr = [...mesh.material];
                    const idx = nextArr.indexOf(m);
                    if (idx >= 0) nextArr[idx] = cloned;
                    mesh.material = nextArr;
                  } else {
                    mesh.material = cloned;
                  }
                  return;
                }
              }

              if (!std.color || seenMats.has(std)) return;

              seenMats.add(std);
              if (
                std.name === 'Black Lamp' ||
                std.name === 'Creme Lamp' ||
                std.name === 'White Lamp'
              ) {
                lampMaterials.push(std);
              }
              if (WEBSITE_THEME_PALETTE[std.name]) {
                // Lift dark baked file/binder/lamp textures so pastel colors show accurately with full grain
                if (
                  std.map &&
                  (std.name === 'Files' ||
                    std.name === 'Files.001' ||
                    std.name === 'Binder red' ||
                    std.name === 'Binder Blue' ||
                    std.name === 'Binder Black' ||
                    std.name === 'Black Lamp' ||
                    std.name === 'Creme Lamp' ||
                    std.name === 'White Lamp')
                ) {
                  std.map = liftTextureToLightLuma(std.map);
                  std.needsUpdate = true;
                }
                themedMaterials.push(std);
              }
            });
          }
        });

        applyTheme();

        // Position the pastel wood-plank diorama floor right beneath the desk & chairs
        if (!officeBox.isEmpty()) {
          const officeSize = new THREE.Vector3();
          const officeCenter = new THREE.Vector3();
          officeBox.getSize(officeSize);
          officeBox.getCenter(officeCenter);
          floorMesh.scale.set(
            (officeSize.x + 1.35) / 4.2,
            1,
            (officeSize.z + 1.35) / 4.2
          );
          floorMesh.position.set(officeCenter.x, officeBox.min.y - 0.036, officeCenter.z);
          floorMesh.visible = true;
        }

        const applyDefaultOfficeView = (immediate = false) => {
          if (!officeBox.isEmpty()) {
            animateToBox(officeBox, 0.29, 0.72, 0.4, 0.76, immediate, true);
          } else {
            animateToBox(fullBox, 0.55, 0.72, 0.44, 0.76, immediate, true);
          }
        };

        focusMonitorRef.current = (which: MonitorFocus, deep = false) => {
          setActiveMonitor(which);
          if (!deep) setDesktopOpen(false);
          if (which === 'white') {
            const box = !whiteGlassBox.isEmpty() ? whiteGlassBox : whiteMonitorBox;
            animateToBox(box, deep ? 0.56 : 0.62, 1.0, deep ? 0.02 : 0.09, deep ? 0.0 : 0.06, false);
          } else if (which === 'dark') {
            const box = !darkGlassBox.isEmpty() ? darkGlassBox : darkMonitorBox;
            animateToBox(box, deep ? 0.56 : 0.62, -1.0, deep ? 0.02 : 0.09, deep ? 0.0 : 0.06, false);
          } else {
            setDesktopOpen(false);
            applyDefaultOfficeView(false);
          }
        };

        resetViewRef.current = () => {
          setActiveMonitor('none');
          setDesktopOpen(false);
          applyDefaultOfficeView(false);
        };

        applyDefaultOfficeView(true);
        setStatus('ready');
      },
      (xhr) => {
        if (xhr.lengthComputable && xhr.total > 0) {
          setProgress(Math.min(100, Math.round((xhr.loaded / xhr.total) * 100)));
        }
      },
      (err) => {
        console.error('Failed to load 90s retro office pack:', err);
        if (!cancelled) {
          setStatus('error');
          setErrorMsg('Could not load /models/90s-retro-office-pack.glb');
        }
      }
    );

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downX = 0;
    let downY = 0;

    const getInteractiveHit = (
      clientX: number,
      clientY: number
    ):
      | { kind: 'monitor'; which: MonitorFocus }
      | { kind: 'drawer'; index: number }
      | { kind: 'lamp' }
      | { kind: 'none' } => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);

      const targets = [
        ...whiteMonitorMeshes,
        ...darkMonitorMeshes,
        ...drawerItems.map((d) => d.obj),
        ...lampClickable,
      ];
      if (targets.length === 0) return { kind: 'none' };
      const hits = raycaster.intersectObjects(targets, true);
      if (hits.length === 0) return { kind: 'none' };

      let curr: THREE.Object3D | null = hits[0].object;
      while (curr) {
        if (typeof curr.userData?.drawerIndex === 'number') {
          return { kind: 'drawer', index: curr.userData.drawerIndex };
        }
        if (curr.userData?.isLamp) {
          return { kind: 'lamp' };
        }
        if (curr.userData?.monitorType === 'white') {
          return { kind: 'monitor', which: 'white' };
        }
        if (curr.userData?.monitorType === 'dark') {
          return { kind: 'monitor', which: 'dark' };
        }
        curr = curr.parent;
      }
      return { kind: 'none' };
    };

    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) return;
      const hit = getInteractiveHit(e.clientX, e.clientY);
      if (hit.kind === 'drawer') {
        const item = drawerItems[hit.index];
        if (item) {
          item.isOpen = !item.isOpen;
          playDrawerSound(item.isOpen);
        }
      } else if (hit.kind === 'lamp') {
        toggleThemeRef.current();
      } else if (hit.kind === 'monitor') {
        focusMonitorRef.current?.(hit.which, false);
      } else if (activeMonitorRef.current !== 'none') {
        // Clicking outside the zoomed-in monitor returns smoothly to Full Setup
        resetViewRef.current?.();
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (desktopOpenRef.current) {
        setHoverTip(null);
        renderer.domElement.style.cursor = 'grab';
        return;
      }
      const hit = getInteractiveHit(e.clientX, e.clientY);
      renderer.domElement.style.cursor = hit.kind !== 'none' ? 'pointer' : 'grab';
      if (hit.kind === 'none') {
        setHoverTip(null);
        return;
      }
      const rect = renderer.domElement.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      let text = '';
      if (hit.kind === 'monitor') {
        text =
          hit.which === 'white'
            ? 'White Monitor · Click to explore'
            : 'Dark Monitor · Click to explore';
      } else if (hit.kind === 'drawer') {
        const item = drawerItems[hit.index];
        text = item?.isOpen ? 'Drawer · Click to close' : 'Drawer · Click to open';
      } else if (hit.kind === 'lamp') {
        const isDarkNow = document.documentElement.classList.contains('dark');
        text = isDarkNow
          ? 'Lamp · Click for Morning Mode'
          : 'Lamp · Click for Night Mode';
      }
      setHoverTip({ text, x, y });
    };

    const onPointerLeave = () => {
      setHoverTip(null);
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerleave', onPointerLeave);

    const projectBoxToScreenRect = (box: THREE.Box3): ScreenRect | null => {
      if (box.isEmpty()) return null;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight - HEADER_H;
      const corners = [
        new THREE.Vector3(box.min.x, box.min.y, box.min.z),
        new THREE.Vector3(box.min.x, box.min.y, box.max.z),
        new THREE.Vector3(box.min.x, box.max.y, box.min.z),
        new THREE.Vector3(box.min.x, box.max.y, box.max.z),
        new THREE.Vector3(box.max.x, box.min.y, box.min.z),
        new THREE.Vector3(box.max.x, box.min.y, box.max.z),
        new THREE.Vector3(box.max.x, box.max.y, box.min.z),
        new THREE.Vector3(box.max.x, box.max.y, box.max.z),
      ];
      let minX = Infinity;
      let maxX = -Infinity;
      let minY = Infinity;
      let maxY = -Infinity;
      corners.forEach((pt) => {
        pt.project(camera);
        const sx = (pt.x * 0.5 + 0.5) * w;
        const sy = (-pt.y * 0.5 + 0.5) * h;
        minX = Math.min(minX, sx);
        maxX = Math.max(maxX, sx);
        minY = Math.min(minY, sy);
        maxY = Math.max(maxY, sy);
      });
      const rw = Math.min(w - 24, Math.max(300, maxX - minX));
      const rh = Math.min(h - 24, Math.max(240, maxY - minY));
      const cx = (minX + maxX) * 0.5;
      const cy = (minY + maxY) * 0.5;
      return {
        left: Math.max(12, Math.min(w - rw - 12, cx - rw * 0.5)),
        top: Math.max(12, Math.min(h - rh - 12, cy - rh * 0.5)),
        width: rw,
        height: rh,
      };
    };

    let rafId = 0;
    let lastRectUpdate = 0;
    const animate = (now: number) => {
      rafId = window.requestAnimationFrame(animate);

      if (goalCamPos && goalTarget) {
        camera.position.lerp(goalCamPos, 0.08);
        controls.target.lerp(goalTarget, 0.08);
        if (
          camera.position.distanceTo(goalCamPos) < 0.02 &&
          controls.target.distanceTo(goalTarget) < 0.02
        ) {
          camera.position.copy(goalCamPos);
          controls.target.copy(goalTarget);
          goalCamPos = null;
          goalTarget = null;
        }
      }

      // Smoothly slide interactive drawers AND their papers in & out together
      drawerItems.forEach((item) => {
        const targetPos = item.isOpen ? item.openPos : item.basePos;
        item.obj.position.lerp(targetPos, 0.14);
        item.papers.forEach((p) => {
          p.obj.position.lerp(item.isOpen ? p.openPos : p.basePos, 0.14);
        });
      });

      // Gently drift morning sunlit dust motes
      if (morningMotes.visible) {
        const posAttr = moteGeo.getAttribute('position') as THREE.BufferAttribute;
        const t = now * 0.0006;
        for (let i = 0; i < moteCount; i++) {
          posAttr.setY(i, moteBaseY[i] + Math.sin(t + motePhase[i]) * 0.09);
        }
        posAttr.needsUpdate = true;
      }

      controls.update();
      renderer.render(scene, camera);

      // Keep the interactive HTML screen locked right onto the real 3D monitor glass
      if (desktopOpenRef.current && now - lastRectUpdate > 32) {
        lastRectUpdate = now;
        const box =
          activeMonitorRef.current === 'white'
            ? !whiteGlassBox.isEmpty()
              ? whiteGlassBox
              : whiteMonitorBox
            : !darkGlassBox.isEmpty()
            ? darkGlassBox
            : darkMonitorBox;
        setScreenRect(projectBoxToScreenRect(box));
      }
    };
    rafId = window.requestAnimationFrame(animate);

    const onResize = () => {
      const headerOffset =
        document.documentElement.dataset.monitorFocus === 'true' ? 0 : HEADER_H;
      const w = Math.max(1, window.innerWidth);
      const h = Math.max(1, window.innerHeight - headerOffset);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelled = true;
      resetViewRef.current = null;
      focusMonitorRef.current = null;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
      themeObserver.disconnect();
      controls.dispose();
      whiteScreenTex.dispose();
      darkScreenTex.dispose();
      morningSkyTex.dispose();
      nightSkyTex.dispose();
      floorTex.dispose();
      floorTopMat.dispose();
      floorSideMat.dispose();
      floorGeo.dispose();
      moteGeo.dispose();
      moteMat.dispose();
      envTarget.dispose();
      pmremGenerator.dispose();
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
  }, [modelUrl]);

  const tabClass = (active: boolean) =>
    `pb-1 text-xs font-mono font-semibold tracking-wide transition-colors whitespace-nowrap ${
      active
        ? 'text-[#3F2466] dark:text-[#F5F0FF] border-b-2 border-[#7D58C9] dark:border-[#C4B5FD]'
        : 'text-[#6C588C] dark:text-[#B9A7D6] hover:text-[#2E2042] dark:hover:text-white border-b-2 border-transparent'
    }`;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-30 overflow-hidden bg-[#F7E9E4] dark:bg-[#211B32] select-none transition-[top] duration-300 ease-out ${
        headerHidden ? 'top-0' : 'top-20'
      }`}
    >
      <div
        ref={containerRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        role="img"
        aria-label="Full-screen 90s Retro Office Setup — click a monitor to zoom in closely, drag to orbit, scroll to zoom"
      />

      {/* Diagonal golden morning sun rays in light mode */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 dark:hidden"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 88% 8%, rgba(255, 224, 150, 0.42) 0%, rgba(255, 228, 196, 0.16) 45%, transparent 78%), linear-gradient(128deg, transparent 35%, rgba(255, 240, 196, 0.18) 50%, rgba(255, 244, 214, 0.06) 62%, transparent 72%)',
        }}
      />

      {/* Soft lavender moonlight beams in night mode */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 hidden dark:block"
        style={{
          background:
            'radial-gradient(ellipse 58% 48% at 88% 8%, rgba(224, 196, 255, 0.24) 0%, rgba(164, 119, 168, 0.12) 45%, transparent 78%), linear-gradient(128deg, transparent 36%, rgba(224, 196, 255, 0.1) 52%, rgba(231, 180, 208, 0.04) 64%, transparent 74%)',
        }}
      />

      {/* Clean unboxed monitor switcher */}
      {status === 'ready' && !desktopOpen && (
        <nav
          aria-label="Office view switcher"
          className="absolute top-3 inset-x-3 sm:top-4 sm:left-5 sm:right-auto z-40 flex items-center justify-center sm:justify-start gap-4 sm:gap-5 overflow-x-auto no-scrollbar"
        >
          <button
            type="button"
            onClick={() => focusMonitorRef.current?.('none', false)}
            className={tabClass(activeMonitor === 'none')}
          >
            Full Setup
          </button>
          <button
            type="button"
            onClick={() => focusMonitorRef.current?.('white', false)}
            className={tabClass(activeMonitor === 'white')}
          >
            White Monitor
          </button>
          <button
            type="button"
            onClick={() => focusMonitorRef.current?.('dark', false)}
            className={tabClass(activeMonitor === 'dark')}
          >
            Dark Monitor
          </button>
        </nav>
      )}

      {/* Small floating hover tooltip for every interactive 3D element */}
      {status === 'ready' && hoverTip && !desktopOpen && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-50 px-2.5 py-1 rounded-full text-[10.5px] font-mono font-semibold whitespace-nowrap bg-[#FAF2F6]/95 dark:bg-[#211B32]/95 text-[#3F2466] dark:text-[#F7E9E4] border border-[#DDB7CE] dark:border-[#A477A8]/70 shadow-lg backdrop-blur-md transition-opacity duration-150"
          style={{
            left: `${Math.min(Math.max(12, hoverTip.x + 14), window.innerWidth - 230)}px`,
            top: `${Math.max(12, hoverTip.y - 34)}px`,
          }}
        >
          {hoverTip.text}
        </div>
      )}

      {/* Centered "Use Monitor" button when zoomed into a monitor */}
      {status === 'ready' && activeMonitor !== 'none' && !desktopOpen && (
        <div className="absolute bottom-28 sm:bottom-14 left-1/2 -translate-x-1/2 z-40">
          <button
            type="button"
            onClick={() => {
              focusMonitorRef.current?.(activeMonitor, true);
              setDesktopOpen(true);
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-mono font-bold bg-[#5C3B88] hover:bg-[#492D70] dark:bg-[#B89CF8] dark:hover:bg-[#CEB8FC] text-white dark:text-[#171124] shadow-xl transition-all hover:scale-[1.03] active:scale-[0.98]"
          >
            <span>
              {activeMonitor === 'white' ? 'Use White Monitor' : 'Use Dark Monitor'}
            </span>
            <span>↗</span>
          </button>
        </div>
      )}

      {/* Real ingrained on-monitor interactive screen */}
      <RetroDesktopOverlay
        open={desktopOpen}
        variant={activeMonitor === 'dark' ? 'dark' : 'white'}
        screenRect={screenRect}
        onClose={() => {
          resetViewRef.current?.();
        }}
      />

      {status === 'loading' && (
        <div className="absolute inset-0 z-40 flex flex-col items-center justify-center gap-3 bg-[#F7E9E4]/95 dark:bg-[#211B32]/95 backdrop-blur-sm text-[#584268] dark:text-[#E7B4D0] font-mono text-xs p-6 text-center">
          <div className="w-10 h-10 rounded-full border-2 border-[#D8C7FC] border-t-[#7D58C9] animate-spin" />
          <p className="font-semibold">
            Loading My Desk{progress > 0 ? ` · ${progress}%` : '...'}
          </p>
          <div className="w-48 h-1.5 rounded-full bg-[#E3D6FA] dark:bg-[#2F2445] overflow-hidden">
            <div
              className="h-full bg-[#7D58C9] dark:bg-[#B89CF8] transition-all duration-150"
              style={{ width: `${Math.max(progress, 8)}%` }}
            />
          </div>
        </div>
      )}

      {status === 'error' && (
        <div className="absolute inset-0 z-40 flex flex-col items-center justify-center gap-2 p-6 text-center font-mono text-xs text-[#675782] dark:text-[#A99BC8]">
          <p className="font-semibold">{errorMsg || '3D preview unavailable in this browser.'}</p>
        </div>
      )}

      {status === 'ready' && !desktopOpen && (
        <div className="absolute bottom-20 sm:bottom-4 left-4 right-4 sm:left-5 sm:right-5 z-40 flex items-center justify-center sm:justify-between gap-2 pointer-events-none">
          <span className="hidden sm:inline text-[11px] font-mono text-[#6C588C]/85 dark:text-[#B9A7D6]/85">
            Click a monitor to explore projects · Click drawers to open · Drag to orbit
          </span>
          <button
            type="button"
            onClick={() => resetViewRef.current?.()}
            className="pointer-events-auto text-[11px] font-mono font-semibold text-[#5C3B88] dark:text-[#C4B5FD] px-3 py-1 rounded-full bg-[#F7E9E4]/80 dark:bg-[#211B32]/80 sm:bg-transparent sm:dark:bg-transparent sm:p-0 border border-[#DDB7CE]/70 dark:border-[#584268]/70 sm:border-0 backdrop-blur-sm sm:backdrop-blur-none hover:underline"
          >
            Reset View
          </button>
        </div>
      )}
    </div>
  );
}
