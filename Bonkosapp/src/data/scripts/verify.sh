#!/bin/sh
iso=$1
expected=$(printf '%s' "$2" | tr 'A-F' 'a-f')
if [ "${#expected}" -ne 64 ]; then
  echo "usage: verify.sh <FILE> <SHA-256>" >&2
  exit 2
fi
report=$(bonk hash "$iso" --json) || exit
case $report in
  *"\"sha256\": \"$expected\""*) echo "OK: $iso" ;;
  *) echo "FAILED: $iso" >&2; exit 6 ;;
esac
