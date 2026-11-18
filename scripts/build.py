#!/usr/bin/env python3
"""Inject shared navigation and footer components into deployable HTML pages."""

from pathlib import Path
import re


ROOT = Path(__file__).resolve().parent.parent
COMPONENTS = ROOT / "components"

NAV_START = "<!-- SHARED NAVIGATION START -->"
NAV_END = "<!-- SHARED NAVIGATION END -->"
FOOTER_START = "<!-- SHARED FOOTER START -->"
FOOTER_END = "<!-- SHARED FOOTER END -->"


def replace_region(source: str, start: str, end: str, content: str) -> str:
    pattern = re.compile(re.escape(start) + r".*?" + re.escape(end), re.DOTALL)
    replacement = f"{start}\n{content.rstrip()}\n{end}"
    if pattern.search(source):
        return pattern.sub(replacement, source, count=1)
    return source


def bootstrap_region(source: str, pattern: str, start: str, end: str, content: str) -> str:
    """Replace a legacy inline component when shared markers are not present yet."""
    if start in source:
        return source
    replacement = f"{start}\n{content.rstrip()}\n{end}"
    return re.sub(pattern, replacement, source, count=1, flags=re.DOTALL)


def main() -> None:
    navigation = (COMPONENTS / "navigation.html").read_text(encoding="utf-8")
    footer = (COMPONENTS / "footer.html").read_text(encoding="utf-8")

    pages = sorted(ROOT.glob("*.html"))
    for page in pages:
        source = page.read_text(encoding="utf-8")
        updated = bootstrap_region(
            source,
            r'<nav class="nav".*?</nav>.*?<div class="nav-mobile".*?</div>',
            NAV_START,
            NAV_END,
            navigation,
        )
        updated = bootstrap_region(
            updated,
            r'<footer class="footer".*?</footer>',
            FOOTER_START,
            FOOTER_END,
            footer,
        )
        updated = replace_region(updated, NAV_START, NAV_END, navigation)
        updated = replace_region(updated, FOOTER_START, FOOTER_END, footer)
        if updated != source:
            page.write_text(updated, encoding="utf-8")
            print(f"built {page.name}")


if __name__ == "__main__":
    main()
