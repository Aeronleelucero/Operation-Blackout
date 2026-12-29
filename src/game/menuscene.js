// The live arena behind the menus: dusk lighting, four switchable light banks, camera shots, the
// loadout armory and the results podium. Everything here exists only while a menu is showing.
// setMatch(true) hides the rig and restores the exact daylight the match has always used.
import * as T from 'three'
import { buildRifle, buildPistol, buildKnife } from './weapons3d.js'
import { makeSoldier } from './soldier.js'
import { glowTexture } from './textures.js'

const V = (x, y, z) => new T.Vector3(x, y, z)
const SODIUM = '#ffa63d'

// Camera stations. Straight lines between any two (plus the lift below) are clear of map geometry.
// aimX/aimY slide the picture sideways/up (fraction of the view) so the subject clears the text.
const SHOTS = {
  idle: { pos: V(-15, 5.2, 24), look: V(4, 2.5, -4), fov: 46, drift: 1.6, aimX: 0.17 },
  host: { pos: V(-37.5, 8.4, -39.5), look: V(-2, 1.5, -2), fov: 52, drift: 0.7, aimX: 0.14 },
  join: { pos: V(8.5, 2.3, 10.5), look: V(-1, 2.6, 0), fov: 50, drift: 0.5, aimX: 0.18 },
  solo: { pos: V(17, 2.6, -21), look: V(-8, 1.6, -12), fov: 54, drift: 0.6, aimX: 0.12 },
  loadout: { pos: V(-38.2, 3, 4.5), look: V(-44, 3.2, 4.5), fov: 50, drift: 0.12, aimX: 0 },
  // Player eye height at a real spawn: this one renders with the player's own FOV setting.
  settings: { pos: V(0, 1.63, -31), look: V(0, 1.63, 0), fov: null, drift: 0, aimX: 0 },
  podium: { pos: V(0, 2.5, 16.8), look: V(0, 1.75, 26), fov: 42, drift: 0.15, aimX: -0.14 },
}
const GLIDE = 0.85 // seconds; input is never blocked while the camera travels

// Each bank: two real lights plus the fixtures that belong to it: [x, y, z, height of the roof or
// ground the mast stands on].
const BANKS = [
  { lights: [[-39.2, 9, -27.8, 5.6], [-39, 5.2, -12, 0]] },  // 1 · warehouse roof
  { lights: [[3.4, 6.5, 0.7, 5.2], [9, 6.4, 13.4, 3.6]] },   // 2 · containers
  { lights: [[-8.6, 6, -13, 3.6], [26.2, 8.4, -28, 5.6]] },  // 3 · courtyard
  { lights: [[6, 5.6, 31, 0], [-33, 5.2, 12, 0]] },          // 4 · south yard
]
const bankOf = (x, z) => (z < 0 ? (x < 0 ? 0 : 2) : (x < 0 ? 3 : 1))

// Power cut: [bank, time it strikes]. The whole sequence ends before two seconds.
const CUT_AT = 0.28, STRIKES = [0.72, 0.98, 1.24, 1.5], INTRO_END = 1.78
// Sodium lamps catch, dip, then hold.
const strike = t => (t < 0 ? 0 : t < 0.05 ? 0.75 : t < 0.1 ? 0.12 : t < 0.24 ? 0.12 + ((t - 0.1) / 0.14) * 0.88 : 1)

export class MenuScene {
  constructor({ scene, camera, renderer, world, view, reducedMotion }) {
    Object.assign(this, { scene, camera, renderer, world, reducedMotion })
    this.rig = new T.Group()
    this.rig.name = 'menu-rig'
    scene.add(this.rig)
    this.day = {
      background: scene.background.clone(), fog: scene.fog.color.clone(), fogNear: scene.fog.near, fogFar: scene.fog.far,
      top: world.sky.material.uniforms.top.value.clone(), mid: world.sky.material.uniforms.mid.value.clone(), horizon: world.sky.material.uniforms.horizon.value.clone(),
      hemi: world.hemi.color.clone(), hemiGround: world.hemi.groundColor.clone(), hemiI: world.hemi.intensity,
      sun: world.sun.color.clone(), sunI: world.sun.intensity, sunPos: world.sun.position.clone(), clouds: world.clouds.material.color.clone(),
    }
    this.levels = [1, 1, 1, 1]
    this.introT = -1
    this.onBank = () => {}
    this.match = false
    this.shot = 'idle'
    this.from = { pos: SHOTS.idle.pos.clone(), look: SHOTS.idle.look.clone(), fov: SHOTS.idle.fov, aimX: SHOTS.idle.aimX }
    this.cur = { pos: SHOTS.idle.pos.clone(), look: SHOTS.idle.look.clone(), fov: SHOTS.idle.fov, aimX: SHOTS.idle.aimX }
    this.glide = 1
    this.lift = 0
    this.playerFov = 60
    this.buildBanks()
    this.buildArmory(view)
    this.applyDusk()
  }

  buildBanks() {
    const steel = new T.MeshLambertMaterial({ color: '#2b3136' })
    const head = new T.BoxGeometry(0.9, 0.42, 0.3), pole = new T.BoxGeometry(0.1, 1, 0.1), lens = new T.BoxGeometry(0.78, 0.32, 0.06)
    const wallLamp = new T.BoxGeometry(0.74, 0.16, 0.4)
    this.banks = BANKS.map(({ lights }) => {
      const glow = new T.MeshBasicMaterial({ color: SODIUM, fog: false })
      const halo = new T.SpriteMaterial({ map: glowTexture(), color: SODIUM, blending: T.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.5 })
      const points = lights.map(([x, y, z, base]) => {
        const p = new T.PointLight(SODIUM, 0, 34, 1.7)
        p.position.set(x, y, z)
        const h = new T.Mesh(head, steel), l = new T.Mesh(lens, glow), s = new T.Sprite(halo)
        const yaw = Math.atan2(-x, -z) // face the middle of the arena
        h.position.set(x, y + 0.2, z); h.rotation.y = yaw
        l.position.set(x + Math.sin(yaw) * 0.16, y + 0.2, z + Math.cos(yaw) * 0.16); l.rotation.y = yaw
        s.position.set(x + Math.sin(yaw) * 0.3, y + 0.2, z + Math.cos(yaw) * 0.3); s.scale.setScalar(2.2)
        const mast = new T.Mesh(pole, steel)
        mast.scale.y = y - base; mast.position.set(x, (y + base) / 2, z)
        this.rig.add(p, h, l, s, mast)
        return p
      })
      return { points, glow, halo }
    })
    // Light the wall lamps that already exist in the arena, wired to the bank of their quadrant.
    for (const s of [-1, 1]) for (let o = -36; o <= 36; o += 18) {
      for (const [x, z, rot] of [[o, s * 43.42, 0], [s * 43.42, o, Math.PI / 2]]) {
        const bank = this.banks[bankOf(x, z)]
        const m = new T.Mesh(wallLamp, bank.glow)
        m.position.set(x, 4.84, z); m.rotation.y = rot
        const pool = new T.Sprite(bank.halo)
        pool.position.set(x * 0.992, 4.5, z * 0.992); pool.scale.set(3.4, 2.6, 1)
        this.rig.add(m, pool)
      }
    }
  }

  // Real game models on a turntable, lit so dark steel reads against the lit concrete wall.
  buildArmory(view) {
    const s = this.armory = new T.Scene()
    s.environment = view.scene.environment
    s.environmentIntensity = 0.9
    this.armoryCam = new T.PerspectiveCamera(26, 1, 0.05, 20)
    this.armoryCam.position.set(0, 0.06, 2.3)
    this.armoryCam.lookAt(0, 0, 0)
    s.add(new T.HemisphereLight('#dfe8f2', '#5a4a3a', 1.6))
    const key = new T.DirectionalLight('#ffd9a0', 3.4); key.position.set(1.4, 2, 1.8)
    const rim = new T.DirectionalLight('#a9c4e6', 2.6); rim.position.set(-2, 1, -1.4)
    s.add(key, rim)
    this.turn = new T.Group()
    this.turn.rotation.x = 0.1
    s.add(this.turn)
    this.models = [buildRifle, buildPistol, buildKnife].map((build, i) => {
      const { root, flash } = build(view.M)
      if (flash) flash.visible = false
      const spin = new T.Group(), box = new T.Box3()
      root.updateMatrixWorld(true)
      root.traverse(o => { if (o.isMesh && o.visible && !(flash && o.parent === flash)) box.expandByObject(o) })
      const size = box.getSize(V(0, 0, 0)), k = [0.98, 0.6, 0.72][i] / Math.max(size.x, size.y, size.z)
      root.position.copy(box.getCenter(V(0, 0, 0))).multiplyScalar(-1)
      spin.add(root)
      spin.scale.setScalar(k)
      spin.visible = false
      this.turn.add(spin)
      return spin
    })
    this.weapon = 0
    this.angle = Math.PI / 2 + 0.35
  }
  setWeapon(i) { this.weapon = i; this.angle = Math.PI / 2 + 0.35 }

  // -------------------------------------------------------------------------------- lighting
  applyDusk() {
    const { scene, world } = this, u = world.sky.material.uniforms
    scene.background.set('#0b111b')
    scene.fog.color.set('#2a2c3a'); scene.fog.near = 38; scene.fog.far = 230
    u.top.value.set('#0a1120'); u.mid.value.set('#27344f'); u.horizon.value.set('#a05a45')
    world.hemi.color.set('#7288ad'); world.hemi.groundColor.set('#26262c')
    world.sun.color.set('#d98a66'); world.sun.position.set(-52, 26, 30)
    world.clouds.material.color.set('#3a3b4e')
    this.applyLevels()
  }
  applyLevels() {
    // With the banks out, only the last of the daylight is left.
    const lit = (this.levels[0] + this.levels[1] + this.levels[2] + this.levels[3]) / 4
    this.world.hemi.intensity = 0.42 + lit * 0.62
    this.world.sun.intensity = 0.28 + lit * 0.5
    this.banks.forEach((b, i) => {
      const k = this.levels[i]
      for (const p of b.points) p.intensity = 135 * k
      b.glow.color.set(SODIUM).multiplyScalar(0.12 + k * 1.1)
      b.halo.opacity = 0.42 * k
    })
  }
  setMatch(on) {
    if (on === this.match) return
    this.match = on
    this.rig.visible = !on
    if (!on) { this.applyDusk(); this.cutTo = true; this.glide = 1; return } // arriving from a match: cut, don't fly
    this.skipIntro()
    const { scene, world, day } = this, u = world.sky.material.uniforms
    scene.background.copy(day.background)
    scene.fog.color.copy(day.fog); scene.fog.near = day.fogNear; scene.fog.far = day.fogFar
    u.top.value.copy(day.top); u.mid.value.copy(day.mid); u.horizon.value.copy(day.horizon)
    world.hemi.color.copy(day.hemi); world.hemi.groundColor.copy(day.hemiGround); world.hemi.intensity = day.hemiI
    world.sun.color.copy(day.sun); world.sun.intensity = day.sunI; world.sun.position.copy(day.sunPos)
    world.clouds.material.color.copy(day.clouds)
    this.camera.clearViewOffset()
  }
  // Match materials have no menu lights, so they are different shader programs. Build them while the
  // menu is up; otherwise the first frame of the first match would stall on compilation.
  prewarmMatch() {
    this.rig.visible = false
    const done = this.renderer.compileAsync(this.scene, this.camera)
    this.rig.visible = !this.match
    return done.catch(() => {})
  }

  // -------------------------------------------------------------------------------- power cut
  startIntro() { if (!this.match && !this.reducedMotion()) { this.introT = 0; this.introAt = performance.now(); this.struck = -1 } }
  skipIntro() {
    if (this.introT < 0) return
    this.introT = -1
    this.levels.fill(1)
    this.onBank(4)
    if (!this.match) this.applyLevels()
  }
  stepIntro() {
    // Wall clock, not frame time: a slow first second must not stretch the sequence.
    const t = this.introT = (performance.now() - this.introAt) / 1000
    if (t >= INTRO_END) { this.skipIntro(); return }
    const out = t < CUT_AT ? 1 : 0
    const lit = out ? 4 : STRIKES.filter(s => t >= s).length
    for (let i = 0; i < 4; i++) this.levels[i] = out || strike(t - STRIKES[i])
    if (lit !== this.struck) { this.struck = lit; this.onBank(lit, true) }
    this.applyLevels()
  }

  // -------------------------------------------------------------------------------- podium
  // `top` is up to three real players. Blocks are the arena's own red/white wall section.
  showPodium(top) {
    this.clearPodium()
    const g = this.podium = new T.Group()
    const red = new T.MeshLambertMaterial({ color: '#7d2e33' }), white = new T.MeshLambertMaterial({ color: '#dedbd2' })
    const spots = [[0, 1.05], [-1.9, 0.68], [1.9, 0.4]]
    this.podiumMen = top.map((p, i) => {
      const [x, h] = spots[i], z = 26
      const base = new T.Mesh(new T.BoxGeometry(1.6, h * 0.62, 1.3), red), cap = new T.Mesh(new T.BoxGeometry(1.66, h * 0.38, 1.36), white)
      base.position.set(x, h * 0.31, z); cap.position.set(x, h * 0.81, z)
      base.receiveShadow = cap.receiveShadow = base.castShadow = cap.castShadow = true
      const man = makeSoldier(p.color)
      const pose = { ...p, x, y: h, z, yaw: x * -0.12, pitch: i ? -0.35 : 0, vx: 0, vy: 0, vz: 0, hp: 100, protect: 0, ground: true, crouched: false, slide: 0, sprinting: false, aiming: false }
      g.add(base, cap, man.root)
      return { man, pose, anchor: V(x, h - 0.02, z - 0.7), head: V(x, h + 1.95, z) }
    })
    const lamp = new T.PointLight('#ffd9a8', 60, 16, 1.7)
    lamp.position.set(1.5, 5, 20)
    g.add(lamp)
    this.podiumMats = [red, white]
    this.rig.add(g)
  }
  clearPodium() {
    if (!this.podium) return
    this.rig.remove(this.podium)
    for (const { man } of this.podiumMen) man.dispose()
    this.podium.traverse(o => { if (o.isMesh && this.podiumMats.includes(o.material)) o.geometry.dispose() })
    for (const m of this.podiumMats) m.dispose()
    this.podium = null
  }
  // Screen position (0..1) of podium place i, for its name plate.
  podiumPoint(i, out) {
    const m = this.podium && this.podiumMen[i]
    if (!m) return null
    out.copy(m.head).project(this.camera)
    out.x = out.x * 0.5 + 0.5; out.y = 0.5 - out.y * 0.5
    return out
  }

  // -------------------------------------------------------------------------------- camera
  goTo(name) {
    if (!SHOTS[name] || name === this.shot) return
    this.shot = name
    const to = SHOTS[name]
    this.from.pos.copy(this.cur.pos); this.from.look.copy(this.cur.look); this.from.fov = this.cur.fov; this.from.aimX = this.cur.aimX
    const d = this.from.pos.distanceTo(to.pos)
    this.lift = Math.min(7, d * 0.22)
    this.glide = this.cutTo || this.reducedMotion() ? 1 : 0
  }

  update(dt, time) {
    if (this.introT >= 0) this.stepIntro()
    const to = SHOTS[this.shot], c = this.cur, still = this.reducedMotion()
    if (still) this.glide = 1
    this.cutTo = false
    this.glide = Math.min(1, this.glide + dt / GLIDE)
    const k = this.glide < 0.5 ? 4 * this.glide ** 3 : 1 - (-2 * this.glide + 2) ** 3 / 2
    const toFov = to.fov ?? this.playerFov
    c.pos.lerpVectors(this.from.pos, to.pos, k)
    c.pos.y += Math.sin(Math.PI * k) * this.lift
    c.look.lerpVectors(this.from.look, to.look, k)
    c.fov = this.from.fov + (toFov - this.from.fov) * k
    c.aimX = this.from.aimX + (to.aimX - this.from.aimX) * k
    const cam = this.camera
    cam.position.copy(c.pos)
    if (!still && to.drift) {
      cam.position.x += Math.sin(time * 0.13) * to.drift * k
      cam.position.y += Math.sin(time * 0.19 + 1) * to.drift * 0.22 * k
      cam.position.z += Math.cos(time * 0.11) * to.drift * k
    }
    cam.lookAt(c.look)
    cam.fov = c.fov
    const w = innerWidth, h = innerHeight, slide = c.aimX * Math.min(1, w / h / 1.6)
    if (Math.abs(slide) > 0.001) cam.setViewOffset(w, h, -slide * w, 0, w, h)
    else cam.clearViewOffset()
    cam.updateProjectionMatrix()
    if (this.podium) for (const { man, pose } of this.podiumMen) { man.update(pose, dt, time, cam.position); man.label.visible = false }
  }

  // Second pass, over the arena, when the loadout screen is open.
  renderArmory(dt) {
    if (this.shot !== 'loadout') return
    if (!this.reducedMotion()) this.angle += dt * 0.6
    this.models.forEach((m, i) => { m.visible = i === this.weapon; m.rotation.y = this.angle })
    const cam = this.armoryCam, w = innerWidth, h = innerHeight
    cam.aspect = w / h
    cam.setViewOffset(w, h, -w * 0.225, h * 0.03, w, h)
    cam.updateProjectionMatrix()
    this.renderer.clearDepth()
    this.renderer.render(this.armory, cam)
  }
}
