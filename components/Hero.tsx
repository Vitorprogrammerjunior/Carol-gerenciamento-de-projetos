"use client";

import { motion } from "framer-motion";
import { project, formatBRL } from "@/lib/data";

const stats = [
  { value: formatBRL(project.budget), label: "Orçamento total" },
  { value: "6 meses", label: "Abr — Set 2025" },
  { value: "8 marcos", label: "Entregas principais" },
  { value: "85 dias", label: "Caminho crítico (PERT)" },
];

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20"
    >
      {/* Fundo: grid + blobs de neon */}
      <div className="grid-bg absolute inset-0" />
      <motion.div
        className="absolute -top-40 left-1/4 h-[480px] w-[480px] rounded-full blur-[140px]"
        style={{ background: "rgba(52,245,197,0.16)" }}
        animate={{ x: [0, 60, -30, 0], y: [0, 40, 10, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/3 -right-32 h-[420px] w-[420px] rounded-full blur-[140px]"
        style={{ background: "rgba(124,123,255,0.18)" }}
        animate={{ x: [0, -50, 20, 0], y: [0, -30, 30, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-40 left-10 h-[380px] w-[380px] rounded-full blur-[140px]"
        style={{ background: "rgba(232,121,249,0.10)" }}
        animate={{ x: [0, 40, -20, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="glass mx-auto mb-7 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-wide text-slate-200"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {project.code} · {project.status} · Patrocinador: {project.sponsor}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-4xl font-bold leading-[1.08] text-white sm:text-6xl lg:text-7xl"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            Adeus, papelada.
            <br />
            <span className="text-gradient">Olá, Clínica Flow.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg"
          >
            Gerenciamento completo do projeto de <strong className="text-slate-200">digitalização
            e eliminação de papelada em clínicas médicas</strong> — substituindo fichas e
            prontuários físicos por um sistema web inteligente. Do Project Charter à Curva S,
            tudo documentado segundo as boas práticas do <strong className="text-slate-200">PMBOK</strong>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            <motion.a
              href="#charter"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="rounded-full bg-gradient-to-r from-[#34f5c5] to-[#10b981] px-8 py-3.5 text-sm font-bold text-slate-950 shadow-[0_0_30px_rgba(52,245,197,0.35)] transition-shadow hover:shadow-[0_0_50px_rgba(52,245,197,0.55)]"
            >
              Explorar o Projeto ↓
            </motion.a>
            <motion.a
              href="#pert"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="glass rounded-full px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/25"
            >
              Ver Rede PERT
            </motion.a>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.8 } } }}
          className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-4 lg:grid-cols-4"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={{
                hidden: { opacity: 0, y: 32 },
                show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
              }}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className="glass group rounded-2xl p-5 text-center transition-colors duration-300 hover:border-[#34f5c5]/40"
            >
              <div
                className="text-xl font-bold text-white transition-colors duration-300 group-hover:text-[#34f5c5] sm:text-2xl"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                {stat.value}
              </div>
              <div className="mt-1 text-xs text-slate-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Indicador de scroll */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="mt-14 flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="flex h-10 w-6 items-start justify-center rounded-full border border-white/20 p-1.5"
          >
            <div className="h-2 w-1 rounded-full bg-[#34f5c5]" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
