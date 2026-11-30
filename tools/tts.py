"""Local text-to-speech with Kokoro-82M (Apache-2.0); no external service.

Usage: python tools/tts.py --model-dir DIR --voice am_michael --text "..." --out out.wav [--speed 1.1]
Model files (kokoro-v1.0.onnx, voices-v1.0.bin):
https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0
"""
import argparse, os
import soundfile as sf
from kokoro_onnx import Kokoro

ap = argparse.ArgumentParser()
ap.add_argument('--model-dir', required=True)
ap.add_argument('--voice', default='am_michael')
ap.add_argument('--text', required=True)
ap.add_argument('--out', required=True)
ap.add_argument('--speed', type=float, default=1.0)
a = ap.parse_args()
k = Kokoro(os.path.join(a.model_dir, 'kokoro-v1.0.onnx'), os.path.join(a.model_dir, 'voices-v1.0.bin'))
samples, sr = k.create(a.text, voice=a.voice, speed=a.speed, lang='en-us')
sf.write(a.out, samples, sr)
print(f'{a.out} {len(samples) / sr:.2f}s')
