#!/bin/sh
if [ "$#" -lt 2 ]; then
  echo "usage: vault.sh <DISK> <ID>..." >&2
  exit 2
fi
disk=$1
shift
for id in "$@"; do
  bonk catalog download "$id" --json > "$id.json" || exit
done
bonk vault init "$disk" --yes --json > vault.json || exit
for id in "$@"; do
  bonk vault add "$disk" --image "$id" --yes --json > "$id.json" || exit
done
bonk vault list "$disk" --json
