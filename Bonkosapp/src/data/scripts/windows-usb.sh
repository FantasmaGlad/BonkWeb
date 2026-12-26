#!/bin/sh
disk=$1 iso=$2 sha256=$3
bonk disk write "$disk" "$iso" --sha256 "$sha256" \
  --mode extract --yes --json > result.json
status=$?
case $status in
  0) echo "written and read back: $disk" ;;
  3) echo "disk refused: $disk" >&2 ;;
  4) echo "read-back differs: $disk" >&2 ;;
  6) echo "image refused: $iso" >&2 ;;
  *) echo "failed: $disk" >&2 ;;
esac
exit "$status"
