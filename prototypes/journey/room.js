import * as THREE from "three"

/**
 * The illustrated studio, modelled from primitives. Units are metres, floor at y = 0.
 * Cutaway diorama: back wall at z = -3, left wall at x = -4, open to the front and right.
 * Style: toon shading in paper + cobalt, soft shadows, thin ink edges on hard surfaces.
 */
export const PALETTE = {
  paper: 0xf4f1ea,
  wall: 0xebe6dc,
  wallSide: 0xe3ddd0,
  floor: 0xdcd4c4,
  ink: 0x262a3d,
  cobalt: 0x4462ea,
  cobaltDeep: 0x2f4fe0,
  cobaltSoft: 0xa3b7ff,
  wood: 0xd2ac80,
  woodDark: 0xa98158,
  leaf: 0x6f9a6b,
  leafDark: 0x4f7a55,
  pot: 0xc8775a,
  sweater: 0x1d1f26,
  skin: 0x8d5d3f,
  hair: 0x15161b,
  denim: 0x8fa9c9,
  metal: 0xb9bcc6,
  screenOff: 0x1b1d24,
}

// Three-step toon ramp: shadow, mid, lit.
const ramp = (() => {
  const data = new Uint8Array([150, 150, 150, 255, 215, 215, 215, 255, 255, 255, 255, 255])
  const t = new THREE.DataTexture(data, 3, 1, THREE.RGBAFormat)
  t.minFilter = t.magFilter = THREE.NearestFilter
  t.needsUpdate = true
  return t
})()

const matCache = new Map()
function toon(color) {
  if (!matCache.has(color)) matCache.set(color, new THREE.MeshToonMaterial({ color, gradientMap: ramp }))
  return matCache.get(color)
}

const inkMat = new THREE.LineBasicMaterial({ color: PALETTE.ink, transparent: true, opacity: 0.55 })

/** Adds a mesh (and, for hard surfaces, its ink edges) to a parent. */
function add(parent, geo, color, [x, y, z] = [0, 0, 0], opts = {}) {
  const mesh = new THREE.Mesh(geo, opts.material || toon(color))
  mesh.position.set(x, y, z)
  if (opts.rot) mesh.rotation.set(...opts.rot)
  mesh.castShadow = opts.cast !== false
  mesh.receiveShadow = opts.receive !== false
  if (opts.ink !== false) {
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 25), opts.inkMat || inkMat)
    mesh.add(edges)
  }
  parent.add(mesh)
  return mesh
}

const box = (w, h, d) => new THREE.BoxGeometry(w, h, d)
const cyl = (rt, rb, h, s = 24) => new THREE.CylinderGeometry(rt, rb, h, s)
const sphere = (r, s = 16) => new THREE.SphereGeometry(r, s, Math.max(8, s / 2))

/* Simple, original canvas artwork for the window view, posters and photos. */
function canvasTexture(w, h, draw) {
  const c = document.createElement("canvas")
  c.width = w
  c.height = h
  draw(c.getContext("2d"), w, h)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  return t
}

function windowView() {
  return canvasTexture(1024, 512, (g, w, h) => {
    const sky = g.createLinearGradient(0, 0, 0, h)
    sky.addColorStop(0, "#c9d4ff")
    sky.addColorStop(0.65, "#f6e3cf")
    sky.addColorStop(1, "#f3d2b8")
    g.fillStyle = sky
    g.fillRect(0, 0, w, h)
    g.fillStyle = "#fff6e8"
    g.beginPath()
    g.arc(w * 0.68, h * 0.62, 46, 0, Math.PI * 2)
    g.fill()
    // Far hills
    g.fillStyle = "#b9c3ef"
    g.beginPath()
    g.moveTo(0, h * 0.72)
    for (let x = 0; x <= w; x += 64) g.lineTo(x, h * 0.66 + Math.sin(x * 0.012) * 18)
    g.lineTo(w, h)
    g.lineTo(0, h)
    g.fill()
    // Towers, rounded tops, a city grown into its landscape
    const towers = [
      [70, 120, 46], [150, 210, 38], [230, 160, 52], [330, 260, 44], [410, 180, 60],
      [520, 300, 40], [600, 200, 56], [700, 250, 42], [790, 150, 50], [880, 230, 46], [960, 170, 40],
    ]
    for (const [x, th, tw] of towers) {
      g.fillStyle = th > 220 ? "#7f93e8" : "#9aaaf0"
      g.beginPath()
      g.roundRect(x - tw / 2, h * 0.82 - th, tw, th + 40, [tw / 2, tw / 2, 0, 0])
      g.fill()
      g.fillStyle = "rgba(255,255,255,0.55)"
      for (let wy = h * 0.82 - th + 30; wy < h * 0.8; wy += 22) g.fillRect(x - 3, wy, 6, 8)
    }
    // Near treeline
    g.fillStyle = "#7fae86"
    for (let x = -20; x < w + 40; x += 38) {
      g.beginPath()
      g.arc(x, h * 0.88, 34 + ((x * 7) % 13), 0, Math.PI * 2)
      g.fill()
    }
    g.fillStyle = "#6a9a72"
    g.fillRect(0, h * 0.9, w, h)
  })
}

function poster(lines) {
  return canvasTexture(512, 700, (g, w, h) => {
    g.fillStyle = "#f6f3ec"
    g.fillRect(0, 0, w, h)
    g.strokeStyle = "#4462ea"
    g.lineWidth = 8
    g.strokeRect(28, 28, w - 56, h - 56)
    g.fillStyle = "#1f2335"
    g.textAlign = "center"
    g.font = "500 76px Fraunces, Georgia, serif"
    lines.forEach((l, i) => g.fillText(l, w / 2, 230 + i * 100))
    g.fillStyle = "#4462ea"
    g.beginPath()
    g.moveTo(w / 2 - 70, h - 120)
    g.lineTo(w / 2, h - 200)
    g.lineTo(w / 2 + 70, h - 120)
    g.fill()
  })
}

function photo(seed) {
  return canvasTexture(320, 240, (g, w, h) => {
    const palettes = [
      ["#c9d4ff", "#7f93e8", "#f6e3cf"],
      ["#f3d2b8", "#c8775a", "#6f9a6b"],
      ["#dfe6d6", "#6f9a6b", "#4462ea"],
    ][seed % 3]
    g.fillStyle = palettes[0]
    g.fillRect(0, 0, w, h)
    g.fillStyle = palettes[1]
    g.beginPath()
    g.moveTo(0, h)
    g.lineTo(w * 0.35, h * 0.45)
    g.lineTo(w * 0.6, h * 0.75)
    g.lineTo(w * 0.8, h * 0.5)
    g.lineTo(w, h)
    g.fill()
    g.fillStyle = palettes[2]
    g.beginPath()
    g.arc(w * 0.75, h * 0.28, 22, 0, Math.PI * 2)
    g.fill()
  })
}

/* ── objects ── */

function shell(scene) {
  const g = new THREE.Group()
  // Floor x -2.8…4.0, z -3…1.4
  add(g, box(6.8, 0.12, 4.4), PALETTE.floor, [0.6, -0.06, -0.8])
  // Back wall with a window opening (x 0.5 ± 1.5, y 1.3–2.8)
  const back = PALETTE.wall
  add(g, box(1.8, 3.2, 0.14), back, [-1.9, 1.6, -3.07])
  add(g, box(2.0, 3.2, 0.14), back, [3.0, 1.6, -3.07])
  add(g, box(3.0, 1.3, 0.14), back, [0.5, 0.65, -3.07])
  add(g, box(3.0, 0.4, 0.14), back, [0.5, 3.0, -3.07])
  add(g, box(0.14, 3.2, 4.54), PALETTE.wallSide, [-2.87, 1.6, -0.8])
  // Skirting
  add(g, box(6.8, 0.1, 0.03), PALETTE.paper, [0.6, 0.05, -2.985])
  add(g, box(0.03, 0.1, 4.4), PALETTE.paper, [-2.785, 0.05, -0.8])
  scene.add(g)
  return g
}

function windowGroup(viewTex) {
  const g = new THREE.Group()
  const view = new THREE.Mesh(
    new THREE.PlaneGeometry(3.6, 1.8),
    new THREE.MeshBasicMaterial({ map: viewTex }),
  )
  view.position.set(0.5, 2.05, -3.5)
  g.add(view)
  const f = PALETTE.paper
  add(g, box(3.08, 0.08, 0.2), f, [0.5, 1.3, -3.05]) // sill
  add(g, box(3.08, 0.06, 0.16), f, [0.5, 2.8, -3.05])
  add(g, box(0.06, 1.5, 0.16), f, [-1.0, 2.05, -3.05])
  add(g, box(0.06, 1.5, 0.16), f, [2.0, 2.05, -3.05])
  add(g, box(0.04, 1.5, 0.08), f, [0.5, 2.05, -3.05])
  return g
}

function desk() {
  const g = new THREE.Group()
  add(g, box(2.9, 0.06, 0.9), PALETTE.wood, [0.4, 0.75, -2.45])
  for (const [x, z] of [[-1.0, -2.05], [1.8, -2.05], [-1.0, -2.85], [1.8, -2.85]])
    add(g, box(0.06, 0.72, 0.06), PALETTE.woodDark, [x, 0.36, z])
  add(g, box(0.62, 0.02, 0.2), PALETTE.ink, [0.4, 0.79, -2.2]) // keyboard
  add(g, box(0.07, 0.025, 0.11), PALETTE.ink, [0.88, 0.79, -2.2]) // mouse
  add(g, box(0.9, 0.005, 0.4), PALETTE.cobaltSoft, [0.55, 0.781, -2.2], { ink: false }) // desk mat
  // Mug
  add(g, cyl(0.045, 0.04, 0.1), PALETTE.cobalt, [1.25, 0.83, -2.25])
  // Notebook and pen
  add(g, box(0.3, 0.015, 0.22), PALETTE.paper, [-0.35, 0.79, -2.15], { rot: [0, 0.25, 0] })
  add(g, cyl(0.006, 0.006, 0.2, 8), PALETTE.cobaltDeep, [-0.33, 0.805, -2.13], { rot: [0, 0, Math.PI / 2], ink: false })
  return g
}

function monitor(screenTex) {
  const g = new THREE.Group()
  add(g, box(0.34, 0.02, 0.2), PALETTE.ink, [0.4, 0.79, -2.68])
  add(g, box(0.05, 0.36, 0.04), PALETTE.ink, [0.4, 0.97, -2.7])
  add(g, box(1.36, 0.6, 0.04), PALETTE.ink, [0.4, 1.3, -2.68])
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.55), new THREE.MeshBasicMaterial({ map: screenTex }))
  screen.position.set(0.4, 1.3, -2.657)
  g.add(screen)
  return { group: g, screen }
}

function lamp() {
  const g = new THREE.Group()
  add(g, cyl(0.1, 0.12, 0.03), PALETTE.ink, [-0.85, 0.795, -2.7])
  add(g, cyl(0.012, 0.012, 0.5, 8), PALETTE.ink, [-0.85, 1.04, -2.7], { rot: [0, 0, 0.18], ink: false })
  add(g, cyl(0.012, 0.012, 0.36, 8), PALETTE.ink, [-0.72, 1.36, -2.62], { rot: [0.3, 0, -0.9], ink: false })
  add(g, cyl(0.05, 0.14, 0.16, 24), PALETTE.cobalt, [-0.58, 1.42, -2.52], { rot: [0.35, 0, -0.5] })
  const bulb = new THREE.PointLight(0xffd9a8, 2.2, 3, 1.6)
  bulb.position.set(-0.55, 1.3, -2.45)
  g.add(bulb)
  return g
}

function plant(x, z, scale = 1, onFloor = false) {
  const g = new THREE.Group()
  const y = onFloor ? 0 : 0.78
  add(g, cyl(0.09 * scale, 0.07 * scale, 0.16 * scale), PALETTE.pot, [x, y + 0.08 * scale, z])
  const leaves = [
    [0, 0.3, 0, 0.11], [0.08, 0.24, 0.05, 0.08], [-0.08, 0.26, -0.03, 0.09],
    [0.03, 0.38, -0.05, 0.08], [-0.04, 0.2, 0.07, 0.07],
  ]
  leaves.forEach(([lx, ly, lz, r], i) =>
    add(g, sphere(r * scale, 10), i % 2 ? PALETTE.leafDark : PALETTE.leaf, [x + lx * scale, y + ly * scale, z + lz * scale], { ink: false }),
  )
  return g
}

function robot() {
  const g = new THREE.Group()
  const x = -0.4, z = -2.72, y = 0.78
  add(g, box(0.12, 0.13, 0.09), PALETTE.cobaltSoft, [x, y + 0.1, z])
  add(g, box(0.1, 0.08, 0.08), PALETTE.paper, [x, y + 0.21, z])
  add(g, box(0.02, 0.02, 0.01), PALETTE.cobaltDeep, [x - 0.025, y + 0.215, z + 0.042], { ink: false })
  add(g, box(0.02, 0.02, 0.01), PALETTE.cobaltDeep, [x + 0.025, y + 0.215, z + 0.042], { ink: false })
  add(g, cyl(0.004, 0.004, 0.06, 6), PALETTE.ink, [x, y + 0.28, z], { ink: false })
  add(g, sphere(0.014, 8), PALETTE.pot, [x, y + 0.315, z], { ink: false })
  add(g, box(0.04, 0.05, 0.05), PALETTE.ink, [x - 0.035, y + 0.025, z])
  add(g, box(0.04, 0.05, 0.05), PALETTE.ink, [x + 0.035, y + 0.025, z])
  // A small rocket beside it
  add(g, cyl(0.022, 0.03, 0.14, 12), PALETTE.paper, [-0.2, y + 0.07, z + 0.02])
  add(g, new THREE.ConeGeometry(0.022, 0.06, 12), PALETTE.pot, [-0.2, y + 0.17, z + 0.02])
  return g
}

function shelves() {
  const g = new THREE.Group()
  const colors = [PALETTE.cobalt, PALETTE.paper, PALETTE.ink, PALETTE.cobaltSoft, PALETTE.pot, PALETTE.cobaltDeep, PALETTE.leafDark]
  for (const y of [1.5, 2.15]) {
    add(g, box(0.3, 0.04, 1.6), PALETTE.wood, [-2.65, y, -1.9])
    let z = -2.62
    let i = Math.round(y * 10)
    while (z < -1.25) {
      const t = 0.035 + ((i * 13) % 5) * 0.008
      const hgt = 0.22 + ((i * 7) % 4) * 0.035
      add(g, box(0.2, hgt, t), colors[i % colors.length], [-2.66, y + 0.02 + hgt / 2, z + t / 2])
      z += t + 0.006
      i++
      if (i % 9 === 0) z += 0.12
    }
  }
  // A stack on the desk too
  ;[[0.26, 0.05, PALETTE.ink], [0.24, 0.045, PALETTE.cobalt], [0.27, 0.05, PALETTE.paper]].forEach(([w, h], i, arr) => {
    const y = 0.78 + arr.slice(0, i).reduce((s, a) => s + a[1], 0) + h / 2
    add(g, box(w, h, 0.19), arr[i][2], [-0.95, y, -2.25], { rot: [0, 0.1 * (i - 1), 0] })
  })
  return g
}

function wallArt() {
  const g = new THREE.Group()
  const frames = new THREE.Group()
  const p = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.85), new THREE.MeshToonMaterial({ map: poster(["Dream", "Explore", "Create"]), gradientMap: ramp }))
  p.position.set(-2.785, 1.95, -0.35)
  p.rotation.y = Math.PI / 2
  p.receiveShadow = true
  g.add(p)
  add(g, box(0.02, 0.89, 0.66), PALETTE.ink, [-2.8, 1.95, -0.35])
  // Photo frames on the back wall, right of the window
  ;[[2.55, 2.25, 0.42, 0.32, 0], [3.1, 2.4, 0.36, 0.27, 1], [2.75, 1.75, 0.5, 0.38, 2]].forEach(([x, y, w, h, s]) => {
    add(frames, box(w + 0.05, h + 0.05, 0.03), PALETTE.paper, [x, y, -2.985])
    const ph = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshToonMaterial({ map: photo(s), gradientMap: ramp }))
    ph.position.set(x, y, -2.968)
    ph.receiveShadow = true
    frames.add(ph)
  })
  return { poster: g, frames }
}

function chairAndYou() {
  const g = new THREE.Group()
  const cx = 0.4, cz = -1.55
  // Chair: five-star base, post, seat, back
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2
    add(g, box(0.34, 0.03, 0.05), PALETTE.ink, [cx + Math.cos(a) * 0.17, 0.06, cz + Math.sin(a) * 0.17], { rot: [0, -a, 0] })
  }
  add(g, cyl(0.025, 0.025, 0.36, 10), PALETTE.metal, [cx, 0.25, cz])
  add(g, box(0.5, 0.07, 0.48), PALETTE.cobalt, [cx, 0.46, cz])
  add(g, box(0.48, 0.62, 0.06), PALETTE.cobalt, [cx, 0.86, cz + 0.27], { rot: [-0.08, 0, 0] })
  add(g, box(0.06, 0.22, 0.04), PALETTE.ink, [cx, 0.52, cz + 0.27])

  // You, from behind: jeans, black knit sweater, curly black hair, arms to the keyboard
  const s = PALETTE.sweater
  add(g, box(0.16, 0.13, 0.42), PALETTE.denim, [cx - 0.1, 0.55, cz - 0.1])
  add(g, box(0.16, 0.13, 0.42), PALETTE.denim, [cx + 0.1, 0.55, cz - 0.1])
  add(g, box(0.13, 0.45, 0.13), PALETTE.denim, [cx - 0.1, 0.3, cz - 0.3], { ink: false })
  add(g, box(0.13, 0.45, 0.13), PALETTE.denim, [cx + 0.1, 0.3, cz - 0.3], { ink: false })
  add(g, new THREE.CapsuleGeometry(0.17, 0.32, 6, 16), s, [cx, 0.86, cz + 0.06], { ink: false, rot: [-0.12, 0, 0] })
  for (const side of [-1, 1]) {
    add(g, new THREE.CapsuleGeometry(0.05, 0.28, 4, 10), s, [cx + side * 0.21, 0.86, cz - 0.08], { ink: false, rot: [1.0, 0, side * 0.15] })
    add(g, new THREE.CapsuleGeometry(0.045, 0.26, 4, 10), s, [cx + side * 0.2, 0.8, cz - 0.38], { ink: false, rot: [1.45, 0, -side * 0.35] })
    add(g, sphere(0.04, 10), PALETTE.skin, [cx + side * 0.13, 0.8, cz - 0.55], { ink: false })
  }
  add(g, cyl(0.05, 0.06, 0.08, 12), PALETTE.skin, [cx, 1.13, cz + 0.04], { ink: false })
  add(g, sphere(0.12, 20), PALETTE.skin, [cx, 1.27, cz + 0.02], { ink: false })
  // Hair cap over the crown and back (the face, toward -z, stays clear), then loose curls on top
  add(g, sphere(0.128, 20), PALETTE.hair, [cx, 1.3, cz + 0.035], { ink: false })
  // Curls: a loose cluster over the crown and back of the head
  for (let i = 0; i < 26; i++) {
    const a = i * 2.39996
    const r = 0.1 + (i % 3) * 0.012
    const yy = 1.3 + Math.cos(i * 0.9) * 0.05
    add(g, sphere(0.045, 8), PALETTE.hair, [cx + Math.cos(a) * r * 0.9, yy + 0.04, cz + 0.03 + Math.sin(a) * r * 0.75], { ink: false })
  }
  return g
}

function rugAndFloorPlant() {
  const g = new THREE.Group()
  add(g, new THREE.CylinderGeometry(1.25, 1.25, 0.01, 48), PALETTE.cobaltSoft, [0.4, 0.006, -1.6], { ink: false, cast: false })
  g.add(plant(3.35, -2.45, 2.3, true))
  return g
}

/**
 * Builds the room and returns its interactive parts.
 * Each hotspot: id, the group to raycast and lift, and the direction the camera looks from.
 */
export function buildRoom(scene, { screenTex }) {
  shell(scene)
  const win = windowGroup(windowView())
  const deskG = desk()
  const mon = monitor(screenTex)
  const books = shelves()
  const figures = robot()
  const art = wallArt()
  const you = chairAndYou()
  scene.add(win, deskG, mon.group, books, figures, art.poster, art.frames, you, lamp(), plant(1.55, -2.6), rugAndFloorPlant())

  return {
    screen: mon.screen,
    hotspots: [
      { id: "monitor", group: mon.group, view: [0, 0.15, 1] },
      { id: "books", group: books, view: [1, 0.2, 0.35] },
      { id: "figures", group: figures, view: [0.3, 0.35, 1] },
      { id: "frames", group: art.frames, view: [0.15, 0.1, 1] },
      { id: "window", group: win, view: [0, 0.05, 1] },
      { id: "you", group: you, view: [0.55, 0.45, 1] },
    ],
  }
}
