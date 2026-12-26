#!/bin/sh
if [ "$#" -ne 2 ]; then
  echo "usage: phone.sh <DEVICE> <ID>" >&2
  exit 2
fi
rm -f result.json
termux-wake-lock
termux-usb -r -E -e "sh write.sh --image $2" "$1"
status=$?
termux-wake-unlock
if [ "$status" -eq 0 ] && [ ! -s result.json ]; then
  status=1
fi
exit "$status"
