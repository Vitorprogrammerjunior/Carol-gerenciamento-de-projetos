import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import {
  project,
  objectives,
  scope,
  milestones,
  budgetBreakdown,
  risks,
  team,
  eap,
  pertActivities,
  pertSummary,
  sCurveData,
  evmIndicators,
  formatBRL,
} from "./data";

// Paleta profissional (RGB)
const C = {
  dark: [15, 23, 42] as [number, number, number],
  accent: [16, 185, 129] as [number, number, number],
  accentDark: [6, 95, 70] as [number, number, number],
  muted: [100, 116, 139] as [number, number, number],
  white: [255, 255, 255] as [number, number, number],
  altRow: [241, 245, 249] as [number, number, number],
  critical: [232, 121, 249] as [number, number, number],
};

const PAGE_W = 210;
const MARGIN = 14;

type Doc = jsPDF & { lastAutoTable?: { finalY: number } };

function sectionTitle(doc: Doc, num: number, title: string, y: number) {
  doc.setFillColor(...C.accentDark);
  doc.rect(MARGIN, y - 6, PAGE_W - MARGIN * 2, 10, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(...C.white);
  doc.text(`${num}. ${title}`, MARGIN + 4, y + 1);
  return y + 14;
}

function subTitle(doc: Doc, text: string, y: number) {
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(...C.accentDark);
  doc.text(text, MARGIN, y);
  return y + 6;
}

function tableBase() {
  return {
    margin: { left: MARGIN, right: MARGIN },
    styles: { fontSize: 8, cellPadding: 2.5, lineColor: [226, 232, 240] as [number, number, number], lineWidth: 0.2 },
    headStyles: { fillColor: C.dark, textColor: C.white, fontStyle: "bold" as const, fontSize: 8 },
    alternateRowStyles: { fillColor: C.altRow },
    theme: "grid" as const,
  };
}

export function generateProjectPdf(): jsPDF {
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" }) as Doc;

  // ── Capa ──
  doc.setFillColor(...C.dark);
  doc.rect(0, 0, PAGE_W, 297, "F");
  doc.setFillColor(...C.accent);
  doc.rect(0, 88, PAGE_W, 3, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(28);
  doc.setTextColor(...C.white);
  doc.text("Clínica Flow", PAGE_W / 2, 70, { align: "center" });

  doc.setFontSize(12);
  doc.setTextColor(...C.accent);
  doc.text(project.tagline, PAGE_W / 2, 82, { align: "center" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(200, 210, 220);
  const coverLines = [
    "Portfólio de Gerenciamento de Projetos · PMBOK",
    "",
    `Código: ${project.code}  |  Versão: ${project.version}`,
    `Cliente: ${project.client}`,
    `Gerente: ${project.manager}  |  Patrocinador: ${project.sponsor}`,
    `Período: ${project.start} — ${project.end}`,
    `Orçamento (BAC): ${formatBRL(project.budget)}`,
    `Status: ${project.status}`,
  ];
  coverLines.forEach((line, i) => doc.text(line, PAGE_W / 2, 105 + i * 7, { align: "center" }));

  doc.setFontSize(8);
  doc.text(`Hub do Cricaré · São Mateus — ES · Aprovado em ${project.approvedAt}`, PAGE_W / 2, 270, { align: "center" });

  doc.addPage();

  // ── 1. Project Charter ──
  let y = sectionTitle(doc, 1, "Project Charter — Identificação", 20);

  autoTable(doc, {
    ...tableBase(),
    startY: y,
    head: [["Campo", "Valor"]],
    body: [
      ["Código do Projeto", project.code],
      ["Gerente do Projeto", project.manager],
      ["Patrocinador", project.sponsor],
      ["Cliente", project.client],
      ["Data de Início", project.start],
      ["Data de Término", project.end],
      ["Orçamento Total (BAC)", formatBRL(project.budget)],
      ["Status", project.status],
    ],
    columnStyles: { 0: { fontStyle: "bold", cellWidth: 55 } },
  });

  y = subTitle(doc, "Objetivos do Projeto", (doc.lastAutoTable?.finalY ?? y) + 8);
  autoTable(doc, {
    ...tableBase(),
    startY: y,
    head: [["Métrica", "Objetivo", "Descrição"]],
    body: objectives.map((o) => [o.metric, o.label, o.description]),
    columnStyles: { 0: { cellWidth: 22, halign: "center" }, 1: { cellWidth: 40 } },
  });

  y = subTitle(doc, "Escopo do Projeto", (doc.lastAutoTable?.finalY ?? y) + 8);
  const maxScope = Math.max(scope.inScope.length, scope.outScope.length);
  autoTable(doc, {
    ...tableBase(),
    startY: y,
    head: [["Dentro do Escopo", "Fora do Escopo"]],
    body: Array.from({ length: maxScope }, (_, i) => [
      scope.inScope[i] ?? "",
      scope.outScope[i] ?? "",
    ]),
    headStyles: { ...tableBase().headStyles, fillColor: [6, 95, 70] },
  });

  y = subTitle(doc, "Cronograma de Marcos", (doc.lastAutoTable?.finalY ?? y) + 8);
  autoTable(doc, {
    ...tableBase(),
    startY: y,
    head: [["#", "Marco / Entrega", "Data Prevista", "Responsável"]],
    body: milestones.map((m) => [String(m.n), m.title, m.date, m.owner]),
    columnStyles: { 0: { cellWidth: 10, halign: "center" } },
  });

  y = subTitle(doc, "Orçamento", (doc.lastAutoTable?.finalY ?? y) + 8);
  autoTable(doc, {
    ...tableBase(),
    startY: y,
    head: [["Categoria", "Valor Previsto", "% do Total"]],
    body: [
      ...budgetBreakdown.map((b) => [b.category, formatBRL(b.value), `${b.pct}%`]),
      ["TOTAL", formatBRL(project.budget), "100%"],
    ],
    didParseCell(data) {
      if (data.section === "body" && data.row.index === budgetBreakdown.length) {
        data.cell.styles.fillColor = C.dark;
        data.cell.styles.textColor = C.white;
        data.cell.styles.fontStyle = "bold";
      }
    },
  });

  doc.addPage();
  y = sectionTitle(doc, 1, "Project Charter (continuação)", 20);

  y = subTitle(doc, "Riscos Principais", y);
  autoTable(doc, {
    ...tableBase(),
    startY: y,
    head: [["Risco", "Prob.", "Impacto", "Mitigação"]],
    body: risks.map((r) => [r.risk, r.probability, r.impact, r.mitigation]),
    columnStyles: { 1: { cellWidth: 18, halign: "center" }, 2: { cellWidth: 18, halign: "center" } },
  });

  y = subTitle(doc, "Equipe do Projeto", (doc.lastAutoTable?.finalY ?? y) + 8);
  autoTable(doc, {
    ...tableBase(),
    startY: y,
    head: [["Nome", "Função"]],
    body: team.map((t) => [t.name, t.role]),
  });

  // ── 2. EAP ──
  doc.addPage();
  y = sectionTitle(doc, 2, "Estrutura Analítica do Projeto (EAP / WBS)", 20);

  const eapRows: string[][] = [];
  for (const phase of eap) {
    for (const pkg of phase.packages) {
      for (let i = 0; i < pkg.tasks.length; i++) {
        eapRows.push([
          i === 0 ? phase.id : "",
          i === 0 ? phase.title : "",
          pkg.id,
          pkg.title,
          `${pkg.id}.${i + 1}`,
          pkg.tasks[i],
        ]);
      }
    }
  }

  autoTable(doc, {
    ...tableBase(),
    startY: y,
    head: [["Fase", "Título da Fase", "Pacote", "Pacote de Trabalho", "ID", "Atividade"]],
    body: eapRows,
    styles: { fontSize: 7, cellPadding: 2 },
    columnStyles: {
      0: { cellWidth: 12 },
      1: { cellWidth: 32 },
      2: { cellWidth: 14 },
      3: { cellWidth: 38 },
      4: { cellWidth: 12 },
    },
  });

  // ── 3. PERT ──
  doc.addPage();
  y = sectionTitle(doc, 3, "PERT / CPM — Rede de Atividades", 20);

  doc.setFontSize(9);
  doc.setTextColor(...C.muted);
  doc.text(
    `Duração total: ${pertSummary.totalDuration} dias úteis  |  Caminho crítico: ${pertSummary.criticalPath.join(" → ")}  |  σ ≈ ±${pertSummary.stdDeviation} dias`,
    MARGIN,
    y
  );
  y += 8;

  autoTable(doc, {
    ...tableBase(),
    startY: y,
    head: [
      [
        "ID",
        "Atividade",
        "Pred.",
        "O",
        "M",
        "P",
        "D",
        "ES",
        "EF",
        "LS",
        "LF",
        "FT",
        "FL",
        "σ²",
        "Crít.",
      ],
    ],
    body: pertActivities.map((a) => [
      a.id,
      a.name,
      a.deps.join(", ") || "—",
      String(a.optimistic),
      String(a.mostLikely),
      String(a.pessimistic),
      String(a.expected),
      String(a.es),
      String(a.ef),
      String(a.ls),
      String(a.lf),
      String(a.slack),
      String(a.freeFloat),
      a.variance.toFixed(2),
      a.critical ? "✓" : "",
    ]),
    styles: { fontSize: 6.5, cellPadding: 1.8 },
    headStyles: { ...tableBase().headStyles, fontSize: 6.5 },
    didParseCell(data) {
      if (data.section === "body" && data.column.index === 14) {
        const row = pertActivities[data.row.index];
        if (row?.critical) {
          data.cell.styles.textColor = C.critical;
          data.cell.styles.fontStyle = "bold";
        }
      }
    },
  });

  y = subTitle(doc, "Modelo do Nó (ES | FL | EF / Atividade / LS | FT | LF)", (doc.lastAutoTable?.finalY ?? y) + 10);
  doc.setFontSize(8);
  doc.setTextColor(...C.muted);
  doc.text("FT = LS − ES  |  FL = ES(sucessor) − EF  |  D = (O + 4M + P) / 6", MARGIN, y);

  // ── 4. Curva S ──
  doc.addPage();
  y = sectionTitle(doc, 4, "Curva S — Gerenciamento do Valor Agregado (EVM)", 20);

  autoTable(doc, {
    ...tableBase(),
    startY: y,
    head: [["Indicador", "Valor", "Interpretação"]],
    body: [
      ["BAC — Orçamento no Término", formatBRL(evmIndicators.bac), "Orçamento aprovado no Charter"],
      ["PV — Valor Planejado", formatBRL(evmIndicators.pv), `Acumulado em ${evmIndicators.statusDate}`],
      ["EV — Valor Agregado", formatBRL(evmIndicators.ev), "Trabalho realmente concluído"],
      ["AC — Custo Real", formatBRL(evmIndicators.ac), "Custo efetivamente gasto"],
      ["SPI (EV/PV)", evmIndicators.spi.toFixed(2), `SV = ${formatBRL(evmIndicators.sv)}`],
      ["CPI (EV/AC)", evmIndicators.cpi.toFixed(2), `CV = ${formatBRL(evmIndicators.cv)}`],
      ["EAC — Estimativa no Término", formatBRL(evmIndicators.eac), "BAC / CPI"],
    ],
    columnStyles: { 0: { cellWidth: 55, fontStyle: "bold" }, 1: { cellWidth: 35, halign: "right" } },
  });

  y = subTitle(doc, "Valores Acumulados por Mês", (doc.lastAutoTable?.finalY ?? y) + 10);
  autoTable(doc, {
    ...tableBase(),
    startY: y,
    head: [["Mês", "Fase", "PV (Planejado)", "EV (Agregado)", "AC (Custo Real)"]],
    body: sCurveData.map((row) => [
      `${row.month}/2025`,
      row.label,
      formatBRL(row.pv),
      formatBRL(row.ev),
      formatBRL(row.ac),
    ]),
    columnStyles: {
      2: { halign: "right" },
      3: { halign: "right" },
      4: { halign: "right" },
    },
  });

  // Rodapé em todas as páginas (exceto capa)
  const totalPages = doc.getNumberOfPages();
  for (let i = 2; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFontSize(7);
    doc.setTextColor(...C.muted);
    doc.text(
      `${project.code} — Clínica Flow · Hub do Cricaré`,
      MARGIN,
      290
    );
    doc.text(`Página ${i - 1} de ${totalPages - 1}`, PAGE_W - MARGIN, 290, { align: "right" });
  }

  return doc;
}

export function downloadProjectPdf() {
  const doc = generateProjectPdf();
  doc.save(`${project.code}-clinica-flow.pdf`);
}
