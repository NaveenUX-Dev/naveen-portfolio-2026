import * as THREE from "three"
import { gsap } from "gsap"
import { buildRoom } from "./room.js"
import { INTRO, HOTSPOTS, WORK_PLACEHOLDER } from "./content.js"

gsap.ticker.lagSmoothing(0) // tweens follow wall-clock time, so slow frames skip ahead instead of stalling
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches
const dur = (s) => (reduceMotion ? 0 : s)

const canvas = document.getElementById("scene")
const pinsEl = document.getElementById("pins")
const card = document.getElementById("card")
const workEl = document.getElementById("work")
const loadingEl = document.getElementById("loading")

fillCopy(document.getElementById("intro"), INTRO)
fillCopy(workEl, WORK_PLACEHOLDER)
function fillCopy(root, copy) {
  root.querySelectorAll("[data-copy]").forEach((el) => (el.textContent = copy[el.dataset.copy]))
}

/* ── renderer, scene, lights ── */
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true })
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
renderer.shadowMap.enabled = true
renderer.shadowMap.type = THREE.PCFSoftShadowMap

const scene = new THREE.Scene()
scene.background = new THREE.Color(0xfafaf8)

scene.add(new THREE.HemisphereLight(0xffffff, 0xd9d2c3, 1.6))
// Evening sun through the window: the back wall casts the frame of light onto the desk and floor.
const sun = new THREE.DirectionalLight(0xffe6c7, 2.6)
sun.position.set(0.8, 4.2, -8)
sun.target.position.set(0.4, 0, -1)
sun.castShadow = true
sun.shadow.mapSize.set(2048, 2048)
Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 20 })
sun.shadow.bias = -0.0004
sun.shadow.normalBias = 0.02
scene.add(sun, sun.target)
const fill = new THREE.DirectionalLight(0xdfe6ff, 0.9)
fill.position.set(6, 5, 6)
scene.add(fill)

const camera = new THREE.PerspectiveCamera(30, 1, 0.05, 80)

/* ── camera views ── */
const VIEWS = {
  // Intro aims below the room so the diorama floats above the title.
  intro: { pos: new THREE.Vector3(9.5, 11, 10.5), target: new THREE.Vector3(0.6, -1.3, -0.6) },
  room: { pos: new THREE.Vector3(5.2, 3.3, 4.6), target: new THREE.Vector3(0.45, 1.1, -1.5) },
}
const rig = { pos: VIEWS.intro.pos.clone(), target: VIEWS.intro.target.clone(), fov: 30 }

/** Pulls the room view back on narrow screens so the whole studio stays in frame. */
function roomView() {
  const k = THREE.MathUtils.clamp(1.5 / camera.aspect, 1, 2.2)
  const dir = VIEWS.room.pos.clone().sub(VIEWS.room.target)
  return { pos: VIEWS.room.target.clone().add(dir.multiplyScalar(k)), target: VIEWS.room.target.clone() }
}

/* ── state ── */
let stage = "intro" // intro | room | focus | dive | work
let hotspots = []
let hovered = null
let active = null
const pointer = new THREE.Vector2()
const smoothPointer = new THREE.Vector2()

function setStage(s) {
  stage = s
  document.body.className = `stage-${s}`
}

/* ── tweening the rig ── */
function flyTo({ pos, target, fov = 30 }, seconds, ease = "power3.inOut") {
  return new Promise((resolve) => {
    const tl = gsap.timeline({ onComplete: resolve })
    tl.to(rig.pos, { x: pos.x, y: pos.y, z: pos.z, duration: dur(seconds), ease }, 0)
    tl.to(rig.target, { x: target.x, y: target.y, z: target.z, duration: dur(seconds), ease }, 0)
    tl.to(rig, { fov, duration: dur(seconds), ease }, 0)
  })
}

/* ── intro → room ── */
async function enter() {
  if (stage !== "intro") return
  setStage("entering")
  await flyTo(roomView(), 2.2, "power2.inOut")
  setStage("room")
}
document.getElementById("enter").addEventListener("click", enter)
window.addEventListener("wheel", (e) => e.deltaY > 0 && enter(), { passive: true })
let touchY = null
window.addEventListener("touchstart", (e) => (touchY = e.touches[0].clientY), { passive: true })
window.addEventListener("touchmove", (e) => touchY !== null && touchY - e.touches[0].clientY > 30 && enter(), { passive: true })

/* ── hover & pins ── */
const raycaster = new THREE.Raycaster()
const ndc = new THREE.Vector2()

function hotspotFor(object) {
  for (let o = object; o; o = o.parent) if (o.userData.hotspot) return o.userData.hotspot
  return null
}

function pick(e) {
  ndc.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1)
  raycaster.setFromCamera(ndc, camera)
  const hits = raycaster.intersectObjects(scene.children, true)
  for (const hit of hits) {
    if (hit.object.isLineSegments) continue
    return hotspotFor(hit.object) // first solid surface wins, so walls block what is behind them
  }
  return null
}

function setHover(h) {
  if (h === hovered) return
  if (hovered) {
    hovered.pin.classList.remove("is-hot")
    gsap.to(hovered.group.position, { y: 0, duration: dur(0.3), ease: "power2.out" })
  }
  hovered = stage === "room" ? h : null
  canvas.classList.toggle("is-hovering", Boolean(hovered))
  if (hovered) {
    hovered.pin.classList.add("is-hot")
    gsap.to(hovered.group.position, { y: 0.04, duration: dur(0.3), ease: "power2.out" })
  }
}

function buildPins() {
  for (const h of hotspots) {
    const copy = HOTSPOTS[h.id]
    const btn = document.createElement("button")
    btn.type = "button"
    btn.className = "pin"
    btn.innerHTML = `<span class="pin-dot"></span><span class="pin-label">${copy.kicker}</span>`
    btn.setAttribute("aria-label", `${copy.kicker}: ${copy.title}`)
    btn.addEventListener("click", () => activate(h))
    btn.addEventListener("pointerenter", () => setHover(h))
    btn.addEventListener("pointerleave", () => setHover(null))
    btn.addEventListener("focus", () => setHover(h))
    btn.addEventListener("blur", () => setHover(null))
    pinsEl.append(btn)
    h.pin = btn
  }
}

const projected = new THREE.Vector3()
function updatePins() {
  for (const h of hotspots) {
    projected.copy(h.anchor).project(camera)
    const x = (projected.x * 0.5 + 0.5) * window.innerWidth
    const y = (-projected.y * 0.5 + 0.5) * window.innerHeight
    h.pin.style.transform = `translate(${x - 7}px, ${y - 7}px)`
  }
}

/* ── focus on an object ── */
function focusView(h) {
  const box = new THREE.Box3().setFromObject(h.group)
  const center = box.getCenter(new THREE.Vector3())
  const radius = box.getSize(new THREE.Vector3()).length() / 2
  const wide = window.innerWidth > 720
  const vFov = THREE.MathUtils.degToRad(30)
  const fitV = radius / Math.sin(vFov / 2)
  const fitH = radius / Math.sin(Math.atan(Math.tan(vFov / 2) * camera.aspect))
  const dist = Math.max(fitV, fitH) * (wide ? 0.9 : 1.1)
  const dir = new THREE.Vector3(...h.view).normalize()
  const pos = center.clone().add(dir.clone().multiplyScalar(dist))
  // Slide the view sideways so the object clears the card.
  const right = new THREE.Vector3().crossVectors(dir.clone().negate(), new THREE.Vector3(0, 1, 0)).normalize()
  const cardLeft = projectX(center) > 0.5 // object on the right half → card on the left
  const viewW = 2 * dist * Math.tan(vFov / 2) * camera.aspect
  const shift = wide ? viewW * 0.2 * (cardLeft ? -1 : 1) : 0
  const lift = wide ? 0 : -2 * dist * Math.tan(vFov / 2) * 0.18
  const offset = right.multiplyScalar(shift).add(new THREE.Vector3(0, lift, 0))
  return { pos: pos.add(offset), target: center.clone().add(offset), cardLeft }
}

function projectX(v) {
  return v.clone().project(camera).x * 0.5 + 0.5
}

async function activate(h) {
  if (stage !== "room") return
  setHover(null)
  if (HOTSPOTS[h.id].dive) return dive()
  active = h
  setStage("focus")
  const view = focusView(h)
  showCard(h, view.cardLeft)
  await flyTo(view, 1.4)
}

async function backToStudio() {
  if (stage === "focus") {
    hideCard()
    active?.pin.focus({ preventScroll: true })
    active = null
    setStage("returning")
    await flyTo(roomView(), 1.2)
    setStage("room")
  } else if (stage === "work") {
    await surface()
  }
}

/* ── the dive through the monitor ── */
async function dive() {
  setStage("dive")
  const s = hotspots.find((h) => h.id === "monitor").screenCenter
  // Over your shoulder first, so the camera clears the figure, then into the screen.
  await flyTo({ pos: s.clone().add(new THREE.Vector3(0, 0.45, 1.05)), target: s }, 1.3)
  await flyTo({ pos: s.clone().add(new THREE.Vector3(0, 0, 0.06)), target: s, fov: 18 }, 0.9, "power2.in")
  workEl.hidden = false
  await gsap.fromTo(workEl, { opacity: 0 }, { opacity: 1, duration: dur(0.5) })
  setStage("work")
  document.getElementById("work-back").focus({ preventScroll: true })
}

async function surface() {
  setStage("dive")
  await gsap.to(workEl, { opacity: 0, duration: dur(0.4) })
  workEl.hidden = true
  await flyTo(roomView(), 1.6)
  setStage("room")
  hotspots.find((h) => h.id === "monitor").pin.focus({ preventScroll: true })
}

/* ── card ── */
function showCard(h, onLeft) {
  const copy = HOTSPOTS[h.id]
  card.querySelector(".card-kicker").textContent = copy.kicker
  card.querySelector(".card-title").textContent = copy.title
  card.querySelector(".card-body").textContent = copy.body
  card.classList.toggle("on-left", onLeft)
  card.hidden = false
  gsap.fromTo(card, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: dur(0.4), delay: dur(0.8), clearProps: "y" })
  card.querySelector(".card-back").focus({ preventScroll: true })
}
function hideCard() {
  gsap.to(card, { opacity: 0, duration: dur(0.2), onComplete: () => (card.hidden = true) })
}
card.querySelector(".card-back").addEventListener("click", backToStudio)
document.getElementById("work-back").addEventListener("click", backToStudio)
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") backToStudio()
  if ((e.key === "Enter" || e.key === " ") && stage === "intro" && document.activeElement === document.body) enter()
})

/* ── pointer ── */
canvas.addEventListener("pointermove", (e) => {
  pointer.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1)
  if (stage === "room") setHover(pick(e))
})
canvas.addEventListener("pointerleave", () => setHover(null))
canvas.addEventListener("click", (e) => {
  if (stage === "intro") return enter()
  if (stage !== "room") return
  const h = pick(e)
  if (h) activate(h)
})

/* ── loop ── */
function resize() {
  const w = window.innerWidth
  const h = window.innerHeight
  renderer.setSize(w, h, false)
  camera.aspect = w / h
  camera.updateProjectionMatrix()
  if (stage === "room") {
    const v = roomView()
    rig.pos.copy(v.pos)
    rig.target.copy(v.target)
  }
}
window.addEventListener("resize", resize)

const tmp = new THREE.Vector3()
const clock = new THREE.Clock()
function frame() {
  const dt = Math.min(clock.getDelta(), 0.1)
  // Gentle parallax in the studio views: the camera drifts with the pointer.
  const k = 1 - Math.exp(-dt * 3)
  const sway = stage === "room" || stage === "intro" ? 1 : stage === "focus" ? 0.25 : 0
  smoothPointer.lerp(pointer.clone().multiplyScalar(reduceMotion ? 0 : sway), k)
  const fwd = tmp.subVectors(rig.target, rig.pos).normalize()
  const right = new THREE.Vector3().crossVectors(fwd, camera.up).normalize()
  camera.position.copy(rig.pos).addScaledVector(right, smoothPointer.x * 0.45).addScaledVector(camera.up, smoothPointer.y * 0.25)
  camera.lookAt(rig.target)
  if (camera.fov !== rig.fov) {
    camera.fov = rig.fov
    camera.updateProjectionMatrix()
  }
  updatePins()
  renderer.render(scene, camera)
  requestAnimationFrame(frame)
}

/* ── boot ── */
async function boot() {
  await document.fonts.ready // posters draw text onto canvas
  const screenTex = await new THREE.TextureLoader().loadAsync("./assets/screen.webp")
  screenTex.colorSpace = THREE.SRGBColorSpace
  screenTex.anisotropy = renderer.capabilities.getMaxAnisotropy()
  const room = buildRoom(scene, { screenTex })
  hotspots = room.hotspots
  for (const h of hotspots) {
    h.group.traverse((o) => (o.userData.hotspot = h))
    const box = new THREE.Box3().setFromObject(h.group)
    h.anchor = new THREE.Vector3((box.min.x + box.max.x) / 2, box.max.y + 0.08, (box.min.z + box.max.z) / 2)
  }
  const mon = hotspots.find((h) => h.id === "monitor")
  mon.screenCenter = room.screen.getWorldPosition(new THREE.Vector3())
  mon.anchor.copy(mon.screenCenter).add(new THREE.Vector3(0, 0.38, 0))
  buildPins()
  resize()
  frame()
  loadingEl.classList.add("is-done")
}

boot().catch((err) => {
  loadingEl.textContent = "The studio could not load. Serve this folder over http, not file://."
  console.error(err)
})

