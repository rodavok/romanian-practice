#!/usr/bin/env python3
"""Turns the Kindle book into plain text for reading (book/ is git-ignored; the book is not ours to publish).
Setup:  python3 -m venv .venv-book && .venv-book/bin/pip install mobi
Usage:  .venv-book/bin/python tools/book-text.py book/complete-romanian.azw3
Writes book/extracted/ (the unpacked EPUB) and book/text/partNNNN.txt, with the book's cedilla s/t and caron a
normalised to the comma-below and breve forms the app uses (ș ț ă). Chapter map: see CLAUDE.md."""
import sys, os, shutil, mobi
src = sys.argv[1] if len(sys.argv) > 1 else "book/complete-romanian.azw3"
os.chdir(os.path.dirname(os.path.abspath(src)) + "/..")
if os.path.exists("book/extracted"): shutil.rmtree("book/extracted")
tmp, _ = mobi.extract(src); shutil.move(tmp, "book/extracted")
os.chdir("book")
import re, glob, html

from html.parser import HTMLParser
BLOCK = {"p","div","h1","h2","h3","h4","h5","h6","li","tr","br","table","ul","ol","blockquote","section"}
class P(HTMLParser):
    def __init__(s): super().__init__(); s.o=[]; s.skip=0
    def handle_starttag(s,t,a):
        if t in ("style","script"): s.skip+=1
        if t in BLOCK: s.o.append("\n")
        if t in ("td","th"): s.o.append(" | ")
        if t=="img": s.o.append("[image]")
        if t[0]=="h" and len(t)==2 and t[1].isdigit(): s.o.append("\n## ")
    def handle_endtag(s,t):
        if t in ("style","script"): s.skip-=1
        if t in BLOCK: s.o.append("\n")
    def handle_data(s,d):
        if not s.skip: s.o.append(d)
FIX = {"ş":"ș","Ş":"Ș","ţ":"ț","Ţ":"Ț","ǎ":"ă","s\u201a":"ș","t\u201a":"ț","S\u201a":"Ș","T\u201a":"Ț","\u02d8":""}
def norm(t):
    for a,b in FIX.items(): t=t.replace(a,b)
    return t
os.makedirs("text",exist_ok=True)
allp=[]
for f in sorted(glob.glob("extracted/mobi8/OEBPS/Text/*.xhtml")):
    p=P(); p.feed(open(f,encoding="utf8").read())
    t=norm("".join(p.o)); t=re.sub(r"[ \t ]+"," ",t); t=re.sub(r" *\n *","\n",t); t=re.sub(r"\n{3,}","\n\n",t).strip()
    n=os.path.basename(f).replace(".xhtml","")
    open(f"text/{n}.txt","w",encoding="utf8").write(t+"\n"); allp.append((n,t))
    print(n,len(t))
open("text/ALL.txt","w",encoding="utf8").write("\n\n".join(f"=====FILE {n}=====\n{t}" for n,t in allp))
