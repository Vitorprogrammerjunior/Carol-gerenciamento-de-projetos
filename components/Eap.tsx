"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { ExpandButton } from "./ui/ExpandButton";
import { Modal } from "./ui/Modal";
import { EapContent, EapLayoutSwitcher, type EapLayout } from "./eap/EapViews";

export function Eap() {
  const [layout, setLayout] = useState<EapLayout>("accordion");
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="eap" className="relative py-24 lg:py-32">
      <div className="absolute inset-x-0 top-0 mx-auto h-px max-w-5xl bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <div className="pointer-events-none absolute top-40 left-0 h-[400px] w-[400px] rounded-full bg-[#7c7bff]/8 blur-[140px]" />
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="WBS · Work Breakdown Structure"
          title="Estrutura Analítica do Projeto"
          description="Decomposição hierárquica em 8 fases, 39 pacotes de trabalho e mais de 100 atividades. Alterne o layout ou abra a visão ampliada."
        />

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <EapLayoutSwitcher layout={layout} onChange={setLayout} />
          <ExpandButton onClick={() => setExpanded(true)} label="Visão ampliada da EAP" />
        </div>

        <motion.div
          key={layout}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <EapContent layout={layout} />
        </motion.div>
      </div>

      <Modal
        open={expanded}
        onClose={() => setExpanded(false)}
        title="EAP — Visão Ampliada"
        subtitle="Explore todas as fases, pacotes e atividades em tela cheia"
        maxWidth="max-w-7xl"
      >
        <div className="mb-6">
          <EapLayoutSwitcher layout={layout} onChange={setLayout} />
        </div>
        <EapContent layout={layout} />
      </Modal>
    </section>
  );
}
