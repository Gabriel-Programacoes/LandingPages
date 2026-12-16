"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import MiniHubMenu from "@/components/MiniHubMenu";

const TEAM_OPTIONS = [
  "5–15 pessoas",
  "16–50 pessoas",
  "51–150 pessoas",
  "150+ pessoas",
] as const;

export default function NexaContact() {
  const [plan, setPlan] = useState("SCALE");
  const [modules, setModules] = useState("CRM, Financeiro, BI");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [team, setTeam] = useState<string>("16–50 pessoas");
  const [teamOpen, setTeamOpen] = useState(false);
  const [notes, setNotes] = useState("");
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);
  const selectRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const p = params.get("plano");
    const m = params.get("modulos");
    if (p) setPlan(p.toUpperCase());
    if (m) setModules(m);
  }, []);

  useEffect(() => {
    if (!teamOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (!selectRef.current?.contains(e.target as Node)) {
        setTeamOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setTeamOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [teamOpen]);

  const buildWhatsappHref = () => {
    const msg = [
      `Olá time Nexa! Quero agendar um diagnóstico operacional.`,
      `Plano de interesse: ${plan}`,
      `Módulos: ${modules}`,
      name ? `Nome: ${name}` : "",
      company ? `Empresa: ${company} (${team})` : `Equipe: ${team}`,
      notes ? `Contexto: ${notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    return `https://wa.me/5562999999999?text=${encodeURIComponent(msg)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    const code = `NX-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setSubmittedCode(code);
  };

  return (
    <div className="relative min-h-[100dvh] w-full">
      <MiniHubMenu />

      <header className="border-b-2 border-[var(--nx-ink)] bg-[var(--nx-volt)]">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-4 md:pl-14 md:pr-8">
          <Link
            href="/Nexa"
            className="nx-display text-2xl font-extrabold tracking-[-0.04em] uppercase"
          >
            NEXA
          </Link>
          <Link
            href="/Nexa"
            className="nx-mono border-2 border-[var(--nx-ink)] px-3 py-1.5 text-xs font-bold tracking-[0.12em] uppercase transition-colors hover:bg-[var(--nx-ink)] hover:text-[var(--nx-volt)]"
          >
            ← VOLTAR AO PRODUTO
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-4 py-10 md:pl-14 md:pr-8 md:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Context & Direct WhatsApp Handoff */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div>
              <h1 className="nx-display text-[clamp(2.4rem,4.2vw,3.9rem)] leading-[0.9] font-extrabold tracking-[-0.04em] uppercase">
                DIAGNÓSTICO OPERACIONAL.
              </h1>
              <p className="mt-5 text-base leading-relaxed font-medium md:text-lg">
                Mapeamos seus gargalos entre CRM, financeiro, estoque e BI em 25
                minutos — sem apresentação comercial genérica.
              </p>
            </div>

            <div className="border-2 border-[var(--nx-ink)] bg-[var(--nx-paper)] p-5">
              <span className="nx-mono block text-[10px] font-bold tracking-[0.16em] uppercase">
                CONFIGURAÇÃO IMPORTADA DO SIMULADOR
              </span>
              <dl className="nx-mono mt-3 divide-y-2 divide-[var(--nx-ink)] border-t-2 border-[var(--nx-ink)] text-xs">
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="font-bold">PLANO ALVO</dt>
                  <dd className="bg-[var(--nx-ink)] px-2 py-0.5 font-bold text-[var(--nx-volt)]">
                    {plan}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="font-bold">MÓDULOS</dt>
                  <dd className="text-right font-semibold">{modules}</dd>
                </div>
              </dl>

              <a
                href={buildWhatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="nx-mono mt-5 block w-full border-2 border-[var(--nx-ink)] bg-[var(--nx-ink)] py-3.5 text-center text-xs font-bold tracking-[0.14em] text-[var(--nx-volt)] uppercase transition-colors hover:bg-[var(--nx-volt)] hover:text-[var(--nx-ink)]"
              >
                ABRIR DIRETO NO WHATSAPP →
              </a>
            </div>
          </div>

          {/* Right Schematic Form Plate */}
          <div className="lg:col-span-7">
            <div className="nx-schematic-grid border-2 border-[var(--nx-ink)] p-6 md:p-10">
              {submittedCode ? (
                <div className="space-y-5 bg-[var(--nx-ink)] p-6 text-[var(--nx-volt)] md:p-8">
                  <span className="nx-mono block text-xs font-bold tracking-[0.18em] uppercase">
                    SOLICITAÇÃO REGISTRADA
                  </span>
                  <h2 className="nx-display text-4xl font-extrabold uppercase md:text-5xl">
                    PROTOCOLO #{submittedCode}
                  </h2>
                  <p className="text-sm leading-relaxed text-white/85">
                    Recebemos os dados de {company || name}. Um engenheiro de
                    operações da Nexa responde em até 2 horas úteis — ou se
                    preferir, acelere direto pelo WhatsApp com o contexto já
                    preenchido.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={buildWhatsappHref()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nx-mono border-2 border-[var(--nx-volt)] bg-[var(--nx-volt)] px-5 py-3 text-xs font-bold tracking-[0.14em] text-[var(--nx-ink)] uppercase"
                    >
                      ACELERAR NO WHATSAPP →
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedCode(null)}
                      className="nx-mono cursor-pointer border-2 border-white/40 px-4 py-3 text-xs font-bold tracking-[0.14em] text-white uppercase"
                    >
                      ENVIAR OUTRO
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="nx-mono mb-1.5 block text-[11px] font-bold uppercase">
                        SEU NOME *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Marina Costa"
                        className="w-full border-2 border-[var(--nx-ink)] bg-[var(--nx-paper)] px-3.5 py-3 text-sm font-semibold"
                      />
                    </div>
                    <div>
                      <label className="nx-mono mb-1.5 block text-[11px] font-bold uppercase">
                        E-MAIL CORPORATIVO *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="marina@empresa.com.br"
                        className="w-full border-2 border-[var(--nx-ink)] bg-[var(--nx-paper)] px-3.5 py-3 text-sm font-semibold"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="nx-mono mb-1.5 block text-[11px] font-bold uppercase">
                        EMPRESA
                      </label>
                      <input
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Atlas Logística"
                        className="w-full border-2 border-[var(--nx-ink)] bg-[var(--nx-paper)] px-3.5 py-3 text-sm font-semibold"
                      />
                    </div>
                    <div ref={selectRef} className="relative">
                      <label
                        id="nx-team-label"
                        className="nx-mono mb-1.5 block text-[11px] font-bold uppercase"
                      >
                        TAMANHO DA EQUIPE
                      </label>
                      <button
                        type="button"
                        aria-labelledby="nx-team-label"
                        aria-haspopup="listbox"
                        aria-expanded={teamOpen}
                        onClick={() => setTeamOpen((v) => !v)}
                        className="flex w-full cursor-pointer items-center justify-between border-2 border-[var(--nx-ink)] bg-[var(--nx-paper)] px-3.5 py-3 text-left text-sm font-semibold transition-colors hover:bg-[var(--nx-volt)]"
                      >
                        <span>{team}</span>
                        <span
                          aria-hidden="true"
                          className={`nx-mono text-xs font-bold transition-transform duration-150 ${
                            teamOpen ? "rotate-180" : ""
                          }`}
                        >
                          ▼
                        </span>
                      </button>

                      {teamOpen && (
                        <ul
                          role="listbox"
                          aria-labelledby="nx-team-label"
                          className="absolute right-0 left-0 z-30 mt-1 border-2 border-[var(--nx-ink)] bg-[var(--nx-paper)] shadow-[4px_4px_0_#0B0D08]"
                        >
                          {TEAM_OPTIONS.map((option) => {
                            const selected = option === team;
                            return (
                              <li key={option} role="option" aria-selected={selected}>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setTeam(option);
                                    setTeamOpen(false);
                                  }}
                                  className={`flex w-full cursor-pointer items-center justify-between border-b border-[var(--nx-ink)]/20 px-3.5 py-2.5 text-left text-sm font-semibold last:border-b-0 ${
                                    selected
                                      ? "bg-[var(--nx-ink)] text-[var(--nx-volt)]"
                                      : "bg-[var(--nx-paper)] text-[var(--nx-ink)] hover:bg-[var(--nx-volt)]"
                                  }`}
                                >
                                  <span>{option}</span>
                                  {selected && (
                                    <span className="nx-mono text-[10px] font-bold uppercase">
                                      ATIVO
                                    </span>
                                  )}
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="nx-mono mb-1.5 block text-[11px] font-bold uppercase">
                      MAIOR GARGALO OPERACIONAL HOJE
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Ex.: planilhas paralelas entre vendas e financeiro, fechamento lento..."
                      className="w-full border-2 border-[var(--nx-ink)] bg-[var(--nx-paper)] px-3.5 py-3 text-sm font-semibold"
                    />
                  </div>

                  <button
                    type="submit"
                    className="nx-mono w-full cursor-pointer border-2 border-[var(--nx-ink)] bg-[var(--nx-ink)] py-4 text-xs font-bold tracking-[0.16em] text-[var(--nx-volt)] uppercase transition-colors hover:bg-[var(--nx-volt)] hover:text-[var(--nx-ink)]"
                  >
                    AGENDAR DIAGNÓSTICO GRATUITO →
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
