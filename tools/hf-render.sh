#!/usr/bin/env bash
# Render a HyperFrames clip (HTML + GSAP, Apache-2.0, pinned version) to an MP4 used as a scene in the Remotion engine.
# Usage: tools/hf-render.sh video/hf/<clip-dir> video/public/clips/<name>.mp4
# Telemetry off, no account, no cloud: everything renders locally.
set -euo pipefail
SRC="$1"; OUT="$2"
export DO_NOT_TRACK=1 HYPERFRAMES_NO_TELEMETRY=1 HYPERFRAMES_SKIP_SKILLS=1
[ -x /opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell ] && \
  export PUPPETEER_EXECUTABLE_PATH=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
OUT_ABS="$(cd "$(dirname "$OUT")" && pwd)/$(basename "$OUT")"
(cd "$SRC" && npx -y hyperframes@0.10.10 render -o "$OUT_ABS" --quiet)
echo "$OUT_ABS"
