"use client";

import { useState } from "react";
import type { EbookItem } from "@/config/site";

interface EbooksPageProps {
  ebooks: EbookItem[];
  onOpenContact: () => void;
}

const REAL_PREVIEW_PAGES = [
  {
    id: "p01",
    tabLabel: "Capa (Pág. 01)",
    caption: "Soltar Não É Fraqueza · Página 01 de 29",
    src: "/ebooks/soltar-nao-e-fraqueza/pages/page-01.jpg",
  },
  {
    id: "p02",
    tabLabel: "Pág. 02",
    caption: "Soltar Não É Fraqueza · Página 02 de 29",
    src: "/ebooks/soltar-nao-e-fraqueza/pages/page-02.jpg",
  },
  {
    id: "p03",
    tabLabel: "Pág. 03",
    caption: "Soltar Não É Fraqueza · Página 03 de 29",
    src: "/ebooks/soltar-nao-e-fraqueza/pages/page-03.jpg",
  },
  {
    id: "p05",
    tabLabel: "Pág. 05",
    caption: "Soltar Não É Fraqueza · Página 05 de 29",
    src: "/ebooks/soltar-nao-e-fraqueza/pages/page-05.jpg",
  },
  {
    id: "p08",
    tabLabel: "Pág. 08",
    caption: "Soltar Não É Fraqueza · Página 08 de 29",
    src: "/ebooks/soltar-nao-e-fraqueza/pages/page-08.jpg",
  },
  {
    id: "bonus-checklist",
    tabLabel: "Bônus · Checklist",
    caption: "Bônus 01 · Checklist Diário (Amostra)",
    src: "/ebooks/soltar-nao-e-fraqueza/pages/bonus-checklist.jpg",
  },
  {
    id: "bonus-sos",
    tabLabel: "Bônus · Guia SOS",
    caption: "Bônus 02 · Guia SOS de Crise (Amostra)",
    src: "/ebooks/soltar-nao-e-fraqueza/pages/bonus-sos.jpg",
  },
];

// Mapeia cada item da Estante para a página correspondente na preview real
const SHELF_TO_PAGE_IDX = [1, 5, 6, 0];

export function EbooksPage({ ebooks }: EbooksPageProps) {
  const [selectedId, setSelectedId] = useState<string>(ebooks[0]?.id ?? "");
  const [previewOpen, setPreviewOpen] = useState(false);
  const [pageIdx, setPageIdx] = useState(0);

  const activeBook =
    ebooks.find((b) => b.id === selectedId) ?? ebooks[0] ?? null;

  const currentPage = REAL_PREVIEW_PAGES[pageIdx] ?? REAL_PREVIEW_PAGES[0];

  function openPagePreview(index = 0) {
    setPageIdx(index);
    setPreviewOpen(true);
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto lg:overflow-visible">
      {activeBook && (
        <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,0.85fr)] lg:gap-4">
          {/* ─── COLUNA ESQUERDA: CARD DO LIVRO 3D + ESTANTE DA OBRA ─── */}
          <div className="grid min-h-0 flex-1 grid-rows-[auto_auto] gap-3 lg:grid-rows-[minmax(0,1.45fr)_minmax(0,0.95fr)]">
            {/* 1. CARD HERO EDITORIAL — 2 COLUNAS REAIS (ZERO SOBREPOSIÇÃO + MOCKUP SAINDO NO TOPO) */}
            <div className="relative flex min-h-0 flex-col pt-7 lg:pt-9">
              <div
                className="sn-hero-card relative grid min-h-0 flex-1 grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] items-center gap-3 overflow-visible rounded-[28px] px-5 py-5 text-white shadow-[0_26px_60px_rgba(0,0,0,0.58)] sm:px-7 sm:py-6"
                style={{
                  background:
                    "radial-gradient(circle at 82% 18%, rgba(107, 63, 160, 0.34) 0%, transparent 48%), radial-gradient(circle at 18% 92%, rgba(139, 58, 92, 0.22) 0%, transparent 44%), radial-gradient(circle at 58% 72%, rgba(201, 148, 58, 0.12) 0%, transparent 40%), linear-gradient(124deg, #170d29 0%, #0d0916 56%, #08060d 100%)",
                }}
              >
                {/* Coluna Esquerda: Hierarquia limpa em 3 blocos (Topo / Título+Desc / Ação) */}
                <div className="relative z-10 flex h-full min-w-0 flex-col justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e8c070] px-3 py-1 text-[10.5px] font-extrabold text-[#0f0d14]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#0f0d14]" />
                      E-book Editorial
                    </span>
                    <span className="font-tech rounded-full bg-[#c4a8e8]/12 px-2.5 py-1 text-[10px] text-[#c4a8e8]">
                      29 págs · {activeBook.year}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <p className="font-tech m-0 text-[9px] font-semibold tracking-[0.18em] text-[#e8c070]/90">
                      {activeBook.kicker}
                    </p>
                    <h2
                      className="m-0 text-2xl font-black leading-[1.0] tracking-tight text-white sm:text-4xl"
                      style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
                    >
                      {activeBook.title}{" "}
                      {activeBook.titleHighlight && (
                        <>
                          <br />
                          <em className="font-bold italic text-[#c4a8e8]">
                            {activeBook.titleHighlight}
                          </em>
                        </>
                      )}
                    </h2>
                    <p className="m-0 line-clamp-2 max-w-[430px] text-xs leading-relaxed text-[#f7f3ee]/80 sm:text-[13px]">
                      {activeBook.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openPagePreview(0)}
                      className="rounded-full bg-white px-4 py-2 text-xs font-extrabold text-[#0f0d14] shadow-lg transition hover:bg-[#c4a8e8] cursor-pointer"
                    >
                      Ver Páginas Selecionadas ↗
                    </button>
                    <span className="hidden rounded-full bg-white/[0.06] px-3 py-2 text-[11px] font-semibold text-[#f7f3ee]/80 sm:inline-flex">
                      3 Fases · +2 Bônus
                    </span>
                  </div>
                </div>

                {/* Coluna Direita: Mockup 3D sem margem morta, saindo ~14% acima da borda superior */}
                <div className="relative z-20 flex h-full items-end justify-center overflow-visible">
                  <div className="sn-book-aura" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/ebooks/soltar-nao-e-fraqueza/book-3d-mockup.webp"
                    alt={`Mockup 3D ${activeBook.title} ${activeBook.titleHighlight ?? ""}`}
                    decoding="async"
                    className="relative z-10 -mt-9 h-[185px] w-auto object-contain drop-shadow-[0_24px_38px_rgba(4,2,10,0.82)] transition-transform duration-300 hover:-translate-y-1.5 hover:scale-[1.03] sm:-mt-12 sm:h-[clamp(215px,32vh,280px)]"
                  />
                </div>
              </div>
            </div>

            {/* 2. ESTANTE DA OBRA (TUDO QUE COMPÕE — NA FONTE E CORES DO E-BOOK) */}
            <section
              className="relative flex min-h-0 flex-col justify-between overflow-hidden rounded-[26px] p-4 text-[#f7f3ee] shadow-[0_22px_50px_rgba(8,5,16,0.5)]"
              style={{
                background:
                  "radial-gradient(circle at 12% 15%, rgba(232, 192, 112, 0.1) 0%, transparent 45%), radial-gradient(circle at 90% 85%, rgba(196, 168, 232, 0.14) 0%, transparent 48%), linear-gradient(135deg, #160c26 0%, #0e0917 60%, #09060e 100%)",
              }}
            >
              <div className="flex shrink-0 items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#e8c070]" />
                  <h3
                    className="m-0 text-base font-bold tracking-tight text-white"
                    style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
                  >
                    Estante da Obra ·{" "}
                    <em className="italic text-[#c4a8e8]">Tudo que compõe</em>
                  </h3>
                </div>
                <span className="font-tech text-[10px] uppercase tracking-wider text-[#e8c070]">
                  {activeBook.components.length} volumes &amp; entregas
                </span>
              </div>

              <div className="mt-2.5 grid min-h-0 flex-1 grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                {activeBook.components.map((comp, idx) => (
                  <button
                    key={comp.title}
                    type="button"
                    onClick={() =>
                      openPagePreview(SHELF_TO_PAGE_IDX[idx] ?? 0)
                    }
                    className="group relative flex flex-col justify-between rounded-2xl bg-white/[0.045] p-3 text-left transition hover:-translate-y-0.5 hover:bg-white/[0.085] cursor-pointer"
                  >
                    <div>
                      <span className="font-tech block text-[9px] font-semibold uppercase tracking-[0.14em] text-[#e8c070]">
                        {comp.tag}
                      </span>
                      <h4
                        className="mt-1 m-0 text-[13.5px] font-bold leading-snug text-white group-hover:text-[#c4a8e8]"
                        style={{
                          fontFamily: "Georgia, 'Times New Roman', serif",
                        }}
                      >
                        {comp.title}
                      </h4>
                      <p className="mt-1 m-0 line-clamp-3 text-[10.5px] leading-relaxed text-[#f7f3ee]/70">
                        {comp.detail}
                      </p>
                    </div>
                    <span className="font-tech mt-2 inline-block text-[9.5px] text-[#c4a8e8]/90">
                      Ver página real →
                    </span>
                  </button>
                ))}
              </div>

              {/* Linha de prateleira dourada sutil na base */}
              <div
                aria-hidden="true"
                className="mt-2.5 h-[2px] w-full rounded-full opacity-55"
                style={{
                  background:
                    "linear-gradient(90deg, transparent 0%, #e8c070 30%, #c4a8e8 70%, transparent 100%)",
                }}
              />
            </section>
          </div>

          {/* ─── COLUNA DIREITA: OUTROS E-BOOKS (ARQUIVO PESSOAL) ─── */}
          <aside className="hub-card flex min-h-0 flex-col justify-between gap-3 p-4">
            <div className="flex min-h-0 flex-1 flex-col">
              <div className="flex items-center justify-between gap-2">
                <h3 className="m-0 text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                  Outros E-books
                </h3>
                <span className="font-tech text-[10px] text-[var(--muted)]">
                  {ebooks.length} arquivado
                </span>
              </div>

              <div className="mt-3 flex flex-col gap-2.5">
                {ebooks.map((book) => {
                  const isSel = book.id === activeBook.id;
                  return (
                    <button
                      key={book.id}
                      type="button"
                      onClick={() => setSelectedId(book.id)}
                      className={`flex items-center gap-3 rounded-2xl p-2.5 text-left transition cursor-pointer ${
                        isSel
                          ? "bg-[var(--surface-hover)] shadow-[var(--inset-shine)]"
                          : "bg-[var(--pill-bg)] opacity-70 hover:opacity-100"
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={book.coverSrc}
                        alt={book.title}
                        className="h-16 w-11 shrink-0 rounded-md object-cover shadow-md"
                      />
                      <div className="min-w-0 flex-1">
                        <p
                          className="m-0 truncate text-sm font-bold text-[var(--fg)]"
                          style={{
                            fontFamily: "Georgia, 'Times New Roman', serif",
                          }}
                        >
                          {book.title} {book.titleHighlight}
                        </p>
                        <p className="mt-0.5 m-0 line-clamp-2 text-[10.5px] leading-snug text-[var(--muted)]">
                          {book.format}
                        </p>
                      </div>
                    </button>
                  );
                })}

                {[
                  {
                    num: "02",
                    title: "Próxima Publicação",
                    sub: "Espaço reservado no arquivo",
                  },
                  {
                    num: "03",
                    title: "Em Escrita",
                    sub: "Novos guias & PDFs autorais",
                  },
                ].map((slot) => (
                  <div
                    key={slot.num}
                    className="flex items-center gap-3 rounded-2xl bg-[var(--pill-bg)] p-3 opacity-55"
                  >
                    <div className="font-tech flex h-14 w-11 shrink-0 items-center justify-center rounded-md bg-black/25 text-xs font-bold text-[var(--muted)]">
                      {slot.num}
                    </div>
                    <div className="min-w-0">
                      <p className="m-0 text-xs font-bold text-[var(--fg)]">
                        {slot.title}
                      </p>
                      <p className="mt-0.5 m-0 text-[10.5px] text-[var(--muted)]">
                        {slot.sub}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-1 pt-2">
              {activeBook.tags.map((t) => (
                <span
                  key={t}
                  className="hub-pill font-tech px-2.5 py-0.5 text-[9.5px] text-[var(--fg-soft)]"
                >
                  {t}
                </span>
              ))}
            </div>
          </aside>
        </div>
      )}

      {/* ─── MODAL LEITOR COM AS PÁGINAS REAIS SELECIONADAS DO PDF ─── */}
      {previewOpen && activeBook && (
        <div
          className="hub-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Preview das páginas de ${activeBook.title}`}
          onClick={() => setPreviewOpen(false)}
        >
          <div
            className="hub-modal !w-[min(95vw,780px)] flex max-h-[92dvh] flex-col gap-3 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Topo */}
            <div className="flex shrink-0 items-center justify-between gap-2">
              <div>
                <span className="font-tech text-[10px] uppercase tracking-wider text-[#e8c070]">
                  {currentPage.caption}
                </span>
                <h3
                  className="m-0 text-base font-bold text-[var(--fg)] sm:text-lg"
                  style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
                >
                  {activeBook.title}{" "}
                  <em className="italic text-[#c4a8e8]">
                    {activeBook.titleHighlight}
                  </em>
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                className="hub-pill flex h-8 w-8 items-center justify-center text-sm text-[var(--fg)] cursor-pointer"
              >
                ×
              </button>
            </div>

            {/* Seletor de páginas reais selecionadas */}
            <div className="flex shrink-0 flex-wrap gap-1.5">
              {REAL_PREVIEW_PAGES.map((pg, i) => {
                const isCur = i === pageIdx;
                return (
                  <button
                    key={pg.id}
                    type="button"
                    onClick={() => setPageIdx(i)}
                    className={`font-tech rounded-full px-2.5 py-1 text-[10px] font-semibold transition cursor-pointer ${
                      isCur
                        ? "bg-[#e8c070] text-[#0f0d14] shadow"
                        : "bg-[var(--pill-bg)] text-[var(--muted)] hover:text-[var(--fg)]"
                    }`}
                  >
                    {pg.tabLabel}
                  </button>
                );
              })}
            </div>

            {/* Página real do PDF renderizada em imagem nítida */}
            <div className="flex min-h-0 flex-1 items-center justify-center overflow-y-auto rounded-2xl bg-black/35 p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={currentPage.src}
                alt={currentPage.caption}
                draggable={false}
                className="max-h-[62dvh] w-auto max-w-full rounded-xl object-contain shadow-[0_24px_56px_rgba(0,0,0,0.75)] select-none"
              />
            </div>

            {/* Rodapé de navegação */}
            <div className="flex shrink-0 items-center justify-between gap-2">
              <span className="font-tech text-[10px] text-[var(--muted)]">
                Preview selecionada ({pageIdx + 1}/{REAL_PREVIEW_PAGES.length}) ·
                Arquivo pessoal
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={pageIdx === 0}
                  onClick={() => setPageIdx((i) => Math.max(0, i - 1))}
                  className="hub-pill px-3.5 py-1.5 text-xs font-semibold text-[var(--fg)] disabled:opacity-35 cursor-pointer"
                >
                  ← Anterior
                </button>
                <button
                  type="button"
                  disabled={pageIdx === REAL_PREVIEW_PAGES.length - 1}
                  onClick={() =>
                    setPageIdx((i) =>
                      Math.min(REAL_PREVIEW_PAGES.length - 1, i + 1)
                    )
                  }
                  className="rounded-full bg-[#e8c070] px-4 py-1.5 text-xs font-extrabold text-[#0f0d14] disabled:opacity-35 cursor-pointer"
                >
                  Próxima →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
