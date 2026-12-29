// @cjnlyr/topjournal-figure — Morandi multi-panel specs + aesthetic rule checks.
// Rules constrain generation and review, not template type.

export const MORANDI = Object.freeze({
  mistBlue: "#486E91",
  terracotta: "#C06C46",
  sage: "#6F9280",
  ochre: "#C29E5E",
  slate: "#8E969E",
  taupe: "#A98A7D",
});

export const MORANDI_PALETTE = Object.freeze(Object.values(MORANDI));

export const MORANDI_PASTELS = Object.freeze([
  "#A8BCC9", "#D9AE9B", "#B3C4B8", "#DDC9A3", "#C4C9CE", "#CBB8AD",
]);

/** Multi-panel layout spec: 2-6 panels, labels (a)-(f), caption below. */
export function multiPanelSpec({ panels = 4, columns = 2, dpi = 300 } = {}) {
  if (!Number.isInteger(panels) || panels < 2 || panels > 6)
    throw new RangeError("panels must be an integer between 2 and 6");
  if (!Number.isInteger(columns) || columns < 1 || columns > panels)
    throw new RangeError("columns must be between 1 and panels");
  const rows = Math.ceil(panels / columns);
  return Object.freeze({
    panels, columns, rows, dpi,
    labels: Array.from({ length: panels }, (_, i) => `(${String.fromCharCode(97 + i)})`),
    captionPosition: "below",
    frame: "half",          // left + bottom spines only
    grid: "light",
    palette: MORANDI_PALETTE,
    font: { family: "serif", sizePt: 8, titleSizePt: 9 },
  });
}

const HEX = /^#[0-9a-fA-F]{6}$/;

/**
 * Aesthetic rule check. Rules constrain generation/review
 * (palette, font size, panels, evidence labels), not template type.
 * Returns { ok, violations: string[] }.
 */
export function checkAestheticRules(spec = {}) {
  const violations = [];
  const colors = spec.colors ?? spec.palette ?? [];
  for (const c of colors) {
    if (!HEX.test(c)) violations.push(`invalid color: ${c}`);
    else if (!MORANDI_PALETTE.includes(c.toUpperCase()) && !MORANDI_PASTELS.includes(c.toUpperCase()))
      violations.push(`non-Morandi color (explicit opt-in required): ${c}`);
  }
  if (spec.dpi !== undefined && spec.dpi < 300)
    violations.push(`dpi ${spec.dpi} below submission minimum 300`);
  if (spec.fontSizePt !== undefined && spec.fontSizePt < 7)
    violations.push(`font ${spec.fontSizePt}pt too small to read in print`);
  if (spec.panels !== undefined && (spec.panels < 1 || spec.panels > 6))
    violations.push(`panels ${spec.panels} outside 1-6`);
  if (spec.captionPosition !== undefined && spec.captionPosition !== "below")
    violations.push("caption must sit below the figure");
  if (spec.frame !== undefined && spec.frame !== "half")
    violations.push("frame should be half (left + bottom spines)");
  return { ok: violations.length === 0, violations };
}

export default { MORANDI, MORANDI_PALETTE, MORANDI_PASTELS, multiPanelSpec, checkAestheticRules };
