import { resolve } from "node:path";
import pptxgen from "pptxgenjs";
import type { BrandTokens } from "../brand/tokens.js";
import { pptxColor } from "../brand/tokens.js";
import { layoutDiagram, type LayoutDiagram } from "../diagram/layout.js";
import type { DocumentSection, DocumentSpec } from "../schema/document.js";

const slideWidth = 13.333;
const slideHeight = 7.5;

function addFooter(
  pptx: pptxgen,
  slide: pptxgen.Slide,
  tokens: BrandTokens,
  page: number,
  year: number
): void {
  slide.addShape(pptx.ShapeType.line, {
    x: 0,
    y: 7.42,
    w: slideWidth,
    h: 0,
    line: { color: pptxColor(tokens.colors.blue), width: 3 }
  });
  slide.addText(`Copyright © ${year} Kicksaw`, {
    x: 0.45,
    y: 7.16,
    w: 3,
    h: 0.18,
    fontFace: tokens.bodyFont,
    fontSize: 8,
    color: pptxColor(tokens.colors.charcoal),
    margin: 0
  });
  slide.addText(String(page).padStart(2, "0"), {
    x: 12.45,
    y: 7.14,
    w: 0.4,
    h: 0.2,
    fontFace: tokens.headingFont,
    fontSize: 8,
    bold: true,
    color: pptxColor(tokens.colors.blue),
    align: "right",
    margin: 0
  });
}

function addSlideTitle(
  slide: pptxgen.Slide,
  tokens: BrandTokens,
  title: string,
  eyebrow?: string
): void {
  if (eyebrow) {
    slide.addText(eyebrow.toUpperCase(), {
      x: 0.65,
      y: 0.45,
      w: 5,
      h: 0.2,
      fontFace: tokens.headingFont,
      fontSize: 9,
      bold: true,
      color: pptxColor(tokens.colors.blue),
      charSpacing: 1.4,
      margin: 0
    });
  }
  slide.addText(title, {
    x: 0.65,
    y: eyebrow ? 0.76 : 0.52,
    w: 11.8,
    h: 0.65,
    fontFace: tokens.headingFont,
    fontSize: 28,
    bold: true,
    color: pptxColor(tokens.colors.navy),
    margin: 0,
    breakLine: false
  });
}

function nodeStyle(
  kind: LayoutDiagram["nodes"][number]["kind"],
  tokens: BrandTokens
): { fill: string; line: string; text: string; detail: string } {
  if (kind === "primary" || kind === "foundation") {
    return {
      fill: pptxColor(tokens.colors.navy),
      line: pptxColor(tokens.colors.navy),
      text: pptxColor(tokens.colors.white),
      detail: pptxColor(tokens.colors.cyan)
    };
  }
  if (kind === "review") {
    return {
      fill: pptxColor(tokens.colors.white),
      line: pptxColor(tokens.colors.orange),
      text: pptxColor(tokens.colors.navy),
      detail: pptxColor(tokens.colors.charcoal)
    };
  }
  if (kind === "output") {
    return {
      fill: pptxColor(tokens.colors.cyan),
      line: pptxColor(tokens.colors.blue),
      text: pptxColor(tokens.colors.navy),
      detail: pptxColor(tokens.colors.navy)
    };
  }
  return {
    fill: kind === "external" ? pptxColor(tokens.colors.smoke) : pptxColor(tokens.colors.white),
    line: kind === "external" ? pptxColor(tokens.colors.blue) : "DFE3E6",
    text: pptxColor(tokens.colors.navy),
    detail: pptxColor(tokens.colors.charcoal)
  };
}

function addDiagram(
  pptx: pptxgen,
  slide: pptxgen.Slide,
  layout: LayoutDiagram,
  tokens: BrandTokens
): void {
  const frame = { x: 0.55, y: 1.35, w: 12.23, h: 5.35 };
  const scaleX = frame.w / layout.width;
  const scaleY = frame.h / layout.height;
  const sx = (value: number) => frame.x + value * scaleX;
  const sy = (value: number) => frame.y + value * scaleY;

  slide.addShape(pptx.ShapeType.roundRect, {
    ...frame,
    rectRadius: 0.06,
    fill: { color: pptxColor(tokens.colors.white) },
    line: { color: "DFE3E6", width: 1 }
  });

  for (const group of layout.groups) {
    slide.addShape(pptx.ShapeType.roundRect, {
      x: sx(group.x),
      y: sy(group.y),
      w: group.width * scaleX,
      h: group.height * scaleY,
      fill: { color: pptxColor(tokens.colors.smoke), transparency: 50 },
      line: { color: pptxColor(tokens.colors.blue), transparency: 60, dashType: "dash" }
    });
    slide.addText(group.label.toUpperCase(), {
      x: sx(group.x) + 0.08,
      y: sy(group.y) + 0.05,
      w: Math.max(1, group.width * scaleX - 0.16),
      h: 0.18,
      fontFace: tokens.headingFont,
      fontSize: 7,
      bold: true,
      color: pptxColor(tokens.colors.blue),
      margin: 0
    });
  }

  for (const edge of layout.edges) {
    for (let index = 1; index < edge.points.length; index += 1) {
      const start = edge.points[index - 1]!;
      const end = edge.points[index]!;
      slide.addShape(pptx.ShapeType.line, {
        x: sx(start.x),
        y: sy(start.y),
        w: (end.x - start.x) * scaleX,
        h: (end.y - start.y) * scaleY,
        line: {
          color:
            edge.kind === "feedback"
              ? pptxColor(tokens.colors.orange)
              : pptxColor(tokens.colors.blue),
          width: 1.5,
          dashType: edge.dashed || edge.kind === "feedback" ? "dash" : "solid",
          endArrowType: index === edge.points.length - 1 ? "triangle" : "none"
        }
      });
    }
    if (edge.label) {
      slide.addText(edge.label, {
        x: sx(edge.labelPoint.x) - 0.45,
        y: sy(edge.labelPoint.y) - 0.09,
        w: 0.9,
        h: 0.18,
        fontFace: tokens.bodyFont,
        fontSize: 6.5,
        bold: true,
        color: pptxColor(tokens.colors.charcoal),
        fill: { color: pptxColor(tokens.colors.white) },
        align: "center",
        margin: 0.02
      });
    }
  }

  for (const node of layout.nodes) {
    const style = nodeStyle(node.kind, tokens);
    const x = sx(node.x);
    const y = sy(node.y);
    const w = node.width * scaleX;
    const h = node.height * scaleY;
    slide.addShape(pptx.ShapeType.roundRect, {
      x,
      y,
      w,
      h,
      fill: { color: style.fill },
      line: { color: style.line, width: node.kind === "review" ? 1.5 : 1 }
    });
    slide.addShape(pptx.ShapeType.rect, {
      x,
      y,
      w,
      h: 0.04,
      fill: {
        color:
          node.kind === "review"
            ? pptxColor(tokens.colors.orange)
            : pptxColor(tokens.colors.cyan)
      },
      line: { color: style.line, transparency: 100 }
    });
    slide.addText(node.label, {
      x: x + 0.08,
      y: y + 0.18,
      w: w - 0.16,
      h: node.description ? h * 0.4 : h - 0.28,
      fontFace: tokens.headingFont,
      fontSize: 9,
      bold: true,
      color: style.text,
      align: "center",
      valign: "middle",
      margin: 0.02,
      fit: "shrink"
    });
    if (node.description) {
      slide.addText(node.description, {
        x: x + 0.08,
        y: y + h * 0.56,
        w: w - 0.16,
        h: h * 0.28,
        fontFace: tokens.bodyFont,
        fontSize: 6.5,
        color: style.detail,
        align: "center",
        valign: "middle",
        margin: 0.02,
        fit: "shrink"
      });
    }
  }
}

function renderSectionSlide(
  pptx: pptxgen,
  section: DocumentSection,
  tokens: BrandTokens,
  page: number,
  year: number,
  logoPath: string
): void {
  const slide = pptx.addSlide();

  if (section.type === "hero") {
    slide.background = { color: pptxColor(tokens.colors.navy) };
    slide.addShape(pptx.ShapeType.chevron, {
      x: 9.2,
      y: -0.5,
      w: 5.2,
      h: 8.4,
      rotate: 180,
      fill: { color: pptxColor(tokens.colors.cyan) },
      line: { color: pptxColor(tokens.colors.cyan), transparency: 100 }
    });
    slide.addShape(pptx.ShapeType.chevron, {
      x: 8.45,
      y: 1.1,
      w: 4.6,
      h: 6.5,
      rotate: 180,
      fill: { color: pptxColor(tokens.colors.blue) },
      line: { color: pptxColor(tokens.colors.blue), transparency: 100 }
    });
    if (section.eyebrow) {
      slide.addText(section.eyebrow.toUpperCase(), {
        x: 0.7,
        y: 1.2,
        w: 4.8,
        h: 0.28,
        fontFace: tokens.headingFont,
        fontSize: 10,
        bold: true,
        color: pptxColor(tokens.colors.white),
        fill: { color: pptxColor(tokens.colors.orange) },
        margin: 0.08,
        breakLine: false
      });
    }
    slide.addText(section.title, {
      x: 0.7,
      y: 1.75,
      w: 7.4,
      h: 2.2,
      fontFace: tokens.headingFont,
      fontSize: 38,
      bold: true,
      color: pptxColor(tokens.colors.white),
      margin: 0,
      fit: "shrink"
    });
    slide.addText(section.lede, {
      x: 0.72,
      y: 4.3,
      w: 6.8,
      h: 1,
      fontFace: tokens.bodyFont,
      fontSize: 18,
      color: "DCE7EF",
      margin: 0,
      fit: "shrink"
    });
    return;
  }

  if (section.type === "closing") {
    slide.background = { color: pptxColor(tokens.colors.navy) };
    slide.addImage({ path: logoPath, x: 0.8, y: 2.9, w: 0.78, h: 0.68 });
    slide.addShape(pptx.ShapeType.line, {
      x: 2.05,
      y: 2.65,
      w: 0,
      h: 1.3,
      line: { color: pptxColor(tokens.colors.white), transparency: 70, width: 1 }
    });
    slide.addText(section.title, {
      x: 2.45,
      y: 2.68,
      w: 5.5,
      h: 0.65,
      fontFace: tokens.headingFont,
      fontSize: 28,
      bold: true,
      color: pptxColor(tokens.colors.white),
      margin: 0
    });
    const contact = [section.contactName, section.contactRole, section.contactEmail]
      .filter(Boolean)
      .join("\n");
    if (contact) {
      slide.addText(contact, {
        x: 2.48,
        y: 3.42,
        w: 4,
        h: 0.8,
        fontFace: tokens.bodyFont,
        fontSize: 12,
        color: pptxColor(tokens.colors.cyan),
        margin: 0
      });
    }
    return;
  }

  const title = section.title;
  addSlideTitle(slide, tokens, title, section.type === "diagram" ? "Architecture" : undefined);

  if (section.type === "prose") {
    slide.addText(section.body.join("\n\n"), {
      x: 0.75,
      y: 1.65,
      w: 11.6,
      h: 4.9,
      fontFace: tokens.bodyFont,
      fontSize: 18,
      color: pptxColor(tokens.colors.charcoal),
      margin: 0,
      breakLine: false,
      fit: "shrink",
      valign: "top"
    });
  } else if (
    section.type === "collection" ||
    section.type === "foundation" ||
    section.type === "adr-explorer"
  ) {
    const items =
      section.type === "adr-explorer"
        ? section.decisions.map((adr) => ({
            title: adr.title,
            description: `${adr.status.toUpperCase()} · ${adr.summary}`
          }))
        : section.items;
    const columns = Math.min(4, Math.max(2, items.length));
    const gap = 0.18;
    const cardWidth = (12 - gap * (columns - 1)) / columns;
    items.slice(0, 8).forEach((item, index) => {
      const row = Math.floor(index / columns);
      const column = index % columns;
      const x = 0.65 + column * (cardWidth + gap);
      const y = 1.65 + row * 2.35;
      const accent = [tokens.colors.blue, tokens.colors.orange, tokens.colors.cyan][
        index % 3
      ]!;
      slide.addShape(pptx.ShapeType.roundRect, {
        x,
        y,
        w: cardWidth,
        h: 2.05,
        fill: { color: pptxColor(tokens.colors.white) },
        line: { color: "DFE3E6", width: 1 },
        shadow: { type: "outer", color: pptxColor(tokens.colors.navy), opacity: 0.12, blur: 1, angle: 45, offset: 1 }
      });
      slide.addShape(pptx.ShapeType.rect, {
        x,
        y,
        w: cardWidth,
        h: 0.05,
        fill: { color: pptxColor(accent) },
        line: { color: pptxColor(accent), transparency: 100 }
      });
      if (section.type === "collection" && section.pattern === "bold-number-grid") {
        slide.addText(String(index + 1).padStart(2, "0"), {
          x: x + 0.18,
          y: y + 0.2,
          w: 0.55,
          h: 0.35,
          fontFace: tokens.headingFont,
          fontSize: 20,
          bold: true,
          color: pptxColor(accent),
          margin: 0
        });
      }
      slide.addText(item.title, {
        x: x + 0.18,
        y: y + 0.68,
        w: cardWidth - 0.36,
        h: 0.42,
        fontFace: tokens.headingFont,
        fontSize: 13,
        bold: true,
        color: pptxColor(tokens.colors.navy),
        margin: 0,
        fit: "shrink"
      });
      slide.addText(item.description, {
        x: x + 0.18,
        y: y + 1.18,
        w: cardWidth - 0.36,
        h: 0.58,
        fontFace: tokens.bodyFont,
        fontSize: 9,
        color: pptxColor(tokens.colors.charcoal),
        margin: 0,
        fit: "shrink"
      });
    });
  } else if (section.type === "diagram") {
    addDiagram(pptx, slide, layoutDiagram(section.diagram), tokens);
  }

  addFooter(pptx, slide, tokens, page, year);
}

export async function writeDocumentPptx(
  spec: DocumentSpec,
  tokens: BrandTokens,
  outputPath: string,
  root: string
): Promise<void> {
  const pptx = new pptxgen();
  pptx.layout = "LAYOUT_WIDE";
  pptx.author = spec.artifact.author ?? "Kicksaw";
  pptx.company = "Kicksaw";
  pptx.subject = spec.artifact.purpose;
  pptx.title = spec.artifact.title;
  pptx.theme = {
    headFontFace: tokens.headingFont,
    bodyFontFace: tokens.bodyFont
  };

  const logoPath = resolve(root, "branding/assets/icon-mark.png");
  spec.sections.forEach((section, index) => {
    renderSectionSlide(
      pptx,
      section,
      tokens,
      index + 1,
      spec.artifact.copyrightYear,
      logoPath
    );
  });
  await pptx.writeFile({ fileName: outputPath, compression: true });
}
