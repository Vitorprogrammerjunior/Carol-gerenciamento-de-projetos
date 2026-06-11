"use client";

import { motion, AnimatePresence } from "framer-motion";
import { pertActivities } from "@/lib/data";
import { PertNodeSvg, PERT_NODE_W } from "./PertNode";

const positions: Record<string, { x: number; y: number }> = {
  START: { x: 60, y: 260 },
  A: { x: 220, y: 260 },
  B: { x: 400, y: 130 },
  C: { x: 400, y: 390 },
  D: { x: 580, y: 130 },
  E: { x: 580, y: 390 },
  F: { x: 760, y: 130 },
  G: { x: 760, y: 390 },
  H: { x: 940, y: 260 },
  I: { x: 1110, y: 260 },
  J: { x: 1280, y: 260 },
  K: { x: 1450, y: 260 },
  END: { x: 1580, y: 260 },
};

type Edge = { from: string; to: string; critical: boolean };

const edges: Edge[] = [
  { from: "START", to: "A", critical: true },
  { from: "A", to: "B", critical: true },
  { from: "A", to: "C", critical: false },
  { from: "B", to: "D", critical: false },
  { from: "C", to: "D", critical: false },
  { from: "B", to: "E", critical: true },
  { from: "C", to: "E", critical: false },
  { from: "D", to: "F", critical: false },
  { from: "E", to: "G", critical: true },
  { from: "F", to: "H", critical: false },
  { from: "G", to: "H", critical: true },
  { from: "H", to: "I", critical: true },
  { from: "I", to: "J", critical: true },
  { from: "J", to: "K", critical: true },
  { from: "K", to: "END", critical: true },
];

function nodeRightEdge(id: string) {
  const p = positions[id];
  if (id === "START") return p.x + 28;
  return p.x + PERT_NODE_W / 2;
}

function nodeLeftEdge(id: string) {
  const p = positions[id];
  if (id === "END") return p.x - 30;
  return p.x - PERT_NODE_W / 2 - 6;
}

function edgePath(from: string, to: string) {
  const a = positions[from];
  const b = positions[to];
  const x1 = nodeRightEdge(from);
  const y1 = a.y;
  const x2 = nodeLeftEdge(to);
  const y2 = b.y;
  const mx = (x1 + x2) / 2;
  return `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
}

type PertNetworkProps = {
  highlighted: string | null;
  onHighlight: (id: string | null) => void;
  compact?: boolean;
};

export function PertNetwork({ highlighted, onHighlight, compact }: PertNetworkProps) {
  const activity = pertActivities.find((a) => a.id === highlighted) ?? null;

  const isEdgeActive = (e: Edge) =>
    highlighted !== null && (e.from === highlighted || e.to === highlighted);

  return (
    <div>
      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 1640 520"
          className={compact ? "min-w-[1000px]" : "min-w-[1240px]"}
          role="img"
          aria-label="Diagrama de rede PERT do projeto Clínica Flow"
        >
          <defs>
            <linearGradient id="criticalGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#34f5c5" />
              <stop offset="100%" stopColor="#e879f9" />
            </linearGradient>
            <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#64748b" />
            </marker>
            <marker id="arrowCritical" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#e879f9" />
            </marker>
          </defs>

          {edges.map((e) => {
            const active = isEdgeActive(e);
            const dimmed = highlighted !== null && !active;
            return (
              <motion.path
                key={`${e.from}-${e.to}`}
                d={edgePath(e.from, e.to)}
                fill="none"
                stroke={e.critical ? "url(#criticalGrad)" : "#475569"}
                strokeWidth={active ? 3.5 : e.critical ? 2.5 : 1.6}
                strokeDasharray={e.critical ? "none" : "6 5"}
                markerEnd={e.critical ? "url(#arrowCritical)" : "url(#arrow)"}
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: dimmed ? 0.18 : 1 }}
                viewport={{ once: true }}
                animate={{ opacity: dimmed ? 0.18 : 1 }}
                transition={{ duration: 1, ease: "easeInOut" }}
                style={{
                  filter: e.critical && !dimmed ? "drop-shadow(0 0 6px rgba(232,121,249,0.55))" : "none",
                }}
              />
            );
          })}

          <motion.g initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
            <circle cx={positions.START.x} cy={positions.START.y} r="28" fill="#0b0f1a" stroke="#34f5c5" strokeWidth="2" />
            <text x={positions.START.x} y={positions.START.y + 4} textAnchor="middle" fill="#34f5c5" fontSize="10" fontWeight="700">
              INÍCIO
            </text>
          </motion.g>

          {pertActivities.map((a, i) => {
            const pos = positions[a.id];
            const isActive = highlighted === a.id;
            const dimmed = highlighted !== null && !isActive;
            return (
              <motion.g
                key={a.id}
                initial={{ opacity: 0, scale: 0.6 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                animate={{ scale: isActive ? 1.05 : 1 }}
                transition={{ duration: 0.45, delay: 0.05 * i }}
                style={{ transformOrigin: `${pos.x}px ${pos.y}px` }}
              >
                <PertNodeSvg
                  activity={a}
                  x={pos.x}
                  y={pos.y}
                  active={isActive}
                  dimmed={dimmed}
                  onEnter={() => onHighlight(a.id)}
                  onLeave={() => onHighlight(null)}
                />
              </motion.g>
            );
          })}

          <motion.g
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.9 }}
          >
            <circle cx={positions.END.x} cy={positions.END.y} r="30" fill="#0b0f1a" stroke="#e879f9" strokeWidth="2" />
            <text x={positions.END.x} y={positions.END.y - 4} textAnchor="middle" fill="#e879f9" fontSize="9" fontWeight="700">
              FIM
            </text>
            <text x={positions.END.x} y={positions.END.y + 9} textAnchor="middle" fill="#94a3b8" fontSize="8" fontWeight="600">
              dia 85
            </text>
          </motion.g>
        </svg>
      </div>

      <div className={`mt-3 px-2 ${compact ? "h-14" : "h-16"}`}>
        <AnimatePresence mode="wait">
          {activity ? (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="flex flex-wrap items-center gap-x-5 gap-y-1 rounded-xl bg-white/[0.04] px-4 py-3 text-xs"
            >
              <span className="text-sm font-bold text-white" style={{ fontFamily: "var(--font-space-grotesk)" }}>
                {activity.id} — {activity.name}
              </span>
              <span className="text-slate-400">
                ES <strong className="text-[#22d3ee]">{activity.es}</strong> · FL{" "}
                <strong className="text-[#fb923c]">{activity.freeFloat}</strong> · EF{" "}
                <strong className="text-[#22d3ee]">{activity.ef}</strong> · LS{" "}
                <strong className="text-[#22d3ee]">{activity.ls}</strong> · FT{" "}
                <strong className="text-[#fb923c]">{activity.slack}</strong> · LF{" "}
                <strong className="text-[#22d3ee]">{activity.lf}</strong>
              </span>
            </motion.div>
          ) : (
            <motion.p key="hint" className="px-2 py-3 text-xs text-slate-500">
              Passe o mouse sobre um nó ou linha da tabela — cada canto exibe ES, FL, EF (topo) e LS, FT, LF (base).
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
