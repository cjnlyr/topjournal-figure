# @cjnlyr/topjournal-figure

Morandi multi-panel figure specs and aesthetic rule checks for journal figures. Zero dependencies, ES modules.

Rules constrain generation and review (palette, font size, panels, evidence labels) — not template type. Morandi is the true default; alternative palettes need explicit opt-in.

## Install

Published via GitHub Packages. Add to `.npmrc`:

```
@cjnlyr:registry=https://npm.pkg.github.com
```

Then:

```bash
npm install @cjnlyr/topjournal-figure
```

## Usage

```js
import { MORANDI_PALETTE, multiPanelSpec, checkAestheticRules } from "@cjnlyr/topjournal-figure";

const spec = multiPanelSpec({ panels: 6, columns: 3 });
// { rows: 2, labels: ["(a)",...,"(f)"], captionPosition: "below", frame: "half", dpi: 300, palette: [...] }

const result = checkAestheticRules({ colors: MORANDI_PALETTE, dpi: 300, fontSizePt: 8, panels: 4 });
// { ok: true, violations: [] }
```

## API

- `MORANDI` / `MORANDI_PALETTE` / `MORANDI_PASTELS` — default Morandi earth palette.
- `multiPanelSpec({ panels, columns, dpi })` — 2–6 panel layout spec, caption below, half frame, light grid.
- `checkAestheticRules(spec)` — returns `{ ok, violations }` for palette, dpi ≥ 300, font ≥ 7pt, panel count, caption position, frame.

Companion Python workflow: https://github.com/cjnlyr/topjournal-fig-workflow

MIT
