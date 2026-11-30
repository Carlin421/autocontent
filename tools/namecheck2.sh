#!/usr/bin/env bash
# Extended check: .com, play<name>.com, get<name>.com, <name>.app, YouTube handle.
st() { case "$1" in 404) echo FREE;; 200) echo taken;; *) echo "?$1";; esac; }
com() { st "$(curl -s -o /dev/null -w '%{http_code}' --max-time 10 "https://rdap.verisign.com/com/v1/domain/$1.com")"; }
app() { st "$(curl -s -o /dev/null -w '%{http_code}' --max-time 10 "https://pubapi.registry.google/rdap/domain/$1.app")"; }
yt()  { st "$(curl -sL -o /dev/null -w '%{http_code}' --max-time 12 "https://www.youtube.com/@$1")"; }
for n in "$@"; do
  printf "%-14s com:%-6s play.com:%-6s get.com:%-6s .app:%-6s yt:%s\n" "$n" "$(com $n)" "$(com play$n)" "$(com get$n)" "$(app $n)" "$(yt $n)"
done
