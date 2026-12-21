@python -x "%~f0" %* & pause & exit /b
# ^ The line above is all cmd.exe runs: it hands this file to Python, which
#   skips that first line (-x) and runs the rest. Needs Python with Pillow
#   (pip install pillow).
"""
Recreate every gallery thumbnail.

Reads the image list from gallery.js (every `file: "images/....png"`) and writes
the JPEG the page loads for it: images/<folder>/thumbs/<name>.jpg, 480 px tall,
same aspect ratio. Existing thumbnails are overwritten. Renders the gallery does
not reference (archive, alternates) are skipped.
"""
import os
import re
import sys

try:
    from PIL import Image
except ImportError:
    sys.exit("Pillow is missing: run  python -m pip install pillow")

HEIGHT = 480
QUALITY = 80

root = os.path.dirname(os.path.abspath(__file__))
os.chdir(root)

with open("gallery.js", encoding="utf-8") as f:
    files = list(dict.fromkeys(re.findall(r'file:\s*"(images/[^"]+)"', f.read())))

made, failed, expected = 0, [], set()
for src in files:
    stem, ext = os.path.splitext(src)
    if ext.lower() != ".png":
        # gallery.js only maps .png renders to thumbnails (see thumbOf).
        failed.append(f"{src}: not a .png, the page will not find a thumbnail for it")
        continue
    folder, name = os.path.split(stem)
    dst = os.path.join(folder, "thumbs", name + ".jpg")
    expected.add(os.path.normcase(os.path.normpath(dst)))
    if not os.path.isfile(src):
        failed.append(f"{src}: file not found")
        continue
    try:
        with Image.open(src) as im:
            im = im.convert("RGB")
            w, h = im.size
            thumb = im.resize((max(1, round(w * HEIGHT / h)), HEIGHT), Image.LANCZOS)
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        thumb.save(dst, "JPEG", quality=QUALITY, optimize=True)
        made += 1
        print(f"  {dst}")
    except Exception as e:
        failed.append(f"{src}: {e}")

# Thumbnails nothing in gallery.js points to any more (not deleted, just listed).
stale = []
for dirpath, _, names in os.walk("images"):
    if os.path.basename(dirpath) == "thumbs":
        for n in names:
            p = os.path.join(dirpath, n)
            if os.path.normcase(os.path.normpath(p)) not in expected:
                stale.append(p)

print(f"\n{made} of {len(files)} thumbnails recreated.")
if stale:
    print("\nThumbnails no longer used by gallery.js (delete them if unwanted):")
    for p in sorted(stale):
        print("  " + p)
if failed:
    print("\nProblems:")
    for msg in failed:
        print("  " + msg)
    sys.exit(1)
