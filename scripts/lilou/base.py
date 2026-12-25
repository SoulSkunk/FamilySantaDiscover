"""Briques 3D communes aux décors de Lilou : matières, formes, badauds, Quentin, rendu."""
import json, math, os, random
import bpy, bmesh
from mathutils import Matrix, Vector

PITCH = math.radians(36)          # hauteur de la caméra au-dessus de l'horizon
S = 20.0                          # largeur du cadre, en unités
V, T = Vector, Matrix.Translation
_mesh, _mat = {}, {}
tri = {"actif": None}             # liste où ranger les objets en cours (Quentin, sosies...)


def vide():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    _mesh.clear(); _mat.clear()
    sc = bpy.context.scene
    sc.render.engine = "CYCLES"
    p = bpy.context.preferences.addons["cycles"].preferences
    p.compute_device_type = "OPTIX"; p.get_devices()
    for d in p.devices: d.use = d.type == "OPTIX"
    sc.cycles.device = "GPU"
    sc.cycles.use_denoising = True
    sc.cycles.max_bounces = 5
    sc.view_settings.view_transform = "AgX"
    try: sc.view_settings.look = "AgX - Medium High Contrast"
    except TypeError: pass
    w = bpy.data.worlds.new("m"); sc.world = w; w.use_nodes = True
    return sc


def ciel(couleur, force):
    n = next(n for n in bpy.context.scene.world.node_tree.nodes if n.type == "BACKGROUND")
    n.inputs[0].default_value = (*lin(couleur), 1); n.inputs[1].default_value = force


def lin(h):
    h = h.lstrip("#"); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return [x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c]


def mat(c, rug=.55, lueur=0, metal=0, alpha=1):
    k = (c, rug, lueur, metal, alpha)
    if k not in _mat:
        m = bpy.data.materials.new(str(k)); m.use_nodes = True
        b = next(n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED"); i = b.inputs
        i["Base Color"].default_value = (*lin(c), 1); i["Roughness"].default_value = rug
        i["Metallic"].default_value = metal; i["Alpha"].default_value = alpha
        if lueur: i["Emission Color"].default_value = (*lin(c), 1); i["Emission Strength"].default_value = lueur
        _mat[k] = m
    return _mat[k]


def forme(nom):
    if nom in _mesh: return _mesh[nom]
    bm = bmesh.new(); lisse = True
    if nom == "boule": bmesh.ops.create_uvsphere(bm, u_segments=28, v_segments=18, radius=1)
    elif nom == "dome":
        bmesh.ops.create_uvsphere(bm, u_segments=28, v_segments=18, radius=1)
        bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, 0), plane_no=(0, 0, 1), clear_inner=True)
    elif nom == "cyl": bmesh.ops.create_cone(bm, cap_ends=True, segments=28, radius1=1, radius2=1, depth=1)
    elif nom == "cone": bmesh.ops.create_cone(bm, cap_ends=True, segments=28, radius1=1, radius2=0.02, depth=1)
    elif nom == "robe": bmesh.ops.create_cone(bm, cap_ends=True, segments=28, radius1=1, radius2=.42, depth=1)
    elif nom == "cube":
        bmesh.ops.create_cube(bm, size=1)
        bmesh.ops.bevel(bm, geom=bm.edges[:], offset=.05, segments=3, affect="EDGES")
    elif nom == "bloc": bmesh.ops.create_cube(bm, size=1); lisse = False
    elif nom == "toit":
        v = [bm.verts.new(p) for p in [(-.5, -.5, 0), (.5, -.5, 0), (.5, .5, 0), (-.5, .5, 0), (-.5, 0, 1), (.5, 0, 1)]]
        for f in [(0, 1, 5, 4), (2, 3, 4, 5), (1, 2, 5), (3, 0, 4), (3, 2, 1, 0)]: bm.faces.new([v[i] for i in f])
        lisse = False
    elif nom == "cristal":
        bmesh.ops.create_cone(bm, cap_ends=True, segments=6, radius1=.7, radius2=1, depth=.7)
        g = bmesh.ops.create_cone(bm, cap_ends=True, segments=6, radius1=1, radius2=.02, depth=1.1)["verts"]
        bmesh.ops.translate(bm, verts=g, vec=(0, 0, .9)); lisse = False
    elif nom == "coeur":
        pts = [V((.16 * 16 * math.sin(t) ** 3 / 2.6, 0, (13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t)) / 16)) for t in [i * math.tau / 40 for i in range(40)]]
        f = bm.faces.new([bm.verts.new(p) for p in pts])
        r = bmesh.ops.extrude_face_region(bm, geom=[f])
        bmesh.ops.translate(bm, verts=[e for e in r["geom"] if isinstance(e, bmesh.types.BMVert)], vec=(0, .3, 0)); lisse = False
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    me = bpy.data.meshes.new(nom); bm.to_mesh(me); bm.free()
    if lisse:
        me.shade_smooth()
        if nom in ("cyl", "cone", "robe", "cube", "dome"): me.set_sharp_from_angle(angle=math.radians(50))
    me.materials.append(None); _mesh[nom] = me
    return me


def pose(nom, m, M=Matrix(), p=(0, 0, 0), e=(1, 1, 1), r=(0, 0, 0)):
    """Pose une forme : p position, e échelle, r rotation en degrés, M repère parent."""
    if isinstance(e, (int, float)): e = (e, e, e)
    if isinstance(m, str): m = mat(m)
    o = bpy.data.objects.new(nom, forme(nom))
    o.material_slots[0].link = "OBJECT"; o.material_slots[0].material = m
    R = Matrix.Rotation(math.radians(r[2]), 4, "Z") @ Matrix.Rotation(math.radians(r[1]), 4, "Y") @ Matrix.Rotation(math.radians(r[0]), 4, "X")
    o.matrix_world = M @ T(V(p)) @ R @ Matrix.Diagonal((*e, 1))
    bpy.context.scene.collection.objects.link(o)
    if tri["actif"] is not None: tri["actif"].append(o)
    return o


def membre(m, M, a, b, r, r2=None):
    """Tube arrondi de a vers b."""
    a, b = V(a), V(b); d = b - a
    if isinstance(m, str): m = mat(m)
    o = pose("cyl", m, M); o.matrix_world = M @ T((a + b) / 2) @ d.to_track_quat("Z", "Y").to_matrix().to_4x4() @ Matrix.Diagonal((r, r, d.length, 1))
    pose("boule", m, M, a, r); pose("boule", m, M, b, r2 or r)


def tore(m, M, p, R, r, rot=(0, 0, 0), arc=math.tau, n=20):
    pts = [V((R * math.cos(arc * i / n), R * math.sin(arc * i / n), 0)) for i in range(n + 1)]
    A = M @ T(V(p)) @ Matrix.Rotation(math.radians(rot[2]), 4, "Z") @ Matrix.Rotation(math.radians(rot[0]), 4, "X")
    for u, v in zip(pts, pts[1:]): membre(m, A, u, v, r)


def texte(t, m, p, taille, r=(90, 0, 0), M=Matrix(), ep=.03, police="malgunbd.ttf"):
    c = bpy.data.curves.new("t", "FONT"); c.body = t; c.size = taille; c.extrude = ep
    c.align_x = "CENTER"; c.align_y = "CENTER"
    c.font = bpy.data.fonts.load("C:/Windows/Fonts/" + police, check_existing=True)
    c.materials.append(mat(m) if isinstance(m, str) else m)
    o = bpy.data.objects.new("t", c)
    o.matrix_world = M @ T(V(p)) @ Matrix.Rotation(math.radians(r[2]), 4, "Z") @ Matrix.Rotation(math.radians(r[0]), 4, "X")
    bpy.context.scene.collection.objects.link(o)
    return o


# ------------------------------------------------------------------ personnages
PEAUX = ["#f6cfae", "#eab78e", "#c98a5c", "#8a5636", "#fbdcc4", "#6b4128"]
CHEVEUX = ["#1b1416", "#2e1d18", "#5a3520", "#a8682f", "#e0b45c", "#19171f"]
BRUN = "#5e3a22"


def tete(M, peau, ch, coupe="court", quentin=False, bronze=False):
    """Tête centrée en (0,0,0), regard vers -Y."""
    pose("boule", peau, M, e=(.27, .255, .265))
    pose("boule", peau, M, (-.265, 0, -.02), .055); pose("boule", peau, M, (.265, 0, -.02), .055)
    if coupe != "chauve":
        pose("boule", ch, M, (0, .055, .05), (.29, .265, .27))
        pose("boule", ch, M, (-.1, -.15, .2), (.15, .1, .075), (20, 25, 0)); pose("boule", ch, M, (.1, -.15, .2), (.15, .1, .075), (20, -25, 0))
    if coupe == "long":
        pose("boule", ch, M, (0, .14, -.2), (.27, .15, .4))
        for s in (-1, 1): pose("boule", ch, M, (s * .235, .02, -.2), (.075, .12, .32))
    if coupe == "chignon": pose("boule", ch, M, (0, .14, .3), .13)
    if coupe == "couettes":
        for s in (-1, 1): pose("boule", ch, M, (s * .34, .05, .02), (.11, .11, .2), (0, s * -18, 0))
    if coupe == "afro": pose("boule", ch, M, (0, .1, .13), (.38, .32, .34))
    if coupe == "natte":
        for i in range(6): pose("boule", ch, M, (.17 + .02 * i, -.12, -.16 - i * .095), .07 - i * .004)
        pose("boule", "#e0304a", M, (.29, -.13, -.72), (.07, .05, .06))
    noir = mat("#1a1214", .2)
    if not quentin:
        for s in (-1, 1): pose("boule", noir, M, (s * .095, -.24, -.005), (.03, .02, .042))
        pose("boule", "#b8434c", M, (0, -.25, -.11), (.055, .02, .018))
        return
    # La signature de Quentin : yeux qui se croisent, bouche ouverte, langue, crête de coq.
    blanc = mat("#ffffff", .25)
    for s in (-1, 1):
        pose("boule", blanc, M, (s * .098, -.215, .03), (.088, .06, .1))
        pose("boule", noir, M, (s * .066, -.272, .02 + s * .022), (.034, .02, .04))
        pose("boule", BRUN, M, (s * .1, -.225, .155), (.075, .03, .018), (0, s * 14, 0))
        pose("boule", "#ef8f86", M, (s * .175, -.2, -.075), (.05, .025, .035))
    pose("boule", "#e0705a" if bronze else peau, M, (0, -.27, -.035), (.042, .045, .04))
    pose("boule", "#6e1420", M, (0, -.225, -.125), (.115, .045, .07))
    pose("bloc", blanc, M, (0, -.262, -.083), (.12, .02, .03))
    pose("boule", "#f2788c", M, (.03, -.262, -.17), (.05, .03, .06))
    for y, z, t in ((-.1, .33, .085), (.02, .375, .105), (.14, .33, .085)): pose("boule", mat("#e3142d", .35), M, (0, y, z), (.05, t, t * 1.15))


def badaud(M, g, haut=None, bas=None, peau=None, ch=None, coupe=None, robe=None, bras=None, quentin=False, tenue=None, bronze=False):
    """Un personnage debout de 1,35 de haut, pieds en z = 0. g : random.Random."""
    peau = peau or g.choice(PEAUX); ch = ch or g.choice(CHEVEUX)
    haut = haut or g.choice(["#e4572e", "#2f8f9d", "#f2b134", "#6c4ab6", "#f1efe9", "#3b6fd1", "#d94f83", "#37445e", "#4f9d5d"])
    bas = bas or g.choice(["#2b3350", "#4a4038", "#8c7a5f", "#22232b", "#5c6f8c"])
    coupe = coupe or g.choice(["court", "court", "long", "chignon", "couettes", "afro", "long"])
    pas = g.uniform(-.09, .09)
    for s in (-1, 1):
        membre(peau if robe else bas, M, (s * .1, s * pas, .1), (s * .095, 0, .42), .072)
        pose("boule", "#2a2326" if not robe else "#f3efe8", M, (s * .1, s * pas - .04, .055), (.08, .125, .06))
    if robe:
        pose("robe", robe, M, (0, 0, .45), (.33, .29, .56))
    pose("boule", haut, M, (0, 0, .62), (.205, .165, .27)); pose("cyl", haut, M, (0, 0, .5), (.185, .15, .18))
    bras = bras or g.choice(["bas", "bas", "salut", "hanches", "levé", "avant"])
    P = {"bas": [(-.29, -.05, .45), (.29, -.05, .45)], "salut": [(-.29, -.05, .45), (.42, -.06, 1.08)], "hanches": [(-.27, -.13, .5), (.27, -.13, .5)],
         "levé": [(-.42, -.02, 1.12), (.42, -.02, 1.12)], "avant": [(-.17, -.36, .68), (.17, -.36, .68)], "tasse": [(-.1, -.3, .74), (.1, -.3, .74)]}[bras]
    for s, h in zip((-1, 1), P):
        coude = (V((s * .19, 0, .76)) + V(h)) / 2 + V((s * .07, .03, -.03))
        membre(haut, M, (s * .185, 0, .76), coude, .062); membre(haut, M, coude, h, .056); pose("boule", peau, M, h, .066)
    H = M @ T(V((0, 0, 1.08))) @ Matrix.Rotation(math.radians(g.uniform(-9, 9)), 4, "Y")
    tete(H, peau, ch, coupe, quentin, bronze)
    if tenue: tenue(M, H, g, P)


def repere(x, y, angle=0, k=1, z=0):
    return T(V((x, y, z))) @ Matrix.Rotation(math.radians(angle), 4, "Z") @ Matrix.Scale(k, 4)


def semer(g, zones, vides, d, essais=9000):
    """Points au hasard espacés d'au moins d, dans zones, hors de vides : (x0, y0, x1, y1)."""
    pts, dans = [], lambda x, y, z: z[0] <= x <= z[2] and z[1] <= y <= z[3]
    poids = [(z[2] - z[0]) * (z[3] - z[1]) for z in zones]
    for _ in range(essais):
        z = g.choices(zones, poids)[0]; x, y = g.uniform(z[0], z[2]), g.uniform(z[1], z[3])
        if any(dans(x, y, v) for v in vides) or any((x - a) ** 2 + ((y - b) * .8) ** 2 < d * d for a, b in pts): continue
        pts.append((x, y))
    return pts


# ------------------------------------------------------------------ caméra et rendu
def ecran(p):
    """Point 3D -> position dans l'image, de 0 à 1, origine en haut à gauche."""
    return p.x / S + .5, .5 - (p.y * math.sin(PITCH) + p.z * math.cos(PITCH)) / S


def boite(objs):
    pts = [ecran(o.matrix_world @ v.co) for o in objs if o.type == "MESH" for v in o.data.vertices]
    xs, ys = [p[0] for p in pts], [p[1] for p in pts]
    return [round(v, 4) for v in (min(xs), min(ys), max(xs), max(ys))]


def visible(objs):
    """Part de Quentin réellement visible depuis la caméra."""
    bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get()
    x0, y0, x1, y1 = boite(objs); noms = {o.name for o in objs}; vu = tot = 0
    d = V((0, math.cos(PITCH), -math.sin(PITCH))); haut = V((0, math.sin(PITCH), math.cos(PITCH)))
    for i in range(30):
        for j in range(30):
            o = V((1, 0, 0)) * ((x0 + (x1 - x0) * i / 29 - .5) * S) + haut * ((.5 - (y0 + (y1 - y0) * j / 29)) * S) - d * 60
            suite, devant = o, False
            for n in range(12):
                ok, p, _, _, ob, _ = bpy.context.scene.ray_cast(dg, suite, d)
                if not ok: break
                if ob.name in noms: tot += 1; vu += not devant; break
                devant = True; suite = p + d * .002
    return round(vu / max(tot, 1), 2)


def soleil(c="#fff1d6", f=3.2, rot=(48, 12, -35), angle=4):
    l = bpy.data.lights.new("s", "SUN"); l.energy = f; l.color = lin(c); l.angle = math.radians(angle)
    o = bpy.data.objects.new("s", l); o.rotation_euler = [math.radians(a) for a in rot]; bpy.context.scene.collection.objects.link(o)


def lampe(p, c, f, r=.4):
    l = bpy.data.lights.new("p", "POINT"); l.energy = f; l.color = lin(c); l.shadow_soft_size = r
    o = bpy.data.objects.new("p", l); o.location = p; bpy.context.scene.collection.objects.link(o)


def camera(cible=(0, 0, 0), echelle=S, pitch=PITCH):
    sc = bpy.context.scene; c = bpy.data.cameras.new("c"); c.type = "ORTHO"; c.ortho_scale = echelle; c.clip_end = 300
    o = bpy.data.objects.new("c", c); o.rotation_euler = (math.pi / 2 - pitch, 0, 0)
    o.location = V(cible) - V((0, math.cos(pitch), -math.sin(pitch))) * 60
    sc.collection.objects.link(o); sc.camera = o


def rendre(fichier, taille, passes, transparent=False):
    sc = bpy.context.scene; r = sc.render
    r.resolution_x = r.resolution_y = taille; r.resolution_percentage = 100; sc.cycles.samples = passes
    r.film_transparent = transparent; r.image_settings.file_format = "PNG"
    r.image_settings.color_mode = "RGBA" if transparent else "RGB"
    r.filepath = fichier; bpy.ops.render.render(write_still=True)
