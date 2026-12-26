#!/bin/sh
disk=$1
shift
bonk vault init "$disk" --yes --json > vault.json || exit
for id in "$@"; do
  bonk vault add "$disk" --image "$id" --yes --json > "$id.json" || exit
done
bonk vault list "$disk" --json
