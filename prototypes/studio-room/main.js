import * as THREE from "three"
import { gsap } from "gsap"
import { HOTSPOTS, IMAGE_SIZE, SCREEN_QUAD } from "./hotspots.js"
import { createWork } from "./work.js"

/* ─────────────────────────────────────────────────────────────────────────
 * ASSETS: drop your own files in here.
 *
 * room   Colour image of the room. Replace with the version that has you at
 *        the desk (same framing). Then re-measure hotspots.js.
 * depth  Grayscale depth map, SAME SIZE as room: black = far, white = near.
 *        The current one is drawn by hand from polygons. A generated map
 *        (for example Depth Anything V2 on Hugging Face) gives finer depth;
 *        blur it slightly so edges stretch smoothly instead of tearing.
 * screen What the monitor shows, mapped onto SCREEN_QUAD. Any 2.24:1 image.
 *
 * Layered cutouts instead of a depth map: export PNGs with transparency
 * (window, back wall, desk, chair, you) and add one mesh per layer in
 * buildRoom() at increasing z, scaled by (baseDist - z) / baseDist.
 * ───────────────────────────────────────────────────────────────────────── */
const ASSETS = {
  room: "./assets/room.webp",
  depth: "./assets/depth.png",
  screen: "./assets/screen.webp",
}

const PLANE_W = 16
const PLANE_H = (PLANE_W * IMAGE_SIZE.height) / IMAGE_SIZE.width
const DEPTH = 1.8 // world units that pure white comes forward
const FOV = 35
const MARGIN = 0.88 // share of the image visible in the wide shot; the rest is sway room
const SWAY = { x: 0.8, y: 0.4 }
const TAN = Math.tan(THREE.MathUtils.degToRad(FOV / 2))
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches
const dur = (sec) => (reduceMotion ? 0 : sec)
// Tweens follow wall-clock time: on a slow or throttled frame they skip ahead instead of stalling.
gsap.ticker.lagSmoothing(0)

const canvas = document.getElementById("scene")
const pinsEl = document.getElementById("pins")
const card = document.getElementById("card")
const loadingEl = document.getElementById("loading")
const fadeEl = document.getElementById("fade")

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true })
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
const scene = new THREE.Scene()
const work = createWork({ renderer, reduceMotion, onExit: () => surface() })
const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100)

let baseDist = 20
let depthPixels = null // Uint8ClampedArray of the depth map, for CPU-side sampling

/* Shared by the room and the screen so hover and focus dim them together. */
const uniforms = {
  uDepth: { value: null },
  uDepthScale: { value: DEPTH },
  uCamDist: { value: baseDist },
  uRect: { value: new THREE.Vector4(-1, -1, -1, -1) },
  uLift: { value: 0 },
  uDim: { value: 0 },
}

const DISPLACE = /* glsl */ `
  uniform sampler2D uDepth;
  uniform float uDepthScale;
  uniform float uCamDist;
  vec3 displace(vec3 p, vec2 roomUv, float lift) {
    float z = texture2D(uDepth, roomUv).r * uDepthScale;
    // Scale toward the axis so the wide shot projects exactly like the photo.
    p.xy *= (uCamDist - z) / uCamDist;
    p.z = z + lift;
    return p;
  }
`
const HIGHLIGHT = /* glsl */ `
  uniform vec4 uRect;
  uniform float uLift;
  uniform float uDim;
  float inRect(vec2 uv, vec4 r) {
    float e = 0.006;
    vec2 a = smoothstep(r.xy - e, r.xy + e, uv);
    vec2 b = 1.0 - smoothstep(r.zw - e, r.zw + e, uv);
    return a.x * a.y * b.x * b.y;
  }
  vec3 highlight(vec3 c, vec2 roomUv) {
    return c * mix(1.0 - uDim, 1.0 + uLift, inRect(roomUv, uRect));
  }
`

/* ── helpers: source-image pixels → uv / world ── */
const pxToUv = (px, py) => [px / IMAGE_SIZE.width, 1 - py / IMAGE_SIZE.height]

function depthAt(px, py) {
  const x = Math.min(IMAGE_SIZE.width - 1, Math.max(0, Math.round(px)))
  const y = Math.min(IMAGE_SIZE.height - 1, Math.max(0, Math.round(py)))
  return depthPixels[(y * IMAGE_SIZE.width + x) * 4] / 255
}

function worldAt(px, py, z = depthAt(px, py) * DEPTH) {
  const s = (baseDist - z) / baseDist
  return new THREE.Vector3(
    (px / IMAGE_SIZE.width - 0.5) * PLANE_W * s,
    (0.5 - py / IMAGE_SIZE.height) * PLANE_H * s,
    z,
  )
}

const rectToUv = ([x0, y0, x1, y1]) => {
  const [u0, v1] = pxToUv(x0, y0)
  const [u1, v0] = pxToUv(x1, y1)
  return new THREE.Vector4(u0, v0, u1, v1)
}

/* ── scene ── */
function buildRoom(roomTex) {
  const geo = new THREE.PlaneGeometry(PLANE_W, PLANE_H, 320, 180)
  const mat = new THREE.ShaderMaterial({
    uniforms: { ...uniforms, uMap: { value: roomTex } },
    vertexShader: /* glsl */ `
      ${DISPLACE}
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(displace(position, uv, 0.0), 1.0);
      }`,
    fragmentShader: /* glsl */ `
      ${HIGHLIGHT}
      uniform sampler2D uMap;
      varying vec2 vUv;
      void main() {
        vec4 c = texture2D(uMap, vUv);
        gl_FragColor = vec4(highlight(c.rgb, vUv), 1.0);
        #include <colorspace_fragment>
      }`,
  })
  scene.add(new THREE.Mesh(geo, mat))
}

function buildScreen(screenTex) {
  const geo = new THREE.PlaneGeometry(1, 1, 24, 12)
  const pos = geo.attributes.position
  const uv = geo.attributes.uv
  const roomUv = new Float32Array(pos.count * 2)
  const [tl, tr, br, bl] = SCREEN_QUAD
  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  for (let i = 0; i < pos.count; i++) {
    const u = uv.getX(i)
    const v = uv.getY(i)
    const [px, py] = lerp(lerp(tl, tr, u), lerp(bl, br, u), 1 - v)
    pos.setXYZ(i, (px / IMAGE_SIZE.width - 0.5) * PLANE_W, (0.5 - py / IMAGE_SIZE.height) * PLANE_H, 0)
    const [ru, rv] = pxToUv(px, py)
    roomUv[i * 2] = ru
    roomUv[i * 2 + 1] = rv
  }
  geo.setAttribute("aRoomUv", new THREE.BufferAttribute(roomUv, 2))
  const mat = new THREE.ShaderMaterial({
    uniforms: { ...uniforms, uMap: { value: screenTex } },
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -4,
    vertexShader: /* glsl */ `
      ${DISPLACE}
      attribute vec2 aRoomUv;
      varying vec2 vUv;
      varying vec2 vRoomUv;
      void main() {
        vUv = uv;
        vRoomUv = aRoomUv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(displace(position, aRoomUv, 0.004), 1.0);
      }`,
    fragmentShader: /* glsl */ `
      ${HIGHLIGHT}
      uniform sampler2D uMap;
      varying vec2 vUv;
      varying vec2 vRoomUv;
      void main() {
        // Slightly warm and dim so the screen sits in the room's evening light.
        vec3 c = texture2D(uMap, vUv).rgb * vec3(0.9, 0.87, 0.82);
        gl_FragColor = vec4(highlight(c, vRoomUv), 1.0);
        #include <colorspace_fragment>
      }`,
  })
  scene.add(new THREE.Mesh(geo, mat))
}

/* Invisible raycast targets, one per hotspot, sitting at the object's depth. */
const hitGroup = new THREE.Group()
scene.add(hitGroup)
const hitMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })

function placeHotspots() {
  hitGroup.clear()
  for (const h of HOTSPOTS) {
    const [x0, y0, x1, y1] = h.rect
    h.center = worldAt((x0 + x1) / 2, (y0 + y1) / 2)
    const z = h.center.z
    const a = worldAt(x0, y0, z)
    const b = worldAt(x1, y1, z)
    h.size = { w: b.x - a.x, h: a.y - b.y }
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(h.size.w, h.size.h), hitMat)
    mesh.position.copy(h.center)
    mesh.position.z += 0.01
    mesh.userData.hotspot = h
    hitGroup.add(mesh)
  }
}

/* ── pins ── */
for (const h of HOTSPOTS) {
  const btn = document.createElement("button")
  btn.type = "button"
  btn.className = "pin"
  btn.innerHTML = `<span class="pin-dot"></span><span class="pin-label">${h.kicker}</span>`
  btn.setAttribute("aria-label", `${h.kicker}: ${h.title}`)
  btn.addEventListener("click", () => focusOn(h))
  btn.addEventListener("pointerenter", () => setHover(h))
  btn.addEventListener("pointerleave", () => setHover(null))
  btn.addEventListener("focus", () => setHover(h))
  btn.addEventListener("blur", () => setHover(null))
  pinsEl.append(btn)
  h.pin = btn
}

const projected = new THREE.Vector3()
function updatePins() {
  if (mode !== "room") return
  for (const h of HOTSPOTS) {
    projected.copy(h.center).project(camera)
    const x = (projected.x * 0.5 + 0.5) * window.innerWidth
    const y = (-projected.y * 0.5 + 0.5) * window.innerHeight
    const inView = x > 8 && x < window.innerWidth - 8 && y > 8 && y < window.innerHeight - 8
    h.pin.style.visibility = inView ? "visible" : "hidden"
    h.pin.style.transform = `translate(${x - 8}px, ${y - 8}px)`
  }
}

/* ── camera rig ── */
let mode = "intro" // intro | entering | room | focus | returning | dive | work
function setMode(m) {
  mode = m
  document.body.dataset.stage = m
}
let active = null
let hovered = null
const pointer = new THREE.Vector2(0, 0)
const rig = { x: 0, y: 0, z: baseDist, tx: 0, ty: 0, tz: 0 }
const pan = { x: 0, y: 0 }

function computeBaseDist() {
  const dH = (PLANE_H * MARGIN) / (2 * TAN)
  const dW = (PLANE_W * MARGIN) / (2 * TAN * camera.aspect)
  return Math.min(dH, dW)
}

function setHover(h) {
  if (mode !== "room" || h === hovered) return
  if (hovered) hovered.pin.classList.remove("is-hot")
  hovered = h
  canvas.classList.toggle("is-hovering", Boolean(h))
  if (h) {
    h.pin.classList.add("is-hot")
    uniforms.uRect.value.copy(rectToUv(h.rect))
  }
  gsap.to(uniforms.uLift, { value: h ? 0.14 : 0, duration: 0.3, overwrite: true })
  gsap.to(uniforms.uDim, { value: h ? 0.12 : 0, duration: 0.3, overwrite: true })
}

function focusTarget(h) {
  const wide = window.innerWidth > 720
  const aspect = camera.aspect
  const c = h.center
  // Distance at which the object fills the space the card leaves free.
  const fillW = wide ? 0.5 : 0.85
  const fillH = wide ? 0.85 : 0.45
  let d = Math.max(h.size.h / (2 * TAN * fillH), h.size.w / (2 * TAN * aspect * fillW))
  d = Math.min(Math.max(d, 1), baseDist - c.z)
  const vw = 2 * d * TAN * aspect
  const vh = 2 * d * TAN
  const cardLeft = c.x > 0
  let tx = c.x
  let ty = c.y
  if (wide) tx += (cardLeft ? -1 : 1) * vw * 0.2
  else ty -= vh * 0.2
  // Keep the view inside the image at the object's depth (no sway while focused).
  const s = (baseDist - c.z) / baseDist
  const hw = (PLANE_W / 2) * s * 0.97
  const hh = (PLANE_H / 2) * s * 0.97
  tx = THREE.MathUtils.clamp(tx, -hw + vw / 2, hw - vw / 2)
  ty = THREE.MathUtils.clamp(ty, -hh + vh / 2, hh - vh / 2)
  return { target: { x: tx, y: ty, z: c.z + d, tx, ty, tz: c.z }, cardLeft }
}

function focusOn(h, duration = 1.4) {
  if (!h.center) return
  if (h.dive) return dive()
  setHover(null)
  setMode("focus")
  active = h
  const { target, cardLeft } = focusTarget(h)
  gsap.to(rig, { ...target, duration: reduceMotion ? 0 : duration, ease: "power3.inOut", overwrite: true })
  uniforms.uRect.value.copy(rectToUv(h.rect))
  gsap.to(uniforms.uLift, { value: 0.04, duration: 0.8, overwrite: true })
  gsap.to(uniforms.uDim, { value: 0.6, duration: 0.8, overwrite: true })
  showCard(h, cardLeft)
}

function backToRoom() {
  if (mode !== "focus") return
  const h = active
  setMode("returning")
  active = null
  hideCard()
  gsap.to(uniforms.uLift, { value: 0, duration: 0.6, overwrite: true })
  gsap.to(uniforms.uDim, { value: 0, duration: 0.6, overwrite: true })
  gsap.to(rig, {
    x: pointer.x * (pan.x + SWAY.x),
    y: pointer.y * (pan.y + SWAY.y),
    z: baseDist,
    tx: pointer.x * pan.x,
    ty: pointer.y * pan.y,
    tz: 0,
    duration: reduceMotion ? 0 : 1.2,
    ease: "power3.inOut",
    overwrite: true,
    onComplete: () => {
      setMode("room")
      h.pin.focus({ preventScroll: true })
    },
  })
}

/* ── card ── */
function showCard(h, onLeft) {
  card.querySelector(".card-kicker").textContent = h.kicker
  card.querySelector(".card-title").textContent = h.title
  card.querySelector(".card-body").textContent = h.body
  const link = card.querySelector(".card-link")
  link.hidden = !h.link
  if (h.link) {
    link.textContent = h.link.label
    link.href = h.link.href
  }
  card.classList.toggle("on-left", onLeft)
  card.hidden = false
  gsap.fromTo(card, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4, delay: reduceMotion ? 0 : 0.7, clearProps: "y" })
  card.querySelector(".card-back").focus({ preventScroll: true })
}

function hideCard() {
  gsap.to(card, { opacity: 0, duration: 0.2, onComplete: () => (card.hidden = true) })
}

card.querySelector(".card-back").addEventListener("click", backToRoom)
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") mode === "work" ? work.escape() : backToRoom()
  if ((e.key === "Enter" || e.key === " ") && mode === "intro" && document.activeElement === document.body) enter()
})

/* ── intro: the studio as a framed picture, then the camera pushes in ── */
function introPose() {
  const z = baseDist * 2.6
  const y = -2 * z * TAN * 0.15 // aim low, so the picture sits above the title
  return { x: 0, y, z, tx: 0, ty: y, tz: 0 }
}

function enter() {
  if (mode !== "intro") return
  setMode("entering")
  // Flat while it is a picture; the depth grows as the camera arrives.
  gsap.to(uniforms.uDepthScale, { value: DEPTH, duration: dur(2.2), ease: "power2.inOut" })
  gsap.to(rig, { x: 0, y: 0, z: baseDist, tx: 0, ty: 0, tz: 0, duration: dur(2.2), ease: "power2.inOut", overwrite: true, onComplete: () => setMode("room") })
}
document.getElementById("enter").addEventListener("click", enter)
window.addEventListener("wheel", (e) => e.deltaY > 0 && enter(), { passive: true })
let touchY = null
window.addEventListener("touchstart", (e) => (touchY = e.touches[0].clientY), { passive: true })
window.addEventListener("touchmove", (e) => touchY !== null && touchY - e.touches[0].clientY > 30 && enter(), { passive: true })

/* ── the dive: into the monitor, out into the work ── */
function screenGeometry() {
  const pts = SCREEN_QUAD.map(([x, y]) => worldAt(x, y))
  const c = pts.reduce((a, p) => a.add(p), new THREE.Vector3()).multiplyScalar(1 / 4)
  return { c, w: pts[0].distanceTo(pts[1]) }
}

async function dive() {
  const monitor = HOTSPOTS.find((h) => h.dive)
  setHover(null)
  setMode("dive")
  const { c, w } = screenGeometry()
  const d = w / (2 * TAN * camera.aspect * 0.92)
  uniforms.uRect.value.copy(rectToUv(monitor.rect))
  gsap.to(uniforms.uDim, { value: 0.6, duration: dur(0.8), overwrite: true })
  await gsap.to(rig, { x: c.x, y: c.y, z: c.z + d, tx: c.x, ty: c.y, tz: c.z, duration: dur(1.4), ease: "power3.inOut", overwrite: true })
  gsap.to(rig, { z: c.z + d * 0.25, duration: dur(0.8), ease: "power2.in", overwrite: true })
  await gsap.to(fadeEl, { opacity: 1, duration: dur(0.5), delay: dur(0.3) })
  await work.ready
  work.enter()
  setMode("work")
  await gsap.to(fadeEl, { opacity: 0, duration: dur(0.7) })
}

async function surface() {
  if (mode !== "work") return
  setMode("returning")
  await gsap.to(fadeEl, { opacity: 1, duration: dur(0.4) })
  work.leave()
  gsap.to(fadeEl, { opacity: 0, duration: dur(0.6) })
  gsap.to(uniforms.uDim, { value: 0, duration: dur(0.8), overwrite: true })
  await gsap.to(rig, { x: 0, y: 0, z: baseDist, tx: 0, ty: 0, tz: 0, duration: dur(1.6), ease: "power3.inOut", overwrite: true })
  setMode("room")
  HOTSPOTS.find((h) => h.dive).pin.focus({ preventScroll: true })
}

/* ── pointer ── */
const raycaster = new THREE.Raycaster()
const ndc = new THREE.Vector2()

function pick(e) {
  ndc.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1)
  raycaster.setFromCamera(ndc, camera)
  const hit = raycaster.intersectObjects(hitGroup.children, false)[0]
  return hit ? hit.object.userData.hotspot : null
}

canvas.addEventListener("pointermove", (e) => {
  pointer.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1)
  if (mode === "room") setHover(pick(e))
})
canvas.addEventListener("pointerleave", () => setHover(null))
canvas.addEventListener("click", (e) => {
  if (mode === "intro") return enter()
  if (mode !== "room") return
  const h = pick(e)
  if (h) focusOn(h)
})

/* ── resize & loop ── */
function resize() {
  const w = window.innerWidth
  const h = window.innerHeight
  renderer.setSize(w, h, false)
  camera.aspect = w / h
  camera.updateProjectionMatrix()
  baseDist = computeBaseDist()
  uniforms.uCamDist.value = baseDist
  // How far the wide shot can pan before the sway margin runs out.
  const vh = 2 * baseDist * TAN
  pan.x = Math.max(0, (PLANE_W * MARGIN - vh * camera.aspect) / 2)
  pan.y = Math.max(0, (PLANE_H * MARGIN - vh) / 2)
  if (depthPixels) placeHotspots()
  if (mode === "focus" && active) focusOn(active, 0.3)
  if (mode === "intro") Object.assign(rig, introPose())
  work.resize(w, h)
}
window.addEventListener("resize", resize)

const clock = new THREE.Clock()
function frame() {
  const dt = Math.min(clock.getDelta(), 0.1)
  if (mode === "room") {
    // Gentle, frame-rate independent lerp toward the pointer.
    const k = reduceMotion ? 1 : 1 - Math.exp(-dt * 3)
    // Pan across whatever the viewport crops, then sway on top for parallax.
    const px = reduceMotion ? 0 : pointer.x * pan.x
    const py = reduceMotion ? 0 : pointer.y * pan.y
    const sx = reduceMotion ? 0 : pointer.x * SWAY.x
    const sy = reduceMotion ? 0 : pointer.y * SWAY.y
    rig.x += (px + sx - rig.x) * k
    rig.y += (py + sy - rig.y) * k
    rig.z += (baseDist - rig.z) * k
    rig.tx += (px - rig.tx) * k
    rig.ty += (py - rig.ty) * k
    rig.tz += (0 - rig.tz) * k
  }
  if (mode === "work") {
    work.frame(dt)
  } else {
    camera.position.set(rig.x, rig.y, rig.z)
    camera.lookAt(rig.tx, rig.ty, rig.tz)
    updatePins()
    renderer.render(scene, camera)
  }
  requestAnimationFrame(frame)
}

/* ── boot ── */
async function boot() {
  const loader = new THREE.TextureLoader()
  const [roomTex, depthTex, screenTex] = await Promise.all([
    loader.loadAsync(ASSETS.room),
    loader.loadAsync(ASSETS.depth),
    loader.loadAsync(ASSETS.screen),
  ])
  const aniso = renderer.capabilities.getMaxAnisotropy()
  for (const t of [roomTex, screenTex]) {
    t.colorSpace = THREE.SRGBColorSpace
    t.anisotropy = aniso
  }
  depthTex.generateMipmaps = false
  depthTex.minFilter = THREE.LinearFilter

  // CPU copy of the depth map, so hotspots and pins sit at the right depth.
  const c = document.createElement("canvas")
  c.width = IMAGE_SIZE.width
  c.height = IMAGE_SIZE.height
  const ctx = c.getContext("2d", { willReadFrequently: true })
  ctx.drawImage(depthTex.image, 0, 0, c.width, c.height)
  depthPixels = ctx.getImageData(0, 0, c.width, c.height).data

  uniforms.uDepth.value = depthTex
  buildRoom(roomTex)
  buildScreen(screenTex)
  uniforms.uDepthScale.value = 0
  setMode("intro")
  resize()
  frame()
  loadingEl.classList.add("is-done")
}

boot().catch((err) => {
  loadingEl.textContent = "The studio could not load. Serve this folder over http, not file://."
  console.error(err)
})
