"use client";

import type { EbookItem } from "@/config/site";

interface EbooksPageProps {
  ebooks: EbookItem[];
  onOpenContact: () => void;
}

export function EbooksPage({ ebooks, onOpenContact }: EbooksPageProps) {
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto lg:overflow-hidden">
      {/* Cabeçalho editorial diferenciado (biblioteca de publicações) */}
      <div
        className="flex shrink-0 flex-wrap items-center justify-between gap-3 rounded-[22px] border border-[var(--border-subtle)] px-5 py-4"
        style={{
          background:
            "linear-gradient(125deg, rgba(246,239,228,0.09) 0%, rgba(255,255,255,0.03) 55%, rgba(207,203,242,0.06) 100%)",
        }}
      >
        <div>
          <span className="font-tech rounded-full border border-[var(--border-subtle)] bg-[var(--pill-bg)] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--fg-soft)]">
            ◈ Biblioteca Editorial · Publicações
          </span>
          <h2 className="mt-1.5 m-0 text-lg font-extrabold tracking-tight text-[var(--fg)] sm:text-xl">
            E-books &amp; Guias Autorais
          </h2>
          <p className="mt-0.5 m-0 text-xs text-[var(--muted)]">
            Materiais práticos que escrevi e diagramei — espaço separado dos apps e sistemas.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-tech rounded-full border border-[var(--border-subtle)] bg-[var(--pill-bg)] px-3 py-1 text-[11px] text-[var(--fg-soft)]">
            {ebooks.length > 0
              ? `${ebooks.length} ${ebooks.length === 1 ? "e-book" : "e-books"}`
              : "Em preparação"}
          </span>
          <button
            type="button"
            onClick={onOpenContact}
            className="hub-accent-btn rounded-full px-3.5 py-1.5 text-xs font-bold cursor-pointer"
          >
            Falar comigo
          </button>
        </div>
      </div>

      {/* Estante de E-books */}
      <div className="hub-card flex min-h-0 flex-1 flex-col justify-between gap-3 p-5">
        {ebooks.length > 0 ? (
          <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {ebooks.map((book) => (
              <article
                key={book.id}
                className="flex flex-col justify-between rounded-[20px] border border-[var(--border-subtle)] bg-[var(--pill-bg)] p-4 transition hover:border-[var(--border-strong)]"
              >
                <div className="flex items-start gap-3">
                  {book.coverSrc ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={book.coverSrc}
                      alt={book.title}
                      className="h-24 w-16 shrink-0 rounded-lg border border-white/15 object-cover shadow-lg"
                    />
                  ) : (
                    <div className="flex h-24 w-16 shrink-0 flex-col justify-between rounded-lg border border-white/15 bg-gradient-to-br from-zinc-700 to-zinc-950 p-2 text-white shadow-lg">
                      <span className="font-tech text-[8px] uppercase text-zinc-300">
                        E-BOOK
                      </span>
                      <span className="text-[10px] font-extrabold leading-tight">
                        {book.title.slice(0, 14)}
                      </span>
                    </div>
                  )}

                  <div className="min-w-0">
                    <span className="font-tech text-[10px] text-[var(--muted)]">
                      {book.year} · {book.pages ?? "PDF"}
                    </span>
                    <h3 className="mt-0.5 m-0 text-sm font-extrabold text-[var(--fg)]">
                      {book.title}
                    </h3>
                    <p className="mt-1 m-0 line-clamp-3 text-xs leading-relaxed text-[var(--muted)]">
                      {book.description}
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-2.5">
                  <div className="flex flex-wrap gap-1">
                    {book.tags.map((t) => (
                      <span
                        key={t}
                        className="font-tech rounded-full border border-[var(--border-subtle)] px-2 py-0.5 text-[9.5px] text-[var(--fg-soft)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  {book.previewUrl && (
                    <a
                      href={book.previewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hub-accent-btn rounded-full px-3 py-1 text-[11px] font-bold no-underline"
                    >
                      Ler ↗
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="my-auto grid grid-cols-1 gap-4 lg:grid-cols-3">
            {[
              {
                slot: "01",
                tag: "PRONTO PARA PUBLICAR",
                title: "Capa + Resumo + PDF",
                desc: "Espaço reservado para o seu primeiro e-book. Assim que mandar a capa, o PDF ou os dados no Drive, ele entra aqui com visualização dedicada.",
              },
              {
                slot: "02",
                tag: "FORMATO EDITORIAL",
                title: "Diferente dos Apps",
                desc: "Layout pensado como estante de publicações: capa vertical, número de páginas, ano, temas abordados e botão de leitura.",
              },
              {
                slot: "03",
                tag: "MULTI-COLEÇÃO",
                title: "Expansível sem quebrar o 100vh",
                desc: "Suporta vários e-books organizados em grade limpa no desktop e empilhados no celular.",
              },
            ].map((item) => (
              <div
                key={item.slot}
                className="flex flex-col justify-between rounded-[22px] border border-dashed border-[var(--border-strong)] bg-[var(--pill-bg)] p-5"
              >
                <div>
                  <span className="font-tech text-[10px] uppercase tracking-wider text-[var(--muted)]">
                    SLOT {item.slot} · {item.tag}
                  </span>
                  <h3 className="mt-2 m-0 text-base font-extrabold text-[var(--fg)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 m-0 text-xs leading-relaxed text-[var(--muted)]">
                    {item.desc}
                  </p>
                </div>
                <span className="font-tech mt-4 inline-block text-[10.5px] text-[var(--fg-soft)]">
                  Aguardando seus arquivos de e-book →
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
