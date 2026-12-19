import * as THREE from "three"
import { gsap } from "gsap"
import { PROJECTS, WORK } from "./work-items.js"

/**
 * "Inside the work": the screens float in a dark 3D field and scrolling moves the
 * camera through them. A second view lines them up by project on a gentle arc.
 * Clicking a screen flies to it and opens a caption card.
 */
const SPACING = 2.4 // distance between screens along the flight path
const START_Z = 3
const TILE_AREA = 3.2
const ROW_H = 1.15 // screen height in the project view
const ARC = 0.035 // how strongly the project row curves away from the camera

export function createWork({ renderer, reduceMotion, onExit }) {
  const dur = (s) => (reduceMotion ? 0 : s)
  const ui = document.getElementById("work")
  const intro = ui.querySelector(".work-intro")
  const caption = ui.querySelector(".work-caption")
  const card = ui.querySelector(".tile-card")
  const outro = ui.querySelector(".work-outro")
  const labelsEl = ui.querySelector(".work-labels")
  const indexEl = ui.querySelector(".work-index")
  const viewBtn = document.getElementById("work-view")
  const shuffleBtn = document.getElementById("work-shuffle")

  const scene = new THREE.Scene()
  scene.background = new THREE.Color(0x0f1115)
  scene.fog = new THREE.Fog(0x0f1115, 8, 34)
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 120)
  const tan = () => Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))

  // Dust: tiny points that give the dark space depth as you move.
  {
    const n = 700
    const pos = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 22
      pos[i * 3 + 1] = (Math.random() - 0.5) * 13
      pos[i * 3 + 2] = 6 - Math.random() * (WORK.length * SPACING + 20)
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3))
    scene.add(new THREE.Points(geo, new THREE.PointsMaterial({ color: 0x8b93b8, size: 0.035, transparent: true, opacity: 0.8 })))
  }

  const tiles = []
  const length = WORK.length * SPACING + 4
  let state = "fly" // fly | projects (the base view); focus sits on top of either
  let focused = null
  let active = false
  let seed = 7
  const view = { blend: 0, focus: 0 } // 0 = fly-through, 1 = project row; focus 0..1
  let scroll = 0
  let scrollTarget = 0
  let pan = 0
  let panTarget = 0
  let panMin = 0
  let panMax = 0
  const pointer = new THREE.Vector2()
  const smooth = new THREE.Vector2()
  const focusCam = new THREE.Vector3()
  const focusLook = new THREE.Vector3()
  let hovered = null

  /* ── loading ── */
  const ready = (async () => {
    const loader = new THREE.TextureLoader()
    const textures = await Promise.all(WORK.map((w) => loader.loadAsync(`./assets/work/${w.src}.webp`)))
    const aniso = renderer.capabilities.getMaxAnisotropy()
    textures.forEach((tex, i) => {
      tex.colorSpace = THREE.SRGBColorSpace
      tex.anisotropy = aniso
      const item = WORK[i]
      const aspect = tex.image.width / tex.image.height
      const w = Math.sqrt(TILE_AREA * aspect)
      const h = w / aspect
      const mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.02 }),
      )
      const t = { mesh, item, w, h, aspect, fly: new THREE.Vector3(), row: 0, scale: 1 }
      mesh.userData.tile = t
      scene.add(mesh)
      tiles.push(t)
    })
    layoutFly(seed, false)
    layoutRow()
    buildLabels()
    buildIndex()
  })()

  /* ── layouts ── */
  function rng(a) {
    return () => {
      a |= 0
      a = (a + 0x6d2b79f5) | 0
      let t = Math.imul(a ^ (a >>> 15), 1 | a)
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296
    }
  }

  /** Spreads the screens around the flight path, keeping a clear corridor down the middle. */
  function layoutFly(s, animate) {
    const r = rng(s)
    const order = tiles.map((_, i) => i).sort(() => r() - 0.5)
    order.forEach((ti, i) => {
      const angle = i * 2.39996 + r() * 1.1
      const radius = 1.9 + r() * 2.0
      const target = {
        x: Math.cos(angle) * radius * 1.4,
        y: Math.sin(angle) * radius * 0.8,
        z: -i * SPACING - 2 - r() * 0.8,
      }
      const t = tiles[ti]
      if (animate) gsap.to(t.fly, { ...target, duration: dur(1.3), ease: "power3.inOut", delay: dur(i * 0.015) })
      else t.fly.set(target.x, target.y, target.z)
    })
  }

  /** One row, grouped by project with wider gaps between projects. */
  function layoutRow() {
    let x = 0
    for (const p of PROJECTS) {
      const group = tiles.filter((t) => t.item.project === p.id)
      p.start = x
      group.forEach((t) => {
        const w = ROW_H * t.aspect
        t.row = x + w / 2
        t.rowScale = ROW_H / t.h
        x += w + 0.45
      })
      p.end = x - 0.45
      x += 1.4
    }
    const total = x - 1.4
    tiles.forEach((t) => (t.row -= total / 2))
    PROJECTS.forEach((p) => {
      p.start -= total / 2
      p.end -= total / 2
    })
    panMin = PROJECTS[0].start + 3.5
    panMax = PROJECTS[PROJECTS.length - 1].end - 3.5
  }

  function buildLabels() {
    for (const p of PROJECTS) {
      const el = document.createElement("p")
      el.className = "work-label"
      el.textContent = p.name
      labelsEl.append(el)
      p.label = el
    }
  }

  // Keyboard and screen-reader access to every screen.
  function buildIndex() {
    tiles.forEach((t) => {
      const b = document.createElement("button")
      b.type = "button"
      b.textContent = `${PROJECTS.find((p) => p.id === t.item.project).name}: ${t.item.title}`
      b.addEventListener("click", () => focusTile(t))
      indexEl.append(b)
    })
  }

  /* ── camera ── */
  const camFly = new THREE.Vector3()
  const lookFly = new THREE.Vector3()
  const camRow = new THREE.Vector3()
  const lookRow = new THREE.Vector3()

  function baseCameras() {
    camFly.set(smooth.x * 0.8, smooth.y * 0.5, START_Z - scroll)
    lookFly.set(camFly.x * 0.3, camFly.y * 0.3, camFly.z - 10)
    const rowDist = camera.aspect < 1 ? 10 : 7.5
    camRow.set(pan + smooth.x * 0.3, 0.15 + smooth.y * 0.2, rowDist)
    lookRow.set(pan, 0.05, 0)
  }

  function placeTiles() {
    for (const t of tiles) {
      const dx = t.row - pan
      const rowPos = new THREE.Vector3(t.row, 0, -ARC * dx * dx)
      t.mesh.position.lerpVectors(t.fly, rowPos, view.blend)
      t.mesh.rotation.y = THREE.MathUtils.lerp(-t.fly.x * 0.03, Math.atan(-2 * ARC * dx), view.blend)
      const base = THREE.MathUtils.lerp(1, t.rowScale, view.blend)
      t.scale += ((t === hovered ? 1.06 : 1) - t.scale) * 0.2
      t.mesh.scale.setScalar(base * t.scale)
    }
  }

  /* ── focus a screen ── */
  function focusTile(t) {
    if (!active) return
    if (focused) unfocus(true)
    focused = t
    setHover(null)
    const wide = window.innerWidth > 720
    const p = t.mesh.position.clone()
    const h = t.h * t.mesh.scale.x
    const w = t.w * t.mesh.scale.x
    let d = Math.max(h / (2 * tan() * (wide ? 0.72 : 0.5)), w / (2 * tan() * camera.aspect * (wide ? 0.55 : 0.9)))
    const normal = new THREE.Vector3(0, 0, 1).applyQuaternion(t.mesh.quaternion)
    focusLook.copy(p)
    focusCam.copy(p).addScaledVector(normal, d)
    const right = new THREE.Vector3(1, 0, 0).applyQuaternion(t.mesh.quaternion)
    if (wide) {
      const shift = 2 * d * tan() * camera.aspect * 0.18
      focusCam.addScaledVector(right, shift)
      focusLook.addScaledVector(right, shift)
    } else {
      const lift = 2 * d * tan() * 0.17
      focusCam.y -= lift
      focusLook.y -= lift
    }
    for (const o of tiles) gsap.to(o.mesh.material, { opacity: o === t ? 1 : 0.18, duration: dur(0.6) })
    gsap.to(view, { focus: 1, duration: dur(1.2), ease: "power3.inOut", overwrite: true })
    const project = PROJECTS.find((pr) => pr.id === t.item.project)
    card.querySelector(".tile-kicker").textContent = project.name
    card.querySelector(".tile-title").textContent = t.item.title
    const link = card.querySelector(".tile-link")
    link.textContent = project.linkText ?? `Read the ${project.name} case study`
    link.href = project.href
    card.hidden = false
    gsap.fromTo(card, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: dur(0.4), delay: dur(0.6), clearProps: "y" })
    ui.classList.add("is-focused")
    card.querySelector(".tile-back").focus({ preventScroll: true })
  }

  function unfocus(instant = false) {
    if (!focused) return
    focused = null
    for (const o of tiles) gsap.to(o.mesh.material, { opacity: 1, duration: dur(0.5) })
    gsap.to(view, { focus: 0, duration: instant ? 0 : dur(1.0), ease: "power3.inOut", overwrite: true })
    gsap.to(card, { opacity: 0, duration: dur(0.2), onComplete: () => (card.hidden = true) })
    ui.classList.remove("is-focused")
  }

  /* ── hover & input ── */
  const raycaster = new THREE.Raycaster()
  const ndc = new THREE.Vector2()
  function pick(e) {
    ndc.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1)
    raycaster.setFromCamera(ndc, camera)
    const hit = raycaster.intersectObjects(tiles.map((t) => t.mesh), false)[0]
    return hit ? hit.object.userData.tile : null
  }
  function setHover(t) {
    if (t === hovered) return
    hovered = t
    renderer.domElement.classList.toggle("is-hovering", Boolean(t))
    if (t) {
      const project = PROJECTS.find((p) => p.id === t.item.project)
      caption.textContent = `${project.name} · ${t.item.title}`
      caption.classList.add("is-on")
    } else caption.classList.remove("is-on")
  }

  function onMove(e) {
    pointer.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1)
    if (!focused) setHover(pick(e))
  }
  function onClick(e) {
    if (focused) return
    const t = pick(e)
    if (t) focusTile(t)
  }
  function onWheel(e) {
    if (focused) return
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY
    if (state === "fly") scrollTarget = THREE.MathUtils.clamp(scrollTarget + delta * 0.004, 0, length)
    else panTarget = THREE.MathUtils.clamp(panTarget + delta * 0.006, panMin, panMax)
  }
  let touch = null
  function onTouchStart(e) {
    touch = { x: e.touches[0].clientX, y: e.touches[0].clientY }
  }
  function onTouchMove(e) {
    if (!touch || focused) return
    const dx = touch.x - e.touches[0].clientX
    const dy = touch.y - e.touches[0].clientY
    touch = { x: e.touches[0].clientX, y: e.touches[0].clientY }
    if (state === "fly") scrollTarget = THREE.MathUtils.clamp(scrollTarget + dy * 0.02, 0, length)
    else panTarget = THREE.MathUtils.clamp(panTarget + dx * 0.02, panMin, panMax)
  }
  function onKey(e) {
    if (focused) return
    const step = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1, ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!step) return
    if (state === "fly") scrollTarget = THREE.MathUtils.clamp(scrollTarget + step * SPACING, 0, length)
    else panTarget = THREE.MathUtils.clamp(panTarget + step * 2, panMin, panMax)
  }

  function setView(next) {
    state = next
    viewBtn.textContent = next === "fly" ? "By project" : "Fly through"
    shuffleBtn.hidden = next !== "fly"
    ui.classList.toggle("is-row", next === "projects")
    if (next === "projects") panTarget = pan = panMin // start at the first project
    gsap.to(view, { blend: next === "projects" ? 1 : 0, duration: dur(1.4), ease: "power3.inOut" })
  }
  viewBtn.addEventListener("click", () => {
    unfocus()
    setView(state === "fly" ? "projects" : "fly")
  })
  shuffleBtn.addEventListener("click", () => {
    unfocus()
    seed += 1
    layoutFly(seed, true)
  })
  document.getElementById("work-studio").addEventListener("click", () => onExit())
  card.querySelector(".tile-back").addEventListener("click", () => unfocus())

  const listeners = [
    [window, "pointermove", onMove],
    [renderer.domElement, "click", onClick],
    [window, "wheel", onWheel, { passive: true }],
    [window, "touchstart", onTouchStart, { passive: true }],
    [window, "touchmove", onTouchMove, { passive: true }],
    [window, "keydown", onKey],
  ]

  /* ── lifecycle ── */
  function enter() {
    active = true
    scroll = scrollTarget = 0
    view.blend = 0
    view.focus = 0
    state = "fly"
    setView("fly")
    ui.hidden = false
    for (const [el, ev, fn, opt] of listeners) el.addEventListener(ev, fn, opt)
  }

  function leave() {
    active = false
    unfocus(true)
    setHover(null)
    ui.hidden = true
    for (const [el, ev, fn, opt] of listeners) el.removeEventListener(ev, fn, opt)
  }

  /** Esc: close the open screen first, otherwise go back to the studio. */
  function escape() {
    if (focused) unfocus()
    else onExit()
  }

  function resize(w, h) {
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }

  const camPos = new THREE.Vector3()
  const lookPos = new THREE.Vector3()
  const projected = new THREE.Vector3()
  function frame(dt) {
    const k = 1 - Math.exp(-dt * 4)
    if (!focused) {
      scroll += (scrollTarget - scroll) * k
      pan += (panTarget - pan) * k
    }
    smooth.lerp(reduceMotion ? new THREE.Vector2() : pointer, 1 - Math.exp(-dt * 3))
    baseCameras()
    placeTiles()
    camPos.lerpVectors(camFly, camRow, view.blend).lerp(focusCam, view.focus)
    lookPos.lerpVectors(lookFly, lookRow, view.blend).lerp(focusLook, view.focus)
    camera.position.copy(camPos)
    camera.lookAt(lookPos)

    intro.style.opacity = String(Math.max(0, 1 - scroll / 2) * (1 - view.blend) * (1 - view.focus))
    const atEnd = state === "fly" && scroll > length - 5
    outro.hidden = !atEnd
    for (const p of PROJECTS) {
      // Sticky: the name follows the view along its group, so it stays on screen while any of the group does.
      const lx = THREE.MathUtils.clamp(pan, p.start + 1, Math.max(p.start + 1, p.end - 1))
      projected.set(lx, -ROW_H / 2 - 0.3, -ARC * (lx - pan) ** 2).project(camera)
      p.label.style.transform = `translate(${(projected.x * 0.5 + 0.5) * window.innerWidth}px, ${(-projected.y * 0.5 + 0.5) * window.innerHeight}px) translateX(-50%)`
      p.label.style.opacity = String(Math.max(0, view.blend * 2 - 1) * (1 - view.focus))
    }
    renderer.render(scene, camera)
  }

  return { ready, enter, leave, escape, resize, frame }
}
