#!/usr/bin/env bash

# Exit on error

set -euo pipefail

# Positional parameters $1..$7 map to pip values 0..6
# set -- Zeros Ones Twos Threes Fours Fives Sixes

IP=10.10.10.200
PORT=6667



# while IFS= read -r line; do
#   printf '%s\n' "$line"
#   sleep 0.2
# done < <(minicom ttyUSB0)

# while IFS= read -r -n 1 ch; do
#   printf '[%s]' "$ch"
#   sleep 0.2
# done < <(telnet $IP $PORT)


# # while IFS= read -r user  uid  use  id ; do
# while read -r user  uid  use  id ; do
#   printf '%s %d %d %d\n' "$user" "$uid" "$use" "$id"
#   sleep 0.5
# # done < <(minicom -D /dev/ttyUSB0)
# done < <(minicom ttyUSB0)

# ls -l /dev/ttyUSB* ls -l /dev/ttyACM* ls -l /dev/ttyS* 2>/dev/null



# while IFS= read -r user _ uid _ use _ id _; do
#   printf '%s (%s)\n' "$user" "$uid" "$use" "$id"
#   sleep 0.2
# done < <(screen dmS parity-organ /dev/ttyUSB0 115200)

while read -d " " -r a b c d e; do
  grep reflect | printf '%s %d %d %d %d\n' "$a" "$b" "$c" "$d" "$e"
  sleep 0.2
done < <(minicom -D /dev/ttyUSB0)
