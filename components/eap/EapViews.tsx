"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronRight } from "lucide-react";
import { eap, type EapPhase } from "@/lib/data";
import { EapIcon } from "@/lib/icons";

export type EapLayout = "accordion" | "columns" | "phases" | "3d";

const colorMap: Record<string, { border: string; bg: string; text: string; glow: string; pill: string }> = {
  emerald: { border: "border-emerald-400/30", bg: "bg-emerald-400", text: "text-emerald-300", glow: "rgba(52,211,153,0.35)", pill: "bg-emerald-500/15" },
  teal: { border: "border-teal-400/30", bg: "bg-teal-400", text: "text-teal-300", glow: "rgba(45,212,191,0.35)", pill: "bg-teal-500/15" },
  cyan: { border: "border-cyan-400/30", bg: "bg-cyan-400", text: "text-cyan-300", glow: "rgba(34,211,238,0.35)", pill: "bg-cyan-500/15" },
  violet: { border: "border-violet-400/30", bg: "bg-violet-400", text: "text-violet-300", glow: "rgba(167,139,250,0.35)", pill: "bg-violet-500/15" },
  fuchsia: { border: "border-fuchsia-400/30", bg: "bg-fuchsia-400", text: "text-fuchsia-300", glow: "rgba(232,121,249,0.35)", pill: "bg-fuchsia-500/15" },
  sky: { border: "border-sky-400/30", bg: "bg-sky-400", text: "text-sky-300", glow: "rgba(56,189,248,0.35)", pill: "bg-sky-500/15" },
  amber: { border: "border-amber-400/30", bg: "bg-amber-400", text: "text-amber-300", glow: "rgba(251,191,36,0.35)", pill: "bg-amber-500/15" },
  rose: { border: "border-rose-400/30", bg: "bg-rose-400", text: "text-rose-300", glow: "rgba(251,113,133,0.35)", pill: "bg-rose-500/15" },
};

export function EapLayoutSwitcher({
  layout,
  onChange,
}: {
  layout: EapLayout;
  onChange: (l: EapLayout) => void;
}) {
  const options: { id: EapLayout; label: string }[] = [
    { id: "accordion", label: "Acordeão" },
    { id: "columns", label: "Colunas" },
    { id: "phases", label: "Fases" },
    { id: "3d", label: "3D" },
  ];
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          onClick={() => onChange(o.id)}
          className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
            layout === o.id
              ? "bg-gradient-to-r from-[#34f5c5] to-[#10b981] text-slate-950"
              : "glass text-slate-300 hover:text-white"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

function PhaseAccordionCard({ phase, index }: { phase: EapPhase; index: number }) {
  const [open, setOpen] = useState(false);
  const [openPkg, setOpenPkg] = useState<string | null>(null);
  const colors = colorMap[phase.color];
  const totalTasks = phase.packages.reduce((acc, p) => acc + p.tasks.length, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.04 * index }}
      className={`glass overflow-hidden rounded-3xl border ${colors.border}`}
    >
      <button type="button" onClick={() => setOpen((v) => !v)} className="flex w-full items-center gap-4 p-5 text-left">
        <span
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/5"
          style={{ boxShadow: open ? `0 0 20px ${colors.glow}` : "none" }}
        >
          <EapIcon name={phase.iconKey} className={`h-5 w-5 ${colors.text}`} />
        </span>
        <div className="min-w-0 flex-1">
          <div className={`text-[11px] font-black tracking-widest ${colors.text}`}>{phase.id}</div>
          <div className="font-bold text-white" style={{ fontFamily: "var(--font-space-grotesk)" }}>{phase.title}</div>
          <div className="text-xs text-slate-500">{phase.packages.length} pacotes · {totalTasks} atividades</div>
        </div>
        <ChevronDown className={`h-5 w-5 shrink-0 text-slate-400 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
            <div className="space-y-2 border-t border-white/5 px-5 pt-4 pb-5">
              {phase.packages.map((pkg) => (
                <div key={pkg.id} className="rounded-xl bg-white/[0.03]">
                  <button
                    type="button"
                    onClick={() => setOpenPkg(openPkg === pkg.id ? null : pkg.id)}
                    className="flex w-full items-center gap-2 px-4 py-3 text-left text-sm"
                  >
                    <span className={`h-2 w-2 rounded-full ${colors.bg}`} />
                    <span className={`text-xs font-black ${colors.text}`}>{pkg.id}</span>
                    <span className="flex-1 font-semibold text-slate-200">{pkg.title}</span>
                    <ChevronRight className={`h-4 w-4 text-slate-500 transition-transform ${openPkg === pkg.id ? "rotate-90" : ""}`} />
                  </button>
                  <AnimatePresence>
                    {openPkg === pkg.id && (
                      <motion.ul initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden pb-2">
                        {pkg.tasks.map((t, j) => (
                          <li key={t} className="px-4 py-1 pl-10 text-xs text-slate-400">
                            <span className="mr-2 font-mono text-slate-600">{pkg.id}.{j + 1}</span>{t}
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function EapColumnsView() {
  return (
    <div className="overflow-x-auto pb-4">
      <div className="flex min-w-max gap-4">
        {eap.map((phase, i) => {
          const colors = colorMap[phase.color];
          return (
            <motion.div
              key={phase.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.06 * i }}
              whileHover={{ y: -8 }}
              className={`w-56 shrink-0 rounded-3xl border ${colors.border} bg-gradient-to-b from-white/[0.08] to-white/[0.02] p-4 backdrop-blur-md`}
            >
              <div className="mb-4 flex flex-col items-center text-center">
                <span className={`mb-2 flex h-12 w-12 items-center justify-center rounded-2xl ${colors.pill}`}>
                  <EapIcon name={phase.iconKey} className={`h-6 w-6 ${colors.text}`} />
                </span>
                <div className={`text-[10px] font-black tracking-widest ${colors.text}`}>{phase.id}</div>
                <div className="mt-1 text-sm font-bold text-white" style={{ fontFamily: "var(--font-space-grotesk)" }}>
                  {phase.title}
                </div>
              </div>
              <div className="space-y-2">
                {phase.packages.map((pkg) => (
                  <div key={pkg.id} className={`rounded-full px-3 py-2 text-center text-[11px] font-medium text-white ${colors.pill}`}>
                    {pkg.title}
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function EapPhasesView() {
  const [selected, setSelected] = useState<EapPhase | null>(null);
  return (
    <>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {eap.map((phase, i) => {
          const colors = colorMap[phase.color];
          const tasks = phase.packages.reduce((a, p) => a + p.tasks.length, 0);
          return (
            <motion.button
              key={phase.id}
              type="button"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 * i }}
              whileHover={{ scale: 1.04 }}
              onClick={() => setSelected(phase)}
              className={`glass rounded-2xl border p-5 text-left transition-colors ${colors.border} hover:border-opacity-80`}
            >
              <EapIcon name={phase.iconKey} className={`mb-3 h-7 w-7 ${colors.text}`} />
              <div className={`text-[10px] font-black ${colors.text}`}>{phase.id}</div>
              <div className="mt-1 text-sm font-bold text-white">{phase.title}</div>
              <div className="mt-2 text-[11px] text-slate-500">{phase.packages.length} pacotes · {tasks} tarefas</div>
            </motion.button>
          );
        })}
      </div>
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-6 overflow-hidden"
          >
            <div className="glass rounded-3xl p-6">
              <div className="mb-4 flex items-center justify-between">
                <h4 className="text-lg font-bold text-white" style={{ fontFamily: "var(--font-space-grotesk)" }}>
                  {selected.id} — {selected.title}
                </h4>
                <button type="button" onClick={() => setSelected(null)} className="text-xs text-slate-400 hover:text-white">
                  Fechar
                </button>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {selected.packages.map((pkg) => (
                  <div key={pkg.id} className="rounded-xl bg-white/[0.04] p-4">
                    <div className="text-sm font-bold text-white">{pkg.id} — {pkg.title}</div>
                    <ul className="mt-2 space-y-1">
                      {pkg.tasks.map((t) => (
                        <li key={t} className="text-xs text-slate-400">• {t}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Eap3DView() {
  const [active, setActive] = useState(0);
  const phase = eap[active];
  const colors = colorMap[phase.color];

  return (
    <div className="flex flex-col items-center">
      <div className="relative h-[340px] w-full max-w-lg" style={{ perspective: "1200px" }}>
        {eap.map((p, i) => {
          const offset = i - active;
          const c = colorMap[p.color];
          const visible = Math.abs(offset) <= 2;
          if (!visible) return null;
          return (
            <motion.div
              key={p.id}
              animate={{
                rotateY: offset * -28,
                translateX: offset * 120,
                translateZ: offset === 0 ? 80 : -60,
                opacity: offset === 0 ? 1 : 0.45,
                scale: offset === 0 ? 1 : 0.82,
              }}
              transition={{ duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
              className={`absolute inset-x-8 top-8 cursor-pointer rounded-3xl border ${c.border} bg-gradient-to-br from-white/10 to-white/[0.02] p-6 backdrop-blur-xl`}
              style={{ transformStyle: "preserve-3d" }}
              onClick={() => setActive(i)}
            >
              <div className="flex items-center gap-3">
                <EapIcon name={p.iconKey} className={`h-8 w-8 ${c.text}`} />
                <div>
                  <div className={`text-xs font-black ${c.text}`}>{p.id}</div>
                  <div className="font-bold text-white">{p.title}</div>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.packages.slice(0, 4).map((pkg) => (
                  <span key={pkg.id} className={`rounded-full px-2 py-1 text-[10px] text-white ${c.pill}`}>
                    {pkg.id}
                  </span>
                ))}
                {p.packages.length > 4 && (
                  <span className="text-[10px] text-slate-500">+{p.packages.length - 4}</span>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
      <div className="mt-4 flex gap-2">
        {eap.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setActive(i)}
            className={`h-2 rounded-full transition-all ${i === active ? "w-8 bg-[#34f5c5]" : "w-2 bg-white/20"}`}
          />
        ))}
      </div>
      <div className={`mt-6 w-full max-w-lg rounded-2xl border ${colors.border} p-5`}>
        <h4 className="mb-3 font-bold text-white">{phase.title} — pacotes de trabalho</h4>
        <ul className="space-y-1 text-sm text-slate-400">
          {phase.packages.map((pkg) => (
            <li key={pkg.id}><span className={colors.text}>{pkg.id}</span> {pkg.title}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function EapContent({ layout }: { layout: EapLayout }) {
  if (layout === "columns") return <EapColumnsView />;
  if (layout === "phases") return <EapPhasesView />;
  if (layout === "3d") return <Eap3DView />;
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {eap.map((phase, i) => (
        <PhaseAccordionCard key={phase.id} phase={phase} index={i} />
      ))}
    </div>
  );
}
