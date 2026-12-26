#!/bin/sh
list=$(bonk disk list --json) &&
  disk=$(printf '%s' "$list" | jq -er '.disks[0].id') &&
  bonk disk write "$disk" "$@" --yes --json > result.json
echo $? > status
