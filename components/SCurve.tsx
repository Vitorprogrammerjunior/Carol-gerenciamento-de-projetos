"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
} from "recharts";
import { sCurveData, evmIndicators, formatBRL } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { ExpandButton } from "./ui/ExpandButton";
import { Modal } from "./ui/Modal";

const series = [
  { key: "pv", label: "Valor Planejado (PV)", color: "#7c7bff" },
  { key: "ev", label: "Valor Agregado (EV)", color: "#34f5c5" },
  { key: "ac", label: "Custo Real (AC)", color: "#e879f9" },
] as const;

type SeriesKey = (typeof series)[number]["key"];

type ChartTooltipProps = {
  active?: boolean;
  label?: string | number;
  payload?: Array<{ dataKey?: string | number; value?: number; color?: string }>;
};

function ChartTooltip({ active, payload, label }: ChartTooltipProps) {
  if (!active || !payload?.length) return null;
  const point = sCurveData.find((d) => d.month === label);
  return (
    <div className="glass-strong rounded-xl p-4 text-xs shadow-2xl">
      <div className="mb-1 text-sm font-bold text-white" style={{ fontFamily: "var(--font-space-grotesk)" }}>
        {label} 2025
      </div>
      {point && <div className="mb-2 text-[11px] text-slate-400">{point.label}</div>}
      <div className="space-y-1.5">
        {payload.map((entry) => (
          <div key={entry.dataKey} className="flex items-center justify-between gap-6">
            <span className="flex items-center gap-2 text-slate-300">
              <span className="h-2 w-2 rounded-full" style={{ background: entry.color }} />
              {series.find((s) => s.key === entry.dataKey)?.label}
            </span>
            <span className="font-bold text-white">{formatBRL(entry.value ?? 0)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const indicatorCards = [
  {
    label: "SPI — Desempenho de Prazo",
    value: evmIndicators.spi.toFixed(2),
    detail: `EV / PV — projeto levemente atrasado (SV = ${formatBRL(evmIndicators.sv)})`,
    good: evmIndicators.spi >= 1,
  },
  {
    label: "CPI — Desempenho de Custo",
    value: evmIndicators.cpi.toFixed(2),
    detail: `EV / AC — leve estouro de custo (CV = ${formatBRL(evmIndicators.cv)})`,
    good: evmIndicators.cpi >= 1,
  },
  {
    label: "BAC — Orçamento no Término",
    value: formatBRL(evmIndicators.bac),
    detail: "Orçamento total aprovado no Project Charter",
    good: true,
  },
  {
    label: "EAC — Estimativa no Término",
    value: formatBRL(evmIndicators.eac),
    detail: "BAC / CPI — projeção de custo final do projeto",
    good: evmIndicators.eac <= evmIndicators.bac,
  },
];

function SCurveChart({
  visible,
  toggle,
  height = "h-[380px] sm:h-[440px]",
  idPrefix = "",
}: {
  visible: Record<SeriesKey, boolean>;
  toggle: (key: SeriesKey) => void;
  height?: string;
  idPrefix?: string;
}) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className="glass rounded-3xl p-5 sm:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h3 className="text-lg font-bold text-white" style={{ fontFamily: "var(--font-space-grotesk)" }}>
          PV × EV × AC (acumulado)
        </h3>
        <div className="flex flex-wrap gap-2">
          {series.map((s) => (
            <motion.button
              key={s.key}
              type="button"
              onClick={() => toggle(s.key)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold transition-all ${
                visible[s.key] ? "border-white/20 bg-white/5 text-white" : "border-white/5 text-slate-600"
              }`}
            >
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: s.color, opacity: visible[s.key] ? 1 : 0.25 }} />
              {s.label}
            </motion.button>
          ))}
        </div>
      </div>
      <div className={`w-full ${height}`}>
        {mounted && (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={sCurveData} margin={{ top: 10, right: 16, left: 8, bottom: 0 }}>
              <defs>
                {series.map((s) => (
                  <linearGradient key={s.key} id={`grad-${idPrefix}${s.key}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={s.color} stopOpacity={0.32} />
                    <stop offset="100%" stopColor={s.color} stopOpacity={0.02} />
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid strokeDasharray="3 6" stroke="rgba(148,163,184,0.12)" vertical={false} />
              <XAxis dataKey="month" stroke="#475569" tick={{ fill: "#94a3b8", fontSize: 12 }} tickLine={false} axisLine={{ stroke: "rgba(148,163,184,0.2)" }} />
              <YAxis stroke="#475569" tick={{ fill: "#94a3b8", fontSize: 12 }} tickLine={false} axisLine={false} tickFormatter={(v: number) => `${Math.round(v / 1000)}k`} />
              <Tooltip content={<ChartTooltip />} cursor={{ stroke: "rgba(255,255,255,0.18)", strokeDasharray: "4 4" }} />
              <ReferenceLine y={evmIndicators.bac} stroke="#f59e0b" strokeDasharray="8 6" label={{ value: "BAC — R$ 48.000", fill: "#f59e0b", fontSize: 11, position: "insideTopRight" }} />
              <ReferenceLine x="Jul" stroke="rgba(255,255,255,0.25)" strokeDasharray="4 4" label={{ value: "Data de status", fill: "#94a3b8", fontSize: 10, position: "insideTopLeft" }} />
              {series.map(
                (s) =>
                  visible[s.key] && (
                    <Area
                      key={s.key}
                      type="monotone"
                      dataKey={s.key}
                      stroke={s.color}
                      strokeWidth={2.5}
                      fill={`url(#grad-${idPrefix}${s.key})`}
                      dot={{ r: 4, fill: "#0b0f1a", stroke: s.color, strokeWidth: 2 }}
                      activeDot={{ r: 6, fill: s.color, stroke: "#0b0f1a", strokeWidth: 2 }}
                      animationDuration={1400}
                    />
                  )
              )}
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}

export function SCurve() {
  const [visible, setVisible] = useState<Record<SeriesKey, boolean>>({
    pv: true,
    ev: true,
    ac: true,
  });
  const [expanded, setExpanded] = useState(false);

  const toggle = (key: SeriesKey) =>
    setVisible((v) => ({ ...v, [key]: !v[key] }));

  return (
    <section id="curva-s" className="relative py-24 lg:py-32">
      <div className="absolute inset-x-0 top-0 mx-auto h-px max-w-5xl bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <div className="pointer-events-none absolute bottom-20 left-1/4 h-[400px] w-[400px] rounded-full bg-[#34f5c5]/8 blur-[140px]" />
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Gerenciamento do Valor Agregado (EVM)"
          title="Curva S do Projeto"
          description={`Comparativo acumulado entre Valor Planejado, Valor Agregado e Custo Real ao longo dos 6 meses do projeto. Data de status: ${evmIndicators.statusDate}.`}
        />
        <div className="-mt-8 mb-10 flex justify-center">
          <ExpandButton onClick={() => setExpanded(true)} label="Visão ampliada da Curva S" />
        </div>

        {/* Indicadores EVM */}
        <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {indicatorCards.map((card, i) => (
            <Reveal key={card.label} delay={0.07 * i}>
              <motion.div
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="glass group h-full rounded-2xl p-5 transition-colors duration-300 hover:border-[#34f5c5]/40"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    {card.label}
                  </span>
                  <span
                    className={`h-2 w-2 shrink-0 rounded-full ${
                      card.good ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" : "bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]"
                    }`}
                  />
                </div>
                <div
                  className="mt-2 text-2xl font-black text-white transition-colors group-hover:text-[#34f5c5]"
                  style={{ fontFamily: "var(--font-space-grotesk)" }}
                >
                  {card.value}
                </div>
                <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">{card.detail}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <SCurveChart visible={visible} toggle={toggle} />
          <p className="mt-5 text-xs leading-relaxed text-slate-500">
            Leitura: até a data de status (31 Jul), o projeto agregou{" "}
            <strong className="text-slate-300">{formatBRL(evmIndicators.ev)}</strong> de valor com custo real de{" "}
            <strong className="text-slate-300">{formatBRL(evmIndicators.ac)}</strong>, frente a{" "}
            <strong className="text-slate-300">{formatBRL(evmIndicators.pv)}</strong> planejados.
          </p>
        </Reveal>
      </div>

      <Modal
        open={expanded}
        onClose={() => setExpanded(false)}
        title="Curva S — Visão Ampliada"
        subtitle={`EVM completo · Status em ${evmIndicators.statusDate}`}
        maxWidth="max-w-7xl"
      >
        <SCurveChart visible={visible} toggle={toggle} height="h-[480px]" idPrefix="modal-" />
        <div className="mt-6 overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full min-w-[600px] text-sm">
            <thead>
              <tr className="border-b border-white/10 text-[11px] uppercase tracking-wider text-slate-500">
                <th className="px-4 py-3 text-left">Mês</th>
                <th className="px-4 py-3 text-left">Fase</th>
                <th className="px-4 py-3 text-right text-[#7c7bff]">PV</th>
                <th className="px-4 py-3 text-right text-[#34f5c5]">EV</th>
                <th className="px-4 py-3 text-right text-[#e879f9]">AC</th>
              </tr>
            </thead>
            <tbody>
              {sCurveData.map((row) => (
                <tr key={row.month} className="border-b border-white/5">
                  <td className="px-4 py-3 font-medium text-white">{row.month} 2025</td>
                  <td className="px-4 py-3 text-slate-400">{row.label}</td>
                  <td className="px-4 py-3 text-right font-semibold text-[#7c7bff]">{formatBRL(row.pv)}</td>
                  <td className="px-4 py-3 text-right font-semibold text-[#34f5c5]">{formatBRL(row.ev)}</td>
                  <td className="px-4 py-3 text-right font-semibold text-[#e879f9]">{formatBRL(row.ac)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Modal>
    </section>
  );
}
