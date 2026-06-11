"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  project,
  objectives,
  scope,
  milestones,
  budgetBreakdown,
  risks,
  team,
  formatBRL,
} from "@/lib/data";
import { Target, CalendarDays, Wallet, AlertTriangle, Users } from "@/lib/icons";
import { SectionHeading } from "./SectionHeading";
import { Reveal, staggerContainer, staggerItem } from "./Reveal";
import { ExpandButton } from "./ui/ExpandButton";
import { Modal } from "./ui/Modal";

const identityCards = [
  { label: "Código", value: project.code },
  { label: "Gerente do Projeto", value: project.manager },
  { label: "Patrocinador", value: project.sponsor },
  { label: "Início", value: project.start },
  { label: "Término", value: project.end },
  { label: "Orçamento (BAC)", value: formatBRL(project.budget) },
];

const severityColor: Record<string, string> = {
  Alta: "bg-rose-500/15 text-rose-300 border-rose-500/30",
  Alto: "bg-rose-500/15 text-rose-300 border-rose-500/30",
  Média: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  Médio: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  Baixa: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  Baixo: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
};

function CharterBody() {
  return (
    <>

        {/* Identificação */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6"
        >
          {identityCards.map((card) => (
            <motion.div
              key={card.label}
              variants={staggerItem}
              whileHover={{ y: -5, transition: { duration: 0.25 } }}
              className="glass rounded-2xl p-4 transition-colors duration-300 hover:border-[#34f5c5]/40"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                {card.label}
              </div>
              <div
                className="mt-1.5 text-sm font-bold text-white"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                {card.value}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Objetivos */}
        <Reveal className="mt-16">
          <h3 className="mb-6 flex items-center gap-3 text-xl font-bold text-white" style={{ fontFamily: "var(--font-space-grotesk)" }}>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#34f5c5]/10"><Target className="h-4 w-4 text-[#34f5c5]" /></span>
            Objetivos do Projeto
          </h3>
        </Reveal>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {objectives.map((obj) => (
            <motion.div
              key={obj.label}
              variants={staggerItem}
              whileHover={{ y: -6, scale: 1.02, transition: { duration: 0.25 } }}
              className="glass group relative overflow-hidden rounded-2xl p-6"
            >
              <div className="absolute -top-12 -right-12 h-28 w-28 rounded-full bg-[#34f5c5]/0 blur-2xl transition-all duration-500 group-hover:bg-[#34f5c5]/15" />
              <div
                className="text-3xl font-black text-gradient"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                {obj.metric}
              </div>
              <div className="mt-2 text-sm font-bold text-white">{obj.label}</div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{obj.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Escopo */}
        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <Reveal direction="right">
            <div className="glass h-full rounded-3xl border-emerald-500/20 p-7">
              <h3 className="mb-5 flex items-center gap-3 text-lg font-bold text-emerald-300" style={{ fontFamily: "var(--font-space-grotesk)" }}>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15">✓</span>
                Dentro do Escopo
              </h3>
              <ul className="space-y-3">
                {scope.inScope.map((item) => (
                  <li
                    key={item}
                    className="group flex items-center gap-3 rounded-xl bg-white/[0.03] px-4 py-3 text-sm text-slate-300 transition-all duration-300 hover:translate-x-1.5 hover:bg-emerald-500/10 hover:text-white"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400 transition-transform duration-300 group-hover:scale-150" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal direction="left" delay={0.1}>
            <div className="glass h-full rounded-3xl border-rose-500/20 p-7">
              <h3 className="mb-5 flex items-center gap-3 text-lg font-bold text-rose-300" style={{ fontFamily: "var(--font-space-grotesk)" }}>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-500/15">✕</span>
                Fora do Escopo
              </h3>
              <ul className="space-y-3">
                {scope.outScope.map((item) => (
                  <li
                    key={item}
                    className="group flex items-center gap-3 rounded-xl bg-white/[0.03] px-4 py-3 text-sm text-slate-400 transition-all duration-300 hover:translate-x-1.5 hover:bg-rose-500/10"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400/70 transition-transform duration-300 group-hover:scale-150" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Marcos — timeline */}
        <Reveal className="mt-16">
          <h3 className="mb-8 flex items-center gap-3 text-xl font-bold text-white" style={{ fontFamily: "var(--font-space-grotesk)" }}>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#7c7bff]/10"><CalendarDays className="h-4 w-4 text-[#7c7bff]" /></span>
            Cronograma de Marcos
          </h3>
        </Reveal>
        <div className="relative md:mx-auto md:max-w-4xl">
          {/* Linha vertical — alinhada ao centro dos badges */}
          <div className="absolute top-2 bottom-2 left-[18px] w-px bg-gradient-to-b from-[#34f5c5] via-[#7c7bff] to-[#e879f9] md:left-1/2 md:-translate-x-px" />
          <div className="space-y-5">
            {milestones.map((m, i) => {
              const isLeft = i % 2 === 0;
              const dateLabel = m.date.replace(/\s*–\s*/g, " a ");
              return (
                <Reveal
                  key={m.n}
                  direction={isLeft ? "right" : "left"}
                  delay={0.05 * i}
                  className={`relative flex items-start gap-3 ${
                    isLeft ? "md:mr-[50%] md:pr-12" : "md:ml-[50%] md:pl-12"
                  }`}
                >
                  {/* Badge alinhado à linha vertical */}
                  <div
                    className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#34f5c5]/50 bg-[#0b0f1a] text-xs font-black text-[#34f5c5] shadow-[0_0_12px_rgba(52,245,197,0.25)] md:absolute md:top-4 ${
                      isLeft
                        ? "md:right-0 md:translate-x-1/2"
                        : "md:left-0 md:-translate-x-1/2"
                    }`}
                    style={{ fontFamily: "var(--font-space-grotesk)" }}
                  >
                    {m.n}
                  </div>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.25 }}
                    className="glass min-w-0 flex-1 rounded-2xl p-5 md:w-full transition-colors duration-300 hover:border-[#7c7bff]/40"
                  >
                    <div className="text-xs font-semibold tracking-wide whitespace-nowrap text-[#7c7bff]">
                      {dateLabel}
                    </div>
                    <div className="mt-1.5 text-sm font-bold leading-snug text-white">{m.title}</div>
                    <div className="mt-1 text-xs text-slate-500">Responsável: {m.owner}</div>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Orçamento */}
        <Reveal className="mt-16">
          <h3 className="mb-6 flex items-center gap-3 text-xl font-bold text-white" style={{ fontFamily: "var(--font-space-grotesk)" }}>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10"><Wallet className="h-4 w-4 text-amber-400" /></span>
            Orçamento — {formatBRL(project.budget)}
          </h3>
        </Reveal>
        <div className="glass rounded-3xl p-7">
          <div className="space-y-5">
            {budgetBreakdown.map((item, i) => (
              <Reveal key={item.category} delay={0.06 * i} direction="right">
                <div className="group">
                  <div className="mb-2 flex items-baseline justify-between gap-4 text-sm">
                    <span className="font-medium text-slate-300 transition-colors group-hover:text-white">
                      {item.category}
                    </span>
                    <span className="shrink-0 font-bold text-white" style={{ fontFamily: "var(--font-space-grotesk)" }}>
                      {formatBRL(item.value)}{" "}
                      <span className="text-xs font-normal text-slate-500">({item.pct}%)</span>
                    </span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-white/5">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.pct * 2}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.1, delay: 0.15 + 0.08 * i, ease: [0.21, 0.47, 0.32, 0.98] }}
                      className="h-full rounded-full bg-gradient-to-r from-[#34f5c5] to-[#7c7bff] transition-all duration-300 group-hover:shadow-[0_0_14px_rgba(52,245,197,0.5)]"
                    />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Riscos */}
        <Reveal className="mt-16">
          <h3 className="mb-6 flex items-center gap-3 text-xl font-bold text-white" style={{ fontFamily: "var(--font-space-grotesk)" }}>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-500/10"><AlertTriangle className="h-4 w-4 text-rose-400" /></span>
            Riscos Principais
          </h3>
        </Reveal>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid gap-4 md:grid-cols-2"
        >
          {risks.map((r) => (
            <motion.div
              key={r.risk}
              variants={staggerItem}
              whileHover={{ y: -5, transition: { duration: 0.25 } }}
              className="glass rounded-2xl p-6 transition-colors duration-300 hover:border-rose-400/30"
            >
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${severityColor[r.probability]}`}>
                  Prob.: {r.probability}
                </span>
                <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${severityColor[r.impact]}`}>
                  Impacto: {r.impact}
                </span>
              </div>
              <div className="text-sm font-bold text-white">{r.risk}</div>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                <span className="font-semibold text-emerald-300">Mitigação:</span> {r.mitigation}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Equipe */}
        <Reveal className="mt-16">
          <h3 className="mb-6 flex items-center gap-3 text-xl font-bold text-white" style={{ fontFamily: "var(--font-space-grotesk)" }}>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/10"><Users className="h-4 w-4 text-cyan-400" /></span>
            Equipe do Projeto
          </h3>
        </Reveal>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5"
        >
          {team.map((member) => (
            <motion.div
              key={member.name}
              variants={staggerItem}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className="glass group rounded-2xl p-5 text-center transition-colors duration-300 hover:border-cyan-400/35"
            >
              <div
                className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#34f5c5]/20 to-[#7c7bff]/20 text-lg font-black text-white transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                {member.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
              </div>
              <div className="text-sm font-bold text-white">{member.name}</div>
              <div className="mt-1 text-[11px] leading-snug text-slate-400">{member.role}</div>
            </motion.div>
          ))}
        </motion.div>
    </>
  );
}

export function Charter() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="charter" className="relative py-24 lg:py-32">
      <div className="absolute inset-x-0 top-0 mx-auto h-px max-w-5xl bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Termo de Abertura"
          title="Project Charter"
          description={`Documento que autoriza formalmente o projeto. Cliente: ${project.client}. Aprovado em ${project.approvedAt}.`}
        />
        <div className="-mt-8 mb-10 flex justify-center">
          <ExpandButton onClick={() => setExpanded(true)} label="Visão ampliada do Charter" />
        </div>
        <CharterBody />
      </div>

      <Modal
        open={expanded}
        onClose={() => setExpanded(false)}
        title="Project Charter — Documento Completo"
        subtitle={`${project.code} · ${project.client}`}
        maxWidth="max-w-7xl"
      >
        <div className="mb-6 rounded-2xl border border-[#34f5c5]/20 bg-[#34f5c5]/5 p-5 text-sm text-slate-300">
          <strong className="text-white">Objetivo:</strong> Desenvolver e implantar um sistema web de gestão clínica
          que substitua integralmente os processos manuais e em papel, tornando o atendimento mais ágil, seguro e eficiente.
        </div>
        <CharterBody />
      </Modal>
    </section>
  );
}
