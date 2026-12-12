"""Make small WebP previews for every map image: images/x.jpg -> images/thumbs/x.webp (640 px; GIFs stay animated)."""
import os, sys
from PIL import Image
root = sys.argv[1] if len(sys.argv) > 1 else '.'
src_dir = os.path.join(root, 'images'); out_dir = os.path.join(src_dir, 'thumbs')
made = 0
for dp, dn, fn in os.walk(src_dir):
    if os.path.abspath(dp).startswith(os.path.abspath(out_dir)): continue
    for f in fn:
        if not f.lower().endswith(('.jpg', '.jpeg', '.png', '.gif', '.webp')): continue
        src = os.path.join(dp, f)
        rel = os.path.relpath(src, src_dir)
        dst = os.path.join(out_dir, os.path.splitext(rel)[0] + '.webp')
        if os.path.exists(dst) and os.path.getmtime(dst) >= os.path.getmtime(src): continue
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        im = Image.open(src)
        frames = getattr(im, 'n_frames', 1)
        if frames > 1:
            # animated GIF: keep the animation, as a small animated WebP (480 px)
            out, durs = [], []
            for i in range(frames):
                im.seek(i)
                f = im.convert('RGB'); f.thumbnail((480, 480), Image.LANCZOS)
                out.append(f); durs.append(im.info.get('duration', 100) or 100)
            out[0].save(dst, 'WEBP', save_all=True, append_images=out[1:], duration=durs, loop=0, quality=60, method=4)
        else:
            im.seek(0)
            im = im.convert('RGB'); im.thumbnail((640, 640), Image.LANCZOS)
            im.save(dst, 'WEBP', quality=74, method=6)
        made += 1
        print(f'{rel} -> {os.path.getsize(src)//1024} KB to {os.path.getsize(dst)//1024} KB')
print('made', made)
