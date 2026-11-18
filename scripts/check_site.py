#!/usr/bin/env python3
"""Check local HTML references, duplicate IDs and shared component markers."""

from html.parser import HTMLParser
from pathlib import Path
from typing import List, Optional, Tuple
from urllib.parse import unquote, urlsplit


ROOT = Path(__file__).resolve().parent.parent


class PageParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.links: List[Tuple[str, str]] = []
        self.ids: List[str] = []

    def handle_starttag(self, tag: str, attrs: List[Tuple[str, Optional[str]]]) -> None:
        values = dict(attrs)
        if values.get("id"):
            self.ids.append(values["id"] or "")
        for attribute in ("href", "src"):
            value = values.get(attribute)
            if value:
                self.links.append((attribute, value))


def main() -> int:
    errors: List[str] = []
    pages = sorted(ROOT.glob("*.html"))
    parsed = {}  # type: dict[Path, PageParser]

    for page in pages:
        source = page.read_text(encoding="utf-8")
        parser = PageParser()
        parser.feed(source)
        parsed[page] = parser

        duplicate_ids = sorted({item for item in parser.ids if parser.ids.count(item) > 1})
        if duplicate_ids:
            errors.append(f"{page.name}: duplicate IDs: {', '.join(duplicate_ids)}")
        if "SHARED NAVIGATION START" not in source:
            errors.append(f"{page.name}: shared navigation marker missing")
        if "SHARED FOOTER START" not in source:
            errors.append(f"{page.name}: shared footer marker missing")

    for page, parser in parsed.items():
        for attribute, raw_value in parser.links:
            value = unquote(raw_value)
            parts = urlsplit(value)
            if parts.scheme or value.startswith(("mailto:", "tel:", "javascript:")):
                continue
            if value == "#":
                continue
            target_path = page if not parts.path else (page.parent / parts.path).resolve()
            if not target_path.exists():
                errors.append(f"{page.name}: broken {attribute} '{raw_value}'")
                continue
            if parts.fragment and target_path.suffix.lower() == ".html":
                target_parser = parsed.get(target_path)
                if target_parser and parts.fragment not in target_parser.ids:
                    errors.append(f"{page.name}: missing anchor '{raw_value}'")

    if errors:
        print("Site check failed:")
        for error in errors:
            print(f"- {error}")
        return 1

    print(f"Site check passed: {len(pages)} pages, no broken local links or duplicate IDs.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
