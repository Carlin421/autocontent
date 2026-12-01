#!/usr/bin/env bash
# Contact sheet of the last frames of every scene (catches animations that don't finish in time).
# Usage: tools/preview.sh <composition-id> <vo-json> <out.png> [tail-seconds-of-last-scene, default 0.8]
set -euo pipefail
COMP="$1"; VO="$2"; OUT="$3"; TAIL="${4:-0.8}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
BROWSER="${REMOTION_BROWSER:-/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell}"
# Use a local headless Chrome if present; otherwise let Remotion download its own.
BROWSER_ARG=(); [ -x "$BROWSER" ] && BROWSER_ARG=(--browser-executable="$BROWSER")
TMP="$(mktemp -d)"
FRAMES=$(python3 -c "
import json,math,sys
d=json.load(open('$VO'));t=0;o=[]
for i,l in enumerate(d):
  n=math.ceil((l['dur']+0.15+($TAIL if i==len(d)-1 else 0))*30);o.append(t+n-12);t+=n
print(' '.join(map(str,o)))")
cd "$ROOT/video"
for f in $FRAMES; do
  npx remotion still src/index.ts "$COMP" "$TMP/$(printf %05d "$f").png" --frame="$f" "${BROWSER_ARG[@]}" --log=error --scale=0.3 >/dev/null
done
montage "$TMP"/*.png -tile x1 -geometry +3+3 "$OUT"
echo "$OUT"
