#!/usr/bin/env python3
"""
Gera o PDF estruturado do projeto Clínica Flow com tabelas profissionais.

Uso:
  pip install -r requirements.txt
  python scripts/generate_pdf.py

Saída: output/HUB-2025-001-clinica-flow.pdf
"""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_RIGHT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.platypus import (
    HRFlowable,
    PageBreak,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)

from data import (
    BUDGET,
    EAP,
    EVM,
    MILESTONES,
    OBJECTIVES,
    PERT,
    PERT_SUMMARY,
    PROJECT,
    RISKS,
    SCURVE,
    SCOPE_IN,
    SCOPE_OUT,
    TEAM,
    brl,
)

# ── Cores ──
DARK = colors.HexColor("#0f172a")
ACCENT = colors.HexColor("#10b981")
ACCENT_DARK = colors.HexColor("#065f46")
MUTED = colors.HexColor("#64748b")
ALT_ROW = colors.HexColor("#f1f5f9")
WHITE = colors.white
CRITICAL = colors.HexColor("#e879f9")

OUTPUT_DIR = Path(__file__).resolve().parent.parent / "output"


def section_heading(text: str, styles) -> list:
    return [
        Spacer(1, 6 * mm),
        Table(
            [[Paragraph(f"<b>{text}</b>", styles["Section"])]],
            colWidths=[180 * mm],
            style=TableStyle([
                ("BACKGROUND", (0, 0), (-1, -1), ACCENT_DARK),
                ("TEXTCOLOR", (0, 0), (-1, -1), WHITE),
                ("LEFTPADDING", (0, 0), (-1, -1), 8),
                ("TOPPADDING", (0, 0), (-1, -1), 6),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
            ]),
        ),
        Spacer(1, 4 * mm),
    ]


def make_table(data, col_widths=None, header=True, highlight_last=False):
    style_commands = [
        ("FONTNAME", (0, 0), (-1, -1), "Helvetica"),
        ("FONTSIZE", (0, 0), (-1, -1), 8),
        ("GRID", (0, 0), (-1, -1), 0.25, colors.HexColor("#e2e8f0")),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 5),
        ("RIGHTPADDING", (0, 0), (-1, -1), 5),
        ("TOPPADDING", (0, 0), (-1, -1), 4),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
    ]
    if header:
        style_commands += [
            ("BACKGROUND", (0, 0), (-1, 0), DARK),
            ("TEXTCOLOR", (0, 0), (-1, 0), WHITE),
            ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
            ("FONTSIZE", (0, 0), (-1, 0), 8),
        ]
        style_commands.append(
            ("ROWBACKGROUNDS", (0, 1), (-1, -1), [WHITE, ALT_ROW])
        )
    if highlight_last:
        style_commands += [
            ("BACKGROUND", (0, -1), (-1, -1), DARK),
            ("TEXTCOLOR", (0, -1), (-1, -1), WHITE),
            ("FONTNAME", (0, -1), (-1, -1), "Helvetica-Bold"),
        ]
    t = Table(data, colWidths=col_widths, repeatRows=1 if header else 0)
    t.setStyle(TableStyle(style_commands))
    return t


def build_pdf():
    OUTPUT_DIR.mkdir(exist_ok=True)
    out_path = OUTPUT_DIR / f"{PROJECT['code']}-clinica-flow.pdf"

    doc = SimpleDocTemplate(
        str(out_path),
        pagesize=A4,
        leftMargin=15 * mm,
        rightMargin=15 * mm,
        topMargin=15 * mm,
        bottomMargin=18 * mm,
        title=f"{PROJECT['name']} — Portfólio PM",
        author="Hub do Cricaré",
    )

    styles = getSampleStyleSheet()
    styles.add(ParagraphStyle(
        name="CoverTitle",
        fontSize=26,
        leading=30,
        textColor=WHITE,
        alignment=TA_CENTER,
        fontName="Helvetica-Bold",
    ))
    styles.add(ParagraphStyle(
        name="CoverSub",
        fontSize=11,
        leading=14,
        textColor=ACCENT,
        alignment=TA_CENTER,
    ))
    styles.add(ParagraphStyle(
        name="CoverMeta",
        fontSize=9,
        leading=13,
        textColor=colors.HexColor("#c8d0dc"),
        alignment=TA_CENTER,
    ))
    styles.add(ParagraphStyle(
        name="Section",
        fontSize=11,
        leading=14,
        textColor=WHITE,
        alignment=TA_LEFT,
    ))
    styles.add(ParagraphStyle(
        name="SubSection",
        fontSize=10,
        leading=12,
        textColor=ACCENT_DARK,
        fontName="Helvetica-Bold",
        spaceAfter=4,
    ))
    styles.add(ParagraphStyle(
        name="Body",
        fontSize=9,
        leading=12,
        textColor=MUTED,
    ))

    story = []

    # ── Capa ──
    cover_data = [
        [Spacer(1, 35 * mm)],
        [Paragraph("Clínica Flow", styles["CoverTitle"])],
        [Paragraph(PROJECT["tagline"], styles["CoverSub"])],
        [Spacer(1, 8 * mm)],
        [HRFlowable(width="100%", thickness=2, color=ACCENT)],
        [Spacer(1, 10 * mm)],
        [Paragraph("Portfólio de Gerenciamento de Projetos · PMBOK", styles["CoverMeta"])],
        [Spacer(1, 6 * mm)],
        [Paragraph(
            f"<b>Código:</b> {PROJECT['code']} &nbsp;|&nbsp; <b>Versão:</b> {PROJECT['version']}<br/>"
            f"<b>Cliente:</b> {PROJECT['client']}<br/>"
            f"<b>Gerente:</b> {PROJECT['manager']} &nbsp;|&nbsp; <b>Patrocinador:</b> {PROJECT['sponsor']}<br/>"
            f"<b>Período:</b> {PROJECT['start']} — {PROJECT['end']}<br/>"
            f"<b>Orçamento (BAC):</b> {brl(PROJECT['budget'])} &nbsp;|&nbsp; <b>Status:</b> {PROJECT['status']}",
            styles["CoverMeta"],
        )],
    ]
    cover_table = Table(cover_data, colWidths=[180 * mm])
    cover_table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), DARK),
        ("ALIGN", (0, 0), (-1, -1), "CENTER"),
    ]))
    story.append(cover_table)
    story.append(PageBreak())

    # ── 1. Charter ──
    story += section_heading("1. Project Charter — Identificação", styles)
    story.append(make_table(
        [["Campo", "Valor"]] + [
            ["Código do Projeto", PROJECT["code"]],
            ["Gerente do Projeto", PROJECT["manager"]],
            ["Patrocinador", PROJECT["sponsor"]],
            ["Cliente", PROJECT["client"]],
            ["Data de Início", PROJECT["start"]],
            ["Data de Término", PROJECT["end"]],
            ["Orçamento Total (BAC)", brl(PROJECT["budget"])],
            ["Status", PROJECT["status"]],
        ],
        col_widths=[55 * mm, 125 * mm],
    ))

    story.append(Spacer(1, 5 * mm))
    story.append(Paragraph("Objetivos do Projeto", styles["SubSection"]))
    story.append(make_table(
        [["Métrica", "Objetivo", "Descrição"]] + list(OBJECTIVES),
        col_widths=[22 * mm, 45 * mm, 113 * mm],
    ))

    story.append(Spacer(1, 5 * mm))
    story.append(Paragraph("Escopo do Projeto", styles["SubSection"]))
    max_s = max(len(SCOPE_IN), len(SCOPE_OUT))
    story.append(make_table(
        [["Dentro do Escopo", "Fora do Escopo"]]
        + [[SCOPE_IN[i] if i < len(SCOPE_IN) else "", SCOPE_OUT[i] if i < len(SCOPE_OUT) else ""] for i in range(max_s)],
        col_widths=[90 * mm, 90 * mm],
    ))

    story.append(Spacer(1, 5 * mm))
    story.append(Paragraph("Cronograma de Marcos", styles["SubSection"]))
    story.append(make_table(
        [["#", "Marco / Entrega", "Data Prevista", "Responsável"]]
        + [[str(m[0]), m[1], m[2], m[3]] for m in MILESTONES],
        col_widths=[10 * mm, 80 * mm, 40 * mm, 50 * mm],
    ))

    story.append(Spacer(1, 5 * mm))
    story.append(Paragraph("Orçamento", styles["SubSection"]))
    budget_rows = [[c, brl(v), f"{p}%"] for c, v, p in BUDGET]
    budget_rows.append(["TOTAL", brl(PROJECT["budget"]), "100%"])
    story.append(make_table(
        [["Categoria", "Valor Previsto", "% do Total"]] + budget_rows,
        col_widths=[90 * mm, 50 * mm, 40 * mm],
        highlight_last=True,
    ))

    story.append(PageBreak())
    story += section_heading("1. Project Charter (continuação)", styles)

    story.append(Paragraph("Riscos Principais", styles["SubSection"]))
    story.append(make_table(
        [["Risco", "Prob.", "Impacto", "Mitigação"]] + [list(r) for r in RISKS],
        col_widths=[70 * mm, 18 * mm, 18 * mm, 74 * mm],
    ))

    story.append(Spacer(1, 5 * mm))
    story.append(Paragraph("Equipe do Projeto", styles["SubSection"]))
    story.append(make_table(
        [["Nome", "Função"]] + [list(t) for t in TEAM],
        col_widths=[60 * mm, 120 * mm],
    ))

    # ── 2. EAP ──
    story.append(PageBreak())
    story += section_heading("2. Estrutura Analítica do Projeto (EAP / WBS)", styles)

    eap_rows = [["Fase", "Título da Fase", "Pacote", "Pacote de Trabalho", "ID", "Atividade"]]
    for fase_id, fase_title, pkg_id, pkg_title, tasks in EAP:
        for i, task in enumerate(tasks):
            eap_rows.append([
                fase_id if i == 0 else "",
                fase_title if i == 0 else "",
                pkg_id if i == 0 else "",
                pkg_title if i == 0 else "",
                f"{pkg_id}.{i + 1}",
                task,
            ])

    story.append(make_table(
        eap_rows,
        col_widths=[14 * mm, 38 * mm, 14 * mm, 42 * mm, 14 * mm, 58 * mm],
    ))

    # ── 3. PERT ──
    story.append(PageBreak())
    story += section_heading("3. PERT / CPM — Rede de Atividades", styles)
    story.append(Paragraph(
        f"Duração total: <b>{PERT_SUMMARY['duration']} dias úteis</b> &nbsp;|&nbsp; "
        f"Caminho crítico: <b>{PERT_SUMMARY['critical_path']}</b> &nbsp;|&nbsp; "
        f"σ ≈ ±{PERT_SUMMARY['sigma']} dias",
        styles["Body"],
    ))
    story.append(Spacer(1, 4 * mm))

    pert_header = ["ID", "Atividade", "Pred.", "O", "M", "P", "D", "ES", "EF", "LS", "LF", "FT", "FL", "σ²", "Crít."]
    pert_body = []
    for row in PERT:
        aid, name, pred, o, m, p, d, es, ef, ls, lf, ft, fl, var, crit = row
        pert_body.append([
            aid, name, pred or "—", str(o), str(m), str(p), str(d),
            str(es), str(ef), str(ls), str(lf), str(ft), str(fl),
            f"{var:.2f}", "✓" if crit else "",
        ])

    pert_table = make_table(
        [pert_header] + pert_body,
        col_widths=[8 * mm, 38 * mm, 12 * mm] + [9 * mm] * 12,
    )
    # Destacar linhas críticas
    extra = []
    for i, row in enumerate(PERT, start=1):
        if row[-1]:
            extra.append(("TEXTCOLOR", (0, i), (-1, i), CRITICAL))
            extra.append(("FONTNAME", (0, i), (0, i), "Helvetica-Bold"))
    pert_table.setStyle(TableStyle(extra))
    story.append(pert_table)

    story.append(Spacer(1, 5 * mm))
    story.append(Paragraph(
        "<b>Modelo do nó:</b> ES | FL | EF (topo) — Atividade — LS | FT | LF (base) &nbsp;|&nbsp; "
        "FT = LS − ES &nbsp;|&nbsp; FL = ES(sucessor) − EF &nbsp;|&nbsp; D = (O + 4M + P) / 6",
        styles["Body"],
    ))

    # ── 4. Curva S ──
    story.append(PageBreak())
    story += section_heading("4. Curva S — Gerenciamento do Valor Agregado (EVM)", styles)

    story.append(make_table(
        [["Indicador", "Valor", "Interpretação"]] + [
            ["BAC — Orçamento no Término", brl(EVM["bac"]), "Orçamento aprovado no Charter"],
            ["PV — Valor Planejado", brl(EVM["pv"]), f"Acumulado em {EVM['status_date']}"],
            ["EV — Valor Agregado", brl(EVM["ev"]), "Trabalho realmente concluído"],
            ["AC — Custo Real", brl(EVM["ac"]), "Custo efetivamente gasto"],
            ["SPI (EV/PV)", f"{EVM['spi']:.2f}", f"SV = {brl(EVM['sv'])}"],
            ["CPI (EV/AC)", f"{EVM['cpi']:.2f}", f"CV = {brl(EVM['cv'])}"],
            ["EAC — Estimativa no Término", brl(EVM["eac"]), "BAC / CPI"],
        ],
        col_widths=[55 * mm, 35 * mm, 90 * mm],
    ))

    story.append(Spacer(1, 5 * mm))
    story.append(Paragraph("Valores Acumulados por Mês", styles["SubSection"]))
    story.append(make_table(
        [["Mês", "Fase", "PV (Planejado)", "EV (Agregado)", "AC (Custo Real)"]]
        + [[m, f, brl(pv), brl(ev), brl(ac)] for m, f, pv, ev, ac in SCURVE],
        col_widths=[25 * mm, 55 * mm, 33 * mm, 33 * mm, 34 * mm],
    ))

    def footer(canvas, doc_):
        canvas.saveState()
        canvas.setFont("Helvetica", 7)
        canvas.setFillColor(MUTED)
        canvas.drawString(15 * mm, 10 * mm, f"{PROJECT['code']} — Clínica Flow · Hub do Cricaré")
        canvas.drawRightString(195 * mm, 10 * mm, f"Página {doc_.page}")
        canvas.restoreState()

    doc.build(story, onFirstPage=footer, onLaterPages=footer)
    print(f"PDF gerado: {out_path}")
    return out_path


if __name__ == "__main__":
    build_pdf()
