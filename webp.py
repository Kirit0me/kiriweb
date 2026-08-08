import os
from PIL import Image

# Extensions to convert (case-insensitive)
TARGET_EXTENSIONS = ('.jpg', '.jpeg', '.png')

# Set quality (1-100). 80-85 is usually the sweet spot for WebP quality vs file size.
WEBP_QUALITY = 82

# Set to True if you want to delete the original JPG/PNG files after successful conversion
DELETE_ORIGINALS = False

def convert_images_to_webp(root_directory):
    converted_count = 0
    saved_bytes = 0

    print(f"🔍 Searching for images in: {os.path.abspath(root_directory)}\n")

    for dirpath, _, filenames in os.walk(root_directory):
        for filename in filenames:
            ext = os.path.splitext(filename)[1].lower()

            if ext in TARGET_EXTENSIONS:
                original_path = os.path.join(dirpath, filename)
                webp_path = os.path.splitext(original_path)[0] + '.webp'

                # Skip if webp already exists to avoid re-processing
                if os.path.exists(webp_path) and original_path != webp_path:
                    continue

                try:
                    with Image.open(original_path) as img:
                        # Convert RGBA/P modes (common in PNG) cleanly to WebP
                        if img.mode in ("RGBA", "P"):
                            img = img.convert("RGBA")
                        else:
                            img = img.convert("RGB")

                        # Save as WebP
                        img.save(webp_path, "WEBP", quality=WEBP_QUALITY, optimize=True)

                    orig_size = os.path.getsize(original_path)
                    new_size = os.path.getsize(webp_path)
                    saved_bytes += (orig_size - new_size)
                    converted_count += 1

                    print(f"✅ Converted: {filename} ➔ {os.path.basename(webp_path)} "
                          f"({orig_size / 1024:.1f}KB ➔ {new_size / 1024:.1f}KB)")

                    # Delete original if flag is set
                    if DELETE_ORIGINALS:
                        os.remove(original_path)

                except Exception as e:
                    print(f"❌ Failed to convert {filename}: {e}")

    saved_mb = saved_bytes / (1024 * 1024)
    print("\n--------------------------------------------------")
    print(f"🎉 Done! Converted {converted_count} images.")
    print(f"💾 Total space saved: {saved_mb:.2f} MB")
    print("--------------------------------------------------")

if __name__ == "__main__":
    # Point this to your target directory (e.g., './public' or './public/media')
    target_dir = "./public"
    
    if os.path.exists(target_dir):
        convert_images_to_webp(target_dir)
    else:
        print(f"Directory '{target_dir}' does not exist. Update 'target_dir' in the script!")