"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FileDown, Loader2 } from "lucide-react";
import { downloadProjectPdf } from "@/lib/generateProjectPdf";

export function ExportPdf() {
  const [loading, setLoading] = useState(false);

  const handleExport = async () => {
    setLoading(true);
    try {
      await new Promise((r) => setTimeout(r, 80));
      downloadProjectPdf();
    } catch (err) {
      console.error("Erro ao exportar PDF:", err);
      alert("Não foi possível gerar o PDF. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.button
      type="button"
      onClick={handleExport}
      disabled={loading}
      whileHover={{ scale: loading ? 1 : 1.04 }}
      whileTap={{ scale: loading ? 1 : 0.97 }}
      className="inline-flex items-center gap-2 rounded-full border border-[#7c7bff]/30 bg-[#7c7bff]/10 px-4 py-2 text-sm font-semibold text-white transition-all hover:border-[#7c7bff]/50 hover:bg-[#7c7bff]/20 disabled:opacity-60"
    >
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <FileDown className="h-4 w-4 text-[#7c7bff]" />
      )}
      {loading ? "Gerando PDF…" : "Exportar PDF"}
    </motion.button>
  );
}
