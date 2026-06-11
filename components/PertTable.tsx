"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { pertActivities } from "@/lib/data";

type PertTableProps = {
  highlighted: string | null;
  onHighlight: (id: string | null) => void;
};

export function PertTable({ highlighted, onHighlight }: PertTableProps) {
  return (
    <div className="glass overflow-hidden rounded-3xl">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1100px] text-left text-sm">
          <thead>
            <tr className="border-b border-white/10 text-[11px] uppercase tracking-wider text-slate-500">
              <th className="px-4 py-4 font-semibold">ID</th>
              <th className="px-4 py-4 font-semibold">Atividade</th>
              <th className="px-3 py-4 font-semibold">Pred.</th>
              <th className="px-2 py-4 text-center font-semibold">O</th>
              <th className="px-2 py-4 text-center font-semibold">M</th>
              <th className="px-2 py-4 text-center font-semibold">P</th>
              <th className="px-2 py-4 text-center font-semibold">D</th>
              <th className="px-2 py-4 text-center font-semibold text-[#22d3ee]">ES</th>
              <th className="px-2 py-4 text-center font-semibold text-[#22d3ee]">EF</th>
              <th className="px-2 py-4 text-center font-semibold text-[#22d3ee]">LS</th>
              <th className="px-2 py-4 text-center font-semibold text-[#22d3ee]">LF</th>
              <th className="px-2 py-4 text-center font-semibold text-[#fb923c]">FT</th>
              <th className="px-2 py-4 text-center font-semibold text-[#fb923c]">FL</th>
              <th className="px-2 py-4 text-center font-semibold">σ²</th>
              <th className="px-3 py-4 text-center font-semibold">Crít.</th>
            </tr>
          </thead>
          <tbody>
            {pertActivities.map((a, i) => (
              <motion.tr
                key={a.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: 0.03 * i }}
                onMouseEnter={() => onHighlight(a.id)}
                onMouseLeave={() => onHighlight(null)}
                className={`cursor-pointer border-b border-white/5 transition-colors ${
                  highlighted === a.id ? "bg-white/[0.07]" : "hover:bg-white/[0.04]"
                } ${a.critical ? "border-l-2 border-l-[#e879f9]" : ""}`}
              >
                <td className="px-4 py-3">
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs font-black ${
                      a.critical
                        ? "bg-gradient-to-br from-[#34f5c5]/20 to-[#e879f9]/20 text-[#34f5c5]"
                        : "bg-white/5 text-slate-400"
                    }`}
                    style={{ fontFamily: "var(--font-space-grotesk)" }}
                  >
                    {a.id}
                  </span>
                </td>
                <td className="px-4 py-3 font-medium text-slate-200">{a.name}</td>
                <td className="px-3 py-3 font-mono text-xs text-slate-400">
                  {a.deps.length ? a.deps.join(", ") : "—"}
                </td>
                <td className="px-2 py-3 text-center text-slate-400">{a.optimistic}</td>
                <td className="px-2 py-3 text-center text-slate-300">{a.mostLikely}</td>
                <td className="px-2 py-3 text-center text-slate-400">{a.pessimistic}</td>
                <td className="px-2 py-3 text-center font-bold text-white">{a.expected}</td>
                <td className="px-2 py-3 text-center font-semibold text-[#22d3ee]">{a.es}</td>
                <td className="px-2 py-3 text-center font-semibold text-[#22d3ee]">{a.ef}</td>
                <td className="px-2 py-3 text-center font-semibold text-[#22d3ee]">{a.ls}</td>
                <td className="px-2 py-3 text-center font-semibold text-[#22d3ee]">{a.lf}</td>
                <td className="px-2 py-3 text-center font-bold text-[#fb923c]">{a.slack}</td>
                <td className="px-2 py-3 text-center font-bold text-[#fb923c]">{a.freeFloat}</td>
                <td className="px-2 py-3 text-center text-slate-400">{a.variance.toFixed(2)}</td>
                <td className="px-3 py-3 text-center">
                  {a.critical && <Check className="mx-auto h-4 w-4 text-[#e879f9]" />}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="border-t border-white/10 px-5 py-4 text-xs text-slate-500">
        D = duração esperada tₑ · FT = folga total (LS − ES) · FL = folga livre (ES do sucessor − EF) ·
        Atividades críticas com FT = FL = 0.
      </div>
    </div>
  );
}
