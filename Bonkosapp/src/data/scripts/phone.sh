#!/bin/sh
rm -f status
termux-wake-lock
termux-usb -r -E -e "sh write.sh --image $2" "$1"
termux-wake-unlock
[ -f status ] || exit 1
exit "$(cat status)"
