# Tooling & Publishing Pipeline

## Status: Reference
## Last Updated: 2026-03-29

---

## What We Have Now

### Installed Tools

| Tool | Type | What It Does | Status |
|:-----|:-----|:-------------|:-------|
| **md-to-pdf** | npm (global) | Converts markdown to PDF with CSS styling. Likely how the current cover PDF was generated. | Installed |
| **PyMuPDF** | Python | PDF manipulation — merge, split, extract pages, add metadata. Can combine cover + manuscript into a single PDF. | Installed |
| **pypdf** | Python | PDF reading, merging, splitting, watermarking. Lighter than PyMuPDF. | Installed |
| **markdown-it-py** | Python | Markdown parsing and rendering. Can be used for custom markdown-to-HTML pipelines. | Installed |
| **Python 3** | Runtime | Available for scripting any custom pipeline steps. | Installed |

### Current Workflow (Inferred)

1. Write in markdown (`.md`) with embedded CSS styling (Georgia serif, A5/letter page size, justified text, chapter breaks)
2. Use `md-to-pdf` to convert to styled PDF
3. Manually combine cover + content in a PDF viewer or via PyMuPDF
4. Export plain text (`.txt`) version for platforms that need it

---

## What to Install Later

### Priority 1: Pandoc (The Swiss Army Knife)

- **What**: Universal document converter. Markdown to ePub, DOCX, LaTeX/PDF, HTML, and 40+ other formats.
- **Install**: `winget install JohnMacFarlane.Pandoc` or download from pandoc.org
- **Why You Need It**:
  - **ePub export** — AO3 readers can download ePub. Wattpad readers want ePub. Calibre e-readers want ePub. Pandoc is the cleanest path from markdown to ePub.
  - **DOCX export** — If you ever query an agent or submit to BBC Writers Room, they want Word docs.
  - **LaTeX PDF** — Professional typesetting. Better than `md-to-pdf` for print-quality output (proper kerning, ligatures, widow/orphan control).
- **Key Commands**:
  ```bash
  # Markdown to ePub
  pandoc book.md -o book.epub --metadata title="The Beat That Shook The Void" --toc

  # Markdown to DOCX
  pandoc book.md -o book.docx

  # Markdown to print-quality PDF (requires LaTeX)
  pandoc book.md -o book.pdf --pdf-engine=xelatex
  ```

### Priority 2: Calibre (Ebook Management)

- **What**: Open-source ebook library manager + format converter. GUI and CLI.
- **Install**: `winget install calibre.calibre` or download from calibre-ebook.com
- **Why You Need It**:
  - Converts between ePub, MOBI, AZW3 (Kindle), PDF, and more
  - Built-in ebook editor for fine-tuning ePub formatting
  - Metadata management (author, series name, cover image, description)
  - Serves as a local library for all versions of all stories in the series
- **Key Commands**:
  ```bash
  # Convert ePub to Kindle format
  ebook-convert book.epub book.azw3

  # Add metadata
  ebook-meta book.epub --title "The Beat That Shook The Void" --authors "626Labs" --series "Doctor Who: The Beat Goes On" --series-index 1
  ```

### Priority 3: LaTeX (via MiKTeX or TeX Live)

- **What**: Professional typesetting system. Required for Pandoc's highest-quality PDF output.
- **Install**: `winget install MiKTeX.MiKTeX` (Windows) — lighter than TeX Live, auto-installs packages on demand
- **Why You Need It**: `md-to-pdf` produces good PDFs. LaTeX produces *beautiful* PDFs — proper typography, microtypography (character protrusion, font expansion), precise page breaks, professional headers/footers.
- **When**: Only install when you want print-quality output. Not needed for screen/web distribution.

### Optional: Sigil (ePub Editor)

- **What**: Open-source WYSIWYG ePub editor
- **Install**: Download from sigil-ebook.com
- **Why**: Fine-grained control over ePub internals — CSS, chapter structure, metadata, cover embedding. Useful if Pandoc's ePub output needs polish.

### Optional: Weasyprint (Python HTML-to-PDF)

- **Install**: `pip install weasyprint`
- **Why**: Renders HTML+CSS to PDF using a proper CSS paging model. More control than `md-to-pdf`, less overhead than LaTeX. Good middle ground.

---

## Publishing Pipeline by Platform

### AO3 (Archive of Our Own)

- **Format needed**: Plain text or HTML pasted into the web editor
- **Pipeline**: Markdown → clean HTML (via `markdown-it-py` or Pandoc)
- **Chapter handling**: AO3 supports multi-chapter works natively. Post each chapter separately.
- **Cover**: Upload as a work image. AO3 supports embedded images in the work summary.

### Wattpad

- **Format needed**: Plain text pasted into web editor, or import from DOCX/Google Docs
- **Pipeline**: Markdown → DOCX (via Pandoc) → upload; or paste plain text directly
- **Chapter handling**: Each chapter is a separate "part." Serialise weekly.
- **Cover**: Upload as the story cover image (the purple/gold design is ready).

### ePub Distribution (General)

- **Pipeline**: Markdown → Pandoc → ePub → Calibre (metadata + cover embed) → distribute
- **Cover**: Embed via Calibre or Pandoc's `--epub-cover-image` flag
- **Metadata**: Title, author, series name, series index, description, language

### Print-Ready PDF

- **Pipeline**: Markdown → Pandoc + LaTeX → PDF (or Markdown → Weasyprint → PDF)
- **Cover**: Merge cover PDF + interior PDF via PyMuPDF
- **Trim size**: A5 (148mm × 210mm) matches the Target novelisation format. Already set in your CSS.
- **Current method** (`md-to-pdf`): Works for screen PDFs. Upgrade to LaTeX for print.

### Reddit / Tumblr / Discord (Promotional Excerpts)

- **Format needed**: Plain text or markdown (Reddit supports markdown natively)
- **Pipeline**: Extract chapter text directly from `.txt` or `.md` source files
- **No conversion needed**: Just copy and paste.

---

## Automation Ideas (Future)

### Build Script

A single script that takes the markdown source and produces all output formats:

```bash
#!/bin/bash
# build.sh — Generate all distribution formats from source markdown

SOURCE="The_Beat_That_Shook_The_Void_BOOK.md"
COVER="cover.png"
TITLE="The Beat That Shook The Void"
AUTHOR="626Labs"
SERIES="Doctor Who: The Beat Goes On"

# ePub
pandoc "$SOURCE" -o output/book.epub \
  --metadata title="$TITLE" \
  --metadata author="$AUTHOR" \
  --epub-cover-image="$COVER" \
  --toc

# DOCX (for submissions)
pandoc "$SOURCE" -o output/book.docx

# Print PDF (requires LaTeX)
pandoc "$SOURCE" -o output/book_print.pdf \
  --pdf-engine=xelatex \
  --variable geometry:a5paper \
  --variable fontsize=11pt

# Screen PDF (current method)
md-to-pdf "$SOURCE" --dest output/book_screen.pdf

# Plain text (for AO3/Reddit)
pandoc "$SOURCE" -o output/book.txt -t plain

# Add ebook metadata via Calibre
ebook-meta output/book.epub \
  --title "$TITLE" \
  --authors "$AUTHOR" \
  --series "$SERIES" \
  --series-index 1

echo "All formats generated in output/"
```

### Series Template

As the series grows (multiple stories, multiple Doctors), maintain a consistent build:

```
02_SHORT_STORIES/
├── The Beat That Shook The Void/
│   ├── final/
│   │   ├── chapters/          ← individual chapter .txt files (already exists)
│   │   ├── book.md            ← full manuscript
│   │   ├── cover.png          ← cover art
│   │   └── output/            ← generated formats (epub, pdf, docx, txt)
│   └── drafts/                ← working drafts
├── Story_02_Cavern/
│   ├── final/
│   │   ├── chapters/
│   │   ├── book.md
│   │   ├── cover.png
│   │   └── output/
│   └── drafts/
```

Each story follows the same structure. The build script works identically for each. The cover template (purple/gold, swap subtitle line per story) maintains visual consistency.

---

## File Format Reference

| Format | Extension | Use Case | Tool |
|:-------|:----------|:---------|:-----|
| Markdown | `.md` | Source / writing | Any editor |
| Plain Text | `.txt` | AO3, Reddit, Discord | Direct copy or Pandoc |
| HTML | `.html` | AO3 rich text, web posting | Pandoc or markdown-it-py |
| ePub | `.epub` | Ebook readers, distribution | Pandoc + Calibre |
| MOBI/AZW3 | `.mobi`/`.azw3` | Kindle | Calibre |
| PDF (screen) | `.pdf` | Online reading, sharing | md-to-pdf |
| PDF (print) | `.pdf` | Physical copies, submissions | Pandoc + LaTeX |
| DOCX | `.docx` | Agent queries, BBC Writers Room | Pandoc |
| Fountain | `.fountain` | Screenplay format | Already in use |

---

## Next Steps

- [ ] Install Pandoc (`winget install JohnMacFarlane.Pandoc`)
- [ ] Test ePub generation from current manuscript
- [ ] Install Calibre when ready for ebook library management
- [ ] Create `output/` directory in the final story folder
- [ ] Build the shell script when the second story is ready (proves the template)
- [ ] Install LaTeX only when print-quality PDF is needed
