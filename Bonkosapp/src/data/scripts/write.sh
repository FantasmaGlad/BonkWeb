#!/bin/sh
list=$(bonk disk list --json) || exit
disk=$(printf '%s' "$list" |
  jq -r 'if (.disks | length) == 1 then .disks[0].id else empty end') || exit
if [ -z "$disk" ]; then
  echo "one drive expected" >&2
  exit 1
fi
bonk disk write "$disk" "$@" --yes --json > result.json
