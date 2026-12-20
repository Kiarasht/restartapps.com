#!/bin/sh
# Makes a small WebP copy next to every committed PNG in public/assets, which the pages serve instead of the PNG.
# Screenshots show at most 300px wide, so 640px covers sharp screens; icons show at most 72px, so 192px.
# Run it after adding or replacing a PNG: npm run optimize-images (needs cwebp: brew install webp).
set -e
cd "$(dirname "$0")/.."

git ls-files 'public/assets/*.png' | while read -r png; do
  webp="${png%.png}.webp"
  [ -f "$webp" ] && [ "$webp" -nt "$png" ] && continue
  case "$(basename "$png")" in
    icon*) width=192 ;;
    *) width=640 ;;
  esac
  cwebp -quiet -q 82 -resize "$width" 0 "$png" -o "$webp"
  echo "$webp"
done
