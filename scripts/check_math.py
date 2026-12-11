import re
from pathlib import Path

root = Path(__file__).resolve().parents[1]
files = list((root / "bilety").glob("*.md")) + [root / "README.md"]
ok = True
for path in files:
    text = path.read_text(encoding="utf-8")
    display = text.count("$$")
    if display % 2:
        ok = False
        print(f"unbalanced display: {path.name} count={display}")
    stripped = re.sub(r"\$\$[\s\S]+?\$\$", "", text)
    inline = stripped.count("$")
    if inline % 2:
        ok = False
        print(f"unbalanced inline: {path.name} count={inline}")
    if "\\begin{align}" in text or "\\begin{equation}" in text or "\\[" in text or "\\]" in text:
        ok = False
        print(f"unsupported environment: {path.name}")
print("ok" if ok else "fail")
