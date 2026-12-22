#!/usr/bin/env python3
"""Flag explicit HMI anti-patterns. Usage: check_hmi.py <file-or-folder>."""
import pathlib
import re
import sys

RULES = [
    ("gradient", r"\b(?:repeating-)?(?:linear|radial|conic)-gradient\s*\(|\bbg-(?:gradient|linear|radial|conic)-"),
    ("glass/blur", r"\bbackdrop-filter\s*:(?!\s*none\b)|\bbackdrop-blur(?:-[\w]+)?\b"),
    ("shadow/glow", r"\b(?:box|text)-shadow\s*:(?!\s*none\b)|\bdrop-shadow\s*\(|\b(?:shadow|drop-shadow)-(?:2xs|xs|sm|md|lg|xl|2xl|inner)\b"),
    ("shimmer/bounce", r"\banimate-(?:shimmer|bounce|pulse)\b|@keyframes\s+shimmer\b|\btype\s*:\s*['\"]spring['\"]"),
    ("viewport units", r"\b100(?:[dls]?v[wh])\b|\b[wh]-screen\b"),
    ("pure black/white", r"#(?:000|fff|000000|ffffff)(?![a-f\d])"),
    ("pill radius", r"\brounded-full\b|\bborder-radius\s*:\s*\d{3,}px\b"),
    ("colored side stripe", r"\bborder-(?:left|right|inline-start|inline-end)\s*:[^;{}]*\bvar\(\s*--(?:critical|warning|energized)\s*\)|\bclass(?:Name)?\s*=\s*(['\"])(?=[^'\"]*\bborder-(?:l|r|s|e)-[248]\b)(?=[^'\"]*\bborder-(?:red|amber|orange|yellow|blue|green)-\d+\b)"),
    ("emoji in markup", r"(?:>|(?:aria-label|title)\s*=\s*['\"])[^<>\r\n]*[\U0001F300-\U0001F6FF\U0001F900-\U0001FAFF]"),
    ("greeting in markup", r">\s*(?:welcome back|good morning|good afternoon|good evening|hello there)\b"),
    ("remote runtime asset", r"\bsrc\s*=\s*['\"](?:https?:)?//|"
     r"<link\b(?=[^>]*\brel\s*=\s*['\"](?:stylesheet|preload|modulepreload|icon)['\"])[^>]*\bhref\s*=\s*['\"](?:https?:)?//|"
     r"(?:@import\s+|url\(\s*)['\"]?(?:https?:)?//"),
]
RULES = [(name, re.compile(pattern, re.IGNORECASE)) for name, pattern in RULES]
EXT = {".html", ".css", ".scss", ".js", ".jsx", ".ts", ".tsx", ".vue", ".svelte"}
SKIP = {"node_modules", "dist", "build", ".git"}


def main(args):
    if len(args) != 1 or not pathlib.Path(args[0]).exists():
        sys.exit("usage: check_hmi.py <existing file or folder>")
    root = pathlib.Path(args[0])
    files = [root] if root.is_file() else sorted(
        p for p in root.rglob("*")
        if p.is_file() and p.suffix.lower() in EXT
        and not SKIP.intersection(p.relative_to(root).parts)
    )
    if not files:
        sys.exit("no UI source files found")
    found = 0
    for file in files:
        for number, line in enumerate(file.read_text(encoding="utf-8", errors="replace").splitlines(), 1):
            for name, pattern in RULES:
                if pattern.search(line):
                    print(f"{file}:{number}: {name}")
                    found += 1
    print(f"{len(files)} files scanned, {found} findings")
    return int(found > 0)


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
