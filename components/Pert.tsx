"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { pertSummary } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { ExpandButton } from "./ui/ExpandButton";
import { Modal } from "./ui/Modal";
import { PertNetwork } from "./PertNetwork";
import { PertTable } from "./PertTable";
import { PertNodeModel } from "./PertNode";

export function Pert() {
  const [highlighted, setHighlighted] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="pert" className="relative py-24 lg:py-32">
      <div className="absolute inset-x-0 top-0 mx-auto h-px max-w-5xl bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <div className="pointer-events-none absolute top-60 right-0 h-[400px] w-[400px] rounded-full bg-[#e879f9]/8 blur-[140px]" />
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="PERT / CPM"
          title="Rede de Atividades & Caminho Crítico"
          description="Nós com ES, FL, EF (topo) e LS, FT, LF (base). Estimativas tₑ = (O + 4M + P) / 6."
        />
        <div className="-mt-8 mb-10 flex justify-center">
          <ExpandButton onClick={() => setExpanded(true)} label="Visão ampliada PERT" />
        </div>

        <div className="mb-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { label: "Duração esperada", value: `${pertSummary.totalDuration} dias úteis` },
            { label: "Caminho crítico", value: pertSummary.criticalPath.join(" → ") },
            { label: "Desvio-padrão (σ)", value: `± ${pertSummary.stdDeviation} dias` },
            { label: "Atividades com folga", value: "C, D e F" },
          ].map((item, i) => (
            <Reveal key={item.label} delay={0.07 * i}>
              <motion.div whileHover={{ y: -5 }} className="glass h-full rounded-2xl p-5 hover:border-[#e879f9]/40">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">{item.label}</div>
                <div className="mt-1.5 text-sm font-bold text-white" style={{ fontFamily: "var(--font-space-grotesk)" }}>
                  {item.value}
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="glass overflow-hidden rounded-3xl p-4 sm:p-7">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 px-2">
              <h3 className="text-lg font-bold text-white" style={{ fontFamily: "var(--font-space-grotesk)" }}>
                Diagrama de Rede
              </h3>
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
                <span className="flex items-center gap-2">
                  <span className="h-1 w-7 rounded-full bg-gradient-to-r from-[#34f5c5] to-[#e879f9]" />
                  Caminho crítico
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="text-[#22d3ee]">ES/EF/LS/LF</span>
                  <span className="text-[#fb923c]">FL/FT</span>
                </span>
              </div>
            </div>
            <PertNetwork highlighted={highlighted} onHighlight={setHighlighted} />
          </div>
        </Reveal>

        <Reveal className="mt-10" delay={0.1}>
          <PertTable highlighted={highlighted} onHighlight={setHighlighted} />
        </Reveal>
      </div>

      <Modal
        open={expanded}
        onClose={() => setExpanded(false)}
        title="PERT — Visão Ampliada"
        subtitle="Modelo do nó, rede completa e tabela de cálculos"
        maxWidth="max-w-7xl"
      >
        <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
          <PertNodeModel />
          <div className="space-y-6">
            <PertNetwork highlighted={highlighted} onHighlight={setHighlighted} />
            <PertTable highlighted={highlighted} onHighlight={setHighlighted} />
          </div>
        </div>
      </Modal>
    </section>
  );
}
