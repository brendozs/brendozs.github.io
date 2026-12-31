"use client";

import { useEffect, useRef, useState } from "react";
import type { ShowcaseProject } from "@/config/site";

interface ProjectPreviewModalProps {
  project: {
    id: string;
    name: string;
    kind: "app" | "technical" | "script";
    isPrivate: boolean;
    language: string;
    stackTags: string[];
    why: string;
    challenge: string;
    nextStep: string;
    showcase: ShowcaseProject;
  };
  onClose: () => void;
}

const IPHONE_LOGICAL_W = 390;
const IPHONE_LOGICAL_H = 844;

function RealisticPhoneMockup({
  src,
  title,
  size = "large",
  iframeKey,
}: {
  src: string;
  title: string;
  size?: "large" | "corner";
  iframeKey: string;
}) {
  const isCorner = size === "corner";
  const screenRef = useRef<HTMLDivElement | null>(null);
  const [metrics, setMetrics] = useState({
    scale: isCorner ? 0.62 : 0.9,
    logicalH: IPHONE_LOGICAL_H,
  });

  useEffect(() => {
    const el = screenRef.current;
    if (!el) return;
    const update = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (w > 0 && h > 0) {
        const s = w / IPHONE_LOGICAL_W;
        setMetrics({ scale: s, logicalH: Math.ceil(h / s) });
      }
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const frameStyle = isCorner
    ? {
        height: "min(490px, 64dvh)",
        width: "calc(min(490px, 64dvh) * 9 / 19.5)",
      }
    : {
        height: "min(740px, calc(100dvh - 88px))",
        width: "min(calc(min(740px, calc(100dvh - 88px)) * 9 / 19.5), calc(100vw - 40px))",
      };

  return (
    <div
      style={frameStyle}
      className="relative flex shrink-0 items-center justify-center"
    >
      {/* Botões físicos laterais esquerda (Ação + Volume + / -) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-[3px] top-[15%] h-[4.2%] w-[3.5px] rounded-l-[3px] bg-gradient-to-b from-zinc-400 via-zinc-700 to-zinc-900 shadow-[-1px_0_3px_rgba(0,0,0,0.8)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-[3px] top-[23%] h-[8.2%] w-[3.5px] rounded-l-[3px] bg-gradient-to-b from-zinc-400 via-zinc-700 to-zinc-900 shadow-[-1px_0_3px_rgba(0,0,0,0.8)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-[3px] top-[33.5%] h-[8.2%] w-[3.5px] rounded-l-[3px] bg-gradient-to-b from-zinc-400 via-zinc-700 to-zinc-900 shadow-[-1px_0_3px_rgba(0,0,0,0.8)]"
      />
      {/* Botão físico lateral direita (Power) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-[3px] top-[26%] h-[11.5%] w-[3.5px] rounded-r-[3px] bg-gradient-to-b from-zinc-400 via-zinc-700 to-zinc-900 shadow-[1px_0_3px_rgba(0,0,0,0.8)]"
      />

      {/* Chassi externo metálico Titânio Preto */}
      <div
        className={`relative flex h-full w-full flex-col ${
          isCorner ? "rounded-[40px] p-[3px]" : "rounded-[50px] p-[3.5px]"
        } shadow-[0_32px_90px_rgba(0,0,0,0.92),0_0_0_1px_rgba(255,255,255,0.14)]`}
        style={{
          background:
            "linear-gradient(145deg, #565a62 0%, #202227 16%, #0c0d10 48%, #262930 82%, #52565e 100%)",
        }}
      >
        {/* Bandas sutis de antena */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-[10%] h-[3px] w-[3.5px] bg-zinc-500/45"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-[10%] h-[3px] w-[3.5px] bg-zinc-500/45"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-0 bottom-[10%] h-[3px] w-[3.5px] bg-zinc-500/45"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-[10%] h-[3px] w-[3.5px] bg-zinc-500/45"
        />

        {/* Moldura interna de vidro preto (bezel) */}
        <div
          className={`relative flex h-full w-full flex-col overflow-hidden bg-[#040406] ring-1 ring-inset ring-white/10 ${
            isCorner ? "rounded-[37px] p-[7px]" : "rounded-[46.5px] p-[9px]"
          }`}
        >
          {/* Display ativo com viewport lógica real 390x844 escalada */}
          <div
            ref={screenRef}
            className={`relative h-full w-full overflow-hidden bg-black ring-1 ring-white/[0.06] ${
              isCorner ? "rounded-[30px]" : "rounded-[38px]"
            }`}
          >
            {/* Dynamic Island com lente de câmera realista */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute left-1/2 z-20 flex -translate-x-1/2 items-center justify-end rounded-full bg-[#050507] shadow-[0_2px_10px_rgba(0,0,0,0.7)] ring-1 ring-white/[0.08] ${
                isCorner
                  ? "top-[8px] h-[18px] w-[72px] px-2"
                  : "top-[11px] h-[24px] w-[96px] px-2.5"
              }`}
            >
              <span
                className={`rounded-full ring-1 ring-white/10 ${
                  isCorner ? "h-[7.5px] w-[7.5px]" : "h-[10px] w-[10px]"
                }`}
                style={{
                  background:
                    "radial-gradient(circle at 35% 35%, #3b5582 0%, #10192b 45%, #040508 100%)",
                }}
              />
            </div>

            <iframe
              key={iframeKey}
              src={src}
              title={title}
              allow="autoplay"
              style={{
                width: `${IPHONE_LOGICAL_W}px`,
                height: `${metrics.logicalH}px`,
                transform: `scale(${metrics.scale})`,
                transformOrigin: "top left",
              }}
              className="absolute top-0 left-0 block border-0 bg-black"
            />

            {/* Indicador Home iOS sutil */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute left-1/2 z-20 -translate-x-1/2 rounded-full bg-white/45 mix-blend-difference ${
                isCorner
                  ? "bottom-[5px] h-[3px] w-[84px]"
                  : "bottom-[7px] h-[4px] w-[112px]"
              }`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectPreviewModal({
  project,
  onClose,
}: ProjectPreviewModalProps) {
  const isDesktopOnly = Boolean(project.showcase.desktopOnly);
  // Padrão: "combined" = Desktop em tela cheia + mockup realista de iPhone no canto;
  // para projetos desktopOnly (ex: AnimeVerse, Club Penguin Foguinho), abre apenas Desktop.
  const [viewport, setViewport] = useState<"combined" | "desktop" | "mobile">(
    isDesktopOnly ? "desktop" : "combined"
  );
  const [showStory, setShowStory] = useState(false);

  // 1. MODO TELA CHEIA COM CABEÇALHO FINO PRETO
  if (project.showcase.previewHtmlSrc) {
    const effectiveViewport = isDesktopOnly ? "desktop" : viewport;
    const baseSrc = project.showcase.previewHtmlSrc;
    const mutedCornerSrc = baseSrc.includes("?")
      ? `${baseSrc}&muted=1`
      : `${baseSrc}?muted=1`;

    return (
      <div
        className="fixed inset-0 z-50 flex h-dvh w-screen flex-col bg-[#08080a] text-white"
        role="dialog"
        aria-modal="true"
        aria-label={`Preview em tela cheia de ${project.name}`}
      >
        {/* Cabeçalho fino preto mostrando que você ainda está no portfólio */}
        <header className="flex h-11 shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-black px-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold text-zinc-200 transition hover:border-white/35 hover:bg-white/15 hover:text-white cursor-pointer"
            >
              ← Voltar ao portfólio
            </button>

            <div className="hidden min-w-0 items-center gap-2 sm:flex">
              {project.showcase.iconSrc && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={project.showcase.iconSrc}
                  alt=""
                  className="h-5 w-5 rounded-md object-cover"
                />
              )}
              <span className="truncate text-xs font-bold text-white">
                {project.name}
              </span>
              <span className="font-tech rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-zinc-400">
                Início {project.showcase.startedAt}
              </span>
            </div>
          </div>

          {/* Toggle Unificada (Desktop + iPhone) / Desktop / Celular — oculto quando desktopOnly */}
          {isDesktopOnly ? (
            <span className="font-tech rounded-full border border-white/12 bg-zinc-950 px-3 py-1 text-[10.5px] font-semibold text-zinc-300">
              Somente Desktop
            </span>
          ) : (
            <div className="flex items-center rounded-full border border-white/12 bg-zinc-950 p-0.5">
              <button
                type="button"
                onClick={() => setViewport("combined")}
                className={`hidden rounded-full px-3 py-1 text-[11px] font-semibold transition cursor-pointer lg:inline-flex ${
                  viewport === "combined"
                    ? "bg-white text-black"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                Desktop + iPhone
              </button>
              <button
                type="button"
                onClick={() => setViewport("desktop")}
                className={`rounded-full px-3 py-1 text-[11px] font-semibold transition cursor-pointer ${
                  viewport === "desktop"
                    ? "bg-white text-black"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                Desktop
              </button>
              <button
                type="button"
                onClick={() => setViewport("mobile")}
                className={`rounded-full px-3 py-1 text-[11px] font-semibold transition cursor-pointer ${
                  viewport === "mobile"
                    ? "bg-white text-black"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                Celular
              </button>
            </div>
          )}

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setShowStory((prev) => !prev)}
              className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition cursor-pointer ${
                showStory
                  ? "border-amber-300/60 bg-amber-300/15 text-amber-200"
                  : "border-white/15 bg-white/5 text-zinc-200 hover:border-white/35 hover:bg-white/15 hover:text-white"
              }`}
            >
              História
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar preview"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 text-sm text-zinc-300 transition hover:border-white/40 hover:text-white cursor-pointer"
            >
              ×
            </button>
          </div>
        </header>

        {/* Área do Preview Real */}
        <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-[#0a0a0d]">
          {/* Painel flutuante de História (Por que criei / O que foi construído / Por que parei) sobre a preview */}
          {showStory && (
            <aside className="absolute top-4 left-4 z-40 flex max-h-[calc(100%-32px)] w-[min(430px,calc(100vw-32px))] flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0c0d11]/95 p-4 text-white shadow-[0_24px_60px_rgba(0,0,0,0.85)] backdrop-blur-xl">
              <div className="flex shrink-0 items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                <div>
                  <span className="font-tech text-[10px] uppercase tracking-wider text-zinc-400">
                    Resumo · Início {project.showcase.startedAt}
                  </span>
                  <h3 className="m-0 text-sm font-extrabold text-white">
                    {project.name}
                    {project.showcase.statusLabel
                      ? ` — ${project.showcase.statusLabel}`
                      : ""}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowStory(false)}
                  aria-label="Fechar história"
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/15 text-xs text-zinc-300 hover:text-white cursor-pointer"
                >
                  ×
                </button>
              </div>

              <div className="mt-3 min-h-0 flex-1 space-y-2.5 overflow-y-auto pr-1 text-xs leading-relaxed">
                <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
                  <p className="font-tech m-0 text-[9.5px] uppercase tracking-wider text-zinc-400">
                    01 · Por que eu criei
                  </p>
                  <p className="mt-1 m-0 text-zinc-100 whitespace-pre-line">
                    {project.showcase.whyCreated || project.why}
                  </p>
                </div>

                {project.showcase.builtHighlights &&
                  project.showcase.builtHighlights.length > 0 && (
                    <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
                      <p className="font-tech m-0 text-[9.5px] uppercase tracking-wider text-zinc-400">
                        02 · O que foi construído
                      </p>
                      <ul className="mt-1.5 m-0 list-none space-y-1 p-0 text-[11.5px] text-zinc-200">
                        {project.showcase.builtHighlights.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-zinc-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                {project.showcase.whyStopped ||
                (project.showcase.stoppedPoints &&
                  project.showcase.stoppedPoints.length > 0) ? (
                  <div className="rounded-xl border border-amber-400/25 bg-amber-400/[0.08] p-3">
                    <p className="font-tech m-0 text-[9.5px] uppercase tracking-wider text-amber-300">
                      {project.showcase.builtHighlights ? "03" : "02"} ·{" "}
                      {project.showcase.stoppedTitle || "Por que parei"}
                    </p>
                    {project.showcase.whyStopped && (
                      <p className="mt-1 m-0 text-zinc-100 whitespace-pre-line">
                        {project.showcase.whyStopped}
                      </p>
                    )}
                    {project.showcase.stoppedPoints &&
                      project.showcase.stoppedPoints.length > 0 && (
                        <ul className="mt-2 m-0 list-none space-y-1.5 p-0 text-[11px] text-zinc-200">
                          {project.showcase.stoppedPoints.map((pt, idx) => (
                            <li
                              key={idx}
                              className="rounded-lg border border-amber-300/15 bg-black/30 px-2.5 py-1.5"
                            >
                              <strong className="text-white">
                                {pt.title}:
                              </strong>{" "}
                              {pt.detail}
                            </li>
                          ))}
                        </ul>
                      )}
                  </div>
                ) : (
                  <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
                    <p className="font-tech m-0 text-[9.5px] uppercase tracking-wider text-zinc-400">
                      02 · Momento atual
                    </p>
                    <p className="mt-1 m-0 text-zinc-200">{project.nextStep}</p>
                  </div>
                )}
              </div>
            </aside>
          )}
          {effectiveViewport === "mobile" ? (
            <div
              className="flex h-full w-full items-center justify-center p-4 sm:p-6"
              style={{
                background:
                  "radial-gradient(circle at 50% 38%, rgba(255,255,255,0.06) 0%, rgba(10,10,13,0) 56%), #08080b",
              }}
            >
              <RealisticPhoneMockup
                src={baseSrc}
                title={`Tela inicial Celular — ${project.name}`}
                size="large"
                iframeKey={`${project.id}-mobile-full`}
              />
            </div>
          ) : (
            <div className="relative h-full w-full">
              <iframe
                key={`${project.id}-desktop`}
                src={baseSrc}
                title={`Tela inicial Desktop — ${project.name}`}
                allow="autoplay; fullscreen"
                className="h-full w-full border-0 bg-black"
              />

              {/* Mockup realista de iPhone no canto (uma única preview Desktop + Mobile) */}
              {effectiveViewport === "combined" && (
                <div className="pointer-events-auto absolute right-6 bottom-5 z-30 hidden flex-col items-end gap-2 lg:flex">
                  <RealisticPhoneMockup
                    src={mutedCornerSrc}
                    title={`Versão Celular — ${project.name}`}
                    size="corner"
                    iframeKey={`${project.id}-mobile-corner`}
                  />
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  // 2. MODO MODAL TÉCNICO / ARQUITETURA (SPC Scraper e projetos sem tela HTML)
  return (
    <div
      className="hub-modal-backdrop"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="hub-modal !w-[min(94vw,640px)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            {project.showcase.iconSrc ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={project.showcase.iconSrc}
                alt={`Ícone ${project.name}`}
                className="h-11 w-11 shrink-0 rounded-xl border border-white/15 object-cover shadow"
              />
            ) : (
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-br from-zinc-700 to-zinc-950 text-xs font-bold text-white">
                {project.kind === "technical"
                  ? "⌘"
                  : project.name.slice(0, 2).toUpperCase()}
              </div>
            )}
            <div>
              <span className="font-tech text-[11px] uppercase text-[var(--muted)]">
                {project.kind === "technical"
                  ? "⌘ Arquitetura Técnica"
                  : "◈ Projeto"}{" "}
                · {project.language} · Início {project.showcase.startedAt}
              </span>
              <h2 className="mt-0.5 m-0 text-xl font-extrabold text-[var(--fg)]">
                {project.name}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] text-sm text-[var(--fg)] hover:border-[var(--border-strong)] cursor-pointer"
          >
            ×
          </button>
        </div>

        {project.showcase.pipelineSteps && (
          <div className="tech-blueprint font-tech mt-4 overflow-hidden rounded-2xl border border-[var(--border-subtle)] p-4 text-white">
            <div className="mb-3 flex items-center justify-between border-b border-zinc-800 pb-2 text-[11px]">
              <span className="text-zinc-200">
                {project.showcase.terminalCommand}
              </span>
              <span className="text-zinc-400">ARQUITETURA INTERNA</span>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {project.showcase.pipelineSteps.map((step, i) => (
                <div
                  key={step.label}
                  className="rounded-xl border border-white/10 bg-black/60 p-2.5"
                >
                  <span className="block text-[10px] text-zinc-500">
                    0{i + 1} · {step.label}
                  </span>
                  <span className="mt-0.5 block text-xs text-zinc-100">
                    {step.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.stackTags.map((tag) => (
            <span
              key={tag}
              className="font-tech rounded-full border border-[var(--border-subtle)] bg-[var(--pill-bg)] px-2.5 py-0.5 text-[10.5px] text-[var(--fg-soft)]"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-4 space-y-2.5 text-sm text-[var(--fg-soft)]">
          <div>
            <p className="font-tech m-0 text-[10px] uppercase text-[var(--muted)]">
              Sobre o projeto
            </p>
            <p className="mt-0.5 m-0 leading-relaxed">{project.why}</p>
          </div>

          <div>
            <p className="font-tech m-0 text-[10px] uppercase text-[var(--muted)]">
              Desafio técnico
            </p>
            <p className="mt-0.5 m-0 leading-relaxed">{project.challenge}</p>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3.5">
          <span className="font-tech text-[11px] text-[var(--muted)]">
            🔒 Projeto privado · Início {project.showcase.startedAt}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="hub-accent-btn rounded-full px-4 py-1.5 text-xs font-bold cursor-pointer"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
