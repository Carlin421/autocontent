"""Generate simple, royalty-free placeholder SFX and a background beat (pure Python, deterministic)."""
import math, random, struct, sys, wave, os

SR = 44100
OUT = sys.argv[1]
random.seed(7)

def write(name, samples):
    path = os.path.join(OUT, name)
    with wave.open(path, 'w') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes(b''.join(struct.pack('<h', int(max(-1, min(1, s)) * 32000)) for s in samples))

def env(t, a, d):  # attack/decay envelope
    return min(1, t / a) * math.exp(-t / d) if t >= 0 else 0

def pop(dur=0.12):
    return [0.6 * math.sin(2 * math.pi * (900 - 2500 * t) * t) * env(t, 0.002, 0.03) for t in (i / SR for i in range(int(SR * dur)))]

def whoosh(dur=0.45):
    out, lp = [], 0.0
    for i in range(int(SR * dur)):
        t = i / SR
        a = 0.02 + 0.25 * math.sin(math.pi * t / dur)  # sweeping filter
        lp += a * (random.uniform(-1, 1) - lp)
        out.append(0.9 * lp * math.sin(math.pi * t / dur) ** 2)
    return out

def thud(dur=0.35):
    out = []
    for i in range(int(SR * dur)):
        t = i / SR
        body = math.sin(2 * math.pi * (110 - 60 * t) * t) * env(t, 0.001, 0.09)
        click = random.uniform(-1, 1) * env(t, 0.0005, 0.012)
        out.append(0.8 * body + 0.4 * click)
    return out

def ding(dur=1.2):
    return [0.35 * (math.sin(2 * math.pi * 1318.5 * t) + 0.6 * math.sin(2 * math.pi * 1975.5 * t) + 0.3 * math.sin(2 * math.pi * 2637 * t)) * env(t, 0.003, 0.35)
            for t in (i / SR for i in range(int(SR * dur)))]

def tick(dur=0.03):
    return [0.5 * random.uniform(-1, 1) * env(t, 0.0003, 0.004) for t in (i / SR for i in range(int(SR * dur)))]

def beat(seconds=27, bpm=104):
    n = int(SR * seconds); out = [0.0] * n
    spb = 60 / bpm
    bass_notes = [55.0, 55.0, 65.41, 49.0]  # A1 A1 C2 G1, one per bar
    for b in range(int(seconds / spb) + 1):
        start = b * spb
        # kick on every beat
        for i in range(int(SR * 0.3)):
            j = int(start * SR) + i
            if j >= n: break
            t = i / SR
            out[j] += 0.55 * math.sin(2 * math.pi * (50 + 90 * math.exp(-t / 0.03)) * t) * env(t, 0.001, 0.08)
        # hat on the off-beat
        for i in range(int(SR * 0.05)):
            j = int((start + spb / 2) * SR) + i
            if j >= n: break
            t = i / SR
            out[j] += 0.12 * random.uniform(-1, 1) * env(t, 0.0005, 0.01)
        # soft bass, one note per bar
        if b % 4 == 0:
            f = bass_notes[(b // 4) % 4]
            for i in range(int(SR * spb * 4)):
                j = int(start * SR) + i
                if j >= n: break
                t = i / SR
                out[j] += 0.18 * math.sin(2 * math.pi * f * t) * env(t, 0.02, 1.2)
    return out

def riser(dur=1.5):
    out, lp = [], 0.0
    for i in range(int(SR * dur)):
        t = i / SR; x = t / dur
        lp += (0.02 + 0.5 * x) * (random.uniform(-1, 1) - lp)
        tone = math.sin(2 * math.pi * (200 * t + 400 * t * t / dur))
        out.append((0.5 * lp + 0.25 * tone) * x ** 2)
    return out

write('riser.wav', riser())
write('pop.wav', pop()); write('whoosh.wav', whoosh()); write('thud.wav', thud())
write('ding.wav', ding()); write('tick.wav', tick()); write('beat.wav', beat())
print('ok')
