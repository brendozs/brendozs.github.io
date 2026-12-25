"use client";

import { useState } from "react";
import type { ShowcaseProject } from "@/config/site";

interface ProjectPreviewModalProps {
  project: {
    id: string;
    name: string;
    kind: "app" | "technical";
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

export function ProjectPreviewModal({
  project,
  onClose,
}: ProjectPreviewModalProps) {
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");

  // 1. MODO TELA CHEIA COM CABEÇALHO FINO PRETO + TOGGLE DESKTOP / CELULAR
  if (project.showcase.previewHtmlSrc) {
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
                Preview · Tela inicial
              </span>
            </div>
          </div>

          {/* Toggle Desktop / Celular no centro */}
          <div className="flex items-center rounded-full border border-white/12 bg-zinc-950 p-0.5">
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

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar preview"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 text-sm text-zinc-300 transition hover:border-white/40 hover:text-white cursor-pointer"
          >
            ×
          </button>
        </header>

        {/* Área do Preview Real (Desktop 100% ou Moldura de Celular centralizada) */}
        <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-[#0a0a0d]">
          {viewport === "desktop" ? (
            <iframe
              key={`${project.id}-desktop`}
              src={project.showcase.previewHtmlSrc}
              title={`Tela inicial Desktop — ${project.name}`}
              allow="autoplay"
              className="h-full w-full border-0 bg-black"
            />
          ) : (
            <div
              className="flex h-full w-full items-center justify-center p-4 sm:p-6"
              style={{
                background:
                  "radial-gradient(circle at 50% 38%, rgba(255,255,255,0.06) 0%, rgba(10,10,13,0) 56%), #08080b",
              }}
            >
              {/* Maquete realista de iPhone Modern Black (chassi titânio + botões laterais + Dynamic Island + lente) */}
              <div className="relative flex h-[min(780px,calc(100dvh-84px))] aspect-[9/19.2] max-w-[min(384px,calc(100vw-40px))] items-center justify-center">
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
                  className="relative flex h-full w-full flex-col rounded-[50px] p-[3.5px] shadow-[0_38px_95px_rgba(0,0,0,0.92),0_0_0_1px_rgba(255,255,255,0.12)]"
                  style={{
                    background:
                      "linear-gradient(145deg, #52555c 0%, #202227 16%, #0c0d10 48%, #262930 82%, #4e5158 100%)",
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
                  <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[46.5px] bg-[#040406] p-[9px] ring-1 ring-inset ring-white/10">
                    {/* Display ativo com cantos reais */}
                    <div className="relative h-full w-full overflow-hidden rounded-[38px] bg-black ring-1 ring-white/[0.06]">
                      {/* Dynamic Island com lente de câmera realista */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute top-[11px] left-1/2 z-20 flex h-[24px] w-[96px] -translate-x-1/2 items-center justify-end rounded-full bg-[#050507] px-2.5 shadow-[0_2px_10px_rgba(0,0,0,0.7)] ring-1 ring-white/[0.08]"
                      >
                        <span
                          className="h-[10px] w-[10px] rounded-full ring-1 ring-white/10"
                          style={{
                            background:
                              "radial-gradient(circle at 35% 35%, #3b5582 0%, #10192b 45%, #040508 100%)",
                          }}
                        />
                      </div>

                      <iframe
                        key={`${project.id}-mobile`}
                        src={project.showcase.previewHtmlSrc}
                        title={`Tela inicial Celular — ${project.name}`}
                        allow="autoplay"
                        className="h-full w-full border-0 bg-black"
                      />

                      {/* Indicador Home iOS sutil */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-[7px] left-1/2 z-20 h-[4px] w-[112px] -translate-x-1/2 rounded-full bg-white/45 mix-blend-difference"
                      />
                    </div>
                  </div>
                </div>
              </div>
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
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-br from-zinc-700 to-zinc-950 text-xs font-bold text-white">
              {project.kind === "technical"
                ? "⌘"
                : project.name.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <span className="font-tech text-[11px] uppercase text-[var(--muted)]">
                {project.kind === "technical"
                  ? "⌘ Arquitetura Técnica"
                  : "◈ Projeto"}{" "}
                · {project.language}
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

        {project.kind === "technical" && project.showcase.pipelineSteps && (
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
            🔒 Projeto privado · Preview direto no portfólio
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
