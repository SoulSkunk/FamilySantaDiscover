"""Compose les 6 musiques originales des décors de Lilou (une boucle par décor).
Usage : uv run --with numpy scripts/lilou/musiques.py <dossier de sortie>   (écrit musique-1..6.wav)"""
import sys, wave
import numpy as np

SR = 44100
R = np.random.default_rng(7)
f = lambda n: 440 * 2 ** ((n - 69) / 12)
t_ = lambda d: np.arange(int(d * SR)) / SR


class Piste:
    def __init__(s, bpm, temps):
        s.b = 60 / bpm; s.n = int(temps * s.b * SR); s.x = np.zeros((s.n, 2))
    def __call__(s, quand, son, v=1, pan=0):
        """Ajoute un son au temps `quand` ; ce qui dépasse revient au début, pour une boucle sans couture."""
        i = (int(quand * s.b * SR) + np.arange(len(son))) % s.n
        np.add.at(s.x[:, 0], i, son * v * (1 - max(0, pan))); np.add.at(s.x[:, 1], i, son * v * (1 + min(0, pan)))
    def echo(s, d, v):
        k = int(d * s.b * SR); s.x += v * np.roll(s.x[:, ::-1], k, 0) + v * v * np.roll(s.x, 2 * k, 0)


def filtre(x, c):   # passe-bas par FFT
    X = np.fft.rfft(x); q = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(X / (1 + (q / c) ** 4), len(x))
def env(d, a=.005, r=.05):
    t = t_(d); return np.minimum(1, t / a) * np.clip((d - t) / r, 0, 1)
def scie(n, d, det=(0, .08, -.08), c=4000):
    t = t_(d); return filtre(sum(2 * ((t * f(n + k) + R.random()) % 1) - 1 for k in det) / len(det), c) * env(d)
def carre(n, d, r=.5): t = t_(d); return np.where((t * f(n)) % 1 < r, 1., -1.) * env(d) * np.exp(-3 * t / d) * .5
def corde(n, d, brill=.5):   # corde pincée (Karplus-Strong)
    p = int(SR / f(n)); y = np.zeros(int(d * SR)); buf = filtre(R.uniform(-1, 1, p), 9000 * brill + 1500)
    for i in range(0, len(y), p):
        m = min(p, len(y) - i); y[i:i + m] = buf[:m]; buf = .996 * (.5 * buf + .5 * np.roll(buf, 1))
    return y * env(d, .001, .1)
def cloche(n, d=1.2): t = t_(d); return (np.sin(2 * np.pi * f(n) * t) + .35 * np.sin(2 * np.pi * f(n) * 4 * t) * np.exp(-12 * t)) * np.exp(-4.5 * t)
def flute(n, d): t = t_(d); return (np.sin(2 * np.pi * f(n) * t + .9 * np.sin(2 * np.pi * 5.2 * t) * np.minimum(1, t * 2)) + .05 * filtre(R.standard_normal(len(t)), 5000)) * env(d, .07, .12)
def nappe(ns, d, c=1400): return sum(scie(n, d, (0, .1, -.1), c) for n in ns) / len(ns) * env(d, .15, .2)
def orgue(n, d): t = t_(d); return sum(np.sin(2 * np.pi * f(n) * k * t) / k for k in (1, 2, 3)) * env(d, .004, .06) * np.exp(-2.5 * t)
def kick(v=42, d=.32, sat=1): t = t_(d); return np.tanh(sat * np.sin(2 * np.pi * (v * t + 5.5 * (1 - np.exp(-30 * t)))) * np.exp(-7 * t))
def bruit(d, c, haut=True, k=8): x = R.standard_normal(int(d * SR)); y = filtre(x, c); return (x - y if haut else y) * np.exp(-k * t_(d) / d * .8) * .5
def claque(): return bruit(.18, 1500, k=9) + .4 * np.sin(2 * np.pi * 190 * t_(.18)) * np.exp(-30 * t_(.18))
def tambour(v, d=.3): t = t_(d); return np.sin(2 * np.pi * (v * t + 1.2 * (1 - np.exp(-25 * t)))) * np.exp(-11 * t) + .15 * bruit(d, 2500, False)


def arene():        # électro guerrière et bondissante
    p = Piste(150, 64)
    for m in range(16):
        r = [38, 38, 34, 36][m // 2 % 4]; b = m * 4
        for q in range(4): p(b + q, kick(48, .34, 5), .75); p(b + q + .5, scie(r, .17, c=900), .7); p(b + q + .5, bruit(.06, 7000), .28)
        for q in (1, 3): p(b + q, claque(), .4)
        if m >= 4:
            for q, n in zip((0, .75, 1.5, 2, 2.75, 3.25), ([62, 69, 65, 74, 72, 69], [62, 65, 69, 70, 69, 65], [58, 65, 62, 70, 69, 65], [60, 67, 64, 72, 74, 76])[m // 2 % 4]): p(b + q, scie(n, .24, c=5200), .3, .3); p(b + q, scie(n + 12, .2, c=6000), .14, -.4)
        p(b, nappe([r + 24, r + 31, r + 36], 1.6), .26)
    p.echo(.75, .2); return p
def base():         # marche héroïque de science-fiction
    p = Piste(112, 48)
    acc = [[60, 64, 67], [57, 60, 64], [65, 69, 72], [67, 71, 74]] * 3
    mel = [(0, 67, 1.5), (1.5, 72, .5), (2, 76, 2), (4, 74, 1), (5, 72, 1), (6, 69, 2), (8, 69, 1.5), (9.5, 72, .5), (10, 77, 2), (12, 76, 1), (13, 74, 1), (14, 79, 2)]
    for m, a in enumerate(acc):
        b = m * 4; p(b, nappe(a, 4 * p.b), .42); p(b, nappe([a[0] - 24], 4 * p.b, 500), .6)
        for i in range(16): p(b + i / 4, scie(a[i % 3] + 12 * (i % 2), .11, c=2600), .13, .5 * (-1) ** i)
        for q in (0, 1.5, 2): p(b + q, tambour(62, .5), .7)
        for q in (1, 3): p(b + q, claque(), .3)
    for k in (1, 2):
        for q, n, d in mel: p(k * 16 + q, scie(n, d * p.b, c=3400), .32); p(k * 16 + q, scie(n - 12, d * p.b, c=1800), .2)
    p.echo(.5, .22); return p
def club():         # rythme caribéen de club, grosse basse
    p = Piste(104, 32)
    for m in range(8):
        b = m * 4; r = [33, 33, 36, 31][m // 2]
        for q in (0, 1, 2, 3): p(b + q, kick(45, .36, 2), .9)
        for q in (.75, 1.5, 2.75, 3.5): p(b + q, claque(), .45, .1)
        for q, d in ((0, .5), (.75, .3), (1.5, .5), (2.75, .3), (3.25, .3)): t = t_(d); p(b + q, np.tanh(2.2 * np.sin(2 * np.pi * f(r) * t)) * env(d), .5)
        for i in range(16): p(b + i / 4, bruit(.035, 8000), .2 if i % 4 else .1, .4)
        for q in (.5, 1.25, 2.5, 3.25): p(b + q, carre(r + 36 + [0, 3, 7, 3][int(q * 4) % 4], .16, .3), .22, -.3)
        if m % 2: [p(b + q, tambour(v, .16), .35, .5) for q, v in ((3, 240), (3.25, 300), (3.5, 200), (3.75, 260))]
    p.echo(.75, .16); return p
def chats():        # boîte à musique sautillante
    p = Piste(128, 48); g = [72, 76, 79, 84, 81, 79, 76, 74]
    acc = [[60, 64, 67], [65, 69, 72], [62, 65, 69], [67, 71, 74], [64, 67, 71], [57, 60, 64], [62, 65, 69], [67, 71, 74], [60, 64, 67], [65, 69, 72], [67, 71, 74], [60, 64, 67]]
    mel = [[79, 0, 76, 79, 84, 0, 83, 0], [81, 0, 77, 81, 84, 0, 0, 0], [77, 79, 81, 0, 86, 0, 84, 0], [83, 0, 79, 0, 74, 0, 0, 0], [76, 79, 83, 0, 88, 0, 86, 0], [84, 0, 81, 0, 76, 0, 0, 0], [77, 81, 86, 84, 81, 0, 77, 0], [79, 81, 83, 0, 86, 0, 0, 0], [84, 0, 79, 76, 72, 0, 76, 0], [77, 81, 84, 0, 89, 0, 88, 0], [86, 0, 83, 0, 79, 83, 86, 0], [84, 0, 88, 0, 84, 0, 0, 0]]
    for m, a in enumerate(acc):
        b = m * 4
        for q in (0, 2): p(b + q, corde(a[0] - 12, .5, .3), .7); p(b + q, kick(55, .15), .3)
        for q in (1, 3): [p(b + q, corde(n, .3, .5), .3) for n in a]; p(b + q, bruit(.05, 6000), .3)
        for i, n in enumerate(mel[m]):
            if n: p(b + i / 2, cloche(n), .42, .15); p(b + i / 2, carre(n - 12, .16, .25), .1, -.3)
    p.echo(.75, .2); return p
def hanok():        # corde pincée, flûte et tambour à 12/8, mode pentatonique
    p = Piste(84, 48); g = [57, 60, 62, 64, 67, 69, 72, 74, 76]
    for m in range(12):
        b = m * 4
        for q, v, k in ((0, 75, .9), (1.33, 210, .35), (2, 75, .6), (2.67, 210, .4), (3.33, 230, .35)): p(b + q, tambour(v, .35), k * .6)
        p(b, corde(45 if m % 4 < 3 else 43, 2.4, .3), .6)
        i = [2, 4, 3, 1][m % 4]
        for q, s in ((0, 0), (.67, 1), (1, 2), (2, 1), (2.67, 3), (3, 2), (3.33, 1)):
            son = corde(g[min(8, i + s)], 1.6, .7); p(b + q, son, .5, -.25)
            if q in (1, 3): p(b + q + .12, corde(g[min(8, i + s)] + 2, .5, .6), .16, -.25)
    for b, n, d in ((8, 76, 3), (11, 74, 1), (12, 72, 2), (14, 69, 2), (16, 72, 1.33), (17.33, 74, .67), (18, 76, 4), (24, 79, 2), (26, 76, 2), (28, 74, 3), (31, 72, 1), (32, 69, 4), (36, 67, 1.33), (37.33, 69, .67), (38, 72, 2), (40, 69, 5)): p(b, flute(n, d * p.b), .27, .3)
    p.echo(1, .22); return p
def ville():        # pop de nuit, douce et urbaine
    p = Piste(98, 48); acc = [[53, 60, 64, 69], [52, 59, 62, 67], [50, 57, 60, 65], [55, 62, 65, 71]] * 3
    for m, a in enumerate(acc):
        b = m * 4
        for q, d in ((0, 1.4), (1.5, .9), (2.5, 1.3)): [p(b + q, orgue(n, d * p.b), .15, .4 * (-1) ** i) for i, n in enumerate(a)]
        for q in (0, 1.75, 2.5): p(b + q, kick(46, .3), .75); t = t_(.4); p(b + q, np.sin(2 * np.pi * f(a[0] - 12) * t) * env(.4), .5)
        for q in (1, 3): p(b + q, claque(), .42)
        for i in range(8): p(b + i / 2 + (.08 if i % 2 else 0), bruit(.05, 7500), .2, .3)
        if m >= 4:
            for q, n in (((0, 76), (.5, 74), (1, 72), (2.25, 69), (3, 72)), ((.5, 71), (1, 74), (1.5, 79), (3, 76)), ((0, 77), (.75, 76), (1.5, 72), (2.5, 69)), ((0, 71), (.5, 74), (1.5, 77), (2, 76), (3, 74)))[m % 4]: p(b + q, cloche(n, .9), .3, -.2); p(b + q, scie(n - 12, .22, c=1800), .12, .2)
    p.echo(.75, .24); return p


for i, morceau in enumerate((arene, base, club, chats, hanok, ville), 1):
    x = morceau().x; x = np.tanh(1.3 * x / np.percentile(np.abs(x), 99.7)) * .8
    with wave.open(f"{sys.argv[1]}/musique-{i}.wav", "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype("<i2").tobytes())
    print(i, morceau.__name__, round(len(x) / SR, 1), "s, niveau", round(float(np.sqrt((x ** 2).mean())), 3))
