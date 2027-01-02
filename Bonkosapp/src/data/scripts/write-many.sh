#!/bin/sh
image=$1 list=$2 limit=$3
case $limit in
  [1-9] | [1-9][0-9]) ;;
  *) limit= ;;
esac
if [ "$#" -ne 3 ] || [ -z "$limit" ] || [ ! -s "$list" ]; then
  echo "usage: write-many.sh <ID> <LIST> <AT-ONCE>, from 1 to 99 at once" >&2
  exit 2
fi

refuse() {
  echo "$1" >&2
  return 1
}

check_drive() {
  case $present in
    *"\"id\": \"$1\""*"\"id\": \"$1\""*)
      refuse "two drives have this identifier, unplug the other one: $1" ;;
    *"\"id\": \"$1\""*) ;;
    *) refuse "unknown drive: $1" ;;
  esac
}

results=results-$(date +%Y%m%d-%H%M%S)
mkdir "$results" || exit
cat < "$list" > "$results/drives.txt" || exit
: > "$results/written.txt"
present=$(bonk disk list --json) || exit
carriage_return=$(printf '\r') asked=0
while IFS= read -r disk || [ -n "$disk" ]; do
  case $disk in
    *"$carriage_return"*)
      refuse "Windows line endings (CR LF) in the list: save it with LF" ;;
    -*) refuse "not an identifier: $disk" ;;
    *) check_drive "$disk" ;;
  esac || exit
  asked=$((asked + 1))
done < "$results/drives.txt"
twice=$(sort "$results/drives.txt" | uniq -d)
[ -z "$twice" ] || refuse "listed twice: $twice" || exit
bonk catalog download "$image" --json > "$results/image.json" || exit

wait_for() {
  wait "$1"
  code=$?
  while [ "$code" -gt 128 ] && kill -0 "$1" 2> /dev/null; do
    wait "$1"
    code=$?
  done
}

leave_mark() {
  true > "$results/stop"
}

stopping() {
  [ -n "$stopped" ] || [ -e "$results/stop" ]
}

write_drive() {
  present=$(bonk disk list --json < /dev/null) || present=
  check_drive "$1" || return
  {
    ! stopping || exit 5
    exec bonk disk write "$1" --image "$image" --yes --progress json
  } < /dev/null > "$results/$1.jsonl" 2> "$results/$1.log" &
  writer=$!
  ! stopping || kill "$writer" 2> /dev/null
  wait_for "$writer"
  writer=
  if [ "$code" -eq 0 ]; then
    echo "$1" >> "$results/written.txt" && echo "written and read back: $1"
  else
    echo "failed, code $code: $1" >&2
  fi
  [ "$code" -ne 5 ] || leave_mark
}

write_share() {
  trap '' INT QUIT HUP
  turn=0 writer= stopped=
  trap 'stopped=1; [ -z "$writer" ] || kill "$writer" 2> /dev/null' TERM
  while ! stopping && { IFS= read -r disk || [ -n "$disk" ]; }; do
    turn=$((turn % limit + 1))
    [ "$turn" -ne "$1" ] || write_drive "$disk"
  done
}

stop() {
  interrupted=$1
  leave_mark
  kill $shares 2> /dev/null
}

share=1 shares= interrupted=
trap 'stop 129' HUP
trap 'stop 130' INT
trap 'stop 131' QUIT
trap 'stop 143' TERM
while [ "$share" -le "$limit" ]; do
  write_share "$share" < "$results/drives.txt" &
  shares="$shares $!"
  share=$((share + 1))
done
[ -z "$interrupted" ] || stop "$interrupted"
for share in $shares; do
  wait_for "$share"
done
trap '' HUP INT QUIT TERM
written=$(($(wc -l < "$results/written.txt")))
echo "$written of $asked drives written and read back"
[ -z "$interrupted" ] || exit "$interrupted"
[ "$written" -eq "$asked" ]
