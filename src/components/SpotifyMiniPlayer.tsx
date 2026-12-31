"use client";

import { useEffect, useRef, useState } from "react";

export interface MiniTrack {
  id: string;
  title: string;
  artist: string;
  coverUrl: string;
  previewUrl: string;
  spotifyUrl: string;
  /** Cor pastel inspirada na capa (estilo Material You / Android 14) */
  pillBg: string;
  pillFg: string;
}

const TRACKS: MiniTrack[] = [
  {
    id: "7GExyvf4Ncz6e8laS6vkA6",
    title: "Cita",
    artist: "Diabi",
    coverUrl:
      "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e024cb58ded56570253eb9ac36d",
    previewUrl:
      "https://p.scdn.co/mp3-preview/ad69aff16281228849825c2a168a976eb98756d1",
    spotifyUrl: "https://open.spotify.com/track/7GExyvf4Ncz6e8laS6vkA6",
    pillBg: "#dce9f8",
    pillFg: "#101826",
  },
  {
    id: "6bD8pND99RVeG7Z5wOFvAX",
    title: "Me Gustas Tu - Slowed and Reverb Version",
    artist: "Manu Chao",
    coverUrl:
      "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02352eed7620c91740b0d164b4",
    previewUrl:
      "https://p.scdn.co/mp3-preview/7bf7faf2fd0315fdbb57f69caa8dfbeee897ae84",
    spotifyUrl: "https://open.spotify.com/track/6bD8pND99RVeG7Z5wOFvAX",
    pillBg: "#f6e1c5",
    pillFg: "#1f150c",
  },
  {
    id: "3kqUeziNxaY5aLwlV9xfBX",
    title: "Mikas",
    artist: "Maze Mellow",
    coverUrl:
      "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e022993c5043731b79dae2d3c7f",
    previewUrl:
      "https://p.scdn.co/mp3-preview/b3b6ad66366dfe4ee0e4695d18c80ed9b7f7110f",
    spotifyUrl: "https://open.spotify.com/track/3kqUeziNxaY5aLwlV9xfBX",
    pillBg: "#e3d8f8",
    pillFg: "#181026",
  },
  {
    id: "2AH6UHXwk8strbUsoe0947",
    title: "Kongo",
    artist: "Kolinga",
    coverUrl:
      "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e021f807004d6d7028d81474439",
    previewUrl:
      "https://p.scdn.co/mp3-preview/8d20804dbd3db031af3e3889db55ef1cf0bbc6fd",
    spotifyUrl: "https://open.spotify.com/track/2AH6UHXwk8strbUsoe0947",
    pillBg: "#f5d7d0",
    pillFg: "#24110d",
  },
  {
    id: "7pxyrmw6xrmjRCxMSgGhLK",
    title: "Asibe Happy",
    artist: "Trinix Remix, Onset Music Group",
    coverUrl:
      "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e021785fb4951b2ca4419a1723e",
    previewUrl:
      "https://p.scdn.co/mp3-preview/5fc8af8029a5a709a4b90deeb0ec761c67f0c6a1",
    spotifyUrl: "https://open.spotify.com/track/7pxyrmw6xrmjRCxMSgGhLK",
    pillBg: "#d6f2e1",
    pillFg: "#0b2014",
  },
];

interface SpotifyMiniPlayerProps {
  variant?: "desktop" | "mobile-disc";
}

export function SpotifyMiniPlayer({
  variant = "desktop",
}: SpotifyMiniPlayerProps) {
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(30);
  const [isMuted, setIsMuted] = useState(false);
  const [loopOne, setLoopOne] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const shouldAutoPlayRef = useRef(false);

  const track = TRACKS[trackIndex] ?? TRACKS[0];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.src = track.previewUrl;
    audio.load();
    setCurrentTime(0);

    if (shouldAutoPlayRef.current) {
      shouldAutoPlayRef.current = false;
      void audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, [track.previewUrl]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = isMuted;
  }, [isMuted]);

  function togglePlay() {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      void audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }

  function stepTrack(delta: number) {
    shouldAutoPlayRef.current = true;
    setTrackIndex((i) => (i + delta + TRACKS.length) % TRACKS.length);
  }

  function handleSeek(e: React.MouseEvent<HTMLDivElement>) {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    audio.currentTime = ratio * duration;
    setCurrentTime(audio.currentTime);
  }

  const progress =
    duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  const audioElement = (
    <audio
      ref={audioRef}
      preload="metadata"
      onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
      onLoadedMetadata={(e) => {
        if (Number.isFinite(e.currentTarget.duration)) {
          setDuration(e.currentTarget.duration);
        }
      }}
      onEnded={() => {
        const audio = audioRef.current;
        if (loopOne && audio) {
          audio.currentTime = 0;
          void audio.play().catch(() => {});
          return;
        }
        shouldAutoPlayRef.current = true;
        setTrackIndex((i) => (i + 1) % TRACKS.length);
      }}
    />
  );

  if (variant === "mobile-disc") {
    return (
      <div className="flex flex-col items-center gap-1.5">
        {audioElement}
        <button
          type="button"
          onClick={togglePlay}
          title={`${track.title} — ${track.artist} (${isPlaying ? "Pausar" : "Tocar"})`}
          aria-label={isPlaying ? `Pausar ${track.title}` : `Tocar ${track.title}`}
          className="relative flex h-10 w-10 items-center justify-center rounded-full p-[2px] transition active:scale-90 cursor-pointer"
          style={{
            boxShadow: isPlaying
              ? "0 0 0 1.5px rgba(29, 185, 84, 0.85), 0 6px 16px rgba(0, 0, 0, 0.65)"
              : "0 0 0 1px rgba(255, 255, 255, 0.25)",
          }}
        >
          {/* Disco de vinil girando com a capa oficial da música */}
          <div
            className="vinyl-spin relative h-full w-full overflow-hidden rounded-full bg-zinc-900"
            style={{
              animationPlayState: isPlaying ? "running" : "paused",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={track.coverUrl}
              alt={track.title}
              className="h-full w-full object-cover"
            />
            {/* Miolo central do disco */}
            <span
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black ring-1 ring-white/50"
            />
          </div>
          {/* Indicador sutil de pausa quando parado */}
          {!isPlaying && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-full bg-black/30 text-[9px] text-white"
            >
              ▶
            </span>
          )}
        </button>

        {/* Trocar faixa rapidamente */}
        <button
          type="button"
          onClick={() => stepTrack(1)}
          aria-label="Próxima música"
          title="Próxima música"
          className="font-tech text-[9px] leading-none text-zinc-400 transition active:scale-90 hover:text-white cursor-pointer"
        >
          {trackIndex + 1}/{TRACKS.length} ⏭
        </button>
      </div>
    );
  }

  return (
    <section
      aria-label="Player Spotify"
      className="relative hidden min-h-[162px] w-full flex-col justify-between overflow-hidden rounded-[26px] p-4 text-white shadow-[0_20px_46px_rgba(0,0,0,0.52)] ring-1 ring-white/15 lg:flex"
    >
      {audioElement}

      {/* Capa full-bleed da música ativa */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        key={track.id}
        src={track.coverUrl}
        alt={`Capa ${track.title}`}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-all duration-500 scale-[1.04]"
      />

      {/* Vinheta suave estilo Android 14 / Material You para legibilidade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,14,22,0.34) 0%, rgba(10,14,22,0.52) 56%, rgba(8,10,16,0.82) 100%)",
        }}
      />

      {/* Linha superior: Logo Spotify + pílula pastel de faixa/dispositivo */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <a
          href={track.spotifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          title="Abrir no Spotify"
          aria-label="Abrir música no Spotify"
          className="flex h-6 w-6 items-center justify-center rounded-full transition hover:scale-110"
          style={{ color: track.pillBg }}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
            <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.58 14.42a.62.62 0 0 1-.86.21c-2.35-1.44-5.31-1.76-8.8-.96a.62.62 0 1 1-.28-1.22c3.81-.87 7.09-.5 9.73 1.11a.62.62 0 0 1 .21.86Zm1.22-2.72a.78.78 0 0 1-1.07.26c-2.69-1.65-6.79-2.13-9.97-1.17a.78.78 0 0 1-.45-1.49c3.63-1.1 8.15-.57 11.23 1.33a.78.78 0 0 1 .26 1.07Zm.11-2.83c-3.23-1.92-8.56-2.1-11.64-1.16a.94.94 0 1 1-.54-1.8c3.54-1.07 9.42-.86 13.13 1.34a.94.94 0 0 1-.95 1.62Z" />
          </svg>
        </a>

        <button
          type="button"
          onClick={() => stepTrack(1)}
          title="Trocar faixa"
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold shadow-sm transition hover:brightness-95 cursor-pointer"
          style={{ background: track.pillBg, color: track.pillFg }}
        >
          <svg
            viewBox="0 0 24 24"
            className="h-3.5 w-3.5 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
          </svg>
          <span>
            Cita à Meia-Luz II · {trackIndex + 1}/{TRACKS.length}
          </span>
        </button>
      </div>

      {/* Linha do meio: Título + Artista à esquerda | Botão Play/Pause squircle à direita */}
      <div className="relative z-10 my-2.5 flex items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="m-0 truncate text-[16px] font-bold leading-snug tracking-tight text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]">
            {track.title}
          </h3>
          <p className="mt-0.5 m-0 truncate text-[12.5px] font-medium text-white/80 drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]">
            {track.artist}
          </p>
        </div>

        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? "Pausar" : "Tocar"}
          className={`flex h-11 w-11 shrink-0 items-center justify-center shadow-[0_8px_22px_rgba(0,0,0,0.35)] transition-all duration-300 hover:scale-105 cursor-pointer ${
            isPlaying ? "rounded-[14px]" : "rounded-full"
          }`}
          style={{ background: track.pillBg, color: track.pillFg }}
        >
          {isPlaying ? (
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
              <path d="M6.5 5h3.5v14H6.5zm7.5 0h3.5v14H14z" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              className="ml-0.5 h-5 w-5"
              fill="currentColor"
            >
              <path d="M8 5.2v13.6L19 12z" />
            </svg>
          )}
        </button>
      </div>

      {/* Linha inferior: Anterior + Barra ondulada Material You + Próxima + Som + Repetir */}
      <div className="relative z-10 flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => stepTrack(-1)}
          aria-label="Música anterior"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white/90 transition hover:bg-white/15 cursor-pointer"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
            <path d="M6 6h2v12H6zm3.5 6 8.5 6V6z" />
          </svg>
        </button>

        {/* Barra de progresso ondulada (estilo Android 14 Media Player) */}
        <div
          role="slider"
          tabIndex={0}
          aria-label="Progresso da música"
          aria-valuemin={0}
          aria-valuemax={Math.round(duration)}
          aria-valuenow={Math.round(currentTime)}
          onClick={handleSeek}
          className="relative flex h-6 flex-1 cursor-pointer items-center"
        >
          {/* Trilha restante (reta translúcida) */}
          <div className="h-[2.5px] w-full rounded-full bg-white/30" />

          {/* Parte tocada com onda SVG */}
          <div
            className="pointer-events-none absolute left-0 top-1/2 h-4 -translate-y-1/2 overflow-hidden"
            style={{ width: `${Math.max(progress, 2)}%` }}
          >
            <svg
              viewBox="0 0 200 14"
              preserveAspectRatio="none"
              className="h-full w-[200px]"
              fill="none"
            >
              <path
                d={
                  isPlaying
                    ? "M0 7 Q 6 1, 12 7 T 24 7 T 36 7 T 48 7 T 60 7 T 72 7 T 84 7 T 96 7 T 108 7 T 120 7 T 132 7 T 144 7 T 156 7 T 168 7 T 180 7 T 192 7 T 204 7"
                    : "M0 7 L 200 7"
                }
                stroke={track.pillBg}
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Marcador vertical branco */}
          <span
            className="pointer-events-none absolute top-1/2 h-3 w-[3px] -translate-y-1/2 rounded-full shadow"
            style={{
              left: `calc(${progress}% - 1.5px)`,
              background: track.pillBg,
            }}
          />
        </div>

        <button
          type="button"
          onClick={() => stepTrack(1)}
          aria-label="Próxima música"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white/90 transition hover:bg-white/15 cursor-pointer"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
            <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
          </svg>
        </button>

        <button
          type="button"
          onClick={() => setIsMuted((m) => !m)}
          aria-label={isMuted ? "Ativar som" : "Silenciar"}
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition hover:bg-white/15 cursor-pointer ${
            isMuted ? "text-white/45" : "text-white/90"
          }`}
        >
          {isMuted ? (
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M11 5 6 9H2v6h4l5 4V5Z" />
              <path d="m22 9-6 6" />
              <path d="m16 9 6 6" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9" />
              <path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5" />
              <circle cx="12" cy="12" r="2" fill="currentColor" />
              <path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5" />
              <path d="M19.1 4.9C23 8.8 23 15.1 19.1 19" />
            </svg>
          )}
        </button>

        <button
          type="button"
          onClick={() => setLoopOne((v) => !v)}
          title={loopOne ? "Repetindo faixa atual" : "Repetir playlist"}
          aria-label="Alternar repetição"
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition hover:bg-white/15 cursor-pointer ${
            loopOne ? "text-[#1DB954]" : "text-white/85"
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m17 2 4 4-4 4" />
            <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
            <path d="m7 22-4-4 4-4" />
            <path d="M21 13v1a4 4 0 0 1-4 4H3" />
          </svg>
        </button>
      </div>
    </section>
  );
}
