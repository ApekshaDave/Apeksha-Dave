'use client';

import { useEffect, useRef, useState } from 'react';

const PLAYLIST_URI = 'spotify:playlist:0ZAgUcCmenmxpML31CvynF';
const EMBED_FALLBACK_URL =
  'https://open.spotify.com/embed/playlist/0ZAgUcCmenmxpML31CvynF?utm_source=generator&theme=0';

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

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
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
      className={`relative rounded-full flex items-center justify-center flex-shrink-0 shadow-[0_8px_22px_rgba(33,27,50,0.42)] border-2 border-[#342747]/90 ${sizeClass}`}
      style={{
        background:
          'repeating-radial-gradient(circle at center, #14101D 0px, #14101D 2px, #2A203B 3px, #14101D 4px)',
        animation: 'vinylSpin 6.5s linear infinite',
        animationPlayState: spinning ? 'running' : 'paused',
      }}
    >
      {/* Glossy vinyl reflection */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-full pointer-events-none"
        style={{
          background:
            'conic-gradient(from 35deg, transparent 0deg, rgba(255,255,255,0.18) 32deg, transparent 68deg, transparent 180deg, rgba(231,180,208,0.22) 215deg, transparent 255deg)',
        }}
      />
      {/* Pastel center label */}
      <div className="relative w-[36%] h-[36%] rounded-full bg-gradient-to-br from-[#EBC5C5] via-[#DDB7CE] to-[#CDBBD9] border border-white/60 flex items-center justify-center shadow-inner">
        <div className="w-2.5 h-2.5 rounded-full bg-[#211B32] border border-white/60" />
      </div>
    </div>
  );
}

export function SpotifyMiniPlayer() {
  const [open, setOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [apiFailed, setApiFailed] = useState(false);

  const embedMountRef = useRef<HTMLDivElement>(null);
  const controllerRef = useRef<SpotifyEmbedController | null>(null);

  // Preload Spotify's Embed IFrame API eagerly on mount
  useEffect(() => {
    if (typeof window === 'undefined' || window.__spotifyIFrameAPI) return;
    const prevCallback = window.onSpotifyIframeApiReady;
    window.onSpotifyIframeApiReady = (IFrameAPI) => {
      window.__spotifyIFrameAPI = IFrameAPI;
      prevCallback?.(IFrameAPI);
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

  // Create controller once popup is first opened
  useEffect(() => {
    if (!hasOpened || controllerRef.current || apiFailed) return;

    let cancelled = false;
    let pollId: number | null = null;

    const initController = (IFrameAPI: SpotifyIFrameAPI) => {
      if (cancelled || !embedMountRef.current || controllerRef.current) return;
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
                setIsPlaying(!paused);
              } else if (e?.data?.isBuffering) {
                setIsPlaying(true);
              }
            });
          }
        );
      } catch {
        if (!cancelled) setApiFailed(true);
      }
    };

    if (window.__spotifyIFrameAPI) {
      initController(window.__spotifyIFrameAPI);
    } else {
      pollId = window.setInterval(() => {
        if (window.__spotifyIFrameAPI) {
          if (pollId !== null) window.clearInterval(pollId);
          initController(window.__spotifyIFrameAPI);
        }
      }, 150);
    }

    const fallbackTimer = window.setTimeout(() => {
      if (cancelled || controllerRef.current) return;
      const hasIframe = embedMountRef.current?.querySelector('iframe');
      if (!hasIframe) {
        setApiFailed(true);
      }
    }, 6000);

    return () => {
      cancelled = true;
      if (pollId !== null) window.clearInterval(pollId);
      window.clearTimeout(fallbackTimer);
    };
  }, [hasOpened, apiFailed]);

  const handleVinylClick = () => {
    if (!hasOpened) {
      setHasOpened(true);
      setOpen(true);
      return;
    }
    setOpen((prev) => !prev);
  };

  const handleTogglePlay = () => {
    if (controllerRef.current?.togglePlay) {
      controllerRef.current.togglePlay();
    }
  };

  return (
    <aside
      aria-label="Spotify vinyl playlist player"
      className="fixed bottom-3 left-3 sm:bottom-4 sm:left-4 z-40 flex flex-col items-start gap-2.5"
    >
      {/* Compact Spotify Popup (stays mounted after first open so music keeps playing) */}
      {hasOpened && (
        <div
          className={`w-[min(272px,calc(100vw-1.5rem))] rounded-2xl overflow-hidden border border-[#DDB7CE] dark:border-[#584268] bg-[#F7E9E4]/95 dark:bg-[#211B32]/95 shadow-2xl backdrop-blur-md transition-all duration-200 ${
            open ? 'block opacity-100 translate-y-0' : 'hidden'
          }`}
        >
          {/* Compact header with tiny vinyl play/pause button */}
          <div className="px-3 py-1.5 flex items-center justify-between gap-2 border-b border-[#E7D3CE] dark:border-[#342747]">
            <button
              type="button"
              onClick={handleTogglePlay}
              disabled={!controllerRef.current}
              title={isPlaying ? 'Pause song' : 'Play song'}
              className="flex items-center gap-2 min-w-0 text-left disabled:cursor-default"
            >
              <VinylDisc sizeClass="w-6 h-6" spinning={isPlaying} />
              <span className="text-[11px] font-bold text-[#3F2466] dark:text-[#F7E9E4] truncate">
                {isPlaying ? 'Playing ♡' : "Apeksha's Vinyl"}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Minimize vinyl player"
              className="p-1 rounded-full text-[#584268] dark:text-[#E7B4D0] hover:bg-white/60 dark:hover:bg-[#342747] transition-colors"
            >
              <CloseIcon className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Compact Spotify Embed */}
          <div className="w-full bg-[#121212]">
            {apiFailed ? (
              <iframe
                title="Apeksha's Spotify Playlist"
                src={EMBED_FALLBACK_URL}
                width="100%"
                height="152"
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                className="block w-full bg-[#121212]"
              />
            ) : (
              <div ref={embedMountRef} className="w-full min-h-[152px]" />
            )}
          </div>
        </div>
      )}

      {/* Big Vinyl Record Button (spins ONLY while Spotify is playing) */}
      <button
        type="button"
        onClick={handleVinylClick}
        aria-expanded={open}
        aria-label={open ? 'Hide vinyl playlist' : 'Open vinyl playlist'}
        className="group relative flex items-center justify-center w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-[#F7E9E4]/95 dark:bg-[#211B32]/95 border-2 border-[#DDB7CE] dark:border-[#584268] shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all"
      >
        <VinylDisc sizeClass="w-11 h-11 sm:w-16 sm:h-16" spinning={isPlaying} />
        {/* Tonearm pivots onto record ONLY when playing */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1.5 right-1 sm:top-2 sm:right-1.5 w-4 sm:w-6 h-[3px] sm:h-[3.5px] origin-right rounded-full bg-[#A477A8] dark:bg-[#E7B4D0] shadow-sm transition-transform duration-500"
          style={{
            transform: isPlaying ? 'rotate(-36deg)' : 'rotate(-72deg)',
          }}
        />
      </button>
    </aside>
  );
}
