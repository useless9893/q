import sys
import os
from PIL import Image

def convert_to_webp(src_path, dst_name):
    public_images_dir = os.path.join(os.path.dirname(__file__), "..", "public", "images")
    dst_path = os.path.join(public_images_dir, f"{dst_name}.webp")
    
    with Image.open(src_path) as im:
        # Resize if width > 1280 to keep file size well under 150KB for fast LCP
        if im.width > 1280:
            new_height = int((1280 / im.width) * im.height)
            im = im.resize((1280, new_height), Image.Resampling.LANCZOS)
        
        im.save(dst_path, "WEBP", quality=82, method=6)
        size_kb = os.path.getsize(dst_path) / 1024
        print(f"Converted {src_path} -> {dst_path} ({size_kb:.1f} KB)")

if __name__ == "__main__":
    if len(sys.argv) < 3:
        print("Usage: python convert_webp.py <src_path> <dst_name>")
        sys.exit(1)
    convert_to_webp(sys.argv[1], sys.argv[2])
