"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { Stethoscope } from "lucide-react";
import { ExportPdf } from "./ExportPdf";

const links = [
  { href: "#inicio", label: "Início" },
  { href: "#charter", label: "Project Charter" },
  { href: "#eap", label: "EAP" },
  { href: "#pert", label: "PERT" },
  { href: "#curva-s", label: "Curva S" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "glass-strong shadow-lg shadow-black/30" : "bg-transparent"
      }`}
    >
      {/* Barra de progresso de leitura */}
      <motion.div
        className="absolute bottom-0 left-0 h-[2px] w-full origin-left"
        style={{
          scaleX: progress,
          background: "linear-gradient(90deg, #34f5c5, #7c7bff, #e879f9)",
        }}
      />

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <a href="#inicio" className="group flex items-center gap-2.5">
          <span className="neon-glow flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#34f5c5] to-[#10b981] text-slate-950 transition-transform duration-300 group-hover:rotate-12">
            <Stethoscope className="h-5 w-5" />
          </span>
          <span
            className="text-lg font-bold text-white"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            Clínica<span style={{ color: "#34f5c5" }}>Flow</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative rounded-full px-4 py-2 text-sm font-medium text-slate-300 transition-colors duration-300 hover:text-white"
              >
                <span className="relative z-10">{link.label}</span>
                <span className="absolute inset-0 scale-75 rounded-full bg-white/0 transition-all duration-300 hover:scale-100 hover:bg-white/5" />
              </a>
            </li>
          ))}
          <li>
            <ExportPdf />
          </li>
          <li>
            <a
              href="#curva-s"
              className="ml-2 rounded-full bg-gradient-to-r from-[#34f5c5] to-[#10b981] px-5 py-2 text-sm font-bold text-slate-950 transition-all duration-300 hover:shadow-[0_0_24px_rgba(52,245,197,0.45)]"
            >
              Indicadores
            </a>
          </li>
        </ul>

        <button
          aria-label="Abrir menu"
          onClick={() => setOpen((v) => !v)}
          className="glass flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-xl md:hidden"
        >
          <span
            className={`h-0.5 w-5 rounded bg-white transition-all duration-300 ${open ? "translate-y-1 rotate-45" : ""}`}
          />
          <span
            className={`h-0.5 w-5 rounded bg-white transition-all duration-300 ${open ? "-translate-y-1 -rotate-45" : ""}`}
          />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="glass-strong overflow-hidden md:hidden"
          >
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block px-6 py-3.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/5 hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="border-t border-white/10 px-6 py-4">
              <ExportPdf />
            </li>
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
