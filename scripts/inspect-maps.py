#!/usr/bin/env python3
"""Inspect the depth map and skin mask the inkPEEK worker produces for a body photo.

Usage:
    python3 scripts/inspect-maps.py [body_image_path]

- body_image_path defaults to public/body.png
- worker URL defaults to $NEXT_PUBLIC_WORKER_URL, else http://localhost:8000

Saves three images to /tmp/inkpeek-maps/ and opens them:
    depth.png            - depth map (white = closer, black = farther)
    skinmask.png         - skin mask shown over black (white = skin)
    skinmask_overlay.png - skin mask tinted on top of the body photo

Requires: curl (POST) and Pillow (PIL). Install PIL with:  pip3 install pillow
"""
import base64
import json
import os
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image

body = sys.argv[1] if len(sys.argv) > 1 else "public/body.png"
worker = (os.environ.get("NEXT_PUBLIC_WORKER_URL") or "http://localhost:8000").strip().rstrip("/")
if not worker.startswith("http"):
    worker = "http://" + worker

if not Path(body).exists():
    sys.exit(f"Body image not found: {body}")

print(f"-> POST {worker}/process/body-direct   (image: {body})")
tmp_json = tempfile.NamedTemporaryFile(suffix=".json", delete=False).name
res = subprocess.run(
    ["curl", "-s", "-m", "120", "-X", "POST", f"{worker}/process/body-direct",
     "-F", f"image=@{body}", "-o", tmp_json, "-w", "%{http_code}"],
    capture_output=True, text=True,
)
code = res.stdout.strip()
if code != "200":
    sys.exit(f"Worker returned HTTP {code}. Is the worker running at {worker}?\n{res.stderr}")

data = json.loads(Path(tmp_json).read_text())
out = Path("/tmp/inkpeek-maps")
out.mkdir(exist_ok=True)

# Depth map is a grayscale PNG — viewable directly.
(out / "depth.png").write_bytes(base64.b64decode(data["depth_map_b64"]))

# Skin mask is a transparent RGBA PNG, so composite it over black to reveal the shape.
raw = out / "skinmask_raw.png"
raw.write_bytes(base64.b64decode(data["skin_mask_b64"]))
mask = Image.open(raw).convert("RGBA")
w, h = mask.size
alpha = mask.split()[3]

vis = Image.new("RGB", (w, h), (0, 0, 0))
vis.paste(Image.new("RGB", (w, h), (255, 255, 255)), (0, 0), alpha)
vis.save(out / "skinmask.png")

# Overlay the mask (magenta) on the body photo to check alignment.
body_img = Image.open(body).convert("RGBA").resize((w, h))
overlay = body_img.copy()
overlay.paste(Image.new("RGBA", (w, h), (255, 0, 170, 255)), (0, 0), alpha.point(lambda v: int(v * 0.45)))
overlay.convert("RGB").save(out / "skinmask_overlay.png")

hist = alpha.histogram()
coverage = sum(hist[128:]) / (w * h) * 100
print(f"OK  size {w}x{h}  |  skin coverage {coverage:.1f}%")
print(f"Saved to {out}/  ->  depth.png, skinmask.png, skinmask_overlay.png")

if sys.platform == "darwin":
    subprocess.run(["open", str(out / "depth.png"), str(out / "skinmask.png"), str(out / "skinmask_overlay.png")])
