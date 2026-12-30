#!/bin/sh
image=$1 list=$2 limit=$3
case $limit in
  '' | *[!0-9]* | 0*) limit=0 ;;
esac
if [ "$#" -ne 3 ] || [ "$limit" -eq 0 ] || [ ! -s "$list" ]; then
  echo "usage: write-many.sh <ID> <LIST> <AT-ONCE>" >&2
  exit 2
fi
twice=$(sort "$list" | uniq -d)
if [ -n "$twice" ]; then
  echo "listed twice: $twice" >&2
  exit 1
fi
present=$(bonk disk list --json) || exit
while IFS= read -r disk || [ -n "$disk" ]; do
  case $present in
    *"\"id\": \"$disk\""*) ;;
    *) echo "unknown drive: $disk" >&2; exit 1 ;;
  esac
done < "$list"
results=results-$(date +%Y%m%d-%H%M%S)
mkdir "$results" || exit
bonk catalog download "$image" --json > "$results/image.json" || exit

write_share() {
  turn=0 failed=0
  while IFS= read -r disk || [ -n "$disk" ]; do
    turn=$((turn % limit + 1))
    [ "$turn" -eq "$1" ] || continue
    bonk disk write "$disk" --image "$image" --yes --progress json \
      < /dev/null > "$results/$disk.jsonl" 2> "$results/$disk.log"
    code=$?
    if [ "$code" -eq 0 ]; then
      echo "written and read back: $disk"
    else
      echo "failed, code $code: $disk" >&2
      failed=1
    fi
    [ "$code" -ne 5 ] || break
  done
  return "$failed"
}

share=1 shares=
while [ "$share" -le "$limit" ]; do
  write_share "$share" < "$list" &
  shares="$shares $!"
  share=$((share + 1))
done
status=0
for share in $shares; do
  wait "$share" || status=1
done
exit "$status"
