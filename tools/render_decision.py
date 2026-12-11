"""Render the decision memo.

Requires reportlab and pymupdf in the isolated docs environment.
Run from any directory:
  /tmp/opencode/md-d1-docs-env/bin/python /path/to/md-d1/tools/render_decision.py --check
"""
from pathlib import Path
import re
import sys

import pymupdf as fitz
from PIL import Image, ImageOps, ImageDraw
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import BaseDocTemplate, Frame, PageTemplate, Paragraph, Spacer, PageBreak, Table, TableStyle

ROOT = Path(__file__).resolve().parents[1]
SOURCE, OUTPUT = ROOT / "docs/decisao-tecnica.md", ROOT / "docs/decisao-tecnica.pdf"
PREVIEW = Path("/tmp/opencode/md-d1-doc-preview")
W, H = A4
L = R = 13 * mm
TOP, BOTTOM = 17 * mm, 19 * mm
NAVY = colors.HexColor("#17324D")
INK = colors.HexColor("#253342")
PALE = colors.HexColor("#EEF3F5")
MUTED = colors.HexColor("#657384")

def setup():
    fonts = Path("/usr/share/fonts/truetype/dejavu")
    for name, filename in (("DV", "DejaVuSans.ttf"), ("DVB", "DejaVuSans-Bold.ttf"),
                           ("DVM", "DejaVuSansMono.ttf")):
        if name not in pdfmetrics.getRegisteredFontNames():
            pdfmetrics.registerFont(TTFont(name, str(fonts / filename)))
    s = getSampleStyleSheet()
    s.add(ParagraphStyle("TitleX", fontName="DVB", fontSize=22, leading=26, textColor=NAVY, spaceAfter=12))
    s.add(ParagraphStyle("HeadX", fontName="DVB", fontSize=14.5, leading=18, textColor=NAVY, spaceAfter=8))
    s.add(ParagraphStyle("BodyX", fontName="DV", fontSize=10, leading=12.5, textColor=INK, spaceAfter=4))
    s.add(ParagraphStyle("BulletX", parent=s["BodyX"], leftIndent=13, firstLineIndent=-9, spaceAfter=3))
    s.add(ParagraphStyle("CellX", parent=s["BodyX"], fontSize=8.55, leading=10, spaceAfter=0))
    s.add(ParagraphStyle("CellHeadX", parent=s["CellX"], fontName="DVB", textColor=colors.white))
    return s

def markup(text):
    text = text.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
    text = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", text)
    return re.sub(r"`(.+?)`", r'<font name="DVM">\1</font>', text)

def on_page(canvas, doc):
    canvas.saveState()
    canvas.setStrokeColor(colors.HexColor("#D7E0E5"))
    canvas.line(L, 14*mm, W-R, 14*mm)
    canvas.setFont("DV", 7.7)
    canvas.setFillColor(MUTED)
    canvas.drawString(L, 9.5*mm, "DECISÃO TÉCNICA  •  ATENDIMENTO AO CLIENTE")
    canvas.drawRightString(W-R, 9.5*mm, f"{doc.page}  /  6")
    canvas.restoreState()

def parse_page(text, styles, title_page=False):
    lines, flow, i = text.strip().splitlines(), [], 0
    while i < len(lines):
        line = lines[i].strip()
        if not line:
            i += 1
        elif line.startswith("# "):
            flow.append(Paragraph(markup(line[2:]), styles["TitleX"])); i += 1
        elif line.startswith("## "):
            flow.append(Paragraph(markup(line[3:]), styles["HeadX"])); i += 1
        elif line.startswith("|"):
            rows = []
            while i < len(lines) and lines[i].strip().startswith("|"):
                cells = [c.strip() for c in lines[i].strip().strip("|").split("|")]
                if not all(re.fullmatch(r"[-: ]+", c or " ") for c in cells):
                    rows.append(cells)
                i += 1
            ncol = len(rows[0])
            available = W-L-R
            widths = ([available*.20, available*.20, available*.20, available*.20, available*.20]
                      if ncol == 5 else [available*.27, available*.49, available*.24])
            data = [[Paragraph(markup(c), styles["CellHeadX"] if r == 0 else styles["CellX"])
                     for c in row] for r, row in enumerate(rows)]
            table = Table(data, colWidths=widths, repeatRows=1)
            table.setStyle(TableStyle([
                ("BACKGROUND",(0,0),(-1,0),NAVY), ("ROWBACKGROUNDS",(0,1),(-1,-1),[colors.white,PALE]),
                ("GRID",(0,0),(-1,-1),.35,colors.HexColor("#CBD5DB")), ("VALIGN",(0,0),(-1,-1),"TOP"),
                ("LEFTPADDING",(0,0),(-1,-1),4),("RIGHTPADDING",(0,0),(-1,-1),4),
                ("TOPPADDING",(0,0),(-1,-1),3),("BOTTOMPADDING",(0,0),(-1,-1),3),
            ]))
            flow += [table, Spacer(1,5)]
        elif line.startswith("- "):
            flow.append(Paragraph("• "+markup(line[2:]), styles["BulletX"])); i += 1
        elif re.match(r"\d+\. ", line):
            flow.append(Paragraph(markup(line), styles["BulletX"])); i += 1
        else:
            parts = [line]; i += 1
            while i < len(lines) and lines[i].strip() and not lines[i].lstrip().startswith(("#","|","- ")) and not re.match(r"\d+\. ", lines[i].strip()):
                parts.append(lines[i].strip()); i += 1
            flow.append(Paragraph(markup(" ".join(parts)), styles["BodyX"]))
    return flow

def render():
    styles = setup()
    raw = SOURCE.read_text(encoding="utf-8")
    chunks = raw.split("<!-- PAGEBREAK -->")
    assert len(chunks) == 6, f"Esperados 5 marcadores, encontrados {len(chunks)-1}"
    story = []
    for idx, chunk in enumerate(chunks):
        story.extend(parse_page(chunk, styles))
        if idx < 5:
            story.append(PageBreak())
    doc = BaseDocTemplate(str(OUTPUT), pagesize=A4, leftMargin=L, rightMargin=R,
                          topMargin=TOP, bottomMargin=BOTTOM, title="Decisão técnica")
    doc.addPageTemplates(PageTemplate(id="memo", frames=Frame(L, BOTTOM, W-L-R, H-TOP-BOTTOM, id="body"), onPage=on_page))
    doc.build(story)

def norm(s):
    return re.sub(r"\s+", " ", s).strip().casefold()

def check():
    PREVIEW.mkdir(parents=True, exist_ok=True)
    render()
    doc = fitz.open(OUTPUT)
    assert len(doc) == 6, f"PDF tem {len(doc)} páginas"
    assert all(abs(p.rect.width-W)<1 and abs(p.rect.height-H)<1 for p in doc), "Página fora de A4"
    raw = SOURCE.read_text(encoding="utf-8")
    # Ensure every source paragraph and every table cell is represented in extracted PDF text.
    units = []
    for line in raw.splitlines():
        line = line.strip()
        if not line or line.startswith("<!--") or line.startswith("|---"):
            continue
        if line.startswith("|"):
            units.extend(c.strip() for c in line.strip("|").split("|"))
        elif line.startswith("#"):
            units.append(line.lstrip("# ").strip())
        elif line.startswith("- "):
            units.append(line[2:])
        else:
            units.append(line)
    extracted = norm("\n".join(p.get_text() for p in doc))
    for unit in units:
        plain = re.sub(r"[*`]", "", unit)
        assert norm(plain) in extracted, f"Conteúdo não encontrado: {plain[:100]}"
    for n, page in enumerate(doc, 1):
        assert len(page.get_text().strip()) > 500, f"Página vazia/quase vazia: {n}"
        for block in page.get_text("dict")["blocks"]:
            if "lines" not in block:
                continue
            for line in block["lines"]:
                for span in line["spans"]:
                    x0,y0,x1,y1 = span["bbox"]
                    assert x0 >= L-2 and x1 <= W-R+2, (n, span["text"], span["bbox"])
                    assert y0 >= 2 and y1 <= H-2, (n, span["text"], span["bbox"])
                    if y1 > H-BOTTOM+2:
                        assert y0 > H-16*mm, (n, span["text"], span["bbox"])
        pix = page.get_pixmap(matrix=fitz.Matrix(1.35,1.35), alpha=False)
        pix.save(str(PREVIEW / f"page-{n}.png"))
    thumbs = []
    for n in range(1,7):
        im = Image.open(PREVIEW/f"page-{n}.png").convert("RGB")
        im.thumbnail((470, 665))
        canvas = Image.new("RGB",(490,700),"white")
        canvas.paste(im,((490-im.width)//2,20))
        ImageDraw.Draw(canvas).text((12,675),f"Página {n}",fill="#17324D")
        thumbs.append(canvas)
    sheet = Image.new("RGB",(1470,1400),"#dce4e8")
    for i, im in enumerate(thumbs):
        sheet.paste(im,((i%3)*490,(i//3)*700))
    sheet.save(PREVIEW/"contact.png")
    print(f"OK: {len(doc)} páginas A4; texto integral, células e caixas validadas; previews em {PREVIEW}")

if __name__ == "__main__":
    check() if "--check" in sys.argv else render()
