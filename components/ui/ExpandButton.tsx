"use client";

import { motion } from "framer-motion";
import { Maximize2 } from "lucide-react";

type ExpandButtonProps = {
  onClick: () => void;
  label?: string;
};

export function ExpandButton({ onClick, label = "Ver ampliado" }: ExpandButtonProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      className="glass inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-[#34f5c5]/40 hover:text-white"
    >
      <Maximize2 className="h-4 w-4 text-[#34f5c5]" />
      {label}
    </motion.button>
  );
}
