"use client";

import type { ProjectStatus, ShowcaseProject } from "@/config/site";
import { STATUS_META } from "@/lib/github";

interface ProjectStoryModalProps {
  project: {
    id: string;
    name: string;
    kind: "app" | "technical";
    status: ProjectStatus;
    statusLabel?: string;
    language: string;
    stackTags: string[];
    why: string;
    challenge: string;
    nextStep: string;
    showcase: ShowcaseProject;
  };
  onClose: () => void;
  onOpenPreview?: () => void;
}

export function ProjectStoryModal({
  project,
  onClose,
  onOpenPreview,
}: ProjectStoryModalProps) {
  const meta = STATUS_META[project.status];
  const whyCreated = project.showcase.whyCreated || project.why;
  const builtHighlights = project.showcase.builtHighlights;
  const whyStopped = project.showcase.whyStopped;
  const stoppedPoints = project.showcase.stoppedPoints;
  const stoppedTitle = project.showcase.stoppedTitle || "Por que parei";

  return (
    <div
      className="hub-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`História do projeto ${project.name}`}
      onClick={onClose}
    >
      <div
        className="hub-modal flex max-h-[88dvh] !w-[min(94vw,680px)] flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabeçalho fixo */}
        <div className="flex shrink-0 items-start justify-between gap-3 pb-3 border-b border-[var(--border-subtle)]">
          <div className="flex items-center gap-3">
            {project.showcase.iconSrc ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={project.showcase.iconSrc}
                alt={`Ícone ${project.name}`}
                className="h-11 w-11 shrink-0 rounded-xl object-cover shadow"
              />
            ) : (
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-br from-zinc-700 to-zinc-950 text-xs font-bold text-white">
                {project.kind === "technical"
                  ? "⌘"
                  : project.name.slice(0, 2).toUpperCase()}
              </div>
            )}

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--pill-bg)] px-2.5 py-0.5 text-[10.5px] font-semibold text-[var(--fg-soft)]">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: meta.color }}
                  />
                  {project.statusLabel ?? meta.label}
                </span>
                <span className="font-tech text-[10.5px] text-[var(--muted)]">
                  Início {project.showcase.startedAt}
                </span>
              </div>
              <h2 className="mt-1 m-0 text-xl font-extrabold text-[var(--fg)]">
                {project.name} — Resumo do Projeto
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar história"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] text-sm text-[var(--fg)] hover:border-[var(--border-strong)] cursor-pointer"
          >
            ×
          </button>
        </div>

        {/* Corpo com rolagem suave */}
        <div className="mt-3.5 min-h-0 flex-1 space-y-3 overflow-y-auto pr-1">
          {/* 01 · Por que criei */}
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--pill-bg)] p-4">
            <p className="font-tech m-0 text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)]">
              01 · Por que eu criei
            </p>
            <p className="mt-1.5 m-0 text-[13.5px] leading-relaxed text-[var(--fg)] whitespace-pre-line">
              {whyCreated}
            </p>
          </div>

          {/* 02 · O que foi construído (quando preenchido) */}
          {builtHighlights && builtHighlights.length > 0 && (
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--pill-bg)] p-4">
              <p className="font-tech m-0 text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                02 · O que foi construído
              </p>
              <ul className="mt-2 m-0 list-none space-y-1.5 p-0 text-[13px] leading-relaxed text-[var(--fg-soft)]">
                {builtHighlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* 03 · Por que parei / Limitações reais (ou Momento atual) */}
          {whyStopped || (stoppedPoints && stoppedPoints.length > 0) ? (
            <div className="rounded-2xl border border-amber-400/25 bg-amber-400/[0.06] p-4">
              <p className="font-tech m-0 text-[10px] font-semibold uppercase tracking-wider text-amber-300/95">
                {builtHighlights ? "03" : "02"} · {stoppedTitle}
              </p>
              {whyStopped && (
                <p className="mt-1.5 m-0 text-[13px] leading-relaxed text-[var(--fg)] whitespace-pre-line">
                  {whyStopped}
                </p>
              )}
              {stoppedPoints && stoppedPoints.length > 0 && (
                <ul className="mt-3 m-0 list-none space-y-2.5 p-0 text-[12.5px] leading-relaxed text-[var(--fg-soft)]">
                  {stoppedPoints.map((pt, idx) => (
                    <li
                      key={idx}
                      className="rounded-xl border border-amber-300/15 bg-black/25 px-3 py-2"
                    >
                      <strong className="font-semibold text-[var(--fg)]">
                        {pt.title}:
                      </strong>{" "}
                      {pt.detail}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ) : (
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--pill-bg)] p-4">
              <p className="font-tech m-0 text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                {builtHighlights ? "03" : "02"} · Momento atual
              </p>
              <p className="mt-1.5 m-0 text-[13.5px] leading-relaxed text-[var(--fg-soft)]">
                {project.nextStep}
              </p>
            </div>
          )}

          {/* Stack */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.stackTags.map((tag) => (
              <span
                key={tag}
                className="font-tech rounded-full border border-[var(--border-subtle)] bg-[var(--pill-bg)] px-2.5 py-0.5 text-[10.5px] text-[var(--fg-soft)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Rodapé fixo */}
        <div className="mt-4 flex shrink-0 items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3">
          <span className="font-tech text-[11px] text-[var(--muted)]">
            Diário do projeto · {project.language}
          </span>
          <div className="flex items-center gap-2">
            {onOpenPreview && project.showcase.previewHtmlSrc && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenPreview();
                }}
                className="hub-accent-btn rounded-full px-4 py-1.5 text-xs font-bold cursor-pointer"
              >
                Ver preview ↗
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-[var(--border-subtle)] px-4 py-1.5 text-xs font-semibold text-[var(--fg)] hover:border-[var(--border-strong)] cursor-pointer"
            >
              Fechar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
