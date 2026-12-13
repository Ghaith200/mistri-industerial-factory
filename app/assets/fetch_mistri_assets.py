#!/usr/bin/env python3
"""Fetch assets from the Mistri HTML demo (not HTML pages).

Windows:
  py -m pip install requests beautifulsoup4
  py .\fetch_mistri_assets.py

Optional:
  py .\fetch_mistri_assets.py --output ".\assets"
  py .\fetch_mistri_assets.py --max-pages 100
"""
import argparse
import hashlib
import mimetypes
import re
import time
from collections import deque
from pathlib import Path
from urllib.parse import urljoin, urlparse, urldefrag, unquote

import requests
from bs4 import BeautifulSoup

START_URL = "https://previewwws.xyz/html/mistri/index.html"
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/125 Safari/537.36"
EXTS = {".jpg", ".jpeg", ".png", ".gif", ".webp", ".avif", ".bmp", ".ico", ".svg",
        ".css", ".js", ".mjs", ".woff", ".woff2", ".ttf", ".otf", ".eot",
        ".mp4", ".webm", ".mov", ".m4v", ".ogv", ".mp3", ".wav", ".ogg", ".pdf", ".json", ".map"}
IMG = {".jpg", ".jpeg", ".png", ".gif", ".webp", ".avif", ".bmp", ".ico"}
FONTS = {".woff", ".woff2", ".ttf", ".otf", ".eot"}
VIDEOS = {".mp4", ".webm", ".mov", ".m4v", ".ogv"}
AUDIO = {".mp3", ".wav", ".ogg"}
PLACEHOLDERS = ("%id%", "{{", "}}", "__id__", "your-video-id", "video_id")

def ext(url):
    return Path(unquote(urlparse(url).path)).suffix.lower()

def clean(raw, base):
    raw = (raw or "").strip().strip("'\"")
    if not raw or raw.lower().startswith(("data:", "blob:", "javascript:", "mailto:", "tel:", "#")):
        return None
    u, _ = urldefrag(urljoin(base, raw))
    p = urlparse(u)
    if p.scheme not in ("http", "https") or any(x in u.lower() for x in PLACEHOLDERS):
        return None
    path = p.path.lower().rstrip("/")
    if ("youtube.com" in p.netloc or "vimeo.com" in p.netloc) and path.endswith(("/embed", "/video")):
        return None
    return u

def category(url, ct):
    e, ct = ext(url), (ct or "").split(";")[0].strip().lower()
    if "text/html" in ct or "xhtml" in ct:
        return None
    if e in IMG or ct.startswith("image/"): return "Images"
    if e == ".svg" or "image/svg+xml" in ct: return "Icons"
    if e in FONTS or "font/" in ct or "application/font" in ct: return "Fonts"
    if e in VIDEOS or ct.startswith("video/"): return "Videos"
    if e in AUDIO or ct.startswith("audio/"): return "Audio"
    if e == ".css" or ct == "text/css": return "Styles"
    if e in (".js", ".mjs") or "javascript" in ct: return "Scripts"
    if e in (".pdf", ".json", ".map"): return "Other"
    return None

def filename(url, ct):
    name = Path(unquote(urlparse(url).path)).name
    if not name or "." not in name:
        name = "asset" + (mimetypes.guess_extension((ct or "").split(";")[0]) or ".bin")
    name = re.sub(r"[^A-Za-z0-9._-]+", "_", name)
    h = hashlib.sha1(url.encode()).hexdigest()[:10]
    return f"{Path(name).stem}_{h}{Path(name).suffix}"

def css_urls(text, base):
    vals = re.findall(r"""url\(\s*['"]?(.*?)['"]?\s*\)""", text, re.I)
    vals += re.findall(r"""@import\s+(?:url\(\s*)?['"]?([^'")\s;]+)""", text, re.I)
    return {u for v in vals if (u := clean(v, base))}

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--output", default=None)
    ap.add_argument("--max-pages", type=int, default=100)
    args = ap.parse_args()
    root = Path(__file__).resolve().parent
    out = Path(args.output).expanduser().resolve() if args.output else root / "mistri_assets"
    out.mkdir(parents=True, exist_ok=True)

    s = requests.Session()
    s.headers.update({"User-Agent": UA})
    host = urlparse(START_URL).netloc.lower()
    scope = urlparse(START_URL).path.rsplit("/", 1)[0] + "/"
    pages, assets, processed = deque([START_URL]), deque(), set()
    seen_pages, queued, failures, skipped_html, embeds, downloaded = set(), set(), [], [], set(), []
    inline_svgs = set()

    def add(raw, base):
        u = clean(raw, base)
        if not u: return
        p = urlparse(u)
        e = ext(u)
        if any(x in p.netloc.lower() for x in ("youtube.com", "youtu.be", "vimeo.com")) and e not in VIDEOS:
            embeds.add(u)
            return
        if e in EXTS and u not in queued:
            queued.add(u)
            assets.append(u)

    def save_inline(soup):
        for svg in soup.find_all("svg"):
            raw = str(svg)
            h = hashlib.sha256(raw.encode()).hexdigest()
            if h in inline_svgs: continue
            inline_svgs.add(h)
            folder = out / "Icons"
            folder.mkdir(exist_ok=True)
            (folder / f"inline_svg_{h[:12]}.svg").write_text(raw, encoding="utf-8")

    print("Mistri asset fetcher")
    print("Source:", START_URL)
    print("Output:", out)

    while pages and len(seen_pages) < args.max_pages:
        page = pages.popleft()
        if page in seen_pages: continue
        seen_pages.add(page)
        print(f"[PAGE {len(seen_pages)}] {page}")
        try:
            r = s.get(page, timeout=25)
            r.raise_for_status()
            if "html" not in r.headers.get("Content-Type", "").lower(): continue
            soup = BeautifulSoup(r.text, "html.parser")
        except Exception as ex:
            failures.append((page, str(ex)))
            continue

        save_inline(soup)
        for tag in soup.find_all(True):
            for a in ("src", "href", "data-src", "data-original", "data-lazy-src",
                      "data-bg", "data-background", "data-image", "poster"):
                if tag.get(a): add(tag.get(a), page)
            for a in ("srcset", "data-srcset"):
                if tag.get(a):
                    for item in tag.get(a).split(","):
                        add(item.strip().split()[0], page)
            style = tag.get("style", "")
            for val in re.findall(r"""url\(\s*['"]?(.*?)['"]?\s*\)""", style, re.I):
                add(val, page)

        for meta in soup.find_all("meta"):
            prop = (meta.get("property") or meta.get("name") or "").lower()
            if ("image" in prop or "video" in prop) and meta.get("content"):
                add(meta["content"], page)

        for a in soup.find_all("a", href=True):
            u = clean(a["href"], page)
            if not u: continue
            p = urlparse(u)
            if p.netloc.lower() == host and p.path.startswith(scope) and ext(u) in ("", ".html", ".htm", ".php"):
                if u not in seen_pages and u not in pages and len(seen_pages) + len(pages) < args.max_pages:
                    pages.append(u)

    # Download assets; recursively discover CSS background images and font files.
    while assets:
        u = assets.popleft()
        if u in processed: continue
        processed.add(u)
        response = None
        err = None
        for attempt in range(1, 4):
            try:
                response = s.get(u, timeout=30)
                response.raise_for_status()
                break
            except Exception as ex:
                err = str(ex)
                response = None
                time.sleep(attempt)
        if response is None:
            failures.append((u, err or "download failed"))
            print("[FAILED]", u)
            continue

        ct = response.headers.get("Content-Type", "")
        body = response.content
        if "html" in ct.lower() or body.lstrip()[:20].lower().startswith((b"<!doctype html", b"<html")):
            skipped_html.append(u)
            print("[SKIP HTML]", u)
            continue
        cat = category(u, ct)
        if not cat:
            print("[SKIP UNKNOWN]", u)
            continue
        folder = out / cat
        folder.mkdir(parents=True, exist_ok=True)
        dest = folder / filename(u, ct)
        if dest.exists() and hashlib.sha256(dest.read_bytes()).digest() != hashlib.sha256(body).digest():
            dest = dest.with_name(dest.stem + "_" + hashlib.sha1(body).hexdigest()[:6] + dest.suffix)
        if not dest.exists():
            dest.write_bytes(body)
            downloaded.append((cat, dest))
            print(f"[OK {cat}] {dest.name}")

        if cat == "Styles":
            for found in css_urls(body.decode("utf-8", errors="ignore"), u):
                add(found, u)
        elif cat == "Scripts":
            js = body.decode("utf-8", errors="ignore")
            for raw in re.findall(r"""['"]([^'"]+\.(?:png|jpe?g|gif|webp|svg|woff2?|ttf|otf|mp4|webm)(?:\?[^'"]*)?)['"]""", js, re.I):
                add(raw, u)

    if embeds:
        d = out / "Videos"
        d.mkdir(exist_ok=True)
        (d / "external_video_links.txt").write_text("\n".join(sorted(embeds)) + "\n", encoding="utf-8")

    counts = {}
    for c, _ in downloaded: counts[c] = counts.get(c, 0) + 1
    report = [
        "MISTRI ASSET FETCH REPORT",
        f"Pages crawled: {len(seen_pages)}",
        f"Unique asset URLs processed: {len(processed)}",
        f"Files downloaded this run: {len(downloaded)}",
        f"Skipped HTML responses: {len(skipped_html)}",
        f"Failed downloads: {len(failures)}",
        "",
        "Downloaded by category:",
    ] + [f"{k}: {v}" for k, v in sorted(counts.items())] + ["", "Failed URLs:"] + [
        f"{u} :: {e}" for u, e in failures
    ] + ["", "Skipped HTML URLs:"] + skipped_html + ["", "External video embeds:"] + sorted(embeds)
    (out / "asset_fetch_report.txt").write_text("\n".join(report), encoding="utf-8")

    print("\nDONE")
    print(f"Pages crawled: {len(seen_pages)}")
    print(f"Files downloaded: {len(downloaded)}")
    for k, v in sorted(counts.items()): print(f"{k}: {v}")
    print(f"Failures: {len(failures)} | HTML skipped: {len(skipped_html)}")
    print("Saved to:", out)
    print("Report:", out / "asset_fetch_report.txt")

if __name__ == "__main__":
    main()
