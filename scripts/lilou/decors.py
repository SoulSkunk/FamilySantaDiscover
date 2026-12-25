"""Les 6 décors originaux de « Où est Quentin ? », en 3D.
Usage : blender -b --factory-startup -P scripts/lilou/decors.py -- <sortie> <n° 1-6> [taille] [passes]
Écrit scene-N.png, quentin-N.png (gros plan) et scene-N.json (zones à toucher, de 0 à 1)."""
import json, math, os, random, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from base import *

NOIR = "#1a1214"


# ------------------------------------------------------------------ Quentin, une tenue par décor
def q_magicienne(M, g, sosie=False):
    def tenue(M, H, g, P):
        pose("cyl", "#f7a13d", M, (0, 0, .56), (.2, .17, .07)); pose("cone", "#1f8f86", M, (0, .2, .5), (.3, .1, .8))
        for s in (-1, 1): pose("boule", "#7be0c8", M, (s * .22, 0, .8), (.12, .12, .1))
        for a in range(-60, 61, 24): pose("boule", ["#ff8a3d", "#ffffff", "#ffd23f"][(a + 60) // 24 % 3], H, (math.sin(math.radians(a)) * .27, -.17, .2), .055)
        x, y, z = P[1]; membre("#8a4fd0", M, (x, y, z - .3), (x, y, z + .3), .025); pose("cristal", mat("#ff6fc0", .2, 1.5), M, (x, y, z + .38), .08)
    badaud(M, g, "#2bb5a6", peau="#f6cfae", ch="#a98be8", coupe="long", robe="#2bb5a6", bras="salut", quentin=not sosie, tenue=tenue)


def q_medic(M, g, sosie=False):
    def tenue(M, H, g, P):
        pose("cube", "#f4f6f7", M, (0, .24, .68), (.36, .2, .42)); pose("bloc", mat("#28d39a", .4, 1), M, (0, .35, .7), (.2, .02, .06)); pose("bloc", mat("#28d39a", .4, 1), M, (0, .35, .7), (.06, .02, .2))
        pose("cube", "#f4f6f7", M, (0, -.13, .68), (.3, .12, .24)); pose("bloc", mat("#28d39a", .4, 1), M, (0, -.2, .69), (.13, .02, .04)); pose("bloc", mat("#28d39a", .4, 1), M, (0, -.2, .69), (.04, .02, .13))
        for s in (-1, 1): pose("boule", "#f4f6f7", M, (s * .21, 0, .8), (.1, .11, .08))
        pose("cube", "#39424f", M, (0, -.42, .7), (.13, .42, .13)); pose("cyl", mat("#4dffbf", .3, 4), M, (0, -.64, .7), (.07, .07, .06), (90, 0, 0))
    badaud(M, g, "#ef6a3a", "#39424f", "#b9713f", BRUN, "court", bras="avant", quentin=not sosie, tenue=tenue, bronze=True)


def q_danseur(M, g, sosie=False):
    """Dos à la piste, mains sur les genoux, tout dans le bassin."""
    peau, short, haut = "#f6cfae", "#ffd23f", "#23c4e8"
    for s in (-1, 1):
        membre(peau, M, (s * .22, 0, .1), (s * .27, -.08, .32), .07); membre(short, M, (s * .27, -.08, .32), (s * .13, .1, .5), .095)
        pose("boule", "#f7f7f7", M, (s * .22, -.05, .06), (.085, .14, .07))
        pose("boule", short, M, (s * .11, .17, .56), (.15, .16, .15))
    membre(haut, M, (0, .08, .58), (0, -.2, .8), .17)
    for s in (-1, 1): membre(haut, M, (s * .19, -.2, .84), (s * .34, -.18, .6), .055); membre(peau, M, (s * .34, -.18, .6), (s * .27, -.14, .38), .05)
    H = M @ T(V((0, -.34, 1.04))) @ Matrix.Rotation(math.radians(-8), 4, "Y")
    tete(H, peau, BRUN, "court", not sosie)
    pose("cyl", mat("#ff4fa0", .4), H, (0, .02, .13), (.292, .27, .05), (12, 0, 0))


def q_cocon(M, g, sosie=False):
    """Emmitouflé dans un plaid, une tasse de matcha dans les mains."""
    plaid = "#ffb7d2"
    pose("boule", "#fff3dc", M, (0, .05, .13), (.6, .5, .16)); pose("boule", plaid, M, (0, 0, .42), (.4, .36, .4)); pose("boule", plaid, M, (0, .03, .72), (.29, .26, .2))
    tore("#ff8fb8", M, (0, 0, .42), .385, .035); tore("#fff6fa", M, (0, 0, .28), .385, .028)
    for s in (-1, 1): pose("boule", "#f6cfae", M, (s * .12, -.36, .56), .065)
    pose("cyl", "#ffffff", M, (0, -.42, .58), (.095, .095, .17)); pose("cyl", "#7fb24a", M, (0, -.42, .66), (.08, .08, .02))
    for i in range(3): pose("boule", mat("#ffffff", .9, .3), M, (.03 * (-1) ** i, -.42, .75 + i * .07), .025 - i * .004)
    H = M @ T(V((0, -.02, 1.02))); tete(H, "#f6cfae", BRUN, "court", not sosie)
    for s in (-1, 1): pose("cone", "#ffffff", H, (s * .21, .05, .3), (.09, .06, .18), (0, s * 22, 0)); pose("cone", plaid, H, (s * .21, .0, .29), (.05, .04, .12), (0, s * 22, 0))
    tore("#ffffff", H, (0, .05, 0), .3, .03, (90, 0, 0), math.pi, 12)


def hanbok(M, g, veste, jupe, noeud, **k):
    def tenue(M, H, g, P):
        pose("robe", jupe, M, (0, 0, .37), (.46, .4, .66)); pose("boule", jupe, M, (0, 0, .12), (.45, .39, .1)); pose("cyl", "#ffffff", M, (0, 0, .755), (.12, .11, .05))
        membre(noeud, M, (.03, -.19, .72), (.07, -.34, .36), .025); membre(noeud, M, (.03, -.19, .72), (-.03, -.33, .42), .022)
        pose("boule", noeud, M, (.03, -.19, .72), (.075, .03, .035))
        for h in P: pose("boule", "#ffffff", M, V(h) * .97 + V((0, 0, .02)), .07)
    badaud(M, g, veste, robe=jupe, tenue=tenue, **k)


def q_hanbok(M, g, sosie=False):
    hanbok(M, g, "#ffe04d", "#e0304f", "#2f58c9", peau="#f6cfae", ch=BRUN, coupe="natte", bras="hanches", quentin=not sosie)


def q_promeneur(M, g, sosie=False):
    def tenue(M, H, g, P):
        pose("cube", "#e8434f", M, (0, .22, .66), (.3, .18, .36))
        tore("#f3f3f3", H, (0, .03, 0), .3, .025, (90, 0, 0), math.pi, 12)
        for s in (-1, 1): pose("boule", "#f3f3f3", H, (s * .3, .02, 0), (.05, .09, .09))
    badaud(M, g, "#3b8cff", "#2b3a5c", "#f6cfae", BRUN, "court", bras="salut", quentin=not sosie, tenue=tenue)


# ------------------------------------------------------------------ éléments de décor
def sol(c, rug=.8): pose("bloc", mat(c, rug), p=(0, 0, -.5), e=(60, 80, 1))


def arbre(x, y, c="#3f8a52", k=1, tronc="#6e4a30", g=random):
    M = repere(x, y, g.uniform(0, 360), k); membre(tronc, M, (0, 0, 0), (0, 0, 1.3), .14)
    for i in range(7):
        a = i * 1.05; pose("boule", c, M, (math.cos(a) * .55 * (i > 0), math.sin(a) * .55 * (i > 0), 1.7 + .35 * (i % 3)), .62 - .05 * (i % 3))


def sapin(x, y, c, k=1):
    M = repere(x, y, 0, k); membre("#5a3d2a", M, (0, 0, 0), (0, 0, .5), .13)
    for i in range(4): pose("cone", c, M, (0, 0, .8 + i * .52), (.85 - i * .17, .85 - i * .17, .9))


def maison(x, y, l, p, h, mur, toit, M=None):
    """Maison à toit de tuiles arrondi, à la coréenne."""
    M = M or repere(x, y); bois = "#6b3f28"
    pose("bloc", "#b9b2a6", M, (0, 0, .15), (l + .5, p + .5, .3)); pose("bloc", mur, M, (0, 0, .3 + h / 2), (l, p, h))
    n = max(2, round(l / 1.1))
    for i in range(n + 1): pose("bloc", bois, M, (-l / 2 + i * l / n, -p / 2, .3 + h / 2), (.13, .13, h))
    for z in (.42, .3 + h * .97): pose("bloc", bois, M, (0, -p / 2 - .01, z), (l, .1, .12))
    for i in range(n):
        x0 = -l / 2 + (i + .5) * l / n
        pose("bloc", mat("#fff0c9", .7, .35), M, (x0, -p / 2 - .02, .3 + h * .5), (l / n * .66, .05, h * .68))
        for d in (-.18, 0, .18): pose("bloc", bois, M, (x0 + d * l / n * 1.1, -p / 2 - .05, .3 + h * .5), (.03, .03, h * .68))
        for d in (-.2, .05, .3): pose("bloc", bois, M, (x0, -p / 2 - .05, .3 + h * (.5 + d * .9)), (l / n * .66, .03, .03))
    H = h + .3; av = .65; ht = p * .42
    pose("toit", toit, M, (0, 0, H), (l + 1.1, p + 2 * av, ht))
    m = int((l + 1) / .24)
    for i in range(m + 1):
        x0 = -(l + 1) / 2 + i * (l + 1) / m
        membre(toit, M, (x0, -p / 2 - av, H + .04), (x0, 0, H + ht + .03), .055)
    membre("#565c68", M, (-l / 2 - .6, 0, H + ht + .08), (l / 2 + .6, 0, H + ht + .08), .11)
    for s in (-1, 1): membre("#565c68", M, (s * (l / 2 + .55), -p / 2 - av - .06, H + .2), (s * (l / 2 + .52), 0, H + ht + .06), .09); pose("boule", "#565c68", M, (s * (l / 2 + .62), -p / 2 - av - .12, H + .28), .11)


def lanterne(x, y, z, c="#ff5a4a", k=1):
    M = repere(x, y, 0, k, z); pose("boule", mat(c, .6, 1.6), M, e=(.2, .2, .24))
    for s in (-1, 1): pose("cyl", "#3a2a22", M, (0, 0, s * .22), (.1, .1, .05))


def chat(M, c, robe=None, g=random):
    pose("boule", robe or c, M, (0, 0, .3), (.26, .23, .3)); pose("boule", c, M, (0, -.02, .74), (.33, .28, .27))
    for s in (-1, 1):
        pose("cone", c, M, (s * .21, 0, .99), (.11, .08, .22), (0, s * 20, 0)); pose("cone", "#ff9fbd", M, (s * .205, -.05, .98), (.06, .04, .14), (0, s * 20, 0))
        pose("boule", mat(NOIR, .2), M, (s * .13, -.275, .76), (.03, .02, .045)); pose("boule", "#ffb3c8", M, (s * .21, -.235, .67), (.045, .02, .03))
        pose("boule", c, M, (s * .24, -.1, .42), (.08, .09, .12)); pose("boule", c, M, (s * .12, -.12, .07), (.1, .14, .08))
        for d in (-1, 1): membre(NOIR, M, (s * .24, -.24, .7 + d * .03), (s * .4, -.22, .71 + d * .055), .008)
    pose("boule", "#e8607f", M, (0, -.3, .7), (.03, .02, .022))
    for s in (-1, 1): tore(NOIR, M, (s * .035, -.292, .665), .035, .008, (90, 0, 0), -math.pi, 6)
    for k in (-1, 0, 1): pose("cube", "#e0986a" if c != "#f3a35c" else "#c9742f", M, (k * .09, -.13, .98), (.035, .12, .05), (35, 0, 0))
    membre(c, M, (.15, .2, .2), (.4, .25, .5), .055)
    if g.random() < .5: pose("coeur", g.choice(["#ff5c95", "#8f7bff", "#46c3b2"]), M, (0, -.27, .4), (.09, .15, .09))


# ------------------------------------------------------------------ les 6 décors : renvoient foule, vides, badaud, position de Quentin
def arene(g):
    ciel("#a9c4ff", .55); soleil("#ffe3b5", 3.4); sol("#5f9950")
    pose("cyl", mat("#d6c49b", .9), p=(0, -2, -.02), e=(9.2, 13.2, .1)); pose("cyl", mat("#c3ae83", .9), p=(0, -2, 0), e=(4.2, 6.2, .1))
    for i in range(170):
        a, r = g.uniform(0, 6.3), g.uniform(.45, .98); pose("cube", g.choice(["#b9a67c", "#cdbb91", "#a8966f"]), p=(math.cos(a) * r * 9, -2 + math.sin(a) * r * 13, .01), e=(.6, .45, .1), r=(0, 0, g.uniform(0, 90)))
    for x, c in ((-6.4, "#4aa8ff"), (6.4, "#ff5a6e")):
        for y in (8.5, 0):
            M = repere(x, y); vides.append((x - 1.2, y - 1.1, x + 1.2, y + 4))
            pose("cyl", "#8f8a94", M, (0, 0, .25), (1.15, 1.15, .5)); pose("robe", "#a9a4ae", M, (0, 0, 1.4), (.8, .8, 2)); pose("cyl", "#7c7783", M, (0, 0, 2.45), (.62, .62, .25))
            for k in range(5): pose("cube", "#7c7783", M, (math.cos(k * 1.256) * .52, math.sin(k * 1.256) * .52, 2.7), (.24, .24, .36))
            pose("cristal", mat(c, .15, 2.2), M, (0, 0, 3.1), (.32, .32, .5)); lampe((x, y - .6, 3.4), c, 160)
    M = repere(0, 9.5); vides.append((-4, 7.5, 4, 16))
    for s in (-1, 1): pose("cyl", "#97919c", M, (s * 2.3, 0, 2), (.75, .75, 4)); pose("cone", "#5a3f9e", M, (s * 2.3, 0, 4.8), (1.05, 1.05, 1.7)); pose("bloc", mat("#ffd267", .5, 1.5), M, (s * 2.3, -.74, 2.6), (.24, .05, .6))
    pose("bloc", "#a7a1ac", M, (0, .2, 1.6), (4, 1, 3.2)); pose("cyl", mat("#7d4bff", .4, 1.6), M, (0, -.33, 1.1), (1, 1, .08), (90, 0, 0)); tore("#6b6572", M, (0, -.36, 1.1), 1.05, .13, (90, 0, 0))
    texte("★ L'ARÈNE DES CANCRES ★", mat("#ffd267", .4, .8), (0, 9.1, 2.75), .27)
    for i in range(46):
        x = g.choice([-1, 1]) * g.uniform(8, 10.5); y = g.uniform(-16, 15); sapin(x, y, g.choice(["#2f6b47", "#3b7d4f", "#28594a"]), g.uniform(.7, 1.15)); vides.append((x - .6, y - .4, x + .6, y + 1.2))
    for i in range(16):
        x, y = g.uniform(-9, 9), g.uniform(10.5, 15); sapin(x, y, g.choice(["#2f6b47", "#3b7d4f"]), g.uniform(1, 1.5))
    for x, y, k in ((-7.6, -6, 1.1), (7.4, -9, 1.3), (-7.2, -13, .9), (7.6, 4.5, .9)):
        M = repere(x, y, 0, k); vides.append((x - .9, y - .7, x + .9, y + 1.6)); membre("#efe2cc", M, (0, 0, 0), (0, 0, .9), .2); pose("dome", "#d8436b", M, (0, 0, .85), (.85, .85, .6))
        for a in range(5): pose("boule", "#fff3e0", M, (math.cos(a * 1.3) * .5, math.sin(a * 1.3) * .5 - .1, 1.28), .1)
    def gens(M, i):
        t = i % 9
        if t == 0:   # petit gobelin rond
            c = g.choice(["#7ac74f", "#5bb0a8", "#b07ad6"]); pose("boule", c, M, (0, 0, .36), (.32, .29, .36))
            for s in (-1, 1): pose("cone", c, M, (s * .38, 0, .5), (.08, .06, .3), (0, s * 75, 0)); pose("boule", "#ffffff", M, (s * .11, -.25, .46), .07); pose("boule", NOIR, M, (s * .11, -.31, .46), .035); pose("boule", "#4a3a2c", M, (s * .14, -.05, .05), (.11, .15, .07))
            membre("#7a5230", M, (.3, -.2, .1), (.38, -.25, .85), .05); return
        def tenue(M, H, g, P):
            x, y, z = P[1]
            if t in (1, 5): pose("cone", g.choice(["#5a3f9e", "#2f6fb0", "#a83a4a"]), H, (0, .04, .42), (.25, .25, .5)); pose("cyl", "#3a2b66", H, (0, .03, .19), (.42, .4, .04)); membre("#7a5230", M, (x, y, z - .35), (x, y, z + .4), .028); pose("cristal", mat("#6ef0ff", .2, 1.5), M, (x, y, z + .45), .07)
            elif t in (2, 6): pose("dome", mat("#b8bec9", .3, 0, .9), H, (0, .03, .1), (.31, .29, .26)); pose("boule", "#e8434f", H, (0, .08, .4), (.05, .2, .12)); pose("bloc", mat("#dfe6ef", .25, 0, .9), M, (x, y, z + .35), (.07, .03, .7)); pose("bloc", "#8a5a2c", M, (x, y, z + .02), (.22, .06, .05))
            elif t == 3: pose("cyl", mat("#ffd23f", .3, 0, .8), H, (0, .03, .25), (.2, .2, .12)); pose("robe", "#b3273e", M, (0, .13, .5), (.32, .14, .7))
            elif t == 4:
                for s in (-1, 1): pose("cone", "#efe3cc", H, (s * .27, .03, .25), (.07, .07, .3), (0, s * 40, 0))
                pose("cyl", "#7a5230", M, (P[0][0], -.22, .55), (.24, .24, .06), (90, 0, 0)); pose("boule", mat("#c9ced8", .3, 0, .9), M, (P[0][0], -.27, .55), .08)
            elif t == 7: pose("boule", "#39734f", H, (0, .12, .08), (.33, .3, .32)); membre("#8a5a2c", M, (x, y - .05, z - .35), (x + .1, y - .05, z), .02); membre("#8a5a2c", M, (x + .1, y - .05, z), (x, y - .05, z + .35), .02)
        badaud(M, g, robe=g.choice(["#5a3f9e", "#2f6fb0", "#e8459a", "#39734f"]) if t in (1, 5, 8) else None, coupe="long" if t == 8 else None, ch="#ffd86b" if t == 8 else None, tenue=tenue)
    return [(-8, -16, 8, 9)], .78, gens, q_magicienne, (-3.3, 4.2)


def base(g):
    ciel("#cfeaff", .6); soleil("#fff0dc", 3); sol("#c9d2da", .35)
    for x in range(-5, 6):
        for y in range(-8, 8): pose("cube", mat(g.choice(["#d6dde3", "#ccd5dc", "#dfe5ea"]), .35), p=(x * 2, y * 2, -.03), e=(1.95, 1.95, .1))
    for x in (-4, 4): pose("bloc", mat("#ffb03a", .4, .5), p=(x, -4, .03), e=(.16, 26, .02))
    pose("cyl", "#5b6a78", p=(0, -5, .03), e=(3.3, 3.3, .06)); tore(mat("#35e0d0", .3, 2), Matrix(), (0, -5, .08), 3, .05, n=40); texte("H", mat("#ffffff", .5, .5), (0, -5, .08), 2.6, (0, 0, 0))
    vides.append((-9.9, 8, 9.9, 16))
    for x, l, h, c in ((-7.6, 4.6, 4.6, "#eef2f5"), (-2.6, 4.6, 3.6, "#7a5cc9"), (2.6, 4.6, 4.2, "#eef2f5"), (7.6, 4.6, 5.2, "#22889a")):
        M = repere(x, 10.5); pose("cube", mat(c, .35), M, (0, 0, h / 2), (l, 3.4, h)); pose("cube", "#3a4552", M, (0, -1.62, 1.05), (1.7, .3, 2.1)); pose("bloc", mat("#8ff4ff", .2, 1.2), M, (0, -1.79, 1.05), (1.3, .05, 1.8))
        for i in (-1, 0, 1): pose("cube", mat("#79e6ff", .15, 1), M, (i * 1.35, -1.72, h - .75), (1.05, .1, .55))
        pose("cube", "#ff8a3d", M, (0, -1.76, 2.4), (l * .9, .1, .16)); pose("dome", mat("#aee9f5", .1), M, (0, 0, h), (1.2, 1.2, .8))
    texte("ÉQUIPE DES BRAS CASSÉS", mat("#ffffff", .4, 1.2), (0, 8.2, 3), .42); pose("cube", "#39424f", p=(0, 8.35, 3), e=(7.2, .2, .8))
    for x, y, c in ((-7.4, 3, "#ff8a3d"), (7.3, -2, "#7a5cc9"), (-7.4, -9, "#22889a"), (7.2, -12.5, "#ff8a3d")):
        M = repere(x, y, g.uniform(-12, 12), 1, .35); vides.append((x - 1.9, y - 1.2, x + 1.9, y + 1.8))
        pose("cube", mat(c, .3), M, (0, 0, .45), (3, 1.5, .7)); pose("dome", mat("#bdf2ff", .1), M, (-.3, 0, .75), (.85, .6, .6)); pose("cube", "#39424f", M, (1.2, 0, .9), (.6, 1.3, .5))
        for s in (-1, 1): pose("cyl", mat("#59fff0", .3, 3), M, (s * 1, 0, .05), (.42, .42, .12))
    for i in range(14):
        x, y = g.uniform(-9, 9), g.uniform(-14, 7); vides.append((x - .6, y - .5, x + .6, y + .7)); c = g.choice(["#ff8a3d", "#39424f", "#eef2f5", "#7a5cc9"])
        M = repere(x, y, g.uniform(-30, 30)); pose("cube", c, M, (0, 0, .4), .8); pose("bloc", mat("#59fff0", .3, 1.5), M, (0, -.41, .4), (.5, .03, .08))
    for i in range(9):
        M = repere(g.uniform(-9, 9), g.uniform(-13, 6), 0, 1, g.uniform(2.2, 3)); pose("boule", "#f3f6f8", M, e=(.26, .26, .17)); pose("boule", mat("#ff5a4a", .2, 2), M, (0, -.23, 0), .07)
        for a in range(4): pose("cyl", "#39424f", M, (math.cos(a * 1.57 + .78) * .4, math.sin(a * 1.57 + .78) * .4, .08), (.17, .17, .03))
    def gens(M, i):
        t = i % 8
        if t == 0:   # robot rond
            c = g.choice(["#ffb03a", "#eef2f5", "#22889a"]); pose("cube", c, M, (0, 0, .5), (.56, .44, .6)); pose("cube", c, M, (0, 0, 1.02), (.5, .42, .36)); pose("cube", "#1d2530", M, (0, -.2, 1.03), (.4, .06, .22))
            for s in (-1, 1): pose("boule", mat("#59fff0", .2, 3), M, (s * .09, -.235, 1.03), (.045, .02, .06)); membre("#5b6a78", M, (s * .3, 0, .65), (s * .42, -.12, .38), .07); pose("cyl", "#39424f", M, (s * .17, 0, .12), (.14, .14, .16), (0, 90, 0))
            membre("#5b6a78", M, (0, 0, 1.2), (0, 0, 1.4), .02); pose("boule", mat("#ff5a4a", .3, 2), M, (0, 0, 1.42), .05); return
        c = g.choice(["#ef6a3a", "#7a5cc9", "#22889a", "#e8b92f", "#d94f83", "#4a90e2"])
        def tenue(M, H, g, P):
            pose("cube", "#eef2f5" if t % 2 else "#39424f", M, (0, -.1, .67), (.32, .16, .26)); pose("cube", "#39424f", M, (0, .22, .66), (.3, .16, .34))
            for s in (-1, 1): pose("boule", "#eef2f5" if t % 2 else "#39424f", M, (s * .21, 0, .8), (.1, .11, .08))
            if t in (1, 4): pose("dome", c, H, (0, .03, .1), (.31, .3, .27)); pose("cube", mat("#8ff4ff", .1, 1), H, (0, -.25, .01), (.36, .08, .13))
            if t == 5: pose("bloc", mat("#28d39a", .4, 1), M, (0, -.19, .68), (.13, .02, .04)); pose("bloc", mat("#28d39a", .4, 1), M, (0, -.19, .68), (.04, .02, .13))
            if t in (2, 6): pose("cube", "#39424f", M, (0, -.42, .68), (.12, .5, .12)); pose("cyl", mat("#ffb03a", .3, 3), M, (0, -.68, .68), (.05, .05, .05), (90, 0, 0))
        badaud(M, g, c, "#39424f", bras="avant" if t in (2, 6) else None, tenue=tenue)
    return [(-9.4, -16, 9.4, 8)], .82, gens, q_medic, (4.1, -8.3)


def boite_de_nuit(g):
    ciel("#3a2a78", .5); soleil("#8f7dff", .55); sol("#1d1730", .3)
    neon = ["#ff2f92", "#22d3ff", "#8b5cff", "#ffe14d", "#2dffa5"]
    for x in range(-6, 7):
        for y in range(-7, 5): pose("cube", mat(g.choice(neon), .3, g.choice([.25, .5, .9])) if g.random() < .6 else mat("#2a2145", .2), p=(x * 1.2, y * 1.6 - 1, -.02), e=(1.13, 1.52, .1))
    vides.append((-9.9, 6.6, 9.9, 16)); pose("bloc", "#2b1f4a", p=(0, 11.5, 3), e=(30, .5, 8)); pose("cube", "#372a5e", p=(0, 9.2, .45), e=(11, 4.4, .9))
    pose("cube", "#17122a", p=(0, 7.9, 1.5), e=(4.4, 1.1, 1.3)); [pose("bloc", mat(neon[i % 5], .3, 2.5), p=(-1.8 + i * .6, 7.33, 1.2 + .35 * (i % 3)), e=(.45, .04, .5)) for i in range(7)]
    for s in (-1, 1): pose("cyl", mat("#d9d9e6", .3), p=(s * 1.1, 7.9, 2.18), e=(.45, .45, .06)); pose("cyl", NOIR, p=(s * 1.1, 7.9, 2.22), e=(.38, .38, .05))
    badaud(repere(0, 8.7, 0, 1.25, .9), g, "#ffe14d", bras="levé", coupe="afro", ch="#ff2f92")
    texte("CLUB LA COCOTTE", mat("#ff4fb0", .3, 5), (0, 11.1, 3.5), .95)
    for x in (-7.9, -4.9, 4.9, 7.9):
        for z in (0, 1.5): pose("cube", "#15111f", p=(x, 9.2, z + .75 + .9 * (abs(x) < 5)), e=(1.5, 1.2, 1.45)); [pose("cyl", mat(c, .4, l), p=(x, 8.58 - k * .02, z + .72 + .9 * (abs(x) < 5)), e=(r, r, .06), r=(90, 0, 0)) for k, (r, c, l) in enumerate([(.56, "#ff2f92", 1.2), (.49, "#2c2740", 0), (.2, "#5a5278", 0)])]
    for s in (-1, 1):   # bar et canapés
        vides.append((s * 8.7 - 1.1, -16, s * 8.7 + 1.1, 5))
        for i in range(6):
            y = -13 + i * 3.1; M = repere(s * 8.9, y, s * -90)
            pose("cube", "#a8286e", M, (0, 0, .3), (2.5, 1, .5)); pose("cube", "#8a1f5a", M, (0, .5, .7), (2.5, .35, 1.1)); badaud(M @ T(V((-.55, -.15, .1))), g, bras="levé"); badaud(M @ T(V((.6, -.15, .1))), g)
    for x, y in ((-3.5, 3), (3.5, 3), (0, -3), (-4.5, -8), (4.5, -8), (0, -12), (-7, 1), (7, -4)): lampe((x, y, 5), neon[int(abs(x * 3 + y)) % 5], 900, .8)
    for x, y in ((-6, 8), (6, 8)): lampe((x, y - 1.5, 6), "#ffffff", 500)
    M = repere(0, 5.6, 0, 1, 5.4); pose("boule", mat("#e9ecff", .08, .25, 1), M, e=.95); membre("#888888", M, (0, 0, .9), (0, 0, 4), .03)
    for i in range(70):
        a, b = g.uniform(0, 6.28), g.uniform(-1.4, 1.4); pose("cube", mat(g.choice(neon + ["#ffffff"]), .2, 1.6), M, (math.cos(a) * math.cos(b) * .93, math.sin(a) * math.cos(b) * .93, math.sin(b) * .93), .13)
    def gens(M, i):
        t = i % 7
        def tenue(M, H, g, P):
            x, y, z = P[1]
            if t in (0, 4): pose("cyl", mat(neon[i % 5], .2, 2), M, (x, y, z + .13), (.045, .045, .26))
            if t in (1, 5):
                for s in (-1, 1): pose("cube", mat(neon[i % 5], .2, .8), H, (s * .1, -.26, .01), (.15, .05, .1))
            if t == 2: pose("cone", "#ff8fcf", M, (x, y, z + .14), (.08, .08, .14), (180, 0, 0)); pose("cyl", "#ff4fb0", H, (0, .02, .13), (.292, .27, .05), (12, 0, 0))
            if t == 6: pose("dome", neon[(i + 2) % 5], H, (0, .03, .13), (.31, .3, .22)); pose("cyl", neon[(i + 2) % 5], H, (0, -.2, .14), (.2, .2, .03))
        badaud(M, g, g.choice(neon + ["#f1efe9", "#ff7a3d"]), robe=g.choice(neon) if t == 3 else None, bras=g.choice(["levé", "levé", "salut", "avant", "hanches"]), tenue=tenue)
    return [(-7.5, -16, 7.5, 6.4)], .8, gens, q_danseur, (5.2, 1.3)


def monde_des_chats(g):
    ciel("#ffd3ea", .42); soleil("#ffeccb", 3); sol("#8fd694")
    for i in range(7): tore(["#ffb3cf", "#ffd9a8", "#fff3a8", "#bdf0c0", "#b5dcff", "#cdbdff", "#ffffff"][i], Matrix(), (0, 14, -1), 8.6 - i * .5, .27, (90, 0, 0), math.pi, 40)
    for x, y, a, c in ((-7, 14, 4, "#aee6b4"), (7, 14, 4.6, "#bfeec0"), (0, 16, 4, "#d2f3c9")): pose("boule", c, p=(x, y, -1), e=(a, 3, 3.3))
    for y in range(-16, 9): pose("cyl", g.choice(["#fff2f7", "#ffe0ec", "#fff8e8"]), p=(math.sin(y * .42) * 2.4, y, .01), e=(1.1, .62, .06))
    for x, y, c, k in ((-6.4, 8.6, "#ffb7d2", 1.25), (0, 9.8, "#ffffff", 1.5), (6.4, 8.6, "#cbbcff", 1.25), (-7.3, -3.5, "#ffe3a0", .9), (7.3, -7, "#a9e3ee", .9)):
        M = repere(x, y, 0, k); vides.append((x - 1.6 * k, y - 1.3 * k, x + 1.6 * k, y + 2.6 * k))   # maison en tête de chat
        pose("boule", c, M, (0, 0, 1.05), (1.5, 1.15, 1.25))
        for s in (-1, 1):
            pose("cone", c, M, (s * .92, 0, 2.2), (.48, .38, 1), (0, s * 20, 0)); pose("cone", "#ff8fb8", M, (s * .9, -.2, 2.14), (.28, .22, .68), (0, s * 20, 0)); pose("cyl", mat("#5a3a6e", .15), M, (s * .75, -.98, 1.45), (.24, .24, .1), (78, 0, 0)); pose("boule", "#ff9fbd", M, (s * 1.08, -.8, .95), (.17, .07, .1))
        pose("cyl", "#a86a4a", M, (0, -1.02, .55), (.42, .5, .3), (90, 0, 0)); pose("boule", mat("#ffd23f", .3, 0, .6), M, (.22, -1.2, .55), .05)
    texte("猫 PARADIS DES MINOUS 猫", "#ff5c95", (0, 7.4, 4.55), .5, ep=.08); pose("cube", "#ffffff", p=(0, 7.62, 4.55), e=(8.6, .2, .95)); [membre("#ffffff", Matrix(), (x, 7.7, 0), (x, 7.7, 4.4), .09) for x in (-3.9, 3.9)]
    for x, y in [(-9, 4), (9, 3), (-9.2, -8), (9.1, -1), (-8.8, -13.5), (8.9, -13), (-3.7, 7.4), (3.7, 7.4)]:
        M = repere(x, y); vides.append((x - .7, y - .6, x + .7, y + 1.5)); membre("#ffffff", M, (0, 0, 0), (0, 0, 1.5), .08); c = g.choice(["#ff8fb8", "#8fd3ff", "#ffd76e"])
        pose("cyl", c, M, (0, 0, 1.95), (.62, .62, .2), (90, 0, 0)); tore("#ffffff", M, (0, -.12, 1.95), .4, .06, (90, 0, 0)); pose("boule", "#ffffff", M, (0, -.12, 1.95), .13)
    for i in range(26):
        x, y = g.uniform(-9.6, 9.6), g.uniform(-15.5, 7); M = repere(x, y, 0, g.uniform(.7, 1.1)); membre("#7ccf88", M, (0, 0, 0), (0, 0, .3), .025); c = g.choice(["#ff8fb8", "#ffffff", "#ffd76e", "#b9a4ff"])
        for a in range(5): pose("boule", c, M, (math.cos(a * 1.256) * .11, -.03, .36 + math.sin(a * 1.256) * .11), (.075, .04, .075))
        pose("boule", "#ffc93d", M, (0, -.06, .36), .05)
    for x, y in ((-4.6, 1.5), (4.8, -11.5), (-5, -10)):
        M = repere(x, y); vides.append((x - 1.1, y - 1, x + 1.1, y + 1)); pose("cyl", "#ffffff", M, (0, 0, .5), (.85, .85, .1)); pose("cyl", "#ffb7d2", M, (0, 0, .25), (.14, .14, .5)); pose("cyl", "#ffd9a8", M, (0, 0, .68), (.4, .4, .26)); pose("cyl", "#ff8fb8", M, (0, 0, .84), (.42, .42, .08)); pose("boule", "#e3142d", M, (0, 0, .94), .09)
        for a in range(3): pose("cyl", "#a9d67a", M, (math.cos(a * 2.1) * .6, math.sin(a * 2.1) * .6, .62), (.09, .09, .15))
    def gens(M, i):
        if i % 6 == 5:
            def oreilles(M, H, g, P):
                for s in (-1, 1): pose("cone", "#ffffff", H, (s * .19, .04, .3), (.08, .06, .17), (0, s * 20, 0))
            return badaud(M, g, g.choice(["#ffb7d2", "#a9e3ee", "#fff3a8", "#cbbcff"]), "#ffffff", bras="tasse", tenue=oreilles)
        chat(M, g.choice(["#fff4e4", "#ffd9b0", "#f3a35c", "#8d8792", "#4a4350", "#f7c6d4", "#b98a68", "#a9c4d8"]), g.choice([None, "#ffb7d2", "#a9e3ee", "#ffe08a", "#cbbcff", "#ff8fb8"]), g)
    return [(-9.4, -16, 9.4, 7)], .84, gens, q_cocon, (-6.2, -6.6)


def village_hanok(g):
    ciel("#bfe0ff", .6); soleil("#ffe6bd", 3.4, (50, 14, -40)); sol("#d9c6a3")
    for i in range(330): pose("cube", g.choice(["#c4b08c", "#cfbd9a", "#b8a681"]), p=(g.uniform(-4.4, 4.4), g.uniform(-16, 8), -.02), e=(.6, .42, .1), r=(0, 0, g.uniform(-15, 15)))
    for x, y, l, p, h in ((-6.6, 10.5, 5, 3, 1.9), (0, 11.5, 5.6, 3.2, 2.3), (6.6, 10.5, 5, 3, 1.9), (-8, 3.2, 3.6, 2.6, 1.7), (8, 1.2, 3.6, 2.6, 1.7), (-8.1, -5.4, 3.4, 2.6, 1.7), (8.1, -8, 3.4, 2.6, 1.7)):
        maison(x, y, l, p, h, "#f7ecd6", g.choice(["#4a5262", "#525b6c"])); vides.append((x - l / 2 - .8, y - p / 2 - .9, x + l / 2 + .8, y + p / 2 + 3.4))
    pose("boule", "#7ba98a", p=(-7, 19, -1), e=(9, 3, 5)); pose("boule", "#6b9a80", p=(7, 20, -1), e=(10, 3, 6))
    for x, y, c in ((-4.9, 7, "#ffb3cd"), (4.9, 6.2, "#ff9dbd"), (-5.3, -1.6, "#e8663a"), (5.4, -3.3, "#ffb3cd"), (-5.6, -11.2, "#ffb3cd"), (5.7, -13.2, "#e8663a"), (-9, -13, "#5f9a5c"), (9.2, 6.5, "#ffb3cd")):
        arbre(x, y, c, 1.05, g=g); vides.append((x - .8, y - .5, x + .8, y + 3))
    for s in (-1, 1):   # petits murets de pierre
        for y in range(-15, 7, 2):
            if g.random() < .35: continue
            vides.append((s * 5.6 - .5, y - 1, s * 5.6 + .5, y + 1.3)); pose("cube", "#b7a993", p=(s * 5.6, y, .35), e=(.45, 1.9, .7)); pose("toit", "#474e5e", p=(s * 5.6, y, .7), e=(1.95, .9, .3), r=(0, 0, 90))
    for i in range(13): lanterne(-4.8 + i * .8, 7.3 - .0 * i, 3.1 - math.sin(i / 12 * math.pi) * .55, ["#ff5a4a", "#4a7dff", "#ffd23f", "#4fc97a"][i % 4], .85)
    for x, y in ((-3.2, -4.5), (3.4, -9)):   # étal de gâteaux de riz
        M = repere(x, y); vides.append((x - 1.3, y - .9, x + 1.3, y + 1.5)); pose("cube", "#8a5a38", M, (0, 0, .35), (2, .9, .7))
        for a in range(12): pose("boule", ["#ffb3cd", "#ffffff", "#a9d67a", "#ffe08a"][a % 4], M, (-.75 + (a % 6) * .3, -.2 + (a // 6) * .35, .76), (.12, .12, .08))
        for sx in (-1, 1): membre("#6b3f28", M, (sx * .95, .35, 0), (sx * .95, .35, 1.9), .05)
        pose("toit", "#e0304f", M, (0, .15, 1.8), (2.4, 1.4, .4))
    vifs = ["#e0304f", "#2f58c9", "#2f9d72", "#8a4fd0", "#ff8fb8", "#ffb03a", "#1f7f95", "#f4f1ea"]
    clairs = ["#fff6e6", "#ffd1e0", "#cfe6ff", "#ffe98f", "#d4f2d0", "#e5d6ff"]
    def gens(M, i):
        if i % 3 == 0:   # chapeau traditionnel noir
            def gat(M, H, g, P): pose("cyl", mat("#1c1a20", .5), H, (0, .03, .2), (.44, .44, .025)); pose("cyl", "#1c1a20", H, (0, .03, .34), (.18, .18, .28)); pose("robe", c, M, (0, 0, .48), (.29, .25, .6))
            c = g.choice(["#dfe9f5", "#8fb0d9", "#f4f1ea", "#9cc7b0", "#6b7fae"]); return badaud(M, g, c, "#f4f1ea", ch=CHEVEUX[0], coupe="court", peau=g.choice(PEAUX[:2]), tenue=gat)
        if i % 11 == 4: return badaud(M, g)
        hanbok(M, g, g.choice(clairs), g.choice(vifs), g.choice(vifs), peau=g.choice([PEAUX[0], PEAUX[1], PEAUX[4]]), ch=g.choice([CHEVEUX[0], CHEVEUX[1]]), coupe=g.choice(["chignon", "natte", "long"]))
    return [(-5.1, -16, 5.1, 8), (-9.6, -16, 9.6, -9.4), (-9.6, -3.5, 9.6, .5)], .74, gens, q_hanbok, (2.6, 1.5)


def rue_de_seoul(g):
    ciel("#7a8fe0", .55); soleil("#ffd0a8", 1.7, (55, 10, -35)); sol("#565b6e", .5)
    pose("bloc", mat("#474c5e", .45), p=(0, -5, .005), e=(40, 6.4, .02))
    for i in range(13): pose("bloc", "#f2f2ee", p=(-9.6 + i * 1.6, -5, .02), e=(.8, 5.6, .02))
    for s in (-1.5, -8.5): pose("bloc", "#c9c6c0", p=(0, s, .03), e=(40, .25, .1))
    vides.append((-9.9, 6.6, 9.9, 16))
    enseignes = ["떡볶이", "노래방", "카페", "치킨", "서울", "분식", "화장품", "책방", "피자", "빙수"]; cols = ["#ff3f6e", "#22c8f0", "#ffd23f", "#35d98a", "#a56bff", "#ff8a2f"]
    for i in range(6):
        x = -8.5 + i * 3.4; h = [6.2, 7.6, 5.6, 8, 6.4, 7.2][i]; c = ["#8d6f8f", "#5e7196", "#b98a72", "#6d668f", "#98808a", "#597f8f"][i]
        pose("bloc", mat(c, .7), p=(x, 10, h / 2), e=(3.35, 3, h))
        for z in range(2, int(h)):
            for k in (-1, 0, 1): pose("cube", mat("#ffe6a3", .3, 1.4) if g.random() < .65 else mat("#33405e", .15), p=(x + k * 1, 8.48, z + .55), e=(.72, .08, .62))
        pose("bloc", mat("#fff2cf", .4, 1.3), p=(x, 8.47, .85), e=(2.8, .06, 1.3)); pose("cube", mat(cols[i], .4, .5), p=(x, 8.3, 1.72), e=(3.1, .25, .55)); texte(enseignes[i], mat("#ffffff", .4, 1.6), (x, 8.14, 1.72), .42)
        pose("toit", cols[(i + 2) % 6], p=(x, 8.1, 1.25), e=(3, .9, .22)); pose("cube", mat(cols[(i + 3) % 6], .4, .8), p=(x + 1.35, 8.1, 3.9), e=(.6, .3, 2.2))
        for k, l in enumerate(enseignes[(i + 4) % 10]): texte(l, mat("#ffffff", .4, 1.8), (x + 1.35, 7.93, 4.6 - k * .62), .5)
        lampe((x, 7.2, 2.4), cols[i], 130)
    M = repere(5.6, -3.6, 0); vides.append((2.6, -4.9, 8.6, -1.2))   # bus
    pose("cube", mat("#2f7fe0", .3), M, (0, 0, 1.1), (5.6, 1.7, 1.8)); pose("cube", mat("#cfeeff", .1, .4), M, (0, -.84, 1.4), (5, .08, .7)); pose("bloc", "#ffffff", M, (0, -.86, .75), (5.55, .03, .12)); texte("23  서울 ↔ POULAILLER", mat("#ffffff", .5, .4), (5.6, -3.7, 2.02), .42, (0, 0, 0))
    for x in (-1.8, 1.8): pose("cyl", "#1c1c22", M, (x, -.8, .35), (.36, .36, .2), (90, 0, 0)); pose("cyl", "#b9bcc6", M, (x, -.92, .35), (.18, .18, .06), (90, 0, 0))
    M = repere(-6.6, -6.4); vides.append((-8.6, -7.5, -4.6, -4.4))   # taxi
    pose("cube", mat("#ffa42f", .3), M, (0, 0, .55), (3, 1.4, .6)); pose("cube", mat("#ffa42f", .3), M, (0, 0, 1), (1.7, 1.25, .5)); pose("cube", mat("#bfe6ff", .1), M, (0, -.6, 1.02), (1.5, .08, .34)); pose("cube", mat("#fff3b0", .3, 2), M, (0, 0, 1.33), (.5, .25, .18))
    for x in (-.95, .95): pose("cyl", "#1c1c22", M, (x, -.68, .28), (.28, .28, .16), (90, 0, 0))
    for x, y, c in ((-7.6, 3.2, "#ff3f6e"), (7.7, 2.6, "#ffd23f"), (-7.4, -12.4, "#35d98a"), (7.5, -12, "#ff8a2f")):   # stands de rue
        M = repere(x, y); vides.append((x - 1.6, y - .9, x + 1.6, y + 2.2)); pose("cube", "#e9e4da", M, (0, 0, .45), (2.4, 1, .9)); pose("toit", c, M, (0, 0, 1.9), (2.8, 1.7, .45)); lampe((x, y - .6, 1.7), "#ffd28a", 60)
        for s in (-1, 1): membre("#dddddd", M, (s * 1.1, -.4, 0), (s * 1.1, -.4, 1.9), .035)
        for a in range(10): pose("boule", ["#e8432f", "#ffb03a", "#f7e2b0"][a % 3], M, (-.9 + a * .2, -.2 + .25 * (a % 2), .96), .1)
    for x, y in ((-9, 6), (0, 6.2), (9, 5.6), (-3.4, -9.6), (3.6, -9.8)):
        vides.append((x - .3, y - .3, x + .3, y + .5)); membre("#39424f", Matrix(), (x, y, 0), (x, y, 3), .05); pose("boule", mat("#fff0c4", .3, 5), p=(x, y, 3.1), e=.2); lampe((x, y - .3, 3), "#ffd9a0", 110)
    def gens(M, i):
        t = i % 9
        def tenue(M, H, g, P):
            x, y, z = P[1]
            if t == 0:
                c = g.choice(["#ff3f6e", "#22c8f0", "#ffd23f", "#f3f3f3", "#a56bff"]); membre("#dddddd", M, (x, y, z), (x, y, z + .55), .018); pose("dome", mat(c, .6), M, (x, y, z + .45), (.5, .5, .24))
            if t in (1, 5): pose("cyl", "#ffffff", M, (x, y - .04, z + .06), (.05, .05, .15)); pose("cube", g.choice(cols), M, (0, .22, .66), (.3, .18, .36))
            if t == 2: pose("cube", mat("#8fdcff", .2, 1.5), M, (x, y - .06, z + .05), (.1, .03, .17))
            if t == 3: pose("dome", g.choice(cols), H, (0, .03, .13), (.31, .3, .22)); pose("cyl", NOIR, H, (0, -.22, .14), (.18, .18, .03))
            if t == 6: tore("#f3f3f3", H, (0, .03, 0), .3, .025, (90, 0, 0), math.pi, 12); [pose("boule", g.choice(cols), H, (s * .3, .02, 0), (.05, .09, .09)) for s in (-1, 1)]
            if t == 7: pose("cube", g.choice(cols), M, (P[0][0], P[0][1], P[0][2] - .2), (.24, .12, .28))
            if t == 4: tore(g.choice(cols), M, (0, 0, .84), .16, .06, n=12)
        badaud(M, g, robe=g.choice(cols + ["#f1efe9"]) if t == 8 else None, ch=g.choice(CHEVEUX[:3] + ["#ff8fcf", "#7fb7ff"]) if t % 3 == 0 else g.choice(CHEVEUX[:2]), bras="salut" if t in (0, 1, 2, 5) else None, peau=g.choice(PEAUX[:2] + PEAUX[4:5]) if t % 4 else None, tenue=tenue)
    return [(-9.7, -16, 9.7, 6.4)], .7, gens, q_promeneur, (-2.2, -11.4)


SCENES = [arene, base, boite_de_nuit, monde_des_chats, village_hanok, rue_de_seoul]
NB_SOSIES = 6
DEGAGE = [0, 1.05, 1.05, 0, 1.05, 0]


def fabriquer(n, sortie, taille, passes):
    global vides
    sc = vide(); g = random.Random(100 + n); vides = []
    zones, d, gens, quentin, (qx, qy) = SCENES[n - 1](g)
    # Quentin d'abord, puis des sosies habillés pareil mais sans crête, loin de lui.
    pris = [(qx, qy)]
    for x, y in semer(g, zones, vides, 2.6):
        if len(pris) > NB_SOSIES: break
        if math.hypot(x - qx, y - qy) > 3: pris.append((x, y))
    boites = []
    for i, (x, y) in enumerate(pris):
        tri["actif"] = []; quentin(repere(x, y, g.uniform(-14, 14) + (150 if quentin is q_danseur and i % 2 else 0) if i else (38 if quentin is q_danseur else 10)), g, i > 0); boites.append(tri["actif"]); tri["actif"] = None
    libres = vides + [(x - d * .62, y - d * .7, x + d * .62, y + d * .7) for x, y in pris]
    libres.append((qx - .55, qy - DEGAGE[n - 1], qx + .55, qy))   # devant lui, pour voir un peu sa tenue
    pts = semer(g, zones, libres, d)
    for i, (x, y) in enumerate(pts): gens(repere(x, y, g.uniform(-38, 38), g.uniform(.94, 1.06)), i)
    camera(); bpy.context.view_layer.update()
    infos = {"quentin": boite(boites[0]), "sosies": [boite(b) for b in boites[1:]], "visible": visible(boites[0]), "foule": len(pts)}
    print("INFOS", n, json.dumps(infos)); json.dump(infos, open(f"{sortie}/scene-{n}.json", "w"))
    rendre(f"{sortie}/scene-{n}.png", taille, passes)
    # Gros plan pour la carte « trouvé ».
    vide(); ciel("#ffffff", .75); soleil("#fff4e2", 2.6); quentin(repere(0, 0, 32 if quentin is q_danseur else 12), random.Random(1)); camera((0, 0, .74), 1.95, math.radians(12))
    rendre(f"{sortie}/quentin-{n}.png", 700, passes, True)


a = sys.argv[sys.argv.index("--") + 1:]
fabriquer(int(a[1]), a[0], int(a[2]) if len(a) > 2 else 1000, int(a[3]) if len(a) > 3 else 24)
