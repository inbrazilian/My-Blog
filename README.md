# La Sorcière de Shadowthorn — Saga Structuring Workspace

This repository contains a production-ready restructuring package for converting the original 684-page Portuguese manuscript into an 8-volume fantasy saga, plus a translation pipeline blueprint for literary French output.

## Outputs

- `output/saga_restructuring.md` — complete editorial architecture:
  - 8-book structure
  - proposed table of contents per volume
  - character arc analysis
  - world timeline
  - French-facing publication structure
- `output/manuscript_diagnostics.json` — extraction diagnostics from the source PDF.
- `scripts/analyze_manuscript.py` — local manuscript analyzer and segmenter.
- `scripts/translation_pipeline.md` — full process for Portuguese → literary French production.

## Usage

```bash
python scripts/analyze_manuscript.py \
  --input data/manuscript.pdf \
  --output output/manuscript_diagnostics.json
```

