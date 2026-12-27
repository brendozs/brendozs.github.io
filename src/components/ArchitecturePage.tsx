"use client";

import { useState } from "react";

interface ArchitecturePageProps {
  onOpenDeLimaPreview: () => void;
  onOpenSpcDetails: () => void;
  onOpenDeLimaStory: () => void;
}

interface PipelineNode {
  id: string;
  step: string;
  tag: string;
  title: string;
  date: string;
  subtitle: string;
  accent: string;
  metrics: string[];
  stack: string[];
  summary: string;
  output: string;
}

const PIPELINE_NODES: PipelineNode[] = [
  {
    id: "spc",
    step: "01",
    tag: "COLETA & AUTOMAÇÃO",
    title: "SPC Scraper",
    date: "Início 04/11/2026",
    subtitle: "6 coletores modulares rodando em rotina agendada",
    accent: "#a1a1aa",
    metrics: ["6 fontes públicas", "Docker + GH Actions", "Pausas & retries"],
    stack: ["Node.js", "TypeScript", "Puppeteer", "node-cron", "Docker"],
    summary:
      "Ponto de partida do ecossistema: executa parsers resilientes em 6 estruturas HTML distintas, padroniza modelos, anos, danos, pátios e valores de lance, e envia os lotes normalizados para o banco.",
    output: "JSON normalizado de lotes + metadados → Supabase Postgres",
  },
  {
    id: "storage",
    step: "02",
    tag: "PERSISTÊNCIA & MÍDIA",
    title: "Supabase + S3",
    date: "Camada de Dados",
    subtitle: "Banco relacional + arquivamento de imagens",
    accent: "#38bdf8",
    metrics: ["12.480+ lotes", "3,2K no histórico", "28K fotos S3"],
    stack: ["Supabase Postgres", "SQL", "AWS S3", "Backblaze B2"],
    summary:
      "Centraliza o histórico de veículos, pregões, watchlist e métricas. Imagens dos lotes são otimizadas e arquivadas em object storage para carregamento instantâneo no PWA.",
    output: "Consultas indexadas + URLs de mídia → Backend Express 5",
  },
  {
    id: "engine",
    step: "03",
    tag: "INTELIGÊNCIA & API",
    title: "Express 5 + IA",
    date: "Motor de Análise",
    subtitle: "FIPE 24h, viabilidade, AutoParts e Web Push",
    accent: "#c084fc",
    metrics: ["FIPE 24h", "Gemini AI", "Web Push + PDF/XLSX"],
    stack: ["Express 5", "Gemini AI", "Web Push", "jsPDF", "ExcelJS"],
    summary:
      "Camada de regras de negócio que cruza cada lote com a Tabela FIPE, calcula taxas/frete/margem de viabilidade, integra o catálogo AutoParts, dispara alertas Push e gera relatórios em PDF e Excel.",
    output: "API REST + notificações em tempo real → DeLima PWA",
  },
  {
    id: "delima",
    step: "04",
    tag: "PRODUTO FINAL · PWA",
    title: "DeLima Analytics",
    date: "Início 25/02/2026",
    subtitle: "Interface de decisão para celular e desktop",
    accent: "#e6e8a5",
    metrics: ["React 19 PWA", "Widgets nativos", "86 marcas"],
    stack: ["React 19", "Vite", "Tailwind v4", "Recharts", "Motion"],
    summary:
      "O maior projeto do portfólio: transforma todo o fluxo técnico anterior em uma experiência fluida de acompanhamento de pregões, filtros por data/pátio, Watchlist, simulador de custos e portfólio pessoal.",
    output: "Decisão rápida no pátio ou desktop (iOS, Android e Web)",
  },
];

export function ArchitecturePage({
  onOpenDeLimaPreview,
  onOpenSpcDetails,
  onOpenDeLimaStory,
}: ArchitecturePageProps) {
  const [selectedId, setSelectedId] = useState<string>("spc");
  const selected =
    PIPELINE_NODES.find((n) => n.id === selectedId) ?? PIPELINE_NODES[0];

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto lg:overflow-hidden">
      {/* Cabeçalho técnico diferenciado */}
      <div className="tech-blueprint flex shrink-0 flex-wrap items-center justify-between gap-3 rounded-[22px] border border-white/12 px-5 py-3.5 text-white">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-tech rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-100">
              ⌘ Arquitetura de Sistemas
            </span>
            <span className="font-tech text-[11px] text-zinc-400">
              Construção ponta a ponta · SPC Scraper → DeLima Analytics
            </span>
          </div>
          <h2 className="mt-1 m-0 text-lg font-extrabold tracking-tight text-white sm:text-xl">
            Fluxo de Dados: da Coleta Automatizada ao PWA em Produção
          </h2>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenSpcDetails}
            className="font-tech rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-zinc-200 transition hover:border-white/40 hover:text-white cursor-pointer"
          >
            Detalhes SPC
          </button>
          <button
            type="button"
            onClick={onOpenDeLimaPreview}
            className="rounded-full bg-[#e6e8a5] px-3.5 py-1.5 text-xs font-bold text-[#09090b] transition hover:brightness-105 cursor-pointer"
          >
            Abrir DeLima ↗
          </button>
        </div>
      </div>

      {/* DIAGRAMA VISUAL INTERATIVO (SPC -> SUPABASE -> ENGINE -> DELIMA) */}
      <section className="hub-card flex min-h-0 flex-1 flex-col justify-between gap-3 p-4 lg:p-5">
        <div className="flex shrink-0 items-center justify-between gap-2">
          <span className="font-tech text-[11px] uppercase tracking-wider text-[var(--muted)]">
            Clique em uma etapa para inspecionar a construção
          </span>
          <span className="font-tech hidden text-[11px] text-[var(--muted)] sm:inline">
            04/11/2026 (SPC) ────────▶ 25/02/2026 (DeLima)
          </span>
        </div>

        {/* 4 Nós conectados por setas */}
        <div className="grid min-h-0 flex-1 grid-cols-1 items-stretch gap-2.5 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] lg:items-center lg:gap-2">
          {PIPELINE_NODES.map((node, idx) => {
            const isSelected = node.id === selected.id;
            return (
              <div key={node.id} className="contents">
                <button
                  type="button"
                  onClick={() => setSelectedId(node.id)}
                  className={`group relative flex h-full flex-col justify-between rounded-[20px] border p-3.5 text-left transition cursor-pointer ${
                    isSelected
                      ? "border-white/45 bg-white/[0.08] shadow-[0_14px_34px_rgba(0,0,0,0.45)]"
                      : "border-[var(--border-subtle)] bg-[var(--pill-bg)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="font-tech rounded-full px-2 py-0.5 text-[10px] font-bold text-black"
                        style={{ backgroundColor: node.accent }}
                      >
                        ETAPA {node.step}
                      </span>
                      <span className="font-tech text-[10px] text-[var(--muted)]">
                        {node.date}
                      </span>
                    </div>

                    <p className="font-tech mt-2.5 m-0 text-[9.5px] uppercase tracking-wider text-[var(--muted)]">
                      {node.tag}
                    </p>
                    <h3 className="mt-0.5 m-0 text-base font-extrabold text-[var(--fg)]">
                      {node.title}
                    </h3>
                    <p className="mt-1 m-0 text-xs leading-snug text-[var(--muted)]">
                      {node.subtitle}
                    </p>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1">
                    {node.metrics.map((m) => (
                      <span
                        key={m}
                        className="font-tech rounded-lg border border-[var(--border-subtle)] bg-black/25 px-2 py-0.5 text-[10px] text-[var(--fg-soft)]"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </button>

                {/* Conector animado entre nós */}
                {idx < PIPELINE_NODES.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden items-center justify-center lg:flex"
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-[var(--muted)]"
                    >
                      <path d="M5 12h14" />
                      <path d="m13 6 6 6-6 6" />
                    </svg>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* INSPECTOR DA ETAPA SELECIONADA */}
        <div className="grid shrink-0 grid-cols-1 gap-3 rounded-[20px] border border-[var(--border-subtle)] bg-[var(--pill-bg)] p-4 lg:grid-cols-[1.5fr_1fr]">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: selected.accent }}
              />
              <span className="font-tech text-[10.5px] font-bold uppercase tracking-wider text-[var(--fg)]">
                Etapa {selected.step} · {selected.title}
              </span>
              <span className="font-tech text-[10.5px] text-[var(--muted)]">
                ({selected.date})
              </span>
            </div>
            <p className="mt-1.5 m-0 text-xs leading-relaxed text-[var(--fg-soft)] sm:text-[13px]">
              {selected.summary}
            </p>
            <p className="font-tech mt-2 m-0 text-[11px] text-[var(--muted)]">
              Saída: <span className="text-[var(--fg)]">{selected.output}</span>
            </p>
          </div>

          <div className="flex flex-col justify-between gap-2 border-t border-[var(--border-subtle)] pt-2.5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-4">
            <div>
              <span className="font-tech block text-[10px] uppercase tracking-wider text-[var(--muted)]">
                Stack desta camada
              </span>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {selected.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-tech rounded-full border border-[var(--border-subtle)] bg-black/25 px-2.5 py-0.5 text-[10.5px] text-[var(--fg)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={onOpenDeLimaStory}
                className="rounded-full border border-[var(--border-subtle)] px-3 py-1 text-[11px] font-semibold text-[var(--fg)] hover:border-[var(--border-strong)] cursor-pointer"
              >
                História do DeLima
              </button>
              <button
                type="button"
                onClick={onOpenDeLimaPreview}
                className="hub-accent-btn rounded-full px-3.5 py-1 text-[11px] font-bold cursor-pointer"
              >
                Ver Preview ↗
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
