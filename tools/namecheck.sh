#!/usr/bin/env bash
# usage: namecheck.sh name1 name2 ...   -> .com RDAP status + YouTube handle status
for n in "$@"; do
  d=$(curl -s -o /dev/null -w "%{http_code}" --max-time 10 "https://rdap.verisign.com/com/v1/domain/$n.com")
  y=$(curl -sL -o /dev/null -w "%{http_code}" --max-time 12 "https://www.youtube.com/@$n")
  dom=$([ "$d" = 404 ] && echo FREE || ([ "$d" = 200 ] && echo taken || echo "?$d"))
  yt=$([ "$y" = 404 ] && echo FREE || ([ "$y" = 200 ] && echo taken || echo "?$y"))
  printf "%-16s .com:%-6s yt:%s\n" "$n" "$dom" "$yt"
  sleep 0.3
done
