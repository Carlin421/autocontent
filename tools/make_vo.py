"""Generate a full voiceover set for a video with Kokoro, plus durations and mouth envelopes.

Usage (run with the Kokoro venv python):
  python tools/make_vo.py --model-dir DIR --voice am_puck --speed 1.25 \
      --lines video/src/roarpal/te-lines.json --texts video/src/roarpal/te-texts.json \
      --out-audio video/public/vo/puck --out-json video/src/roarpal/te-puck.json

--texts maps line id -> spoken text (may differ from the on-screen caption).
Writes one wav per line and a JSON: [{id, caption, dur, mouth: [per-frame 0..1 at 30 fps]}].
"""
import argparse, json, math, os
import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

ap = argparse.ArgumentParser()
ap.add_argument('--model-dir', required=True)
ap.add_argument('--voice', required=True)
ap.add_argument('--speed', type=float, default=1.0)
ap.add_argument('--lang', default='en-us', help="en-us, or cmn for a Mandarin placeholder track")
ap.add_argument('--lines', required=True)
ap.add_argument('--texts', required=True)
ap.add_argument('--out-audio', required=True)
ap.add_argument('--out-json', required=True)
a = ap.parse_args()

k = Kokoro(os.path.join(a.model_dir, 'kokoro-v1.0.onnx'), os.path.join(a.model_dir, 'voices-v1.0.bin'))
lines = json.load(open(a.lines))
texts = json.load(open(a.texts))
os.makedirs(a.out_audio, exist_ok=True)
out = []
for l in lines:
    samples, sr = k.create(texts[l['id']], voice=a.voice, speed=a.speed, lang=a.lang)
    path = os.path.join(a.out_audio, f"{l['id']}.wav")
    sf.write(path, samples, sr)
    hop = sr // 30
    env = [float(np.sqrt(np.mean(np.square(samples[i:i + hop])))) for i in range(0, len(samples), hop)]
    peak = max(env) or 1.0
    out.append({'id': l['id'], 'caption': l['caption'], 'dur': round(len(samples) / sr, 3),
                'mouth': [round(v / peak, 3) for v in env]})
    print(l['id'], out[-1]['dur'])
json.dump(out, open(a.out_json, 'w'))
