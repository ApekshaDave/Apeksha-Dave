'use client';

import { useEffect, useRef, useState } from 'react';

const PLAYLIST_ID = '0ZAgUcCmenmxpML31CvynF';
const PLAYLIST_URI = `spotify:playlist:${PLAYLIST_ID}`;
const EMBED_URL = `https://open.spotify.com/embed/playlist/${PLAYLIST_ID}?utm_source=generator&theme=0`;
const POS_STORAGE_KEY = 'vinyl_player_pos';

interface SpotifyPlaybackUpdateEvent {
  data?: {
    isPaused?: boolean;
    isBuffering?: boolean;
  };
}

interface SpotifyEmbedController {
  addListener: (
    event: string,
    callback: (event: SpotifyPlaybackUpdateEvent) => void
  ) => void;
  play?: () => void;
  pause?: () => void;
  togglePlay?: () => void;
  destroy?: () => void;
}

interface SpotifyIFrameAPI {
  createController: (
    element: HTMLElement,
    options: { uri: string; width: string | number; height: number; theme?: number },
    callback: (controller: SpotifyEmbedController) => void
  ) => void;
}

declare global {
  interface Window {
    onSpotifyIframeApiReady?: (IFrameAPI: SpotifyIFrameAPI) => void;
    __spotifyIFrameAPI?: SpotifyIFrameAPI;
  }
}

function VinylDisc({
  sizeClass,
  spinning,
}: {
  sizeClass: string;
  spinning: boolean;
}) {
  return (
    <div
      className={`relative rounded-full flex items-center justify-center flex-shrink-0 border-[2px] border-[#342747]/90 shadow-[0_8px_18px_rgba(33,27,50,0.45),inset_0_1px_2px_rgba(255,255,255,0.28)] ${sizeClass}`}
      style={{
        background:
          'repeating-radial-gradient(circle at center, #14101D 0px, #14101D 2px, #2B213C 3px, #14101D 4px)',
        animation: 'vinylSpin 2.6s linear infinite',
        animationPlayState: spinning ? 'running' : 'paused',
      }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-full pointer-events-none"
        style={{
          background:
            'conic-gradient(from 0deg, transparent 0deg, rgba(255,255,255,0.34) 26deg, transparent 62deg, transparent 155deg, rgba(244,182,212,0.48) 195deg, transparent 235deg)',
        }}
      />
      <span
        aria-hidden="true"
        className="absolute top-[14%] left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#F5B8D8] shadow-[0_0_8px_rgba(245,184,216,0.95)]"
      />
      <div
        className="relative w-[42%] h-[42%] rounded-full border border-white/85 flex items-center justify-center shadow-[inset_0_1px_3px_rgba(255,255,255,0.75),0_1px_3px_rgba(0,0,0,0.35)] overflow-hidden"
        style={{
          background:
            'conic-gradient(from 0deg, #FBEAF2 0deg 180deg, #CDBBD9 180deg 360deg)',
        }}
      >
        <span
          aria-hidden="true"
          className="absolute top-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#584268]"
        />
        <div className="relative z-10 w-2.5 h-2.5 rounded-full bg-gradient-to-br from-white via-[#E7B4D0] to-[#342747] shadow-[0_1px_2px_rgba(0,0,0,0.45)]" />
      </div>
    </div>
  );
}

const ARM_PARKED_ANGLE = -82;
const ARM_PLAY_ANGLE = -22;

export function SpotifyMiniPlayer() {
  const [boxOpen, setBoxOpen] = useState(false);
  const [playlistOpen, setPlaylistOpen] = useState(false);
  const [armAngle, setArmAngle] = useState(ARM_PARKED_ANGLE);
  const [isDraggingArm, setIsDraggingArm] = useState(false);
  const [pos, setPos] = useState<{ left: number; top: number } | null>(null);
  const [isDraggingBox, setIsDraggingBox] = useState(false);
  const [apiReady, setApiReady] = useState(false);
  const [apiFailed, setApiFailed] = useState(false);

  const containerRef = useRef<HTMLElement>(null);
  const embedMountRef = useRef<HTMLDivElement>(null);
  const controllerRef = useRef<SpotifyEmbedController | null>(null);
  const pendingPlayRef = useRef(false);
  const armDragStartRef = useRef<{ x: number; startAngle: number } | null>(null);
  const boxDragRef = useRef<{
    startX: number;
    startY: number;
    origLeft: number;
    origTop: number;
    moved: boolean;
  } | null>(null);
  const suppressNextClickRef = useRef(false);

  const shouldSpin = armAngle >= -54;

  // Eagerly preload Spotify's Embed IFrame API script so play/pause works when dropping the tonearm
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.__spotifyIFrameAPI) {
      setApiReady(true);
      return;
    }
    const prevCallback = window.onSpotifyIframeApiReady;
    window.onSpotifyIframeApiReady = (IFrameAPI) => {
      window.__spotifyIFrameAPI = IFrameAPI;
      prevCallback?.(IFrameAPI);
      setApiReady(true);
    };
    const existing = document.querySelector(
      'script[src="https://open.spotify.com/embed/iframe-api/v1"]'
    );
    if (!existing) {
      const script = document.createElement('script');
      script.src = 'https://open.spotify.com/embed/iframe-api/v1';
      script.async = true;
      script.onerror = () => setApiFailed(true);
      document.body.appendChild(script);
    }
  }, []);

  // Initialize Spotify controller inside the glass box once playlist is opened
  useEffect(() => {
    if (!playlistOpen || !apiReady || apiFailed || controllerRef.current) return;
    const IFrameAPI = window.__spotifyIFrameAPI;
    if (!IFrameAPI || !embedMountRef.current) return;

    let cancelled = false;
    try {
      IFrameAPI.createController(
        embedMountRef.current,
        {
          uri: PLAYLIST_URI,
          width: '100%',
          height: 152,
          theme: 0,
        },
        (controller) => {
          if (cancelled) {
            controller.destroy?.();
            return;
          }
          controllerRef.current = controller;
          controller.addListener('playback_update', (e) => {
            const paused = e?.data?.isPaused;
            if (typeof paused === 'boolean') {
              setArmAngle(!paused ? ARM_PLAY_ANGLE : ARM_PARKED_ANGLE);
            } else if (e?.data?.isBuffering) {
              setArmAngle(ARM_PLAY_ANGLE);
            }
          });
          if (pendingPlayRef.current) {
            pendingPlayRef.current = false;
            controller.play?.();
          }
        }
      );
    } catch {
      if (!cancelled) setApiFailed(true);
    }

    return () => {
      cancelled = true;
    };
  }, [playlistOpen, apiReady, apiFailed]);

  // Restore saved position from localStorage (clamped safely inside viewport)
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(POS_STORAGE_KEY);
      if (!saved) return;
      const parsed = JSON.parse(saved) as { left?: number; top?: number };
      if (typeof parsed.left === 'number' && typeof parsed.top === 'number') {
        const clampedLeft = Math.max(8, Math.min(window.innerWidth - 120, parsed.left));
        const clampedTop = Math.max(8, Math.min(window.innerHeight - 100, parsed.top));
        setPos({ left: clampedLeft, top: clampedTop });
      }
    } catch {
      // ignore invalid storage
    }
  }, []);

  const clampPosition = (left: number, top: number) => {
    const el = containerRef.current;
    const w = el?.offsetWidth || 120;
    const h = el?.offsetHeight || 100;
    return {
      left: Math.max(6, Math.min(window.innerWidth - w - 6, left)),
      top: Math.max(6, Math.min(window.innerHeight - h - 6, top)),
    };
  };

  // Drag the whole 3D glass vinyl player anywhere on screen
  const onBoxPointerDown = (e: React.PointerEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest('iframe') || target.closest('[data-no-box-drag="true"]')) {
      return;
    }
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    boxDragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origLeft: rect.left,
      origTop: rect.top,
      moved: false,
    };
    suppressNextClickRef.current = false;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    setIsDraggingBox(true);
  };

  const onBoxPointerMove = (e: React.PointerEvent) => {
    const d = boxDragRef.current;
    if (!d) return;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    if (Math.hypot(dx, dy) > 6) {
      d.moved = true;
      suppressNextClickRef.current = true;
    }
    if (d.moved) {
      setPos(clampPosition(d.origLeft + dx, d.origTop + dy));
    }
  };

  const onBoxPointerUp = () => {
    const d = boxDragRef.current;
    boxDragRef.current = null;
    setIsDraggingBox(false);
    if (d?.moved && pos) {
      try {
        window.localStorage.setItem(POS_STORAGE_KEY, JSON.stringify(pos));
      } catch {
        // ignore storage quota errors
      }
    }
  };

  const handleOpenBoxClick = () => {
    if (suppressNextClickRef.current) {
      suppressNextClickRef.current = false;
      return;
    }
    setBoxOpen(true);
  };

  const handleCloseBoxClick = () => {
    if (suppressNextClickRef.current) {
      suppressNextClickRef.current = false;
      return;
    }
    setPlaylistOpen(false);
    setBoxOpen(false);
  };

  const handleVinylCircleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (suppressNextClickRef.current) {
      suppressNextClickRef.current = false;
      return;
    }
    setPlaylistOpen((prev) => {
      const opening = !prev;
      if (opening) {
        setArmAngle(ARM_PLAY_ANGLE);
        if (controllerRef.current?.play) {
          controllerRef.current.play();
        } else {
          pendingPlayRef.current = true;
        }
      }
      return opening;
    });
  };

  // Draggable long tonearm handlers
  const onArmPointerDown = (e: React.PointerEvent) => {
    e.stopPropagation();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    setIsDraggingArm(true);
    armDragStartRef.current = { x: e.clientX, startAngle: armAngle };
  };

  const onArmPointerMove = (e: React.PointerEvent) => {
    if (!isDraggingArm || !armDragStartRef.current) return;
    e.stopPropagation();
    const dx = armDragStartRef.current.x - e.clientX;
    const nextAngle = Math.max(
      ARM_PARKED_ANGLE,
      Math.min(-24, armDragStartRef.current.startAngle + dx * 0.85)
    );
    setArmAngle(nextAngle);
  };

  const onArmPointerUp = (e: React.PointerEvent) => {
    if (!isDraggingArm) return;
    e.stopPropagation();
    setIsDraggingArm(false);
    armDragStartRef.current = null;

    const placedOnVinyl = armAngle >= -54;
    if (placedOnVinyl) {
      setArmAngle(ARM_PLAY_ANGLE);
      setPlaylistOpen(true);
      if (controllerRef.current?.play) {
        controllerRef.current.play();
      } else if (controllerRef.current?.togglePlay) {
        controllerRef.current.togglePlay();
      } else {
        pendingPlayRef.current = true;
      }
    } else {
      setArmAngle(ARM_PARKED_ANGLE);
      pendingPlayRef.current = false;
      controllerRef.current?.pause?.();
    }
  };

  const positionStyle = pos
    ? { left: `${pos.left}px`, top: `${pos.top}px` }
    : undefined;

  // Dynamic 3D tilt based on screen position:
  // left -> tilts left (-deg), center -> straight (0deg), right -> tilts right (+deg)
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const approxW = boxOpen ? (vw < 640 ? 228 : 276) : vw < 640 ? 102 : 116;
  const centerX = pos ? pos.left + approxW / 2 : 20 + approxW / 2;
  const normX = Math.max(-1, Math.min(1, (centerX / Math.max(vw, 1)) * 2 - 1));
  const closedTiltY = normX * 16;
  const openTiltY = normX * 12;
  const showLeftWall = normX > 0.18;
  const showRightWall = normX < -0.18;

  return (
    <aside
      ref={containerRef}
      aria-label="Movable 3D transparent pink glass Spotify record player"
      style={positionStyle}
      className={`fixed z-50 flex flex-col items-start touch-none ${
        pos ? '' : 'bottom-3 left-3 sm:bottom-5 sm:left-5'
      } ${isDraggingBox ? 'cursor-grabbing' : ''}`}
    >
      <div style={{ perspective: '900px' }} className="relative pt-2">
        {!boxOpen ? (
          /* CLOSED 3D TRANSPARENT PINK GLASS BOX (draggable & clickable) */
          <button
            type="button"
            onPointerDown={onBoxPointerDown}
            onPointerMove={onBoxPointerMove}
            onPointerUp={onBoxPointerUp}
            onPointerCancel={onBoxPointerUp}
            onClick={handleOpenBoxClick}
            aria-expanded={false}
            aria-label="Open 3D glass vinyl box"
            title="Click to open · Drag to move anywhere"
            className="group relative block cursor-grab active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7B4D0] rounded-2xl"
            style={{
              transformStyle: 'preserve-3d',
              transform: `rotateX(14deg) rotateY(${closedTiltY.toFixed(1)}deg)`,
              transition: isDraggingBox
                ? 'transform 120ms linear'
                : 'transform 340ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {/* Soft pink glass floor shadow */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-3 inset-x-1 h-5 rounded-full bg-[#E79EC4]/50 dark:bg-black/55 blur-md"
            />
            {/* Dynamic 3D glass side wall flips smoothly based on screen side */}
            {showRightWall && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1 -right-2.5 w-2.5 h-[78px] sm:h-[88px] rounded-r-lg bg-[#E9A9C8]/30 dark:bg-[#E7B4D0]/12 border border-l-0 border-white/60 dark:border-[#F4C4DE]/35 backdrop-blur-md"
                style={{ transform: 'skewY(-32deg)', transformOrigin: 'left top' }}
              />
            )}
            {showLeftWall && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1 -left-2.5 w-2.5 h-[78px] sm:h-[88px] rounded-l-lg bg-[#E9A9C8]/30 dark:bg-[#E7B4D0]/12 border border-r-0 border-white/60 dark:border-[#F4C4DE]/35 backdrop-blur-md"
                style={{ transform: 'skewY(32deg)', transformOrigin: 'right top' }}
              />
            )}
            {/* Top glass lid */}
            <div className="relative w-[102px] h-[64px] sm:w-[116px] sm:h-[74px] rounded-t-2xl rounded-b-sm bg-[#F8C8DC]/30 dark:bg-[#E7B4D0]/14 backdrop-blur-xl border-2 border-white/75 dark:border-[#F4C4DE]/45 shadow-[inset_0_2px_8px_rgba(255,255,255,0.82),0_10px_28px_rgba(219,144,185,0.34)] flex flex-col items-center justify-center overflow-hidden group-hover:-translate-y-0.5 transition-transform">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(125deg, rgba(255,255,255,0.62) 0%, rgba(255,255,255,0.16) 30%, transparent 55%)',
                }}
              />
              <span className="relative text-sm sm:text-base font-bold text-[#4A2E66] dark:text-[#FBEAF2] leading-none">
                {shouldSpin ? '♫' : '♪'}
              </span>
              <span className="relative text-[9px] sm:text-[9.5px] font-mono font-bold text-[#584268] dark:text-[#F7D3E6] mt-0.5 tracking-wide">
                {shouldSpin ? 'PLAYING' : 'VINYL BOX'}
              </span>
            </div>
            {/* Front 3D thick glass lip */}
            <div className="relative w-[102px] sm:w-[116px] h-[20px] rounded-b-2xl bg-[#E9A9C8]/40 dark:bg-[#C689AE]/20 backdrop-blur-xl border-x-2 border-b-2 border-white/65 dark:border-[#F4C4DE]/40 shadow-[0_10px_20px_rgba(88,66,104,0.24)] flex items-center justify-center gap-2.5">
              <span aria-hidden="true" className="w-2.5 h-2 rounded-sm bg-white/80 dark:bg-[#F7D3E6]/75 shadow-sm" />
              <span aria-hidden="true" className="w-7 h-1.5 rounded-full bg-white/70 dark:bg-[#E7B4D0]/65 shadow-inner" />
              <span aria-hidden="true" className="w-2.5 h-2 rounded-sm bg-white/80 dark:bg-[#F7D3E6]/75 shadow-sm" />
            </div>
          </button>
        ) : (
          /* OPEN 3D TRANSPARENT PINK GLASS TURNTABLE (draggable anywhere, click box to close) */
          <div
            role="button"
            tabIndex={0}
            aria-label="Close glass record player box"
            title="Drag anywhere to move · Click box to close · Click vinyl for playlist"
            onPointerDown={onBoxPointerDown}
            onPointerMove={onBoxPointerMove}
            onPointerUp={onBoxPointerUp}
            onPointerCancel={onBoxPointerUp}
            onClick={handleCloseBoxClick}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleCloseBoxClick();
              }
            }}
            className={`relative ${isDraggingBox ? 'cursor-grabbing' : 'cursor-grab'}`}
            style={{
              transformStyle: 'preserve-3d',
              transform: `rotateX(11deg) rotateY(${openTiltY.toFixed(1)}deg)`,
              transition: isDraggingBox
                ? 'transform 120ms linear'
                : 'transform 360ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {/* Deep floor shadow under floating glass box */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-4 inset-x-2 h-6 rounded-full bg-[#DF8DB9]/45 dark:bg-black/60 blur-lg"
            />
            {/* Dynamic 3D glass thickness wall flips smoothly based on screen side */}
            {showRightWall && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-2 -right-3 w-3 bottom-1 rounded-r-xl bg-[#E9A9C8]/28 dark:bg-[#E7B4D0]/12 border border-l-0 border-white/60 dark:border-[#F4C4DE]/35 backdrop-blur-md shadow-inner"
                style={{ transform: 'skewY(-22deg)', transformOrigin: 'left top' }}
              />
            )}
            {showLeftWall && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-2 -left-3 w-3 bottom-1 rounded-l-xl bg-[#E9A9C8]/28 dark:bg-[#E7B4D0]/12 border border-r-0 border-white/60 dark:border-[#F4C4DE]/35 backdrop-blur-md shadow-inner"
                style={{ transform: 'skewY(22deg)', transformOrigin: 'right top' }}
              />
            )}

            {/* Main Frosted Pink Glass Enclosure */}
            <div className="relative w-[228px] sm:w-[276px] rounded-2xl overflow-visible bg-[#F9D0E2]/30 dark:bg-[#E7B4D0]/12 backdrop-blur-xl border-2 border-white/75 dark:border-[#F4C4DE]/45 shadow-[0_16px_40px_rgba(199,119,165,0.36),inset_0_2px_6px_rgba(255,255,255,0.82)]">
              {/* Diagonal glossy glass specular shine */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 rounded-2xl"
                style={{
                  background:
                    'linear-gradient(130deg, rgba(255,255,255,0.52) 0%, rgba(255,255,255,0.12) 28%, transparent 52%)',
                }}
              />

              {/* Spotify Playlist pops UPWARD right above the top bar so the vinyl NEVER shifts position */}
              {playlistOpen && (
                <div
                  data-no-box-drag="true"
                  onClick={(e) => e.stopPropagation()}
                  className="absolute bottom-full left-[-2px] right-[-2px] p-2 rounded-t-2xl bg-[#F9D0E2]/35 dark:bg-[#E7B4D0]/16 backdrop-blur-xl border-2 border-b-0 border-white/75 dark:border-[#F4C4DE]/45 shadow-[0_-10px_28px_rgba(199,119,165,0.28)]"
                >
                  {apiReady && !apiFailed ? (
                    <div ref={embedMountRef} className="w-full min-h-[152px] rounded-xl overflow-hidden bg-[#121212] shadow-md" />
                  ) : (
                    <iframe
                      title="Apeksha's Spotify Playlist"
                      src={EMBED_URL}
                      width="100%"
                      height="152"
                      frameBorder="0"
                      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                      loading="eager"
                      className="block w-full rounded-xl bg-[#121212] shadow-md"
                    />
                  )}
                </div>
              )}

              {/* TOP GLASS BAR */}
              <div
                className={`relative z-10 border-b border-white/60 dark:border-[#F4C4DE]/25 bg-white/25 dark:bg-[#211B32]/30 ${
                  playlistOpen ? '' : 'rounded-t-[14px]'
                }`}
              >
                <div className="px-3 py-1.5 flex items-center justify-between gap-2">
                  <span className="text-[9.5px] font-mono font-bold text-[#4A2E66] dark:text-[#FBEAF2] tracking-wider truncate">
                    {shouldSpin ? '● SPINNING' : 'DRAG BOX · CLICK VINYL ♡'}
                  </span>
                  <span className="text-[9px] font-mono font-semibold text-[#584268] dark:text-[#F7D3E6] flex-shrink-0">
                    × Close
                  </span>
                </div>
              </div>

              {/* TURNTABLE DECK INSIDE THE 3D GLASS BOX */}
              <div className="relative z-10 px-3 py-3 flex items-center justify-center gap-2.5">
                <div className="relative z-20 p-1.5 rounded-full bg-white/35 dark:bg-[#211B32]/40 backdrop-blur-md shadow-[inset_0_2px_6px_rgba(88,66,104,0.22)]">
                  <button
                    type="button"
                    data-no-box-drag="true"
                    onClick={handleVinylCircleClick}
                    aria-expanded={playlistOpen}
                    aria-label={playlistOpen ? 'Hide Spotify playlist' : 'Open Spotify playlist'}
                    title="Click vinyl to toggle playlist"
                    className="relative flex items-center justify-center rounded-full cursor-pointer hover:scale-[1.03] active:scale-95 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7B4D0]"
                  >
                    <VinylDisc sizeClass="w-24 h-24 sm:w-28 sm:h-28" spinning={shouldSpin} />
                  </button>
                </div>

                {/* Long Draggable 3D Tonearm tucked right beside the vinyl */}
                <div className="relative z-40 -ml-1 flex flex-col items-center justify-between self-stretch py-1">
                  <div
                    data-no-box-drag="true"
                    onClick={(e) => e.stopPropagation()}
                    className="relative w-7 h-7 rounded-full bg-gradient-to-br from-white via-[#F5C6DD] to-[#A477A8] dark:from-[#F2D5E6] dark:via-[#9E72A6] dark:to-[#342747] border border-white/80 shadow-[0_3px_6px_rgba(0,0,0,0.3)] flex items-center justify-center"
                  >
                    <div className="w-2.5 h-2.5 rounded-full bg-[#584268] dark:bg-[#211B32]" />
                    <div
                      role="slider"
                      data-no-box-drag="true"
                      aria-label="Draggable tonearm — pull left onto vinyl to spin and play"
                      aria-valuemin={ARM_PARKED_ANGLE}
                      aria-valuemax={-18}
                      aria-valuenow={Math.round(armAngle)}
                      title="Drag onto vinyl to play!"
                      onPointerDown={onArmPointerDown}
                      onPointerMove={onArmPointerMove}
                      onPointerUp={onArmPointerUp}
                      onPointerCancel={onArmPointerUp}
                      className={`absolute top-1/2 right-1/2 z-40 w-[54px] sm:w-[62px] h-2 origin-right rounded-full bg-gradient-to-b from-white via-[#F2C7DC] to-[#8C5E87] dark:from-[#FCECF4] dark:via-[#D59FC2] dark:to-[#4A3155] shadow-[0_3px_6px_rgba(0,0,0,0.35)] touch-none ${
                        isDraggingArm
                          ? 'cursor-grabbing'
                          : 'cursor-grab transition-transform duration-300 ease-out'
                      }`}
                      style={{
                        transform: `translateY(-50%) rotate(${armAngle}deg)`,
                      }}
                    >
                      <span className="absolute -left-1.5 -top-1.5 w-4 h-5 rounded-sm bg-gradient-to-b from-[#4A3562] to-[#1A1328] dark:from-[#FBEAF2] dark:to-[#CDBBD9] border border-white/80 shadow-md flex items-center justify-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#F5B8D8] dark:bg-[#584268]" />
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col items-center gap-1">
                    <span className="w-4 h-4 rounded-full bg-white/60 dark:bg-[#342747]/70 border border-white/85 shadow-sm flex items-center justify-center text-[7px] font-mono font-bold text-[#3F2466] dark:text-[#FBEAF2]">
                      33
                    </span>
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        shouldSpin
                          ? 'bg-[#EC6BA8] shadow-[0_0_8px_rgba(236,107,168,0.95)] animate-pulse'
                          : 'bg-[#C4A1B5] dark:bg-[#6E5377]'
                      }`}
                    />
                  </div>
                </div>
              </div>

              {/* Translucent Pink Glass Front Chassis Edge */}
              <div className="relative z-10 h-[18px] rounded-b-[14px] bg-[#E9A9C8]/40 dark:bg-[#C689AE]/20 border-t border-white/60 dark:border-[#F4C4DE]/30 px-3 flex items-center justify-between">
                <div className="flex items-center gap-1 opacity-80">
                  <span className="w-1 h-1 rounded-full bg-[#584268] dark:bg-[#F7D3E6]" />
                  <span className="w-1 h-1 rounded-full bg-[#584268] dark:bg-[#F7D3E6]" />
                  <span className="w-1 h-1 rounded-full bg-[#584268] dark:bg-[#F7D3E6]" />
                  <span className="w-1 h-1 rounded-full bg-[#584268] dark:bg-[#F7D3E6]" />
                </div>
                <span aria-hidden="true" className="w-5 h-1 rounded-full bg-white/80 dark:bg-[#F7D3E6]/70" />
                <span aria-hidden="true" className="w-2.5 h-2.5 rounded-full bg-white/75 dark:bg-[#F7D3E6]/65 border border-[#A477A8]/40" />
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
