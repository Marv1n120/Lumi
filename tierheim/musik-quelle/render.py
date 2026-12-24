#!/usr/bin/env python3
"""Rendert die Tierheim-Musik aus echten Instrumentenaufnahmen (tonejs-instruments, CC BY 3.0)."""
import numpy as np, scipy.io.wavfile as wf, scipy.signal as sg, glob, os, sys, subprocess, random
SR = 44100
SD = os.path.join(os.path.dirname(__file__), 'ti', 'samples')
NN = {'C': 0, 'Cs': 1, 'D': 2, 'Ds': 3, 'E': 4, 'F': 5, 'Fs': 6, 'G': 7, 'Gs': 8, 'A': 9, 'As': 10, 'B': 11}
def mid(s):
    s = s.replace('#', 's')
    if s[1:2] == 'b':  # Bb4
        base = {'Bb': 'As', 'Eb': 'Ds', 'Ab': 'Gs', 'Db': 'Cs', 'Gb': 'Fs'}[s[:2]]; return 12 * (int(s[2:]) + 1) + NN[base]
    k = s[:2] if s[1:2] == 's' else s[:1]
    return 12 * (int(s[len(k):]) + 1) + NN[k]
CACHE = {}
def inst(name):
    if name in CACHE: return CACHE[name]
    d = {}
    for f in glob.glob(f'{SD}/{name}/*.wav'):
        b = os.path.basename(f)[:-4]
        if ' ' in b: continue
        r, a = wf.read(f); a = a.astype(np.float32) / 32768
        if a.ndim > 1: a = a.mean(1)
        i = np.argmax(np.abs(a) > 0.01); a = a[max(0, i - 40):]
        a /= (np.sqrt(np.mean(a[:SR // 2] ** 2)) + 1e-6) * 6  # gleiche Lautheit
        d[mid(b)] = a
    CACHE[name] = d; return d
INSTG = {'piano': 1.7, 'harp': 1.8, 'guitar-nylon': 1.9, 'flute': .72, 'cello': .68, 'clarinet': .7, 'violin': .85, 'french-horn': .8, 'contrabass': .65}
SUST = {'cello', 'violin', 'flute', 'clarinet', 'french-horn', 'contrabass'}
def extend(a, need):
    """Haltetöne: mittleres Stück mit Überblendung wiederholen."""
    if len(a) >= need: return a
    s, e = int(len(a) * .35), int(len(a) * .8); seg = a[s:e]; xf = min(4000, len(seg) // 3)
    out = a[:e].copy()
    while len(out) < need:
        w = np.linspace(0, 1, xf)
        out[-xf:] = out[-xf:] * (1 - w) + seg[:xf] * w
        out = np.concatenate([out, seg[xf:]])
    return out
def voice(name, m, dur, vel, rel=None, att=0):
    d = inst(name); s = min(d, key=lambda k: abs(k - m) + (0.1 if k < m else 0))
    ratio = 2 ** ((m - s) / 12); sus = name in SUST
    rel = rel if rel is not None else (0.35 if sus else 0.25)
    L = int((dur + rel) * SR)
    src = extend(d[s], int(L * ratio) + 10) if sus else d[s]
    pos = np.arange(L) * ratio; pos = pos[pos < len(src) - 1]
    y = np.interp(pos, np.arange(len(src)), src).astype(np.float32)
    env = np.ones(len(y), np.float32); a = int(dur * SR)
    if a < len(y): env[a:] = np.exp(-np.arange(len(y) - a) / (rel * SR / 4))
    if sus: env[:int(.03 * SR)] *= np.linspace(0, 1, int(.03 * SR))[:len(env[:int(.03 * SR)])]
    if att:
        k = min(len(env), int(att * SR)); env[:k] *= np.linspace(0, 1, k) ** 1.5
    y *= env
    g = vel ** 1.5 * INSTG.get(name, 1)
    if vel < .75:  # leiser = weicher
        b, aa = sg.butter(1, 1500 + 6000 * vel, fs=SR); y = sg.lfilter(b, aa, y).astype(np.float32)
    return y * g
class Song:
    def __init__(s, bpm, bars, beats=4):
        s.bpm, s.bpb = bpm, beats; s.sec = 60 / bpm; s.len = bars * beats * s.sec + 5
        s.tr = {}
    def add(s, name, beat, m, dur, vel=.7, pan=0, wet=.3, rel=None, hum=1, att=0):
        if isinstance(m, str): m = mid(m)
        t = beat * s.sec + (random.gauss(0, .009) if hum else 0) + .3
        v = max(.05, min(1, vel + random.uniform(-.06, .06) * hum))
        y = voice(name, m, dur * s.sec, v, rel, att)
        k = (pan, wet)
        if k not in s.tr: s.tr[k] = np.zeros(int(s.len * SR) + SR * 30, np.float32)
        i = max(0, int(t * SR)); s.tr[k][i:i + len(y)] += y
    def mix(s, out, room=2.6, gain=1, lp=7000):
        n = max(len(v) for v in s.tr.values()); L = np.zeros(n, np.float32); R = np.zeros(n, np.float32); W = np.zeros(n, np.float32); W2 = np.zeros(n, np.float32)
        for (pan, wet), y in s.tr.items():
            a = (pan + 1) * np.pi / 4; L += y * np.cos(a); R += y * np.sin(a); W += y * wet * np.cos(a); W2 += y * wet * np.sin(a)
        rng = np.random.default_rng(3); t = np.arange(int(room * SR)) / SR
        irs = []
        for _ in range(2):
            ir = rng.standard_normal(len(t)).astype(np.float32) * np.exp(-t / (room / 6.9))
            b, aa = sg.butter(1, 3500, fs=SR); ir = sg.lfilter(b, aa, ir); ir[:int(.012 * SR)] = 0; irs.append(ir / np.sqrt(np.sum(ir ** 2)))
        L = L + sg.fftconvolve(W, irs[0])[:n] * .9; R = R + sg.fftconvolve(W2, irs[1])[:n] * .9
        x = np.stack([L, R], 1)
        b, aa = sg.butter(2, lp, fs=SR); x = sg.lfilter(b, aa, x, axis=0).astype(np.float32)
        nz = np.where(np.abs(x).max(1) > 1e-4)[0]; x = x[:nz[-1] + SR // 4]
        x = x / (np.percentile(np.abs(x), 99.9) + 1e-9) * .55 * gain
        x = np.tanh(x * 1.3) / np.tanh(1.3)
        f = int(.02 * SR); x[:f] *= np.linspace(0, 1, f)[:, None]; f = int(1.5 * SR); x[-f:] *= np.linspace(1, 0, f)[:, None]
        wf.write(out + '.wav', SR, (x * 32000).astype(np.int16))
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', out + '.wav', '-codec:a', 'libmp3lame', '-b:a', '112k', out + '.mp3'], check=True)
        os.remove(out + '.wav'); print(out, round(len(x) / SR, 1), 's')
# ---------- Hilfen fürs Schreiben ----------
def mel(song, name, start, notes, vel=.7, pan=0, wet=.3, legato=1.0, rel=None):
    """notes: 'C5:1 D5:.5 -:1' (Ton:Schläge, - = Pause)."""
    b = start
    for tok in notes.split():
        n, d = tok.split(':'); d = float(d)
        if n != '-':
            v = vel
            if n.endswith('!'): n = n[:-1]; v = vel + .12
            song.add(name, b, n, d * legato, v, pan, wet, rel)
        b += d
    return b
def chord(sym):
    """'F', 'Dm', 'C/E', 'Bbmaj7', 'Am7', 'Csus' -> (Bass, Akkordtöne als Tonklassen)."""
    bass = None
    if '/' in sym: sym, bass = sym.split('/')
    r = sym[:2] if len(sym) > 1 and sym[1] in 'b#' else sym[:1]; q = sym[len(r):]
    root = mid(r + '4') % 12
    iv = {'': [0, 4, 7], 'm': [0, 3, 7], 'maj7': [0, 4, 7, 11], 'm7': [0, 3, 7, 10], '7': [0, 4, 7, 10], 'sus': [0, 5, 7], 'add9': [0, 4, 7, 14], 'm9': [0, 3, 7, 10, 14], 'dim': [0, 3, 6]}[q]
    pcs = [(root + i) % 12 for i in iv]
    b = mid(bass + '4') % 12 if bass else root
    return b, pcs
def near(pc, lo):
    m = lo
    while m % 12 != pc: m += 1
    return m
def voicing(pcs, lo):
    out = []; cur = lo
    for p in pcs:
        m = near(p, cur); out.append(m); cur = m + 1
    return out
