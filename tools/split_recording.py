"""Turn the owner's narration recording into per-line voiceover files for a composition.

The owner records all lines in one take with ~2 s of silence between lines.
This script cleans the audio, splits it on silence, and writes one wav per line plus the
same JSON format make_vo.py writes ([{id, caption, dur, mouth}]), so the composition
picks it up with no code change.

Usage:
  python tools/split_recording.py recording.m4a \
      --lines video/src/roarpal/te-zh-lines.json \
      --out-audio video/public/vo/zh --out-json video/src/roarpal/te-zh.json

If the number of detected lines doesn't match, tune --silence-db / --min-silence,
or pass --keep-last to keep the last take when a line was re-recorded
(a retake is detected as an extra segment; list retaken line numbers with --retakes 3,6).
"""
import argparse, json, os, subprocess, tempfile
import numpy as np
import soundfile as sf

ap = argparse.ArgumentParser()
ap.add_argument('recording')
ap.add_argument('--lines', required=True)
ap.add_argument('--out-audio', required=True)
ap.add_argument('--out-json', required=True)
ap.add_argument('--silence-db', type=float, default=-38)
ap.add_argument('--min-silence', type=float, default=0.9, help='seconds of silence that separate two lines')
ap.add_argument('--retakes', default='', help='1-based line numbers that were recorded twice; the later take is kept')
a = ap.parse_args()

SR = 24000
tmp = tempfile.mkdtemp()
clean = os.path.join(tmp, 'clean.wav')
# mono, 24 kHz, high-pass rumble, gentle FFT denoise, light compression, loudness to -16 LUFS
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', a.recording, '-ac', '1', '-ar', str(SR),
                '-af', 'highpass=f=80,afftdn=nf=-25,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,loudnorm=I=-16:TP=-1.5:LRA=7',
                clean], check=True)
x, sr = sf.read(clean)

hop = sr // 100  # 10 ms frames
rms = np.array([np.sqrt(np.mean(x[i:i + hop] ** 2)) for i in range(0, len(x) - hop, hop)])
db = 20 * np.log10(rms + 1e-9)
voiced = db > a.silence_db
segs, start, quiet = [], None, 0
need = int(a.min_silence * 100)
for i, v in enumerate(voiced):
    if v:
        if start is None:
            start = i
        quiet = 0
    elif start is not None:
        quiet += 1
        if quiet >= need:
            segs.append((start, i - quiet + 1)); start, quiet = None, 0
if start is not None:
    segs.append((start, len(voiced)))
segs = [s for s in segs if (s[1] - s[0]) > 25]  # drop blips shorter than 0.25 s

lines = json.load(open(a.lines))
retakes = sorted({int(n) for n in a.retakes.split(',') if n.strip()})
for n in retakes:  # drop the earlier take of each re-recorded line
    idx = n - 1 + retakes.index(n)
    if idx < len(segs) - 1:
        segs.pop(idx)
print(f'found {len(segs)} segments for {len(lines)} lines')
if len(segs) != len(lines):
    for k, (s0, s1) in enumerate(segs):
        print(f'  segment {k + 1}: {s0 / 100:.2f}-{s1 / 100:.2f} s')
    raise SystemExit('segment count does not match; adjust --silence-db/--min-silence or --retakes')

os.makedirs(a.out_audio, exist_ok=True)
out = []
pad = int(0.06 * sr)
for l, (s0, s1) in zip(lines, segs):
    y = x[max(0, s0 * hop - pad): min(len(x), s1 * hop + pad)]
    fade = int(0.02 * sr)
    y[:fade] *= np.linspace(0, 1, fade); y[-fade:] *= np.linspace(1, 0, fade)
    sf.write(os.path.join(a.out_audio, f"{l['id']}.wav"), y, sr)
    h = sr // 30
    env = [float(np.sqrt(np.mean(np.square(y[i:i + h])))) for i in range(0, len(y), h)]
    peak = max(env) or 1.0
    out.append({'id': l['id'], 'caption': l['caption'], 'dur': round(len(y) / sr, 3), 'mouth': [round(v / peak, 3) for v in env]})
    print(l['id'], out[-1]['dur'])
json.dump(out, open(a.out_json, 'w'), ensure_ascii=False)
