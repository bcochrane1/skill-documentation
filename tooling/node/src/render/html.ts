import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import type { BrandTokens } from "../brand/tokens.js";
import { renderCssVariables } from "../brand/tokens.js";
import { layoutDiagram } from "../diagram/layout.js";
import { renderDiagramSvg } from "../diagram/svg.js";
import type { DocumentSection, DocumentSpec } from "../schema/document.js";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function texture(tone: "navy" | "light"): string {
  return `<div class="ks-topo ks-topo--${tone}" aria-hidden="true">
    <svg width="100%" height="100%"><rect width="100%" height="100%" fill="url(#ks-topo-pattern)"/></svg>
  </div>`;
}

function sectionHeading(eyebrow: string | undefined, title: string, introduction?: string): string {
  return `<div class="ks-section-heading">
    ${eyebrow ? `<div class="ks-eyebrow">${escapeHtml(eyebrow)}</div>` : ""}
    <h2>${escapeHtml(title)}</h2>
    ${introduction ? `<p>${escapeHtml(introduction)}</p>` : ""}
  </div>`;
}

function renderSection(section: DocumentSection, tokens: BrandTokens): string {
  switch (section.type) {
    case "hero":
      return `<header class="ks-hero" id="${escapeHtml(section.id)}">
        ${texture("navy")}
        <div class="ks-facets" aria-hidden="true">
          <i></i><i></i><i></i>
        </div>
        <div class="ks-wrap ks-hero__content">
          ${section.eyebrow ? `<div class="ks-pill">${escapeHtml(section.eyebrow)}</div>` : ""}
          <h1>${escapeHtml(section.title)}</h1>
          <p>${escapeHtml(section.lede)}</p>
        </div>
      </header>`;

    case "prose":
      return `<section class="ks-section ${section.alternate ? "ks-section--alt" : ""}" id="${escapeHtml(section.id)}">
        ${section.alternate ? texture("light") : ""}
        <div class="ks-wrap ks-section__content">
          ${sectionHeading(section.eyebrow, section.title)}
          <div class="ks-prose">${section.body.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}</div>
        </div>
      </section>`;

    case "collection": {
      const className =
        section.pattern === "bold-number-grid"
          ? "ks-number-grid"
          : section.pattern === "circular-icon-grid"
            ? "ks-icon-grid"
            : "ks-card-grid";
      return `<section class="ks-section ${section.alternate ? "ks-section--alt" : ""}" id="${escapeHtml(section.id)}">
        ${section.alternate ? texture("light") : ""}
        <div class="ks-wrap ks-section__content">
          ${sectionHeading(section.eyebrow, section.title, section.introduction)}
          <div class="${className}">
            ${section.items
              .map((item, index) => {
                const accent = item.accent ?? (["blue", "cyan", "orange"][index % 3] as string);
                if (section.pattern === "bold-number-grid") {
                  return `<article class="ks-number-item">
                    <div class="ks-number">${String(index + 1).padStart(2, "0")}</div>
                    <div class="ks-number-rule"></div>
                    <h3>${escapeHtml(item.title)}</h3>
                    <p>${escapeHtml(item.description)}</p>
                  </article>`;
                }
                if (section.pattern === "circular-icon-grid") {
                  return `<article class="ks-icon-card">
                    <div class="ks-icon-badge ks-accent--${accent}" aria-hidden="true">${String(index + 1).padStart(2, "0")}</div>
                    ${item.label ? `<span class="ks-tag">${escapeHtml(item.label)}</span>` : ""}
                    <h3>${escapeHtml(item.title)}</h3>
                    <p>${escapeHtml(item.description)}</p>
                  </article>`;
                }
                return `<article class="ks-card ks-card--${accent}">
                  ${item.label ? `<span class="ks-tag">${escapeHtml(item.label)}</span>` : ""}
                  <h3>${escapeHtml(item.title)}</h3>
                  <p>${escapeHtml(item.description)}</p>
                </article>`;
              })
              .join("")}
          </div>
        </div>
      </section>`;
    }

    case "foundation":
      return `<section class="ks-section" id="${escapeHtml(section.id)}">
        <div class="ks-wrap">
          <div class="ks-foundation">
            ${texture("navy")}
            <div class="ks-foundation__content">
              ${sectionHeading("Shared foundation", section.title, section.introduction)}
              <div class="ks-foundation-grid">
                ${section.items
                  .map(
                    (item) => `<article>
                      <h3>${escapeHtml(item.title)}</h3>
                      <p>${escapeHtml(item.description)}</p>
                    </article>`
                  )
                  .join("")}
              </div>
              ${
                section.trustStatement
                  ? `<div class="ks-trust-strip"><strong>Governed by design</strong><span>${escapeHtml(section.trustStatement)}</span></div>`
                  : ""
              }
            </div>
          </div>
        </div>
      </section>`;

    case "diagram": {
      const svg = renderDiagramSvg(layoutDiagram(section.diagram), tokens);
      const nodesById = new Map(section.diagram.nodes.map((node) => [node.id, node]));
      const mobileSteps = section.diagram.nodes
        .slice()
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
        .map((node, index) => {
          const relationships = section.diagram.edges
            .filter((edge) => edge.from === node.id)
            .map((edge) => {
              const target = nodesById.get(edge.to);
              const prefix = edge.kind === "feedback" ? "Returns to" : "Flows to";
              const detail = edge.label ? ` — ${escapeHtml(edge.label)}` : "";
              return `<li><strong>${prefix} ${escapeHtml(target?.label ?? edge.to)}</strong>${detail}</li>`;
            })
            .join("");
          return `<li><span>${String(index + 1).padStart(2, "0")}</span><strong>${escapeHtml(node.label)}</strong>${node.description ? `<p>${escapeHtml(node.description)}</p>` : ""}${relationships ? `<ul class="ks-mobile-edges">${relationships}</ul>` : ""}</li>`;
        })
        .join("");
      return `<section class="ks-section ${section.alternate ? "ks-section--alt" : ""}" id="${escapeHtml(section.id)}">
        ${section.alternate ? texture("light") : ""}
        <div class="ks-wrap ks-section__content">
          ${sectionHeading("Architecture", section.title, section.introduction)}
          <figure class="ks-diagram-frame" data-pattern="${section.pattern}">
            <div class="ks-diagram-wide">${svg}</div>
            <ol class="ks-diagram-mobile" aria-label="${escapeHtml(section.diagram.title)}">${mobileSteps}</ol>
            <figcaption>${escapeHtml(section.diagram.subtitle ?? section.diagram.title)}</figcaption>
          </figure>
        </div>
      </section>`;
    }

    case "adr-explorer":
      return `<section class="ks-section ks-section--alt ks-adr-explorer" id="${escapeHtml(section.id)}">
        ${texture("light")}
        <div class="ks-wrap ks-section__content">
          ${sectionHeading("Architecture decisions", section.title, section.introduction)}
          <div class="ks-adr-grid">
            ${section.decisions
              .map(
                (adr) => `<a class="ks-adr-card" href="#${escapeHtml(adr.id)}" data-adr-id="${escapeHtml(adr.id)}">
                  <span class="ks-adr-status">${escapeHtml(adr.status)}</span>
                  <span class="ks-adr-date">${escapeHtml(adr.date)}</span>
                  <h3>${escapeHtml(adr.title)}</h3>
                  <p>${escapeHtml(adr.summary)}</p>
                  <span class="ks-adr-open">Read full decision →</span>
                </a>`
              )
              .join("")}
          </div>
          <div class="ks-adr-sources">
            ${section.decisions
              .map(
                (adr) => `<article class="ks-adr-source" id="${escapeHtml(adr.id)}">
                  <header><span class="ks-adr-status">${escapeHtml(adr.status)}</span><span class="ks-adr-date">${escapeHtml(adr.date)}</span><h3>${escapeHtml(adr.title)}</h3></header>
                  <h4>Context</h4>${adr.context.map((text) => `<p>${escapeHtml(text)}</p>`).join("")}
                  <h4>Decision</h4>${adr.decision.map((text) => `<p>${escapeHtml(text)}</p>`).join("")}
                  <h4>Consequences</h4>${adr.consequences.map((text) => `<p>${escapeHtml(text)}</p>`).join("")}
                  <p class="ks-adr-source-note">Source: ${escapeHtml(adr.source)}</p>
                </article>`
              )
              .join("")}
          </div>
        </div>
        <dialog class="ks-adr-drawer" aria-modal="true">
          <div class="ks-adr-drawer__bar"><span class="ks-eyebrow">Architecture decision record</span><button type="button" aria-label="Close architecture decision">×</button></div>
          <div class="ks-adr-drawer__content"></div>
        </dialog>
      </section>`;

    case "closing":
      return `<footer class="ks-closing" id="${escapeHtml(section.id)}">
        ${texture("navy")}
        <div class="ks-wrap ks-closing__content">
          <div class="ks-closing__brand"><img src="{{LOGO_DATA}}" alt="Kicksaw"></div>
          <div class="ks-closing__divider"></div>
          <div>
            <h2>${escapeHtml(section.title)}</h2>
            ${section.contactName ? `<strong>${escapeHtml(section.contactName)}</strong>` : ""}
            ${section.contactRole ? `<span>${escapeHtml(section.contactRole)}</span>` : ""}
            ${section.contactEmail ? `<a href="mailto:${escapeHtml(section.contactEmail)}">${escapeHtml(section.contactEmail)}</a>` : ""}
          </div>
        </div>
      </footer>`;
  }
}

function styles(tokens: BrandTokens): string {
  return `${renderCssVariables(tokens)}
  *{box-sizing:border-box}
  html{scroll-behavior:smooth}
  body{margin:0;background:var(--ks-white);color:var(--ks-charcoal);font-family:"Source Sans Pro",Arial,sans-serif;line-height:1.55}
  h1,h2,h3{font-family:Inter,Arial,sans-serif;line-height:1.12;margin:0;color:var(--ks-navy)}
  p{margin:0}
  a{color:var(--ks-blue)}
  .ks-progress{position:fixed;inset:0 auto auto 0;height:3px;width:0;background:linear-gradient(90deg,var(--ks-navy),var(--ks-blue),var(--ks-cyan));z-index:100}
  .ks-wrap{width:min(100% - 40px,1180px);margin:0 auto}
  .ks-topo{position:absolute;inset:0;pointer-events:none;overflow:hidden}
  .ks-topo--navy{color:var(--ks-cyan);opacity:.16}
  .ks-topo--light{color:var(--ks-navy);opacity:.08}
  .ks-hero{position:relative;overflow:hidden;background:var(--ks-navy);min-height:620px;color:var(--ks-white);display:flex;align-items:center}
  .ks-hero__content{position:relative;z-index:2;padding:112px 0;max-width:1180px}
  .ks-hero h1{font-size:clamp(48px,7vw,88px);max-width:820px;color:var(--ks-white);letter-spacing:-.035em}
  .ks-hero p{font-size:clamp(18px,2.1vw,24px);max-width:680px;margin-top:24px;color:rgba(255,255,255,.82)}
  .ks-pill{display:inline-block;margin-bottom:24px;border-radius:999px;padding:7px 16px;background:var(--ks-orange);font:700 12px Inter,Arial,sans-serif;letter-spacing:.08em;text-transform:uppercase}
  .ks-facets{position:absolute;right:-5%;top:-10%;width:48%;height:120%;opacity:.95}
  .ks-facets i{position:absolute;inset:0;clip-path:polygon(35% 0,100% 25%,65% 100%,0 70%);background:var(--ks-cyan)}
  .ks-facets i:nth-child(2){transform:translate(-18%,16%) scale(.82);background:var(--ks-blue)}
  .ks-facets i:nth-child(3){transform:translate(-34%,34%) scale(.62);background:var(--ks-navy);filter:brightness(1.45)}
  .ks-section{position:relative;padding:88px 0;overflow:hidden}
  .ks-section--alt{background:var(--ks-smoke)}
  .ks-section__content{position:relative;z-index:1}
  .ks-section-heading{max-width:760px;margin-bottom:38px}
  .ks-section-heading h2{font-size:clamp(34px,4vw,52px);letter-spacing:-.025em}
  .ks-section-heading>p{font-size:18px;margin-top:14px;max-width:700px}
  .ks-eyebrow{font:700 12px Inter,Arial,sans-serif;color:var(--ks-blue);letter-spacing:.12em;text-transform:uppercase;margin-bottom:12px}
  .ks-prose{max-width:780px;font-size:18px}
  .ks-prose p+p{margin-top:18px}
  .ks-number-grid,.ks-card-grid,.ks-icon-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
  .ks-number-item,.ks-card,.ks-icon-card{background:var(--ks-white);border:1px solid #dfe3e6;border-radius:8px;padding:26px;box-shadow:0 10px 26px -22px rgba(4,48,86,.4)}
  .ks-number-item{border-radius:0;box-shadow:none}
  .ks-number{font:800 36px Inter,Arial,sans-serif;color:var(--ks-blue)}
  .ks-number-item:nth-child(3n+2) .ks-number{color:#2aa9d6}
  .ks-number-item:nth-child(3n) .ks-number{color:var(--ks-orange)}
  .ks-number-rule{width:34px;height:3px;background:var(--ks-smoke);margin:8px 0 18px}
  .ks-number-item h3,.ks-card h3,.ks-icon-card h3{font-size:18px;margin-bottom:8px}
  .ks-card{border-top:4px solid var(--ks-navy)}
  .ks-card--blue{border-top-color:var(--ks-blue)}
  .ks-card--cyan{border-top-color:var(--ks-cyan)}
  .ks-card--orange{border-top-color:var(--ks-orange)}
  .ks-tag{display:inline-block;margin-bottom:10px;border-radius:999px;background:var(--ks-smoke);padding:3px 9px;font:700 10px Inter,Arial,sans-serif;text-transform:uppercase;letter-spacing:.06em}
  .ks-icon-card{text-align:center}
  .ks-icon-badge{width:48px;height:48px;border-radius:50%;margin:0 auto 14px;display:grid;place-items:center;color:var(--ks-white);font:700 12px Inter,Arial,sans-serif}
  .ks-accent--navy{background:var(--ks-navy)}.ks-accent--blue{background:var(--ks-blue)}.ks-accent--cyan{background:#2aa9d6}.ks-accent--orange{background:var(--ks-orange)}
  .ks-foundation{position:relative;overflow:hidden;border-radius:8px;background:linear-gradient(120deg,var(--ks-navy),#0a4a7a);padding:48px;color:var(--ks-white)}
  .ks-foundation__content{position:relative;z-index:1}
  .ks-foundation .ks-section-heading h2{color:var(--ks-white)}
  .ks-foundation .ks-section-heading p{color:rgba(255,255,255,.72)}
  .ks-foundation-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
  .ks-foundation-grid article{padding:20px;border:1px solid rgba(255,255,255,.17);border-radius:8px;background:rgba(255,255,255,.08)}
  .ks-foundation-grid h3{color:var(--ks-white);font-size:16px;margin-bottom:8px}
  .ks-foundation-grid p{color:rgba(255,255,255,.72)}
  .ks-trust-strip{display:flex;gap:16px;margin-top:20px;padding:14px 18px;border:1px dashed rgba(255,255,255,.3);border-radius:8px}
  .ks-trust-strip strong{color:var(--ks-cyan)}
  .ks-diagram-frame{margin:0;background:var(--ks-white);border:1px solid #dfe3e6;border-radius:8px;padding:24px;box-shadow:0 12px 30px -24px rgba(4,48,86,.4)}
  .ks-diagram-wide svg{display:block;width:100%;height:auto}
  .ks-diagram-mobile{display:none}
  .ks-diagram-frame figcaption{border-top:1px solid var(--ks-smoke);margin-top:14px;padding-top:14px;font-size:13px}
  .ks-adr-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
  .ks-adr-card{display:block;padding:24px;border:1px solid #dfe3e6;border-top:4px solid var(--ks-blue);border-radius:8px;background:var(--ks-white);box-shadow:0 10px 26px -22px rgba(4,48,86,.4);color:var(--ks-charcoal);text-decoration:none;transition:transform .18s ease,box-shadow .18s ease}
  .ks-adr-card:hover,.ks-adr-card:focus-visible{transform:translateY(-3px);box-shadow:0 16px 30px -22px rgba(4,48,86,.55)}
  .ks-adr-card:focus-visible,.ks-adr-drawer button:focus-visible{outline:3px solid var(--ks-cyan);outline-offset:3px}
  .ks-adr-card h3{margin:14px 0 8px;font-size:18px}.ks-adr-status,.ks-adr-date{font:700 10px Inter,Arial,sans-serif;text-transform:uppercase;letter-spacing:.07em}
  .ks-adr-status{border-radius:999px;padding:5px 9px;background:var(--ks-navy);color:var(--ks-white)}.ks-adr-date{margin-left:8px;opacity:.66}
  .ks-adr-open{display:block;margin-top:18px;color:var(--ks-blue);font:700 12px Inter,Arial,sans-serif}
  .ks-adr-sources{margin-top:40px}.js .ks-adr-sources{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
  .ks-adr-source{max-width:760px;padding:28px;border:1px solid #dfe3e6;border-radius:8px;background:var(--ks-white)}.ks-adr-source+.ks-adr-source{margin-top:18px}
  .ks-adr-source h3{margin:16px 0 24px;font-size:28px}.ks-adr-source h4{margin:24px 0 8px;color:var(--ks-blue)}.ks-adr-source p+p{margin-top:10px}.ks-adr-source-note{margin-top:28px;font-size:12px;opacity:.7}
  .ks-adr-drawer{position:fixed;inset:0 0 0 auto;width:min(720px,88vw);max-width:none;height:100dvh;max-height:none;margin:0;padding:0;border:0;background:var(--ks-white);box-shadow:-24px 0 60px rgba(4,48,86,.24)}
  .ks-adr-drawer::backdrop{background:rgba(4,48,86,.58)}.ks-adr-drawer__bar{position:sticky;top:0;z-index:1;display:flex;align-items:center;justify-content:space-between;padding:20px 28px;border-bottom:1px solid var(--ks-smoke);background:var(--ks-white)}
  .ks-adr-drawer__bar .ks-eyebrow{margin:0}.ks-adr-drawer button{width:42px;height:42px;border:0;border-radius:50%;background:var(--ks-navy);color:var(--ks-white);font:400 28px Arial,sans-serif;cursor:pointer}
  .ks-adr-drawer__content{padding:8px 28px 56px}.ks-adr-drawer__content .ks-adr-source{max-width:none;padding:0;border:0}body.ks-adr-open{overflow:hidden}
  .ks-closing{position:relative;overflow:hidden;background:var(--ks-navy);color:var(--ks-white);padding:70px 0}
  .ks-closing__content{position:relative;z-index:1;display:flex;align-items:center;gap:30px}
  .ks-closing__brand{display:flex;align-items:center;gap:10px;font:800 24px Inter,Arial,sans-serif}
  .ks-closing__brand img{width:42px;height:auto}
  .ks-closing__divider{width:1px;height:72px;background:rgba(255,255,255,.25)}
  .ks-closing h2{color:var(--ks-white);font-size:34px}
  .ks-closing strong,.ks-closing span,.ks-closing a{display:block;margin-top:4px;color:var(--ks-white)}
  .ks-legal{padding:16px 20px;background:var(--ks-navy);color:rgba(255,255,255,.7);font-size:12px;text-align:center}
  @media(max-width:860px){
    .ks-number-grid,.ks-card-grid,.ks-icon-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
    .ks-adr-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
    .ks-foundation-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
    .ks-facets{opacity:.42;width:70%}
  }
  @media(max-width:619px){
    .ks-wrap{width:min(100% - 32px,1180px)}
    .ks-hero{min-height:540px}.ks-hero__content{padding:80px 0}.ks-hero h1{font-size:44px}
    .ks-section{padding:62px 0}
    .ks-number-grid,.ks-card-grid,.ks-icon-grid,.ks-foundation-grid{grid-template-columns:1fr}
    .ks-adr-grid{grid-template-columns:1fr}.ks-adr-drawer{inset:0;width:100vw}.ks-adr-drawer__bar,.ks-adr-drawer__content{padding-left:20px;padding-right:20px}
    .ks-foundation{padding:30px 22px}
    .ks-diagram-wide{display:none}
    .ks-diagram-mobile{display:grid;gap:10px;margin:0;padding:0;list-style:none}
    .ks-diagram-mobile>li{position:relative;border:1px solid #dfe3e6;border-top:3px solid var(--ks-blue);border-radius:8px;padding:16px 16px 16px 58px}
    .ks-diagram-mobile>li>span{position:absolute;left:16px;top:16px;font:800 18px Inter,Arial,sans-serif;color:var(--ks-blue)}
    .ks-diagram-mobile>li>strong{display:block;color:var(--ks-navy);font-family:Inter,Arial,sans-serif}
    .ks-diagram-mobile>li>p{margin-top:4px}
    .ks-mobile-edges{margin:10px 0 0;padding:10px 0 0;border-top:1px dotted #cbd3d8;list-style:none;font-size:12px}.ks-mobile-edges li{padding:0;border:0;background:none;box-shadow:none}.ks-mobile-edges li+li{margin-top:6px}.ks-mobile-edges strong{display:inline;color:var(--ks-blue);font-size:12px}
    .ks-closing__content{align-items:flex-start;flex-direction:column}.ks-closing__divider{display:none}
  }
  @media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}.ks-adr-card{transition:none}}
  @media print{.ks-progress,.ks-adr-grid,.ks-adr-drawer{display:none!important}.ks-section{break-inside:avoid}.ks-hero,.ks-closing,.ks-foundation{print-color-adjust:exact;-webkit-print-color-adjust:exact}.js .ks-adr-sources{position:static;width:auto;height:auto;overflow:visible;clip-path:none;white-space:normal}.ks-adr-source{break-inside:avoid}}`;
}

export async function renderDocumentHtml(
  spec: DocumentSpec,
  tokens: BrandTokens,
  root = process.cwd()
): Promise<string> {
  const logo = await readFile(resolve(root, "branding/assets/icon-mark.png"));
  const logoData = `data:image/png;base64,${logo.toString("base64")}`;
  const sections = spec.sections.map((section) => renderSection(section, tokens)).join("\n");
  const sourceSummary = spec.sources.map((source) => source.label).join(" · ");
  const confidentiality =
    spec.artifact.confidentiality === "public"
      ? "Public"
      : spec.artifact.confidentiality === "confidential"
        ? "Confidential"
        : "Internal";

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="description" content="${escapeHtml(spec.artifact.purpose)}">
  <title>${escapeHtml(spec.artifact.title)}</title>
  <style>${styles(tokens)}</style>
</head>
<body>
  <div class="ks-progress" id="ks-progress" aria-hidden="true"></div>
  <svg width="0" height="0" aria-hidden="true">
    <defs>
      <pattern id="ks-topo-pattern" width="240" height="180" patternUnits="userSpaceOnUse">
        <g fill="none" stroke="currentColor" stroke-width="1.4">
          <path d="M-10 70 Q45 8 112 54 T250 42"/>
          <path d="M-20 116 Q36 58 105 98 T260 86"/>
          <path d="M22 154 Q74 105 142 140 T250 132"/>
        </g>
      </pattern>
    </defs>
  </svg>
  <main>
    ${sections.replaceAll("{{LOGO_DATA}}", logoData)}
  </main>
  <footer class="ks-legal">Copyright © ${spec.artifact.copyrightYear} Kicksaw · ${confidentiality} · Sources: ${escapeHtml(sourceSummary)}</footer>
  <div hidden id="ks-artifact-meta"
    data-patterns="${escapeHtml(spec.sections.map((section) => section.pattern).join(","))}"
    data-sources="${escapeHtml(sourceSummary)}"
    data-confidentiality="${confidentiality}">
    Copyright © ${spec.artifact.copyrightYear} Kicksaw · ${confidentiality} · Sources: ${escapeHtml(sourceSummary)}
  </div>
  <script>
    (() => {
      document.documentElement.classList.add("js");
      const progress = document.getElementById("ks-progress");
      const update = () => {
        const max = document.documentElement.scrollHeight - innerHeight;
        progress.style.width = (max > 0 ? scrollY / max * 100 : 100) + "%";
      };
      addEventListener("scroll", update, { passive: true });
      update();
      document.querySelectorAll(".ks-adr-explorer").forEach((explorer) => {
        const drawer = explorer.querySelector(".ks-adr-drawer");
        const content = drawer?.querySelector(".ks-adr-drawer__content");
        const close = drawer?.querySelector("button");
        let trigger = null;
        if (!drawer || !content || !close) return;
        explorer.querySelectorAll(".ks-adr-card[data-adr-id]").forEach((link) => {
          link.addEventListener("click", (event) => {
            event.preventDefault();
            const source = explorer.querySelector("#" + CSS.escape(link.dataset.adrId));
            if (!source) return;
            trigger = link;
            content.replaceChildren(source.cloneNode(true));
            const heading = content.querySelector("h3");
            if (heading) {
              heading.id = explorer.id + "-drawer-title";
              drawer.setAttribute("aria-labelledby", heading.id);
            }
            drawer.showModal();
            document.body.classList.add("ks-adr-open");
            close.focus();
          });
        });
        close.addEventListener("click", () => drawer.close());
        drawer.addEventListener("click", (event) => {
          if (event.target === drawer) drawer.close();
        });
        drawer.addEventListener("close", () => {
          document.body.classList.remove("ks-adr-open");
          content.replaceChildren();
          trigger?.focus();
        });
      });
    })();
  </script>
</body>
</html>`;
}
