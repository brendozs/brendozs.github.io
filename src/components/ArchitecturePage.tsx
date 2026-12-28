"use client";

import { useState } from "react";

interface ArchitecturePageProps {
  onBack: () => void;
  onOpenDeLimaPreview: () => void;
  onOpenDeLimaStory: () => void;
}

type LayerFocus = "all" | "orchestration" | "scrapers" | "services" | "delima";

function GitHubActionsLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
      <circle cx="12" cy="12" r="10" fill="#2088FF" fillOpacity="0.18" />
      <circle cx="12" cy="12" r="7.5" stroke="#58A6FF" strokeWidth="1.8" />
      <path d="M10.2 8.8L15.4 12L10.2 15.2V8.8Z" fill="#79C0FF" />
    </svg>
  );
}

function DockerLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
      <rect x="6.5" y="9.2" width="2.4" height="2.2" rx="0.4" fill="#38BDF8" />
      <rect x="9.5" y="9.2" width="2.4" height="2.2" rx="0.4" fill="#38BDF8" />
      <rect x="12.5" y="9.2" width="2.4" height="2.2" rx="0.4" fill="#38BDF8" />
      <rect x="9.5" y="6.4" width="2.4" height="2.2" rx="0.4" fill="#7DD3FC" />
      <rect x="12.5" y="6.4" width="2.4" height="2.2" rx="0.4" fill="#7DD3FC" />
      <rect x="12.5" y="3.6" width="2.4" height="2.2" rx="0.4" fill="#BAE6FD" />
      <path
        d="M2.6 12.6C2.6 16.5 5.6 19.2 10.6 19.2C15.8 19.2 19.4 16.6 20.6 13.1C21.6 13.1 22.4 12.6 22.8 11.7C22 11.2 20.8 11.2 20.1 11.6C19.8 10.5 19.1 9.8 18.2 9.4C17.6 10.3 17.5 11.6 18 12.6H2.6Z"
        fill="#0EA5E9"
      />
      <circle cx="15.8" cy="15.2" r="0.8" fill="#0B1120" />
    </svg>
  );
}

function PuppeteerLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
      <path
        d="M12 3L19.5 7.2V16.8L12 21L4.5 16.8V7.2L12 3Z"
        fill="#00D8A2"
        fillOpacity="0.16"
        stroke="#00D8A2"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="9.2" cy="11.2" r="1.4" fill="#5EEAD4" />
      <circle cx="14.8" cy="11.2" r="1.4" fill="#5EEAD4" />
      <path d="M9 15.2C10 16.1 14 16.1 15 15.2" stroke="#5EEAD4" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function TypeScriptLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
      <rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#3178C6" />
      <path
        d="M6.6 11.2H11.6M9.1 11.2V17.4M17.2 12.3C16.7 11.6 15.9 11.2 14.9 11.2C13.6 11.2 12.8 11.9 12.8 12.9C12.8 14 13.7 14.4 15 14.8C16.3 15.2 17.2 15.6 17.2 16.8C17.2 17.9 16.2 18.6 14.8 18.6C13.6 18.6 12.8 18.1 12.3 17.4"
        stroke="#FFFFFF"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SupabaseLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
      <path
        d="M13.4 20.6C12.8 21.3 11.7 20.9 11.7 20V13.4H5.2C4.3 13.4 3.8 12.3 4.4 11.6L10.6 3.4C11.2 2.7 12.3 3.1 12.3 4V10.6H18.8C19.7 10.6 20.2 11.7 19.6 12.4L13.4 20.6Z"
        fill="#3ECF8E"
      />
      <path
        d="M12.3 10.6H18.8C19.7 10.6 20.2 11.7 19.6 12.4L13.4 20.6C12.8 21.3 11.7 20.9 11.7 20V13.4"
        fill="#24B47E"
      />
    </svg>
  );
}

function S3StorageLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
      <path
        d="M5 7.5C5 5.8 8.1 4.5 12 4.5C15.9 4.5 19 5.8 19 7.5L17.4 17.6C17.2 18.9 14.9 19.8 12 19.8C9.1 19.8 6.8 18.9 6.6 17.6L5 7.5Z"
        fill="#F97316"
        fillOpacity="0.22"
        stroke="#FB923C"
        strokeWidth="1.7"
      />
      <ellipse cx="12" cy="7.5" rx="7" ry="2.6" fill="#FB923C" fillOpacity="0.35" stroke="#FDBA74" strokeWidth="1.4" />
    </svg>
  );
}

function GeminiLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
      <defs>
        <linearGradient id="gemArchGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="50%" stopColor="#C084FC" />
          <stop offset="100%" stopColor="#F472B6" />
        </linearGradient>
      </defs>
      <path
        d="M12 2.5C12.8 7.6 16.4 11.2 21.5 12C16.4 12.8 12.8 16.4 12 21.5C11.2 16.4 7.6 12.8 2.5 12C7.6 11.2 11.2 7.6 12 2.5Z"
        fill="url(#gemArchGrad)"
      />
    </svg>
  );
}

function ReactLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
      <circle cx="12" cy="12" r="2" fill="#61DAFB" />
      <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="#61DAFB" strokeWidth="1.3" />
      <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" stroke="#61DAFB" strokeWidth="1.3" />
      <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" stroke="#61DAFB" strokeWidth="1.3" />
    </svg>
  );
}

const SCRAPER_MODULES = [
  { code: "spc-c", helper: "cHelper" },
  { code: "spc-f", helper: "fHelper" },
  { code: "spc-p", helper: "pHelper" },
  { code: "spc-s", helper: "sHelper" },
  { code: "spc-sb", helper: "sbHelper" },
  { code: "spc-v", helper: "vHelper" },
];

const DELIMA_APP_MODULES = [
  { name: "Hub & Lotes", detail: "Pregões ao vivo · filtros por data/pátio" },
  { name: "FIPE & Calc", detail: "FipeQuickCalculator · simulação expressa" },
  { name: "Watchlist Pro", detail: "Flip cards · monitoramento + alertas" },
  { name: "AutoParts", detail: "Catálogo · comparador & custo por ano" },
  { name: "Histórico", detail: "Merge de duplicados · auditoria de fotos" },
  { name: "Garagem", detail: "Portfólio pessoal · dashboard & vendas" },
];

export function ArchitecturePage({
  onBack,
  onOpenDeLimaPreview,
  onOpenDeLimaStory,
}: ArchitecturePageProps) {
  const [focus, setFocus] = useState<LayerFocus>("all");

  const dim = (layer: Exclude<LayerFocus, "all">) =>
    focus !== "all" && focus !== layer ? "opacity-30" : "opacity-100";

  return (
    <div className="hub-card relative flex min-h-0 flex-1 flex-col justify-between overflow-y-auto p-4 lg:overflow-hidden lg:p-6">
      {/* Dot-grid sutil no canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "radial-gradient(circle, currentColor 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* TOPO COM BOTÃO VOLTAR + IDENTIFICAÇÃO SPC -> DELIMA */}
      <div className="relative z-20 flex shrink-0 flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onBack}
            className="hub-pill px-3.5 py-2 text-xs font-semibold text-[var(--fg)] transition hover:bg-[var(--surface-hover)] cursor-pointer"
          >
            ← Voltar aos Apps
          </button>

          <div className="hidden leading-tight sm:block">
            <p className="m-0 text-xs font-extrabold text-[var(--fg)]">
              Arquitetura Real · SPC → DeLima Analytics
            </p>
            <p className="font-tech m-0 text-[9.5px] text-[var(--muted)]">
              Início SPC 04/11/2026 · Início DeLima 25/02/2026
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenDeLimaStory}
            className="hub-pill px-3 py-1.5 text-xs font-semibold text-[var(--fg)] transition hover:bg-[var(--surface-hover)] cursor-pointer"
          >
            História do DeLima
          </button>
          <button
            type="button"
            onClick={onOpenDeLimaPreview}
            className="flex items-center gap-2 rounded-full bg-[#e6e8a5] px-3.5 py-1.5 text-xs font-extrabold text-[#09090b] transition hover:brightness-105 cursor-pointer"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/projects/delima/delima-icon-192.webp"
              alt="DeLima"
              decoding="async"
              className="h-4 w-4 rounded object-cover"
            />
            <span>Abrir DeLima ↗</span>
          </button>
        </div>
      </div>

      {/* DIAGRAMA COMPLETO EM 3 COLUNAS COM TODOS OS MÓDULOS REAIS DO CÓDIGO */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-[1200px] flex-col items-stretch gap-4 py-3 lg:flex-row lg:items-center lg:justify-center lg:gap-0">
        {/* ─── COLUNA 1: SPC (ORQUESTRAÇÃO + 6 SCRAPERS + NORMALIZAÇÃO) ─── */}
        <div className="flex w-full flex-col gap-3 lg:w-[310px] lg:shrink-0">
          {/* 1A: GitHub Actions + Docker */}
          <div
            onClick={() =>
              setFocus(focus === "orchestration" ? "all" : "orchestration")
            }
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ")
                setFocus(focus === "orchestration" ? "all" : "orchestration");
            }}
            className={`grid grid-cols-2 gap-2.5 transition-all duration-300 cursor-pointer ${dim("orchestration")}`}
          >
            <div className="hub-card p-3">
              <div className="flex items-center justify-between">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#2088FF]/15">
                  <GitHubActionsLogo />
                </span>
                <span className="font-tech text-[9px] text-sky-400">cron.yml</span>
              </div>
              <p className="mt-2 m-0 text-xs font-extrabold text-[var(--fg)]">
                GitHub Actions
              </p>
              <p className="font-tech mt-0.5 m-0 text-[9.5px] text-[var(--muted)]">
                12:30 · 21:17 + manual
              </p>
            </div>

            <div className="hub-card p-3">
              <div className="flex items-center justify-between">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-sky-400/15">
                  <DockerLogo />
                </span>
                <span className="font-tech text-[9px] text-sky-400">Node 22</span>
              </div>
              <p className="mt-2 m-0 text-xs font-extrabold text-[var(--fg)]">
                Docker
              </p>
              <p className="font-tech mt-0.5 m-0 text-[9.5px] text-[var(--muted)]">
                Chromium headless
              </p>
            </div>
          </div>

          {/* 1B: 6 Scrapers + Helpers + lotes.service */}
          <div
            onClick={() => setFocus(focus === "scrapers" ? "all" : "scrapers")}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ")
                setFocus(focus === "scrapers" ? "all" : "scrapers");
            }}
            className={`hub-card p-3.5 transition-all duration-300 cursor-pointer ${dim("scrapers")}`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-400/15">
                  <PuppeteerLogo />
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#3178C6]/18">
                  <TypeScriptLogo />
                </span>
                <span className="text-xs font-extrabold text-[var(--fg)]">
                  SPC Scrapers
                </span>
              </div>
              <span className="font-tech text-[9.5px] text-emerald-400">
                run-spc.ts
              </span>
            </div>

            {/* Grade real dos 6 scrapers + 6 helpers */}
            <div className="mt-2.5 grid grid-cols-3 gap-1.5">
              {SCRAPER_MODULES.map((m) => (
                <div
                  key={m.code}
                  className="rounded-xl bg-black/25 px-2 py-1.5 text-center"
                >
                  <span className="font-tech block text-[10px] font-bold text-[var(--fg)]">
                    {m.code}
                  </span>
                  <span className="font-tech block text-[8.5px] text-[var(--muted)]">
                    {m.helper}
                  </span>
                </div>
              ))}
            </div>

            <div className="font-tech mt-2.5 flex items-center justify-between rounded-xl bg-black/25 px-2.5 py-1.5 text-[9.5px] text-[var(--fg-soft)]">
              <span>browser.ts → lotes.service → upsert</span>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </div>
          </div>
        </div>

        {/* ─── CONECTOR SVG 1 ─── */}
        <div
          aria-hidden="true"
          className="hidden h-[360px] w-[58px] shrink-0 items-center justify-center lg:flex"
        >
          <svg viewBox="0 0 58 360" className="h-full w-full overflow-visible" fill="none">
            <path d="M 2 62 C 28 62, 30 56, 56 56" stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 5" className="text-[var(--fg)] opacity-45" />
            <path d="M 2 246 C 32 246, 26 56, 56 56" stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 5" className="text-[var(--fg)] opacity-45" />
            <path d="M 2 246 C 28 246, 28 140, 56 140" stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 5" className="text-[var(--fg)] opacity-45" />
            <path d="M 2 246 C 28 246, 28 224, 56 224" stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 5" className="text-[var(--fg)] opacity-45" />
            <path d="M 2 246 C 28 246, 28 308, 56 308" stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 5" className="text-[var(--fg)] opacity-45" />
            <circle cx="2" cy="62" r="2.5" className="fill-sky-400" />
            <circle cx="2" cy="246" r="2.5" className="fill-emerald-400" />
            <circle cx="56" cy="56" r="2.5" className="fill-emerald-400" />
            <circle cx="56" cy="140" r="2.5" className="fill-orange-400" />
            <circle cx="56" cy="224" r="2.5" className="fill-purple-400" />
            <circle cx="56" cy="308" r="2.5" className="fill-sky-400" />
          </svg>
        </div>

        {/* ─── COLUNA 2: DADOS, MÍDIA, API EXPRESS & MOTOR DE IA ─── */}
        <div
          onClick={() => setFocus(focus === "services" ? "all" : "services")}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ")
              setFocus(focus === "services" ? "all" : "services");
          }}
          className={`flex w-full flex-col gap-2.5 transition-all duration-300 cursor-pointer lg:w-[290px] lg:shrink-0 ${dim("services")}`}
        >
          <div className="hub-card flex items-center gap-3 p-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-400/15">
              <SupabaseLogo />
            </span>
            <div className="min-w-0">
              <p className="m-0 text-xs font-extrabold text-[var(--fg)]">
                Supabase Postgres
              </p>
              <p className="font-tech mt-0.5 m-0 truncate text-[9.5px] text-[var(--muted)]">
                supabase.service · 12.4K lotes · Auth
              </p>
            </div>
          </div>

          <div className="hub-card flex items-center gap-3 p-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-400/15">
              <S3StorageLogo />
            </span>
            <div className="min-w-0">
              <p className="m-0 text-xs font-extrabold text-[var(--fg)]">
                S3 / B2 + Proxy &amp; Auditoria
              </p>
              <p className="font-tech mt-0.5 m-0 truncate text-[9.5px] text-[var(--muted)]">
                proxyImageRoutes · imageValidation · 28K
              </p>
            </div>
          </div>

          <div className="hub-card flex items-center gap-3 p-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-400/15">
              <GeminiLogo />
            </span>
            <div className="min-w-0">
              <p className="m-0 text-xs font-extrabold text-[var(--fg)]">
                Sniper Assistant + FIPE 24h
              </p>
              <p className="font-tech mt-0.5 m-0 truncate text-[9.5px] text-[var(--muted)]">
                sniperAssistantEngine · fipeRoutes
              </p>
            </div>
          </div>

          <div className="hub-card flex items-center gap-3 p-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-400/15 text-sm font-bold text-sky-400">
              ⚡
            </span>
            <div className="min-w-0">
              <p className="m-0 text-xs font-extrabold text-[var(--fg)]">
                Web Push &amp; Offline Patio Store
              </p>
              <p className="font-tech mt-0.5 m-0 truncate text-[9.5px] text-[var(--muted)]">
                pushNotificationManager · historyCache
              </p>
            </div>
          </div>
        </div>

        {/* ─── CONECTOR SVG 2 ─── */}
        <div
          aria-hidden="true"
          className="hidden h-[360px] w-[58px] shrink-0 items-center justify-center lg:flex"
        >
          <svg viewBox="0 0 58 360" className="h-full w-full overflow-visible" fill="none">
            <path d="M 2 56 C 28 56, 28 150, 56 150" stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 5" className="text-[var(--fg)] opacity-45" />
            <path d="M 2 140 C 28 140, 28 170, 56 170" stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 5" className="text-[var(--fg)] opacity-45" />
            <path d="M 2 224 C 28 224, 28 190, 56 190" stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 5" className="text-[var(--fg)] opacity-45" />
            <path d="M 2 308 C 28 308, 28 210, 56 210" stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 5" className="text-[var(--fg)] opacity-45" />
            <circle cx="2" cy="56" r="2.5" className="fill-emerald-400" />
            <circle cx="2" cy="140" r="2.5" className="fill-orange-400" />
            <circle cx="2" cy="224" r="2.5" className="fill-purple-400" />
            <circle cx="2" cy="308" r="2.5" className="fill-sky-400" />
            <circle cx="56" cy="180" r="3" className="fill-[#e6e8a5]" />
          </svg>
        </div>

        {/* ─── COLUNA 3: DELIMA ANALYTICS PWA + 6 MÓDULOS DO PRODUTO ─── */}
        <div
          onClick={() => setFocus(focus === "delima" ? "all" : "delima")}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ")
              setFocus(focus === "delima" ? "all" : "delima");
          }}
          className={`hub-card w-full p-4 transition-all duration-300 cursor-pointer lg:w-[390px] lg:shrink-0 ${dim("delima")}`}
        >
          <div className="flex items-center justify-between gap-3 rounded-2xl bg-black/35 p-3">
            <div className="min-w-0">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2 py-0.5 text-[9.5px] font-semibold text-sky-300">
                <ReactLogo />
                <span>React 19 · Express 5 · PWA</span>
              </div>
              <div className="mt-1.5 text-xl font-light tracking-tight text-white">
                De<b className="font-extrabold">Lima</b>.
              </div>
              <span className="font-tech text-[8.5px] tracking-[0.22em] text-zinc-400">
                ANALYTICS · 25/02/2026
              </span>
            </div>

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/projects/delima/delima-phone-3d.png"
              alt="DeLima Analytics"
              className="h-20 w-auto shrink-0 object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.65)]"
            />
          </div>

          {/* 6 módulos reais da interface do DeLima */}
          <div className="mt-3 grid grid-cols-2 gap-1.5">
            {DELIMA_APP_MODULES.map((mod) => (
              <div key={mod.name} className="rounded-xl bg-black/22 px-2.5 py-2">
                <p className="m-0 text-[11px] font-bold text-[var(--fg)]">
                  {mod.name}
                </p>
                <p className="mt-0.5 m-0 line-clamp-1 text-[9.5px] text-[var(--muted)]">
                  {mod.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* DOCK MÍNIMO NA BASE */}
      <div className="relative z-20 flex shrink-0 justify-center">
        <div className="hub-pill inline-flex flex-wrap items-center justify-center gap-1 p-1">
          {(
            [
              { id: "all", label: "Fluxo completo" },
              { id: "orchestration", label: "Actions + Docker" },
              { id: "scrapers", label: "6 Scrapers" },
              { id: "services", label: "Supabase + S3 + IA" },
              { id: "delima", label: "Módulos DeLima" },
            ] as const
          ).map((item) => {
            const active = focus === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFocus(item.id)}
                className={`font-tech rounded-full px-3 py-1 text-[10px] font-semibold transition cursor-pointer ${
                  active
                    ? "hub-accent-btn shadow"
                    : "text-[var(--muted)] hover:bg-white/10 hover:text-[var(--fg)]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
