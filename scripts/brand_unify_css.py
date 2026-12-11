"""One-time brand pass (Dec 10, 2026): bring the inner pages' CSS into the home page's type and colour.

RN: the homepage is the brand; every other page still used the old look (thin serif, red italic headlines, dark pill
buttons). This rewrites rules in place so there is one system, without touching the homepage (its rules all live under
.gl in app/gallery.css, which this script never opens; the three class names the home shares with globals.css, .nav,
.note and .lede, are left alone, and so is the site-wide focus ring).

  Display headings (h1, h2, h3, h4 in Playfair)  -> Playfair 800, letter-spacing no tighter than -.035em (home: h1/h2 800)
  Playfair body copy (bigcopy, thesis, ledes)    -> Inter 600 (home .lede)
  Playfair counters (numbers, index spans)       -> IBM Plex Mono 500 (home plaques, timecode)
  Old red accents #9c3d2f #db5c48 #df5d48        -> ink

Run once: python3 scripts/brand_unify_css.py; it is idempotent.
"""
import re, sys, pathlib

RED = re.compile(r"#(9c3d2f|db5c48|df5d48)\b", re.I)
KEEP = (":where(a,button):focus-visible", ".nav", ".note", ".lede", ".mark", ".portfolioHome")
PARA = re.compile(r"(bigcopy|thesis|Thesis|lede|recipientWhy|connectRoles|>p|\bp\b|conversationQuestions p)")
COUNTER = re.compile(r"(\bspan\b|\.num\b|Jump span)")
HEAD = re.compile(r"\bh[1-4]\b|strong")

def fix_rule(sel, body):
    s = sel.strip()
    if s in KEEP or s.startswith(":where(a,button)"):
        return body
    if "Playfair" in body:
        if HEAD.search(s.split(",")[-1]) and not s.endswith(" em"):
            body = re.sub(r"font-weight:\s*(300|400|500|600)", "font-weight:800", body)
            if "font-weight" not in body:
                body += ";font-weight:800"
            body = re.sub(r"letter-spacing:\s*-\.0(4|5|6|7|8|9)\d*em", "letter-spacing:-.035em", body)
        elif COUNTER.search(s):
            body = re.sub(r'font-family:\s*["\']?Playfair Display["\']?,\s*Georgia,\s*serif', "font-family:'IBM Plex Mono',ui-monospace,monospace", body)
            body = re.sub(r"font-weight:\s*\d+", "font-weight:500", body)
        elif PARA.search(s):
            body = re.sub(r'font-family:\s*["\']?Playfair Display["\']?,\s*(Georgia,\s*)?serif', "font-family:Inter,system-ui,sans-serif", body)
            body = re.sub(r"font-weight:\s*\d+", "font-weight:600", body)
            if "font-weight" not in body:
                body += ";font-weight:600"
    body = RED.sub("var(--ink,#17251d)", body)
    return body

def run(path):
    p = pathlib.Path(path)
    css = p.read_text()
    out = re.sub(r"([^{}]+)\{([^{}]*)\}", lambda m: m.group(1) + "{" + fix_rule(re.sub(r"/\*.*?\*/", "", m.group(1), flags=re.S), m.group(2)) + "}", css)
    if out != css:
        p.write_text(out)
        print("changed", path)

if __name__ == "__main__":
    for f in sys.argv[1:]:
        run(f)
