"use client";

import { motion } from "framer-motion";
import { Stethoscope } from "lucide-react";
import { project } from "@/lib/data";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/5 py-16">
      <div className="pointer-events-none absolute -bottom-32 left-1/2 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-[#34f5c5]/8 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-5 text-center lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-4 flex items-center justify-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#34f5c5] to-[#10b981] text-slate-950">
              <Stethoscope className="h-5 w-5" />
            </span>
            <span className="text-lg font-bold text-white" style={{ fontFamily: "var(--font-space-grotesk)" }}>
              Clínica<span style={{ color: "#34f5c5" }}>Flow</span>
            </span>
          </div>
          <p className="mx-auto max-w-xl text-sm leading-relaxed text-slate-400">
            Portfólio de Gerenciamento de Projetos — {project.tagline}.
            Project Charter, EAP, PERT/CPM e Curva S elaborados segundo as boas práticas do PMBOK.
          </p>
          <p className="mt-6 text-xs text-slate-600">
            {project.sponsor} · Soluções Tecnológicas & Marketing Digital · São Mateus — ES
            <br />
            Projeto fictício para fins de portfólio · {project.code} · 2025
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
