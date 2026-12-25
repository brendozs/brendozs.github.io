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
  const whyStopped = project.showcase.whyStopped;

  return (
    <div
      className="hub-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`História do projeto ${project.name}`}
      onClick={onClose}
    >
      <div
        className="hub-modal !w-[min(94vw,600px)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabeçalho */}
        <div className="flex items-start justify-between gap-3">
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
                {project.name}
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

        {/* Blocos editoriais: Por que criei / Por que parei */}
        <div className="mt-4 space-y-3">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--pill-bg)] p-4">
            <p className="font-tech m-0 text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)]">
              01 · Por que criei
            </p>
            <p className="mt-1.5 m-0 text-sm leading-relaxed text-[var(--fg)] whitespace-pre-line">
              {whyCreated}
            </p>
          </div>

          {whyStopped ? (
            <div className="rounded-2xl border border-amber-400/25 bg-amber-400/[0.06] p-4">
              <p className="font-tech m-0 text-[10px] font-semibold uppercase tracking-wider text-amber-300/90">
                02 · Por que parei
              </p>
              <p className="mt-1.5 m-0 text-sm leading-relaxed text-[var(--fg)] whitespace-pre-line">
                {whyStopped}
              </p>
            </div>
          ) : (
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--pill-bg)] p-4">
              <p className="font-tech m-0 text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                02 · Momento atual
              </p>
              <p className="mt-1.5 m-0 text-sm leading-relaxed text-[var(--fg-soft)]">
                {project.nextStep}
              </p>
            </div>
          )}

          <div className="rounded-2xl border border-[var(--border-subtle)] bg-transparent p-3.5">
            <p className="font-tech m-0 text-[10px] uppercase tracking-wider text-[var(--muted)]">
              Desafio técnico
            </p>
            <p className="mt-1 m-0 text-xs leading-relaxed text-[var(--fg-soft)]">
              {project.challenge}
            </p>
          </div>
        </div>

        {/* Stack */}
        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {project.stackTags.map((tag) => (
            <span
              key={tag}
              className="font-tech rounded-full border border-[var(--border-subtle)] bg-[var(--pill-bg)] px-2.5 py-0.5 text-[10.5px] text-[var(--fg-soft)]"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Rodapé */}
        <div className="mt-5 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3.5">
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
