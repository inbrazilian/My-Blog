#!/usr/bin/env python3
import argparse
import json
from dataclasses import dataclass, asdict
from pathlib import Path

from pypdf import PdfReader


@dataclass
class Segment:
    book_number: int
    title: str
    page_start: int
    page_end: int
    pages: int


BOOK_TITLES = [
    "L'Énigme de la Forêt",
    "Le Mystère de NightGlen",
    "La Fontaine des Souhaits",
    "Les Héritiers de Demain",
    "La Ville Fantôme",
    "Les Quatre Royaumes",
    "Le Dernier Combat",
    "La Bataille Finale",
]


def split_into_books(total_pages: int) -> list[Segment]:
    chunk = total_pages // 8
    remainder = total_pages % 8
    segments = []
    start = 1
    for i, title in enumerate(BOOK_TITLES, start=1):
        extra = 1 if i <= remainder else 0
        size = chunk + extra
        end = start + size - 1
        segments.append(
            Segment(
                book_number=i,
                title=title,
                page_start=start,
                page_end=end,
                pages=size,
            )
        )
        start = end + 1
    return segments


def main() -> None:
    parser = argparse.ArgumentParser(description="Analyze and segment manuscript PDF")
    parser.add_argument("--input", required=True, help="Path to source PDF")
    parser.add_argument("--output", required=True, help="JSON output path")
    args = parser.parse_args()

    pdf_path = Path(args.input)
    reader = PdfReader(str(pdf_path))
    total_pages = len(reader.pages)

    sample_pages = [1, 2, 11, 101, 201, 301, 401, 501, 601]
    samples = {}
    for page_no in sample_pages:
        if page_no <= total_pages:
            text = (reader.pages[page_no - 1].extract_text() or "").strip()
            samples[str(page_no)] = text[:500]

    payload = {
        "source": str(pdf_path),
        "total_pages": total_pages,
        "segments": [asdict(s) for s in split_into_books(total_pages)],
        "sample_pages": samples,
    }

    out = Path(args.output)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")


if __name__ == "__main__":
    main()
