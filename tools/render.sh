#!/usr/bin/env bash
# Render a composition and normalise loudness for Shorts/Reels (-14 LUFS integrated, -1 dBTP).
# Usage: tools/render.sh <composition-id> <output.mp4>
set -euo pipefail
COMP="$1"; OUT="$2"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
BROWSER="${REMOTION_BROWSER:-/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell}"
# Use a local headless Chrome if present; otherwise let Remotion download its own.
BROWSER_ARG=(); [ -x "$BROWSER" ] && BROWSER_ARG=(--browser-executable="$BROWSER")
RAW="$(mktemp --suffix=.mp4)"
(cd "$ROOT/video" && npx remotion render src/index.ts "$COMP" "$RAW" "${BROWSER_ARG[@]}" --log=error --concurrency=4)
# two-pass loudnorm
STATS=$(ffmpeg -hide_banner -i "$RAW" -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
get() { echo "$STATS" | python3 -c "import json,sys; print(json.load(sys.stdin)['$1'])"; }
ffmpeg -loglevel error -y -i "$RAW" -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(get input_i):measured_TP=$(get input_tp):measured_LRA=$(get input_lra):measured_thresh=$(get input_thresh):offset=$(get target_offset):linear=true,alimiter=limit=0.84:level=disabled" -ar 48000 -c:a aac -b:a 192k "$OUT"
rm -f "$RAW"
ffmpeg -hide_banner -i "$OUT" -af ebur128 -f null - 2>&1 | grep -E "^\s+I:" | tail -1
