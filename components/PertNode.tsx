"use client";

import type { PertActivity } from "@/lib/data";

export const PERT_NODE_W = 152;
export const PERT_NODE_H = 88;

type PertNodeProps = {
  activity: PertActivity;
  x: number;
  y: number;
  active: boolean;
  dimmed: boolean;
  onEnter: () => void;
  onLeave: () => void;
};

export function PertNodeSvg({
  activity: a,
  x,
  y,
  active,
  dimmed,
  onEnter,
  onLeave,
}: PertNodeProps) {
  const col = PERT_NODE_W / 6;
  const labelId = `${a.id} •`;
  const nameLines =
    a.name.length > 20
      ? [a.name.slice(0, 20), a.name.slice(20)]
      : [a.name];

  return (
    <g
      style={{ cursor: "pointer", opacity: dimmed ? 0.28 : 1 }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      <rect
        x={x - PERT_NODE_W / 2}
        y={y - PERT_NODE_H / 2}
        width={PERT_NODE_W}
        height={PERT_NODE_H}
        rx="12"
        fill="rgba(11,15,26,0.88)"
        stroke={a.critical ? "url(#criticalGrad)" : "#475569"}
        strokeWidth={active ? 2.5 : 1.5}
        style={{
          filter:
            a.critical && !dimmed
              ? "drop-shadow(0 0 12px rgba(52,245,197,0.4))"
              : active
                ? "drop-shadow(0 0 8px rgba(124,123,255,0.35))"
                : "none",
        }}
      />
      {/* Divisores internos */}
      <line
        x1={x - PERT_NODE_W / 2 + 8}
        y1={y - 8}
        x2={x + PERT_NODE_W / 2 - 8}
        y2={y - 8}
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="1"
      />
      <line
        x1={x - PERT_NODE_W / 2 + 8}
        y1={y + 8}
        x2={x + PERT_NODE_W / 2 - 8}
        y2={y + 8}
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="1"
      />

      {/* Top: ES | FL | EF */}
      <text x={x - col * 2} y={y - 24} textAnchor="middle" fill="#22d3ee" fontSize="11" fontWeight="700">
        {a.es}
      </text>
      <text x={x} y={y - 24} textAnchor="middle" fill="#fb923c" fontSize="11" fontWeight="700">
        {a.freeFloat}
      </text>
      <text x={x + col * 2} y={y - 24} textAnchor="middle" fill="#22d3ee" fontSize="11" fontWeight="700">
        {a.ef}
      </text>

      {/* Centro: ID + nome (até 2 linhas) */}
      <text
        x={x}
        y={y - (nameLines.length > 1 ? 2 : 4)}
        textAnchor="middle"
        fill={a.critical ? "#34f5c5" : "#e2e8f0"}
        fontSize="9.5"
        fontWeight="700"
      >
        <tspan x={x} dy="0">
          {labelId}
        </tspan>
        {nameLines.map((line, idx) => (
          <tspan key={idx} x={x} dy={idx === 0 ? 11 : 10} fontSize="8.5" fill="#cbd5e1">
            {line}
          </tspan>
        ))}
      </text>

      {/* Bottom: LS | FT | LF */}
      <text x={x - col * 2} y={y + 28} textAnchor="middle" fill="#22d3ee" fontSize="11" fontWeight="700">
        {a.ls}
      </text>
      <text x={x} y={y + 28} textAnchor="middle" fill="#fb923c" fontSize="11" fontWeight="700">
        {a.slack}
      </text>
      <text x={x + col * 2} y={y + 28} textAnchor="middle" fill="#22d3ee" fontSize="11" fontWeight="700">
        {a.lf}
      </text>
    </g>
  );
}

/** Modelo de referência do nó (para painel lateral) */
export function PertNodeModel() {
  return (
    <div className="glass rounded-2xl p-5">
      <h4
        className="mb-4 text-sm font-bold text-[#22d3ee]"
        style={{ fontFamily: "var(--font-space-grotesk)" }}
      >
        Modelo do nó
      </h4>
      <div className="mx-auto max-w-[200px] overflow-hidden rounded-xl border border-white/15 bg-white/5">
        <div className="grid grid-cols-3 border-b border-white/10 text-center text-xs font-bold">
          <span className="border-r border-white/10 py-2 text-[#22d3ee]">ES</span>
          <span className="border-r border-white/10 py-2 text-[#fb923c]">FL</span>
          <span className="py-2 text-[#22d3ee]">EF</span>
        </div>
        <div className="py-3 text-center text-xs font-bold text-white">Atividade</div>
        <div className="grid grid-cols-3 border-t border-white/10 text-center text-xs font-bold">
          <span className="border-r border-white/10 py-2 text-[#22d3ee]">LS</span>
          <span className="border-r border-white/10 py-2 text-[#fb923c]">FT</span>
          <span className="py-2 text-[#22d3ee]">LF</span>
        </div>
      </div>
      <ul className="mt-4 space-y-1.5 text-[11px] text-slate-400">
        <li><strong className="text-slate-300">D</strong> = (O + 4M + P) / 6</li>
        <li><strong className="text-slate-300">FT</strong> = LS − ES</li>
        <li><strong className="text-slate-300">FL</strong> = ES(suc) − EF</li>
        <li><strong className="text-slate-300">σ²</strong> = ((P − O) / 6)²</li>
      </ul>
    </div>
  );
}
