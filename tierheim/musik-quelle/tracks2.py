#!/usr/bin/env python3
"""Zweite Fassung: ruhige Hintergrundmusik, wenige Instrumente, Melodien im Vordergrund der Komposition, leise gespielt."""
import sys, random
sys.path.insert(0, __import__('os').path.dirname(__file__))
from render import *
OUT = sys.argv[1] if len(sys.argv) > 1 else 'out2'
os.makedirs(OUT, exist_ok=True)
ONLY = sys.argv[2:] if len(sys.argv) > 2 else None
def bars(prog, start, f):
    for i, c in enumerate(prog): f(start + i, c)
def pad(S, prog, start, lo=50, vel=.22, inst=('cello',), wet=.6, B=4):
    """Weicher Klangteppich aus Streichern, langsam einsetzend."""
    for i, c in enumerate(prog):
        b, pcs = chord(c)
        for ins in inst:
            for m in voicing(pcs, lo)[:2]: S.add(ins, (start + i) * B, m, B * 1.02, vel, 0, wet, rel=1.2, att=1.4)
def lhPiano(S, bar, c, vel=.26, B=4, lo=36, style='half'):
    b, pcs = chord(c); bs = near(b, lo); v = voicing(pcs, 52)
    if style == 'half':
        S.add('piano', bar * B, bs, B, vel + .06, -.15, .45)
        for m in v[:3]: S.add('piano', bar * B + 2, m, 2.2, vel - .04, -.1, .45)
    elif style == 'broken':
        for k, m in enumerate([bs, bs + 7, v[1], v[2] if len(v) > 2 else v[0] + 12]): S.add('piano', bar * B + k, m, 2.5, vel + (.05 if k == 0 else 0), -.12, .45)
    elif style == 'whole':
        S.add('piano', bar * B, bs, B + 1, vel + .04, -.15, .5)
        for m in v[:3]: S.add('piano', bar * B + .03, m, B + 1, vel - .05, -.1, .5)
# ---------------------------------------------------------------
def t1():  # Morgen im Tierheim: Klavier, später leise Streicher
    random.seed(11); S = Song(66, 42); B = 4
    P = ['C', 'G/B', 'Am', 'F', 'C', 'G/B', 'F', 'G']
    PB = ['F', 'C/E', 'Dm', 'G', 'F', 'C/E', 'Dm', 'G']
    A = 'E5:1.5 D5:.5 C5:1 G4:1 D5:3 -:1 C5:1.5 B4:.5 A4:1 E5:1 C5:3 -:1 E5:1.5 D5:.5 C5:1 G5:1 F5:1.5 E5:.5 D5:2 C5:1 A4:1 C5:1 F5:1 E5:2 D5:2'
    Bm = 'A5:2 G5:1 F5:1 G5:3 E5:1 F5:1.5 E5:.5 D5:1 A4:1 B4:3 -:1 A4:1 C5:1 F5:1 A5:1 G5:2 E5:2 D5:1 F5:1 E5:1 D5:1 D5:3 -:1'
    end = A[:A.rindex('E5:2 D5:2')] + 'D5:1 B4:1 C5:2'
    lh = lambda bar, c: lhPiano(S, bar, c)
    bars(['C', 'G/B'], 0, lh)
    bars(P, 2, lh); mel(S, 'piano', 8, A, .36, .1, .45)
    bars(P, 10, lh); mel(S, 'piano', 40, A, .34, .1, .45); pad(S, P, 10, 55, .16, ('violin',))
    bars(PB, 18, lh); mel(S, 'piano', 72, Bm, .36, .1, .45); pad(S, PB, 18, 48, .2)
    bars(PB, 26, lh); mel(S, 'piano', 104, Bm.replace('5:', '6x').replace('4:', '5:').replace('6x', '6:'), .28, .15, .5); pad(S, PB, 26, 48, .18)
    bars(P, 34, lh); mel(S, 'piano', 136, end, .34, .1, .45)
    lhPiano(S, 42, 'C', .24, style='whole')
    S.mix(f'{OUT}/1-morgen', room=3.0, lp=6000)
def t2():  # Teestunde: Walzer, Harfe begleitet, Klavier singt
    random.seed(12); S = Song(116, 52, 3); B = 3
    P = ['F', 'Am', 'Bb', 'F', 'Gm', 'C', 'F', 'C7', 'F', 'F7', 'Bb', 'Bbm', 'F/C', 'C7', 'F', 'F']
    M = 'C5:2 A4:1 E5:2 C5:1 D5:1 F5:1 D5:1 C5:3 Bb4:2 D5:1 G5:2 E5:1 F5:1 E5:1 F5:1 G5:3 A5:2 F5:1 Eb5:2 C5:1 D5:1 F5:1 Bb5:1 Db5:3 C5:1 F5:1 A5:1 G5:1 E5:1 C5:1 F5:3 -:3'
    def harp(bar, c, vel=.3):
        b, pcs = chord(c); v = voicing(pcs, 57)
        S.add('harp', bar * B, near(b, 41), 2.5, vel + .08, -.2, .45)
        S.add('harp', bar * B + 1, v[0], 1.5, vel - .06, -.1, .45); S.add('harp', bar * B + 1, v[1], 1.5, vel - .06, -.05, .45)
        S.add('harp', bar * B + 2, v[1], 1.2, vel - .1, -.05, .45); S.add('harp', bar * B + 2, v[2] if len(v) > 2 else v[0] + 12, 1.2, vel - .1, 0, .45)
    bars(P[12:], 0, harp)
    bars(P, 4, harp); mel(S, 'piano', 12, M, .34, .12, .45)
    bars(P, 20, harp); mel(S, 'piano', 60, M.replace('5:', '6x').replace('4:', '5:').replace('6x', '6:'), .27, .15, .5)
    pad(S, P, 20, 53, .14, ('violin',), B=3)
    bars(P, 36, harp); mel(S, 'piano', 108, M, .33, .12, .45)
    harp(52, 'F'); S.add('piano', 156, 'F5', 4, .3, .1, .5)
    S.mix(f'{OUT}/2-teestunde', room=2.8, lp=6500)
def t3():  # Regen am Fenster: nur Klavier, viel Luft
    random.seed(13); S = Song(60, 34); B = 4
    P = ['Am', 'Em/G', 'F', 'C', 'Dm', 'Am', 'E', 'E']
    A = '-:1 C5:1 B4:1 A4:1 B4:3 -:1 -:1 A4:1 C5:1 F5:1 E5:3 -:1 -:1 F5:1 E5:1 D5:1 C5:2 A4:2 B4:1 Gs4:1 B4:1 D5:1 B4:4'
    A2 = '-:1 E5:1 D5:1 C5:1 B4:2 G4:2 -:1 C5:1 F5:1 A5:1 G5:3 -:1 -:1 A5:1 G5:1 F5:1 E5:2 C5:2 D5:1 B4:1 Gs4:1 B4:1 A4:4'
    lh = lambda bar, c: lhPiano(S, bar, c, .24, style='broken', lo=33)
    bars(['Am', 'E'], 0, lh)
    bars(P, 2, lh); mel(S, 'piano', 8, A, .34, .1, .5)
    bars(P[:7] + ['Am'], 10, lh); mel(S, 'piano', 40, A2, .34, .1, .5)
    PB = ['F', 'G', 'Em', 'Am', 'Dm', 'G', 'C', 'E']
    bars(PB, 18, lh); mel(S, 'piano', 72, '-:1 A5:1 G5:1 F5:1 G5:3 D5:1 -:1 E5:1 G5:1 B5:1 A5:4 -:1 F5:1 E5:1 D5:1 D5:2 G5:2 E5:4 Gs5:4', .3, .15, .55)
    bars(P[:7] + ['Am'], 26, lh); mel(S, 'piano', 104, A2, .3, .1, .5)
    lhPiano(S, 34, 'Am', .22, style='whole', lo=33)
    S.mix(f'{OUT}/3-regen', room=3.2, lp=5500)
def t4():  # Abendlicht: Harfe und leise Flöte
    random.seed(14); S = Song(72, 40); B = 4
    P = ['D', 'A/C#', 'Bm', 'G', 'D', 'A/C#', 'G', 'A']
    PB = ['G', 'A', 'F#m', 'Bm', 'G', 'A', 'D', 'D']
    A = 'Fs5:2 E5:1 D5:1 E5:3 A4:1 D5:1.5 Cs5:.5 B4:1 Fs5:1 D5:3 -:1 Fs5:1 A5:1 B5:1 A5:1 E5:3 Cs5:1 D5:1 B4:1 G4:1 B4:1 A4:4'
    Bm = 'B5:2 A5:1 G5:1 A5:2 E5:2 Fs5:1 E5:1 Cs5:1 A4:1 B4:4 B4:1 D5:1 G5:1 B5:1 A5:2 Cs5:2 D5:4 -:4'
    def harp(bar, c, vel=.28):
        b, pcs = chord(c); v = voicing(pcs, 50) + voicing(pcs, 62)
        S.add('harp', bar * B, near(b, 38), 3, vel + .07, -.25, .5)
        for k, m in enumerate([v[0], v[1], v[2], v[3]]): S.add('harp', bar * B + 1 + k * .75, m, 2, vel - .04, -.2 + k * .08, .5)
    harp(0, 'D'); harp(1, 'A')
    bars(P, 2, harp); mel(S, 'flute', 8, A, .3, .2, .5, .95)
    bars(PB, 10, harp); mel(S, 'flute', 40, Bm, .3, .2, .5, .95)
    bars(P, 18, harp); mel(S, 'piano', 72, A, .3, .1, .5)
    bars(PB, 26, harp); mel(S, 'piano', 104, Bm.replace('5:', '6x').replace('4:', '5:').replace('6x', '6:'), .24, .15, .55); pad(S, PB, 26, 50, .14)
    bars(P, 34, harp); mel(S, 'flute', 136, A[:A.rindex('A4:4')] + 'D5:4', .28, .2, .5, .95)
    harp(42, 'D')
    S.mix(f'{OUT}/4-abendlicht', room=3.0, lp=6500)
def t5():  # Nebel im Wald (düster): tiefes Klavier, Streicherteppich
    random.seed(15); S = Song(54, 34); B = 4
    P = ['Dm', 'Bb', 'F', 'C', 'Dm', 'Bb', 'Gm', 'A']
    A = 'A4:2 F4:2 D4:4 C5:2 A4:1 F4:1 G4:4 F4:1 A4:1 D5:2 C5:2 Bb4:2 A4:1 G4:1 F4:1 G4:1 E4:4'
    A2 = '-:2 A4:1 C5:1 D5:4 -:1 C5:1 A4:1 F4:1 E4:4 D4:1 F4:1 A4:2 G4:2 F4:2 E4:1 D4:1 F4:1 E4:1 Cs4:4'
    lh = lambda bar, c: lhPiano(S, bar, c, .22, style='whole', lo=26)
    bars(P, 0, lh); pad(S, P, 0, 38, .2, ('cello',), .65)
    bars(P, 8, lh); mel(S, 'piano', 32, A, .32, .05, .55); pad(S, P, 8, 38, .2, ('cello',), .65)
    bars(P, 16, lh); mel(S, 'piano', 64, A2, .3, .05, .55); pad(S, P, 16, 45, .17, ('cello', 'violin'), .65)
    bars(P, 24, lh); mel(S, 'piano', 96, A.replace('4:', '3x').replace('5:', '4:').replace('3x', '3:'), .3, .05, .55); pad(S, P, 24, 38, .2, ('cello',), .65)
    lhPiano(S, 32, 'Dm', .2, style='whole', lo=26)
    S.mix(f'{OUT}/5-nebel', room=4.0, lp=4500)
def t6():  # Die alte Scheune (düster): Gitarre allein, später leise Klarinette
    random.seed(16); S = Song(80, 34); B = 4
    P = ['Em', 'C', 'G', 'D', 'Em', 'C', 'Am', 'B7']
    A = 'B4:1.5 A4:.5 G4:1 E4:1 G4:2 E4:2 D5:1.5 C5:.5 B4:1 G4:1 A4:3 -:1 B4:1 E5:1 D5:1 B4:1 C5:2 G4:2 A4:1 C5:1 B4:1 A4:1 Fs4:3 -:1'
    def acc(bar, c, vel=.3):
        b, pcs = chord(c); bs = near(b, 40); v = voicing(pcs, 52)
        for k, m in enumerate([bs, v[0], v[1], v[0], bs + 7, v[0], v[1], v[0]]): S.add('guitar-nylon', bar * B + k * .5, m, 1.2, vel + (.06 if k in (0, 4) else 0), -.2, .4)
    bars(P[:2], 0, acc)
    bars(P, 2, acc); mel(S, 'guitar-nylon', 8, A, .5, .15, .45)
    bars(P, 10, acc); mel(S, 'clarinet', 40, A, .28, .2, .5, .95)
    bars(['Am', 'Em', 'Am', 'B7', 'C', 'G', 'Am', 'B7'], 18, lambda bar, c: acc(bar, c, .28))
    mel(S, 'guitar-nylon', 72, 'C5:2 B4:1 A4:1 B4:2 G4:2 A4:1 C5:1 E5:2 Ds5:4 E5:2 D5:1 C5:1 D5:2 B4:2 C5:1 B4:1 A4:1 G4:1 Fs4:4', .48, .15, .45)
    bars(P, 26, acc); mel(S, 'guitar-nylon', 104, A[:A.rindex('Fs4:3')] + 'E4:4', .48, .15, .45)
    acc(34, 'Em', .26)
    S.mix(f'{OUT}/6-scheune', room=3.0, lp=6000)
def t7():  # Mitternacht (düster): hohes Klavier, Streicherteppich
    random.seed(17); S = Song(50, 26); B = 4
    P = ['Cm', 'Ab', 'Eb', 'Bb', 'Cm', 'Ab', 'Fm', 'G']
    A = 'G5:2 Eb5:2 C6:4 Bb5:2 G5:1 Eb5:1 F5:4 Eb5:1 G5:1 C6:1 D6:1 Eb6:2 C6:2 Ab5:1 G5:1 F5:1 Eb5:1 D5:4'
    lh = lambda bar, c: lhPiano(S, bar, c, .2, style='whole', lo=36)
    bars(P, 0, lh); pad(S, P, 0, 48, .16, ('cello',), .65)
    bars(P, 8, lh); mel(S, 'piano', 32, A, .3, .15, .6); pad(S, P, 8, 48, .16, ('cello',), .65)
    bars(P, 16, lh); mel(S, 'piano', 64, A.replace('6:', '7x').replace('5:', '6:').replace('7x', '7:'), .22, .2, .65); pad(S, P, 16, 55, .14, ('violin',), .65)
    lhPiano(S, 24, 'Cm', .2, style='whole', lo=36); S.add('piano', 97, 'G5', 5, .22, .15, .65)
    S.mix(f'{OUT}/7-mitternacht', room=3.8, lp=5000)
for i, f in enumerate([t1, t2, t3, t4, t5, t6, t7], 1):
    if ONLY and str(i) not in ONLY: continue
    f()
