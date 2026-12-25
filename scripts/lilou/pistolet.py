"""Le pistolet du stand de Théo, vu par le tireur. Usage : blender -b --factory-startup -P pistolet.py -- <sortie>"""
import math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from base import *

vide(); ciel("#c9b8ff", .7); soleil("#ffd9b0", 3.5, (40, 25, -30)); lampe((-2, -1, 2), "#ff4fa0", 90); lampe((2, 1, 2), "#ffb14e", 70)
M = Matrix(); acier, noir, peau, manche = mat("#4a4d58", .28, 0, .9), mat("#1d1e24", .45), mat("#eab78e", .5), mat("#241a33", .8)
pose("cube", acier, M, (0, .75, .3), (.34, 2.5, .34)); pose("cube", noir, M, (0, .7, .06), (.29, 2.3, .22))
pose("cyl", noir, M, (0, 2.02, .3), (.1, .1, .1), (90, 0, 0)); pose("cube", mat("#8b8f9c", .25, 0, .9), M, (.1, .95, .42), (.17, .6, .14))
for i in range(6): [pose("bloc", noir, M, (s * .172, -.4 + i * .09, .32), (.012, .035, .24)) for s in (-1, 1)]
pose("cube", noir, M, (0, 1.88, .5), (.06, .12, .1)); pose("boule", mat("#7bff8a", .3, 4), M, (0, 1.82, .52), .03)
for s in (-1, 1): pose("cube", noir, M, (s * .1, -.36, .51), (.09, .13, .12)); pose("boule", mat("#7bff8a", .3, 4), M, (s * .1, -.43, .53), .026)
pose("cube", noir, M, (0, -.32, -.35), (.3, .5, .95), (-14, 0, 0))
for s in (-1, 1):   # deux mains gantées de peau, manches sombres
    for k in range(4): membre(peau, M, (s * .24, -.3 + k * .02, -.02 - k * .17), (s * .1, .12, -.05 - k * .17), .095)
    membre(peau, M, (s * .25, -.5, -.08), (s * .2, .1, .1), .085); pose("boule", peau, M, (s * .27, -.5, -.3), (.21, .3, .33))
    membre(peau, M, (s * .3, -.7, -.4), (s * .5, -1.3, -.8), .19); membre(manche, M, (s * .47, -1.2, -.72), (s * .85, -2.6, -1.7), .27)
camera((0, .28, 0), 3.3, math.radians(50)); rendre(sys.argv[-1], 900, 96, True)
