#!/usr/bin/env python3
"""Build site-data.json for the AI Starter Kit site from the Markdown files in this repo.

Usage:  python3 scripts/build_site_data.py
Re-run it whenever Markdown files are added, removed or edited, then commit site-data.json.
Only real file contents are used; nothing is generated or rewritten.
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
REPO = "https://github.com/Razakworkemail/ai-starter-kit"

CATEGORIES = [
    {"id": "instructions", "label": "Instructions"},
    {"id": "prompts", "label": "Prompts"},
    {"id": "skills", "label": "Skills"},
    {"id": "local-ai", "label": "Local AI"},
    {"id": "about", "label": "About the kit"},
]


def first_heading(text):
    for line in text.splitlines():
        m = re.match(r"^#\s+(.*)", line)
        if m:
            return m.group(1).strip()
    return None


def frontmatter(text):
    if not text.startswith("---\n"):
        return {}
    end = text.find("\n---", 4)
    if end < 0:
        return {}
    out = {}
    for line in text[4:end].splitlines():
        if ":" in line:
            k, v = line.split(":", 1)
            out[k.strip()] = v.strip().strip('"')
    return out


def plain(md):
    md = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", md)
    return md.replace("**", "").replace("`", "").strip()


def summary(text, fm):
    if fm.get("description"):
        return fm["description"]
    body = text
    if body.startswith("---\n"):
        end = body.find("\n---", 4)
        body = body[end + 4:]
    paras, cur = [], []
    for line in body.splitlines():
        s = line.strip()
        skip = (not s or s.startswith(("#", "|", "```", "---", "-", "*", ">"))
                or re.match(r"^\d+\.", s))
        if skip:
            if cur:
                paras.append(" ".join(cur))
                cur = []
            continue
        cur.append(s)
    if cur:
        paras.append(" ".join(cur))
    s = plain(paras[0]) if paras else ""
    if len(s) > 220:
        s = s[:220].rsplit(" ", 1)[0].rstrip(",;:") + "…"
    return s


def item(path, category, kind="file"):
    rel = path.relative_to(ROOT).as_posix()
    text = path.read_text(encoding="utf-8")
    fm = frontmatter(text)
    return {
        "id": rel,
        "path": rel,
        "category": category,
        "kind": kind,
        "title": first_heading(text) or rel,
        "summary": summary(text, fm),
        "words": len(text.split()),
        "github": f"{REPO}/blob/main/{rel}",
        "content": text,
    }


def main():
    items = []
    for p in sorted((ROOT / "instructions").glob("*.md")):
        items.append(item(p, "instructions", "overview" if p.name == "README.md" else "file"))
    for p in sorted((ROOT / "prompts").glob("*.md")):
        items.append(item(p, "prompts", "overview" if p.name == "README.md" else "file"))
    sk = ROOT / "skills" / "README.md"
    if sk.exists():
        items.append(item(sk, "skills", "overview"))
    for p in sorted((ROOT / "skills").glob("*/SKILL.md")):
        items.append(item(p, "skills"))
    for p in sorted((ROOT / "local-ai").glob("*.md")):
        items.append(item(p, "local-ai", "guide"))
    items.append(item(ROOT / "README.md", "about", "overview"))

    readme = (ROOT / "README.md").read_text(encoding="utf-8")
    paras = [p.strip() for p in readme.split("\n\n")
               if p.strip() and not p.strip().startswith(("#", "**Browse it online:"))]
    counts = {c["id"]: sum(1 for i in items if i["category"] == c["id"] and i["kind"] != "overview")
              for c in CATEGORIES}
    counts["overviews"] = sum(1 for i in items if i["kind"] == "overview")
    counts["total"] = len(items)

    data = {
        "title": first_heading(readme) or "AI Starter Kit",
        "description": paras[0] if paras else "",
        "tagline": paras[1] if len(paras) > 1 else "",
        "repo": REPO,
        "categories": CATEGORIES,
        "counts": counts,
        "items": items,
    }
    out = ROOT / "site-data.json"
    out.write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"Wrote {out.relative_to(ROOT)} with {len(items)} items: {counts}")


if __name__ == "__main__":
    main()
