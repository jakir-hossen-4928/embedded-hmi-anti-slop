#!/usr/bin/env python3
"""Text scan for banned HMI patterns. Usage: check_hmi.py <file-or-folder>"""
import re, sys, pathlib

RULES = [
    ("gradient", r"(linear|radial|conic)-gradient\s*\(|bg-gradient-"),
    ("glass/blur", r"backdrop-filter|backdrop-blur"),
    ("shadow", r"(box-shadow|text-shadow)\s*:(?!\s*none)|drop-shadow|\bshadow-(md|lg|xl|2xl)\b"),
    ("shimmer/bounce", r"shimmer|animate-(bounce|pulse)|type\s*:\s*['\"]spring"),
    ("viewport units", r"\b100v[wh]\b|\b(w|h)-screen\b"),
    ("pure black/white", r"#(000|fff|000000|ffffff)\b"),
    ("runtime CDN", r"(src|href)\s*=\s*['\"]https?://|@import\s+(url\()?['\"]?https?://"),
]
EXT = {".html", ".css", ".scss", ".js", ".jsx", ".ts", ".tsx", ".vue", ".svelte"}
SKIP = {"node_modules", "dist", "build", ".git"}

if len(sys.argv) != 2 or not pathlib.Path(sys.argv[1]).exists():
    sys.exit("usage: check_hmi.py <existing file or folder>")
root = pathlib.Path(sys.argv[1])
files = [root] if root.is_file() else [p for p in root.rglob("*") if p.suffix in EXT and not SKIP & set(p.relative_to(root).parts)]
if not files:
    sys.exit("no UI source files found")
found = 0
for f in files:
    for n, line in enumerate(f.read_text(errors="ignore").splitlines(), 1):
        for name, pat in RULES:
            if re.search(pat, line, re.I):
                print(f"{f}:{n}: {name}")
                found += 1
print(f"{len(files)} files scanned, {found} findings")
sys.exit(1 if found else 0)
