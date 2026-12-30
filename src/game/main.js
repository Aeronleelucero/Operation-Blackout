// Operation: Blackout — client. Renders the arena, predicts the local player with the shared
// simulation, reconciles against host snapshots and interpolates remote players. Screens live in
// menu.js, the HUD in hud.js, and the arena behind the menus in menuscene.js.
import * as T from 'three'
import { buildArena } from './arena.js'
import { Viewmodel } from './viewmodel.js'
import { makeSoldier } from './soldier.js'
import { Effects } from './effects.js'
import { Sound } from './audio.js'
import { Room, CONN } from './network.js'
import { Predictor, Interpolator } from './prediction.js'
import { quantizeAngle } from './protocol.js'
import { INTERP_DELAY } from './authority.js'
import { DT, WEAPONS, PLAYER, gunOf, gunId, cleanPrimary, rayWorld, rayPlayers, clamp, currentSpread, pickups } from './world.js'
import { MenuScene } from './menuscene.js'
import { Menu, explain, reducedMotion } from './menu.js'
import * as hud from './hud.js'

const $ = id => document.getElementById(id)
const canvas = $('game')
const qs = new URLSearchParams(location.search)

// ------------------------------------------------------------------------------------ renderer
let renderer
try {
  renderer = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', stencil: false })
} catch (error) {
  document.body.dataset.engine = 'error'
  $('engineLoading').textContent = 'The 3D engine could not start. Turn on hardware acceleration in your browser, then reload.'
  throw error
}
renderer.outputColorSpace = T.SRGBColorSpace
renderer.toneMapping = T.NeutralToneMapping
renderer.toneMappingExposure = 1.05
renderer.shadowMap.enabled = true
renderer.shadowMap.type = T.PCFSoftShadowMap
renderer.autoClear = false

const settings = { sensitivity: 1.6, fov: 90, quality: 'auto', sound: true }
try {
  settings.sensitivity = clamp(Number(localStorage.getItem('ob-sensitivity')) || 1.6, 0.5, 3)
  settings.fov = clamp(Number(localStorage.getItem('ob-fov')) || 90, 70, 110)
  settings.quality = localStorage.getItem('ob-quality') || 'auto'
  settings.primary = cleanPrimary(Number(localStorage.getItem('ob-primary')))
  settings.botLevel = localStorage.getItem('ob-bots') || 'medium'
  settings.sound = localStorage.getItem('ob-sound') !== 'off'
  $('name').value = localStorage.getItem('ob-name') || 'Strike One'
} catch {}

const scene = new T.Scene()
const camera = new T.PerspectiveCamera(74, 1, 0.05, 900)
camera.rotation.order = 'YXZ'
scene.add(camera)
const world = buildArena(scene, settings.quality)
const view = new Viewmodel(renderer)
const effects = new Effects(scene)
const sound = new Sound()
const menuScene = new MenuScene({ scene, camera, renderer, world, view, reducedMotion })
const menu = new Menu({
  sound, settings,
  onShot: shot => menuScene.goTo(shot),
  onScreen: name => { if (name !== 'results') menuScene.clearPodium() },
  onWeapon: i => menuScene.setWeapon(i),
  onIntroSkip: () => menuScene.skipIntro(),
})
menuScene.onBank = (lit, sounding) => menu.power(lit, sounding)
let pixelRatio = Math.min(devicePixelRatio, settings.quality === 'high' ? 2 : 1.5)

// Ammo resupply crates (one shared geometry/material set; visibility follows host state).
const pickupMeshes = (() => {
  const box = new T.BoxGeometry(0.7, 0.42, 0.45), band = new T.BoxGeometry(0.72, 0.1, 0.47)
  const body = new T.MeshLambertMaterial({ color: '#3f5a37' }), stripe = new T.MeshLambertMaterial({ color: '#e7c14a', emissive: '#6a5410' })
  const ring = new T.Mesh(new T.RingGeometry(0.55, 0.7, 28).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: '#ffd76a', transparent: true, opacity: 0.55, depthWrite: false }))
  return pickups.map(p => {
    const g = new T.Group()
    const crate = new T.Mesh(box, body), b = new T.Mesh(band, stripe)
    crate.castShadow = true
    g.add(crate, b)
    const r = ring.clone()
    r.position.y = -0.33
    g.add(r)
    g.position.set(p.x, p.y + 0.45, p.z)
    scene.add(g)
    return g
  })
})()

// ------------------------------------------------------------------------------------ state
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const predictor = new Predictor()
const interp = new Interpolator(INTERP_DELAY)
let state, previousPhase, roundKey, serverMe, me
let outbox = []
let renderPrev = new T.Vector3(), renderCur = new T.Vector3(), smoothOffset = new T.Vector3()
let acc = 0
let yaw = 0, pitch = 0, kick = 0, kickYaw = 0, roll = 0
const flinch = { x: 0, v: 0 }, FLINCH_RATE = 14 // view roll when hit, radians
let slot = 0
let playing = false, paused = false, locked = false, dragLook = false, qaControl = false, inLobbyView = false
let fireHeld = false, aimHeld = false
const latch = { fire: false, jump: false, reload: false } // taps survive until the next simulation tick
let lookDX = 0, lookDY = 0
let eyeHeight = PLAYER.height - PLAYER.eye, landDip = 0, stepDist = 0
let deathAt = 0, killerName = '', killerId = null
let killWeapon = -1, killPart = null, crossGap = 10
let uiClock = 0, frames = 0, frameTime = 0, fps = 60, frameMs = 16, lastTime = performance.now()
let lastAttempt = null       // { host, code } for the retry button
let netWindow = { t: performance.now(), bytesIn: 0, bytesOut: 0, snapshots: 0, inRate: 0, outRate: 0, snapRate: 0 }
const keys = new Set()
const soldiers = new Map()
const seenEvents = new Set()
const tmpV = new T.Vector3(), tmpV2 = new T.Vector3()
const nowSec = () => performance.now() / 1000
const renderTime = () => interp.renderTime(nowSec())

// Everything that belongs to one room/match session. Called whenever we enter practice, host,
// join, leave, or lose a connection, so nothing (prediction, snapshots, event ids, phase, round,
// remote players, HUD feeds) can leak from a previous session into the next.
function resetSession() {
  effects.clear()
  state = { phase: 'menu', players: [], events: [], pickups: 0 }
  previousPhase = 'menu'
  roundKey = null
  serverMe = me = null
  predictor.reset()
  interp.reset()
  outbox = []
  acc = 0
  slot = 0
  kick = kickYaw = roll = landDip = 0
  flinch.x = flinch.v = 0
  smoothOffset.set(0, 0, 0)
  seenEvents.clear()
  deathAt = 0; killerName = ''; killerId = null
  inLobbyView = false
  for (const m of soldiers.values()) { scene.remove(m.root); m.dispose() }
  soldiers.clear()
  hud.reset()
  $('netBanner').hidden = true
}
resetSession()

// ------------------------------------------------------------------------------------ UI helpers
const { notice, chat, elimination } = hud
const sorted = () => [...state.players].sort((a, b) => b.kills - a.kills || a.deaths - b.deaths || b.score - a.score)
const scoreTable = element => hud.scoreRows(element, sorted(), { selfId: room.id, hostIsSelf: room.isHost })

// ------------------------------------------------------------------------------------ network
const room = new Room({
  onState,
  onEvents: (list, sid) => { if (interp.sid !== null && sid === interp.sid) for (const e of list) handleEvent(e) },
  onStatus: text => { $('networkStatus').textContent = text },
  onChat: (name, text) => chat(name, text),
  onConnection,
  onReady: () => roster(),
})
room.primary = settings.primary || 0
menu.onEquip = primary => {
  room.setPrimary(primary)
  if (playing && me && me.primary !== primary) notice(WEAPONS[primary].name.split(' ')[0] + ' ready on your next respawn', 3)
}

function onConnection(conn, reason) {
  $('netBanner').hidden = conn !== CONN.RECONNECTING || !playing
  menu.busy(conn === CONN.CONNECTING && !room.isHost)
  if (conn === CONN.RECONNECTING) chat('', 'Connection lost. Reconnecting…', true)
  if (conn === CONN.CONNECTED && onConnection.previous === CONN.RECONNECTING) chat('', 'Reconnected.', true)
  if (conn === CONN.DISCONNECTED || conn === CONN.ERROR) {
    // Networking is already torn down by Room; return the UI to a clean screen with the reason.
    const wasHosting = lastAttempt?.host
    toMenu(wasHosting ? 'main' : 'join')
    if (wasHosting) { const [title, help] = explain(reason); $('menuHint').textContent = title + '. ' + help }
    else { if (lastAttempt?.code) menu.setCode(lastAttempt.code); menu.fault(reason || 'Disconnected') }
  }
  onConnection.previous = conn
  roster()
}

function roster() {
  const inRoom = !!room.code && (room.conn === CONN.CONNECTED || room.conn === CONN.RECONNECTING || (room.conn === CONN.CONNECTING && room.isHost))
  $('name').disabled = !!room.code // the room already knows you by this name
  if (!inRoom) return
  const live = state.phase === 'countdown' || state.phase === 'playing'
  menu.lobby({
    code: room.code, players: state.players, selfId: room.id, hostId: room.isHost ? room.id : state.players[0]?.id, isHost: room.isHost, ready: room.ready, live,
    canStart: room.isHost && !live, connecting: room.conn === CONN.CONNECTING,
  })
  if (!playing && (menu.current === 'main' || menu.current === 'join')) menu.show('lobby')
}

function onState(next) {
  if (!interp.push(next, nowSec())) return // other session, duplicate or out-of-order snapshot
  state = next
  const key = next.sid + ':' + next.round
  if (key !== roundKey) {
    // New round in this session: drop round-scoped prediction (sequence numbers continue).
    effects.clear()
    roundKey = key
    predictor.pending = []
    predictor.me = me = null
  }
  for (const e of next.events || []) handleEvent(e)
  serverMe = state.players.find(p => p.id === room.id) || null
  if (serverMe) reconcile(serverMe)
  else predictor.me = me = null

  for (const p of next.players) {
    if (p.id === room.id || soldiers.has(p.id)) continue
    const model = makeSoldier(p.color)
    model.root.position.set(p.x, p.y, p.z)
    scene.add(model.root)
    soldiers.set(p.id, model)
  }
  for (const [id, model] of soldiers) if (!next.players.some(p => p.id === id)) { scene.remove(model.root); model.dispose(); soldiers.delete(id) }

  pickupMeshes.forEach((m, i) => { m.visible = ((next.pickups || 0) >> i) & 1 })

  if (next.phase === 'countdown' || next.phase === 'playing') {
    if (!playing) enterMatch()
    if (next.phase === 'countdown') {
      const n = Math.max(1, Math.ceil(next.countdown))
      if (hud.noticeText() !== String(n)) { notice(String(n), 0.9, true); sound.beep(false) }
    } else if (previousPhase === 'countdown') { notice('GO', 0.9, true); sound.beep(true) }
  }
  if (next.phase === 'ended' && previousPhase !== 'ended') showResults()
  if (next.phase === 'lobby' && previousPhase !== 'lobby' && previousPhase !== 'menu') showLobby()
  if (next.phase === 'lobby' || !playing) roster()
  previousPhase = next.phase
}

function reconcile(server) {
  const old = me ? { x: me.x, y: me.y, z: me.z } : null
  const r = predictor.reconcile(server, state.phase === 'playing', performance.now())
  me = predictor.me
  if (r.viewReset) {
    smoothOffset.set(0, 0, 0)
    renderPrev.set(me.x, me.y, me.z)
    if (me.hp > 0) { yaw = me.yaw; pitch = me.pitch }
  } else if (r.error && old) {
    if (r.snapped) { smoothOffset.set(0, 0, 0); renderPrev.set(me.x, me.y, me.z) }
    else { smoothOffset.add(tmpV.set(r.error.x, r.error.y, r.error.z)); renderPrev.sub(tmpV) }
  }
  me.yaw = yaw
  me.pitch = pitch
}

function handleEvent(e) {
  if (seenEvents.has(e.eventId)) return
  seenEvents.add(e.eventId)
  if (seenEvents.size > 3000) seenEvents.delete(seenEvents.values().next().value)
  const time = performance.now() / 1000
  switch (e.type) {
    case 'shot': {
      // Reliable events may arrive after a stalled link; never replay old shot visuals.
      if (Number.isFinite(e.t) && interp.hostNow(nowSec()) - e.t > 0.45) break
      const point = new T.Vector3(e.point.x, e.point.y, e.point.z)
      if (e.id === room.id) {
        if (e.hit) {
          hud.hit(e.part === 'head' ? 'head' : 'hit', e.part === 'head' ? 200 : 140)
          sound.hit(e.part === 'head')
          soldiers.get(e.hit)?.hit()
          effects.blood(point, new T.Vector3(e.point.x - e.o.x, e.point.y - e.o.y, e.point.z - e.o.z).normalize(), e.part === 'head')
        }
        break
      }
      const model = soldiers.get(e.id)
      let from = new T.Vector3(e.o.x, e.o.y - 0.2, e.o.z)
      if (model) {
        model.flashAt = time
        model.root.updateMatrixWorld(true)
        from = new T.Vector3(0.06, 1.33, -0.95).applyMatrix4(model.root.matrixWorld)
        effects.muzzle(from)
      }
      for (const p of e.pellets || [e.point]) effects.tracer(from, new T.Vector3(p.x, p.y, p.z), 220)
      if (e.pellets) for (const p of e.pellets) if (!p.body) effects.impact(new T.Vector3(p.x, p.y, p.z), p.n)
      if (e.hit) { effects.blood(point, point.clone().sub(from).normalize(), e.part === 'head'); soldiers.get(e.hit)?.hit() }
      else if (!e.pellets) effects.impact(point, e.n)
      if (me) {
        const d = Math.hypot(e.o.x - me.x, e.o.z - me.z)
        const rel = Math.atan2(e.o.x - me.x, e.o.z - me.z) - yaw
        if (d < 90) sound.shot(e.w, Math.max(1, d), Math.sin(rel) * 0.8)
      }
      break
    }
    case 'melee':
      if (e.id === room.id && e.hit) { hud.hit(e.part === 'head' ? 'head' : 'hit', 180); sound.hit(e.part === 'head') }
      if (e.hit) soldiers.get(e.hit)?.hit()
      if (e.id !== room.id && me) { const p = state.players.find(q => q.id === e.id); if (p && Math.hypot(p.x - me.x, p.z - me.z) < 10) sound.swing() }
      break
    case 'damage':
      if (e.id === room.id) {
        // side: -1 shot from the left, 1 from the right. The view tips away from it.
        const side = e.from && me ? Math.sin(Math.atan2(e.from.x - me.x, e.from.z - me.z) - yaw) : 0
        hud.hurt(e.from, e.by)
        if (!reduced.matches) flinch.v = clamp(flinch.v + side * 1.3, -2, 2)
        sound.hurt(side * 0.7)
      }
      break
    case 'kill': {
      hud.killFeed(e, room.id)
      const victimModel = soldiers.get(e.id)
      if (victimModel) effects.death(victimModel.root.position, victimModel.color)
      if (e.by === room.id && e.id !== room.id) {
        elimination(e.name, e.part === 'head')
        sound.kill(e.streak)
        hud.hit('kill', 280)
        if (e.streak >= 3) notice(['', '', '', 'TRIPLE KILL', 'RAMPAGE', 'UNSTOPPABLE'][Math.min(e.streak, 5)] || 'UNSTOPPABLE', 1.6)
      }
      if (e.id === room.id) { deathAt = performance.now(); killerName = e.by ? e.killer : 'The Foundry'; killerId = e.by; killWeapon = e.w; killPart = e.part; sound.death() }
      break
    }
    case 'respawn':
      effects.respawn({ x: e.x, y: e.y, z: e.z })
      if (e.id === room.id) { landDip = 0.05; killerId = null; hud.clearHurt() }
      break
    case 'pickup':
      if (e.id === room.id) { notice('Ammo resupplied', 1.2); sound.pickup() }
      break
    case 'reload':
      if (e.id !== room.id && me) { const p = state.players.find(q => q.id === e.id); if (p && Math.hypot(p.x - me.x, p.z - me.z) < 12) sound.reload(e.w) }
      break
    case 'join': chat('', e.name + ' joined', true); break
    case 'leave': chat('', e.name + ' left', true); break
    case 'dropped': chat('', e.name + ' lost connection', true); break
    case 'reconnect': chat('', e.name + ' reconnected', true); break
  }
}

// ------------------------------------------------------------------------------------ input
function controlling() {
  return playing && !paused && $('chatInput').hidden && (locked || dragLook || qaControl) && me && me.hp > 0 && state.phase === 'playing'
}
const empty = (p, i) => !gunOf(p, i).melee && p.ammo[i] + p.reserve[i] === 0
function command() {
  const on = controlling()
  yaw = Math.atan2(Math.sin(yaw), Math.cos(yaw)) // keep yaw in (−π, π]: the host's modulo is then a no-op
  // Never leave the player without an attack: a dry gun falls through to the next usable weapon.
  if (on && (fireHeld || latch.fire) && me && empty(me, slot) && me.reload <= 0) {
    slot = slot === 0 && !empty(me, 1) ? 1 : 2
    notice(slot === 1 ? gunOf(me, 0).name.split(' ')[0] + ' empty, sidearm out' : 'Out of ammo, knife out', 1.2)
  }
  const cmd = {
    seq: predictor.nextSeq(performance.now()),
    w: on && keys.has('KeyW'), s: on && keys.has('KeyS'), a: on && keys.has('KeyA'), d: on && keys.has('KeyD'),
    jump: on && (keys.has('Space') || latch.jump),
    sprint: on && (keys.has('ShiftLeft') || keys.has('ShiftRight')),
    crouch: on && (keys.has('ControlLeft') || keys.has('ControlRight') || keys.has('KeyC')),
    reload: on && (keys.has('KeyR') || latch.reload),
    fire: on && (fireHeld || latch.fire),
    aim: on && aimHeld,
    // Angles are quantised to the wire precision before we simulate, keeping host and client identical.
    slot, yaw: quantizeAngle(yaw), pitch: quantizeAngle(clamp(pitch, -1.5, 1.5)), viewTime: Math.round(renderTime() * 1000) / 1000,
  }
  latch.fire = latch.jump = latch.reload = false
  return cmd
}

// Will the host simulate a command generated now? During the countdown we predict GO from the
// host clock: the command reaches the host about one RTT after our estimate of host "now".
function commandIsLive() {
  if (state.phase === 'playing') return true
  if (state.phase !== 'countdown' || !Number.isFinite(state.t)) return false
  return interp.hostNow(nowSec()) + (serverMe?.ping || 0) / 1000 >= state.t + state.countdown
}

function release() {
  keys.clear()
  fireHeld = aimHeld = dragLook = false
  latch.fire = latch.jump = latch.reload = false
  document.body.classList.remove('playing')
  if (document.pointerLockElement === canvas) document.exitPointerLock()
}
async function capture() {
  sound.ensure()
  paused = false
  if (playing) menu.show(null)
  document.body.classList.add('playing')
  try {
    await canvas.requestPointerLock({ unadjustedMovement: true })
  } catch {
    try { await canvas.requestPointerLock() } catch { notice('Click the arena to lock your mouse', 3) }
  }
}
function pause(deploy = false) {
  if (!playing) return
  paused = true
  release()
  $('pauseTitle').textContent = deploy ? 'MATCH LIVE' : 'PAUSED'
  $('pauseText').textContent = deploy ? 'Lock your mouse to drop in.' : 'The match keeps running while you are here.'
  $('resumeBtn').lastElementChild.textContent = deploy ? 'DROP IN' : 'RESUME'
  $('scoreOverlay').hidden = true
  if (menu.current !== 'pause' && !(['settings', 'loadout'].includes(menu.current) && menu.back === 'pause')) menu.show('pause')
}
function enterMatch() {
  playing = true
  inLobbyView = false
  menuScene.setMatch(true)
  camera.fov = verticalFov(settings.fov)
  $('hud').hidden = false
  menu.show(null)
  if (!locked) pause(true)
}
function showResults() {
  release()
  playing = false
  paused = false
  $('hud').hidden = true
  $('scoreOverlay').hidden = true
  menuScene.setMatch(false)
  const ranks = sorted(), top = ranks.slice(0, 3), multiplayer = !!room.code
  $('winner').textContent = !top[0] ? 'MATCH OVER' : top[0].id === room.id ? 'YOU WIN' : top[0].name + ' wins'
  scoreTable($('resultRows'))
  $('restartBtn').hidden = !room.isHost
  $('restartHint').hidden = room.isHost
  $('lobbyBtn').hidden = !multiplayer
  $('resultExit').textContent = multiplayer ? 'LEAVE ROOM' : 'MAIN MENU'
  menu.show('results')
  menuScene.showPodium(top)
  $('podium').replaceChildren(...top.map((p, i) => {
    const plate = document.createElement('div'), n = document.createElement('i'), name = document.createElement('b'), k = document.createElement('span')
    n.textContent = i + 1; name.textContent = p.name; k.textContent = p.kills + (p.kills === 1 ? ' kill' : ' kills')
    plate.className = 'place p' + (i + 1) + (p.id === room.id ? ' self' : '')
    plate.append(n, name, k)
    return plate
  }))
}
// Back to the current room's lobby without dropping the connection.
function showLobby() {
  release()
  playing = false
  paused = false
  inLobbyView = true
  $('hud').hidden = true
  menuScene.setMatch(false)
  roster()
  menu.show('lobby')
}
// UI-only return to the main menu (networking is handled by the caller / Room).
function toMenu(screen = 'main') {
  playing = false
  paused = false
  release()
  resetSession()
  $('hud').hidden = true
  menuScene.setMatch(false)
  menu.show(screen)
}
function leaveRoom() {
  room.cleanup()
  toMenu()
  roster()
}
const callsign = () => ($('name').value || 'Strike One').trim().slice(0, 18) || 'Strike One'

async function join(host, code) {
  lastAttempt = { host, code }
  resetSession()
  sound.ensure()
  try { await room.open(host, code, callsign()); roster() } catch (e) { $('networkStatus').textContent = e.message }
}
menu.onSolo = level => { lastAttempt = null; resetSession(); room.practice(callsign(), level); capture() }
$('hostBtn').onclick = () => join(true, '')
$('joinForm').onsubmit = e => {
  e.preventDefault()
  if (room.conn === CONN.CONNECTING) return
  const code = $('roomCode').value
  if (!/^[A-Z2-9]{6}$/.test(code)) { menu.fault('six-character'); $('roomCode').focus(); return }
  join(false, code)
}
$('startBtn').onclick = () => { room.start(); capture() }
$('readyBtn').onclick = () => room.setReady(!room.ready.has(room.id))
$('restartBtn').onclick = () => { room.start(); capture() }
$('lobbyBtn').onclick = () => { if (room.isHost) room.returnToLobby(); else showLobby() }
$('resumeBtn').onclick = capture
$('exitBtn').onclick = leaveRoom
$('resultExit').onclick = leaveRoom
$('leaveBtn').onclick = leaveRoom
$('copyCode').onclick = async () => {
  let done = 'COPIED'
  try { await navigator.clipboard.writeText(room.code) } catch { getSelection().selectAllChildren($('codeDisplay')); done = 'PRESS CTRL+C' }
  $('copyCode').textContent = done
  setTimeout(() => { $('copyCode').textContent = 'COPY CODE' }, 1500)
}
$('fullscreenBtn').onclick = () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}))
menu.onQuality = () => {
  pixelRatio = settings.quality === 'low' ? 1 : Math.min(devicePixelRatio, settings.quality === 'high' ? 2 : 1.5)
  renderer.shadowMap.enabled = settings.quality !== 'low'
  world.setShadows(settings.quality !== 'low')
  scene.traverse(o => { if (o.material) o.material.needsUpdate = true })
  resize()
}

document.addEventListener('pointerlockchange', () => {
  const was = locked
  locked = document.pointerLockElement === canvas
  if (was && !locked && playing && $('chatInput').hidden) pause()
})
document.addEventListener('pointerlockerror', () => notice('This browser blocked mouse lock', 3))
document.addEventListener('mousemove', e => {
  if (!playing || paused || !$('chatInput').hidden || (!locked && !dragLook)) return
  const dx = clamp(e.movementX || 0, -400, 400), dy = clamp(e.movementY || 0, -400, 400)
  const ads = me?.aiming ? gunOf(me).adsSens : 1
  const s = 0.00165 * settings.sensitivity * ads * (settings.fov / 90)
  yaw -= dx * s
  pitch = clamp(pitch - dy * s, -1.5, 1.5)
  lookDX += dx; lookDY += dy
})
canvas.addEventListener('mousedown', e => {
  if (!playing || paused) return
  if (!locked) { capture(); return }
  if (e.button === 0) { fireHeld = true; latch.fire = true }
  if (e.button === 2) aimHeld = true
})
document.addEventListener('mouseup', e => { dragLook = false; if (e.button === 0) fireHeld = false; if (e.button === 2) aimHeld = false })
canvas.addEventListener('contextmenu', e => e.preventDefault())
document.addEventListener('wheel', e => { if (controlling()) slot = (slot + (e.deltaY > 0 ? 1 : 2)) % 3 }, { passive: true })
document.addEventListener('keydown', e => {
  if (e.target.matches('input')) {
    if (e.target === $('chatInput')) {
      if (e.code === 'Enter') { room.chat(e.target.value); e.target.value = ''; e.target.hidden = true; capture() }
      if (e.code === 'Escape') { e.target.hidden = true; capture() }
    }
    return
  }
  if (e.code === 'F3') { e.preventDefault(); $('netStats').hidden = !$('netStats').hidden }
  if (!playing || paused) return // menus own the keyboard (menu.js)
  if (e.code === 'Enter') { keys.clear(); fireHeld = aimHeld = false; $('chatInput').hidden = false; document.exitPointerLock?.(); $('chatInput').focus(); return }
  if (['Tab', 'Space', 'ControlLeft', 'ControlRight', 'KeyW', 'KeyS', 'KeyA', 'KeyD'].includes(e.code)) e.preventDefault()
  if (e.code === 'Tab') { $('scoreOverlay').hidden = false; scores() }
  if (e.code === 'Escape') { e.preventDefault(); pause(); return }
  if (e.code === 'KeyR') latch.reload = true
  if (e.code === 'Space') latch.jump = true
  if (e.code === 'Digit1') slot = 0
  if (e.code === 'Digit2') slot = 1
  if (e.code === 'Digit3') slot = 2
  if (e.code === 'KeyQ') slot = slot === 0 ? 1 : 0
  keys.add(e.code)
})
document.addEventListener('keyup', e => { keys.delete(e.code); if (e.code === 'Tab') $('scoreOverlay').hidden = true })
window.addEventListener('blur', () => { keys.clear(); fireHeld = aimHeld = false; if (playing && !qaControl) pause() })
// Ctrl is crouch/slide, and Ctrl+W would close the tab mid-fight: confirm before leaving a match.
window.addEventListener('beforeunload', e => { if (playing) { e.preventDefault(); e.returnValue = '' } })
window.addEventListener('pagehide', () => room.cleanup())
document.addEventListener('fullscreenchange', () => {
  if (document.fullscreenElement) navigator.keyboard?.lock?.(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ControlLeft', 'ControlRight', 'Space', 'Tab']).catch(() => {})
  else navigator.keyboard?.unlock?.()
})

function resize() {
  renderer.setPixelRatio(pixelRatio)
  renderer.setSize(innerWidth, innerHeight)
  camera.aspect = view.camera.aspect = innerWidth / innerHeight
  camera.updateProjectionMatrix()
  view.camera.updateProjectionMatrix()
}
window.addEventListener('resize', resize)
resize()

// Horizontal FOV is specified for a 4:3 frame (classic "90"), and expanded for wider screens.
const verticalFov = hfov => T.MathUtils.radToDeg(2 * Math.atan(Math.tan(T.MathUtils.degToRad(hfov) / 2) * 0.75))

// ------------------------------------------------------------------------------------ local effects
function localFire(ev) {
  if (ev.melee) { view.fire(); sound.swing(); return }
  const W = gunOf(me)
  view.fire()
  sound.shot(gunId(me))
  kick += (W.pellets || W.scope ? 0.05 : 0.02) * (me.aiming ? 0.5 : 1)
  kickYaw += (Math.random() - 0.5) * 0.006
  // Predicted tracer/impact (the host decides hits; recoil/spread come from the shared simulation).
  const poses = []
  for (const p of state.players) if (p.id !== room.id && p.hp > 0 && p.connected !== false) { const pose = interp.sample(p.id, renderTime()); if (pose) poses.push(pose) }
  const muzzle = view.muzzleWorld(camera)
  for (const dir of ev.dirs) {
    const wall = rayWorld(ev.origin, dir, W.range)
    const hit = rayPlayers(ev.origin, dir, wall.t, poses)
    const t = hit.target ? hit.t : wall.t
    const end = new T.Vector3(ev.origin.x + dir.x * t, ev.origin.y + dir.y * t, ev.origin.z + dir.z * t)
    effects.tracer(muzzle, end, 300)
    if (!hit.target && t < W.range - 0.5) effects.impact(end, wall.normal)
  }
  effects.muzzle(muzzle, true)
}

function localEvents(ev) {
  if (!ev) return
  if (ev.fired) localFire(ev)
  if (ev.empty) sound.dry()
  if (ev.reloadStart) sound.reload(gunId(me))
  if (ev.swapped) sound.swap()
  if (ev.jumped) { sound.jump(); view.jump() }
  if (ev.landed) { sound.land(ev.impact); view.land(ev.impact); landDip = Math.min(0.12, ev.impact * 0.008) }
  if (ev.slid) sound.slide()
}

// ------------------------------------------------------------------------------------ HUD
function scores() {
  scoreTable($('scoreRows'))
  hud.setText($('scoreMeta'), (room.code ? 'Room ' + room.code : 'Solo training') + ', ' + state.players.length + (room.code ? ' of 12' : ' players'))
}
function hudSlow() {
  const ping = room.isHost ? 0 : serverMe?.ping || 0
  hud.slow({
    state, me, serverMe, ping, leader: sorted()[0], selfId: room.id, killer: { id: killerId, name: killerName, weapon: killWeapon, part: killPart },
    telemetry: fps + ' fps, ' + (room.isHost ? (room.code ? 'host' : 'local') : ping + ' ms'),
  })
  if (!$('scoreOverlay').hidden) scores()
  if (!$('netStats').hidden) {
    const now = performance.now(), m = room.metrics, ps = predictor.stats
    if (now - netWindow.t > 1000) {
      const dt = (now - netWindow.t) / 1000
      Object.assign(netWindow, { inRate: (m.bytesIn - netWindow.bytesIn) / dt, outRate: (m.bytesOut - netWindow.bytesOut) / dt, snapRate: (m.snapshots - netWindow.snapshots) / dt, t: now, bytesIn: m.bytesIn, bytesOut: m.bytesOut, snapshots: m.snapshots })
    }
    $('netStats').textContent = [
      `fps ${fps}  frame ${frameMs.toFixed(1)} ms  conn ${room.conn}`,
      `ping ${ping} ms  ack delay ${ps.ackDelayMs.toFixed(0)} ms  pending ${predictor.pending.length}`,
      `correction last ${(ps.lastError * 100).toFixed(1)} cm  max ${(ps.maxError * 100).toFixed(1)} cm  avg ${(ps.samples ? ps.sumError / ps.samples * 100 : 0).toFixed(2)} cm  snaps ${ps.snaps}`,
      `snapshots in ${interp.stats.accepted}  stale ${interp.stats.rejectedStale}  foreign ${interp.stats.rejectedSession}`,
      room.isHost ? `host tick ${m.tickMs.toFixed(3)} ms (max ${m.tickMaxMs.toFixed(2)})  snapshot ${m.snapshotBytes} B  ${netWindow.snapRate.toFixed(0)}/s` : `state channel ${m.stateChannel ? 'unreliable' : 'reliable fallback'}`,
      `net out ${(netWindow.outRate / 1024).toFixed(1)} KB/s  in ${(netWindow.inRate / 1024).toFixed(1)} KB/s  dropped ${m.dropped}  rejected ${m.rejected}`,
      `gpu geo ${renderer.info.memory.geometries}  tex ${renderer.info.memory.textures}  calls ${renderer.info.render.calls}`,
    ].join('\n')
  }
}

// Name plates follow the podium blocks at any aspect ratio.
const podiumXY = new T.Vector3()
function placePodium() {
  if (menu.current !== 'results') return
  ;[...$('podium').children].forEach((plate, i) => {
    if (menuScene.podiumPoint(i, podiumXY)) plate.style.transform = `translate(${Math.round(podiumXY.x * innerWidth)}px, ${Math.round(podiumXY.y * innerHeight)}px) translate(-50%, -100%)`
  })
}

// ------------------------------------------------------------------------------------ frame loop
function frame(now) {
  requestAnimationFrame(frame)
  const realDt = Math.max(0, (now - lastTime) / 1000)
  const dt = Math.min(0.05, realDt) // animation step (smooth even after a hitch)
  lastTime = now
  const time = now / 1000
  // Age existing effects before prediction creates this frame's new shots.
  effects.update(realDt)

  // Fixed-step local prediction (simulation keeps real time on slow frames, up to 15 catch-up ticks).
  acc += Math.min(0.25, realDt)
  let steps = 0
  while (acc >= DT && steps < 15) {
    acc -= DT
    steps++
    if (!playing || !me) continue
    renderPrev.set(me.x, me.y, me.z)
    const cmd = command()
    localEvents(predictor.step(cmd, commandIsLive()))
    outbox.push(cmd)
  }
  if (steps === 15) acc = 0
  room.sendCommands(outbox.splice(0), predictor.pending)

  kick = T.MathUtils.damp(kick, 0, 18, dt)
  kickYaw = T.MathUtils.damp(kickYaw, 0, 14, dt)
  // Critically damped spring, solved exactly so it is equally smooth at any frame rate.
  const fv = flinch.v + FLINCH_RATE * flinch.x, fd = Math.exp(-FLINCH_RATE * dt)
  flinch.x = (flinch.x + fv * dt) * fd
  flinch.v = (flinch.v - FLINCH_RATE * fv * dt) * fd
  landDip = T.MathUtils.damp(landDip, 0, 9, dt)
  smoothOffset.multiplyScalar(Math.exp(-14 * dt))

  if (playing && me) {
    me.yaw = yaw
    const alpha = acc / DT
    renderCur.set(me.x, me.y, me.z)
    const pos = tmpV.lerpVectors(renderPrev, renderCur, alpha).add(smoothOffset)
    eyeHeight = T.MathUtils.damp(eyeHeight, me.height - PLAYER.eye, 16, dt)
    const speed = Math.hypot(me.vx, me.vz)
    if (me.ground && me.hp > 0 && me.slide <= 0) {
      stepDist += speed * dt
      if (stepDist > (me.sprinting ? 2.6 : 2.2)) { stepDist = 0; if (!me.crouched) sound.step(Math.min(1.2, speed / 8)) }
    }
    const dead = me.hp <= 0
    const deadMs = dead ? performance.now() - deathAt : 0
    const deadK = dead ? Math.min(1, deadMs / 600) : 0
    roll = T.MathUtils.damp(roll, (me.slide > 0 ? 0.06 : 0) + (reduced.matches ? 0 : deadK * 0.5), 8, dt)
    const killer = dead && killerId && killerId !== room.id ? state.players.find(p => p.id === killerId) : null
    if (killer && killer.hp > 0 && deadMs > 900) {
      // Spectator camera: chase the killer from behind and above.
      const k = interp.sample(killer.id, renderTime()) || killer
      const target = tmpV2.set(k.x + Math.sin(k.yaw) * 3.4, k.y + 2.6, k.z + Math.cos(k.yaw) * 3.4)
      camera.position.lerp(target, 1 - Math.exp(-5 * dt))
      camera.lookAt(k.x, k.y + 1.3, k.z)
      roll = 0
    } else {
      camera.position.set(pos.x, pos.y + eyeHeight - landDip - deadK * (eyeHeight - 0.35), pos.z)
      // Recoil comes from the predicted (authoritative) state; kick and flinch are camera-only, and flinch only
      // rolls the view, so being hit never moves the crosshair off its target.
      camera.rotation.set(clamp(pitch + (me.recoil || 0) + kick, -1.55, 1.55), yaw + (me.recoilYaw || 0) + kickYaw, roll + flinch.x)
    }
    const zoom = me.aiming ? gunOf(me).adsZoom : 1
    const targetFov = verticalFov(settings.fov) / zoom + (me.sprinting ? 3 : 0) + (me.slide > 0 ? 5 : 0)
    camera.fov = T.MathUtils.damp(camera.fov, targetFov, 14, dt)
    camera.updateProjectionMatrix()
    view.setWeapon(gunId(me))
    const side = me.vx * Math.cos(yaw) - me.vz * Math.sin(yaw)
    const W = gunOf(me)
    view.update(dt, {
      speed, ground: me.ground, sprinting: me.sprinting, aiming: me.aiming, crouched: me.crouched, swap: me.swap, dead,
      lookDX, lookDY, strafe: side, reloadT: me.reload > 0 && W.reload ? 1 - me.reload / W.reload : -1,
    })
    lookDX = lookDY = 0
    crossGap = 6 + currentSpread(me) * 520 + (me.cooldown > 0 ? 3 : 0)
  } else {
    menuScene.playerFov = verticalFov(settings.fov)
    menuScene.update(dt, time)
  }

  const rt = renderTime()
  for (const p of state.players) {
    const model = soldiers.get(p.id)
    if (!model) continue
    const pose = interp.sampleSmoothed(p.id, rt) || p
    model.update(pose, dt, time, camera.position)
    if (pose.connected === false || menu.current === 'results') model.root.visible = false
  }
  for (const m of pickupMeshes) if (m.visible) { m.rotation.y = time * 1.2; m.children[0].position.y = m.children[1].position.y = Math.sin(time * 2.4) * 0.05 }

  renderer.clear()
  renderer.render(scene, camera)
  const armory = menu.current === 'loadout', scoped = !!(playing && me && view.scoped && me.hp > 0)
  if (playing && me && view.lowered < 0.98 && !scoped && !armory) {
    renderer.clearDepth()
    renderer.render(view.scene, view.camera)
  }
  if (armory) menuScene.renderArmory(dt)
  if (!playing) placePodium()

  hud.frame({ now: performance.now(), me, yaw, gap: crossGap, aim: view.aim, playing, scoped })
  uiClock += dt
  if (uiClock > 0.1 && playing) { hudSlow(); uiClock = 0 }

  frames++
  frameTime += realDt
  frameMs = frameMs * 0.9 + realDt * 1000 * 0.1
  if (frameTime > 1) {
    fps = Math.round(frames / frameTime)
    if (settings.quality === 'auto' && playing) {
      if (fps < 50 && pixelRatio > 0.75) { pixelRatio = Math.max(0.75, pixelRatio - 0.15); resize() }
      else if (fps > 58 && pixelRatio < Math.min(devicePixelRatio, 1.5)) { pixelRatio = Math.min(Math.min(devicePixelRatio, 1.5), pixelRatio + 0.05); resize() }
    }
    frames = 0
    frameTime = 0
  }
}

menu.show('main', { focus: false })
menuScene.update(0, 0)
renderer.clear()
renderer.render(scene, camera)
$('engineLoading').hidden = true
document.body.dataset.engine = 'ready'
requestAnimationFrame(frame)
menuScene.prewarmMatch()
menuScene.startIntro()

// Read-only telemetry for reproducible browser validation.
window.blackoutDiagnostics = () => ({
  renderer: { ...renderer.info.render }, memory: { ...renderer.info.memory }, programs: renderer.info.programs?.length, phase: state.phase, room: room.code, isHost: room.isHost, fps, locked,
  effects: { tracers: effects.t.filter(t => t.life > 0).length, emitted: effects.tracerCount, max: effects.maxT },
  conn: room.conn, sid: interp.sid, round: state.round, soldiers: soldiers.size,
  me: me && { x: me.x, y: me.y, z: me.z, hp: me.hp, ammo: me.ammo, reserve: me.reserve, weapon: me.weapon, primary: me.primary, ground: me.ground, aiming: me.aiming, kills: serverMe?.kills, height: me.height, slide: me.slide, protect: me.protect },
  pending: predictor.pending.length, prediction: { ...predictor.stats }, interpolation: { ...interp.stats }, net: { ...room.metrics },
  paused, playing, chatHidden: $('chatInput').hidden, qaControl, inLobbyView,
  players: state.players.map(p => ({ id: p.id, name: p.name, x: p.x, y: p.y, z: p.z, hp: p.hp, kills: p.kills, deaths: p.deaths, connected: p.connected })),
})

// Development-only QA hooks: drive input without pointer lock in headless browsers.
if (import.meta.env.DEV && qs.has('qa')) {
  window.__qa = {
    control(on = true) { qaControl = on; paused = false; if (playing) menu.show(null) },
    look(y, p) { yaw = y; pitch = p },
    key(code, down) { if (down) { keys.add(code); if (code === 'Space') latch.jump = true } else keys.delete(code) },
    fire(on) { fireHeld = on; if (on) latch.fire = true },
    aim(on) { aimHeld = on },
    slot(i) { slot = i },
    reload() { latch.reload = true },
    command(type, data) { room.command(type, data) },
    addBots(n) { for (let i = 0; i < n; i++) room.command('add', { id: 'qa-bot-' + (__qa.botSeq = (__qa.botSeq || 0) + 1), name: 'QA' + __qa.botSeq, bot: true }) },
    removeBots() { for (const p of state.players) if (p.id.startsWith('qa-bot-')) room.command('remove', { id: p.id }) },
    hurt(from, by) { handleEvent({ eventId: 'qa-' + performance.now() + Math.random(), type: 'damage', id: room.id, by, from }) },
    dropLink() { room.dropLinkForTest() },
    roomCode: () => room.code,
    roomId: () => room.id,
    state: () => state,
    me: () => me,
  }
}
