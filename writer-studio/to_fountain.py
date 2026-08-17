"""Write a Fountain copy of The Beat That Shook The Void for STAR's sweep.

THE SOURCE IS NEVER TOUCHED. This reads the draft and writes a separate file
beside it; the markdown in 02_SHORT_STORIES stays exactly as written.

WHY EVERY PIECE GETS ITS OWN HEADING and not just every chapter. STAR's web app
splits a pasted draft with `web/fountain.js`, which cuts at `INT.`, `EXT.`,
`EST.`, `INT./EXT.` or a leading period. Marking only the eight chapters would
produce eight scenes of roughly 17,000 characters each, and the server refuses
any scene over 8,000 — so the paste would fail on the first chapter. The split
points here are the draft's OWN `---` scene breaks, with paragraph boundaries
used only where a break is still too long, so nothing is ever cut mid-paragraph.

That last part matters more than it looks. STAR's claim extractor has to quote a
claim character for character out of what it is given, and a piece that stops
mid-paragraph hands it half a sentence — which is then a quote that cannot be
matched back to the page it came from.

A leading period is Fountain's forced scene heading. It is the right marker for
prose: it tells the parser "this is a scene" without pretending a chapter
heading is a slugline it is not.

Run:  python writer-studio/to_fountain.py
Out:  02_SHORT_STORIES/The Beat That Shook The Void/The_Beat_That_Shook_The_Void.fountain
"""

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BOOK = ROOT / "02_SHORT_STORIES" / "The Beat That Shook The Void"
SRC = BOOK / "drafts" / "The_Beat_That_Shook_The_Void_STORY.md"
OUT = BOOK / "The_Beat_That_Shook_The_Void.fountain"

CEILING = 7800  # under STAR's 8,000, with room for the heading prefix


def paragraphs(body: str, heading: str) -> list[str]:
    """`body` cut at blank lines so no piece exceeds the ceiling."""
    if len(body) <= CEILING:
        return [body]
    out: list[str] = []
    current = ""
    for para in body.split("\n\n"):
        if current and len(current) + len(para) + 2 > CEILING:
            out.append(current.strip())
            current = f"{heading} (cont.)\n\n{para}"
        else:
            current = f"{current}\n\n{para}" if current else para
    if current.strip():
        out.append(current.strip())
    return out


def pieces() -> list[str]:
    text = SRC.read_text(encoding="utf-8")

    # The story only. Everything from the review pass down is notes ABOUT the
    # draft, and sweeping it would have the department fact-checking our own
    # commentary.
    cut = text.find("## DRAFT NOTES")
    story = text[:cut] if cut > 0 else text
    story = story[story.index("### CHAPTER 1") :]

    found: list[str] = []
    for chapter in re.split(r"\n(?=### CHAPTER )", story):
        heading = chapter.splitlines()[0].strip()
        for number, part in enumerate(re.split(r"\n---+\n", chapter)):
            part = part.strip()
            if not part:
                continue
            # Every piece carries its chapter heading, so a verdict returned
            # against scene 19 can be found on the page.
            body = part if number == 0 else f"{heading} (cont.)\n\n{part}"
            found.extend(paragraphs(body, heading))

    # Fragments too short to assert anything cost an extraction call and return
    # nothing. A scene break followed by one line of dialogue is a real thing in
    # this draft and there are two of them.
    return [p for p in found if len(p) > 120]


def main() -> None:
    lines = [
        "Title: The Beat That Shook The Void",
        "Credit: A Doctor Who Special Adventure",
        "",
    ]
    counts: dict[str, int] = {}
    for piece in pieces():
        head, _, body = piece.partition("\n")
        chapter = head.strip().lstrip("#").strip().replace(" (cont.)", "")
        counts[chapter] = counts.get(chapter, 0) + 1
        # Numbered within the chapter, so "scene 19" can be found on the page
        # without counting scene breaks by hand.
        lines += [f".{chapter} — {counts[chapter]}", "", body.strip(), ""]

    OUT.write_text("\n".join(lines), encoding="utf-8")

    text = OUT.read_text(encoding="utf-8")
    headings = [line for line in text.splitlines() if line.startswith(".")]
    largest = max(len(p) for p in pieces())
    print(f"wrote {OUT.relative_to(ROOT)}")
    print(f"  {len(text):,} characters, {len(headings)} forced scene headings")
    print(f"  largest piece {largest:,} (STAR refuses over 8,000)")
    if largest > 8000:
        raise SystemExit("a piece is over STAR's ceiling — the paste would fail")


if __name__ == "__main__":
    main()
