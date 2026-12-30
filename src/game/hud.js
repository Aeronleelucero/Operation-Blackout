// In-match HUD. Element references are cached and every write is compared with the last value, so a
// frame in which nothing changed touches no DOM. Movement uses transforms only (no layout).
import { WEAPONS, gunOf } from './world.js'
import { RESPAWN_SECONDS } from './authority.js'

const $ = id => document.getElementById(id)
export const WEAPON_TAGS = WEAPONS.map(w => w.name.split(' ')[0])

const last = new Map()
const changed = (key, value) => (last.get(key) === value ? false : (last.set(key, value), true))
export const setText = (el, value) => { value = String(value); if (changed(el, value)) el.textContent = value }
const setClass = (el, name, on) => { if (changed(el.id + '.' + name, on)) el.classList.toggle(name, on) }
const setStyle = (el, prop, value) => { if (changed((el.id || el.className) + ':' + prop, value)) el.style[prop] = value }
const setHidden = (el, on) => { if (el.hidden !== on) el.hidden = on }

const el = {}
for (const id of ['timer', 'matchBar', 'modeSub', 'myScore', 'leadScore', 'leadLabel', 'telemetryText', 'pingDot', 'health', 'healthFill', 'armor', 'armorFill', 'vitals',
  'ammo', 'reserve', 'ammoPlate', 'ammoState', 'ammoStateText', 'weaponName', 'fireMode', 'reloadFill', 'slot0', 'slot1', 'slot2', 'slotAmmo0', 'slotName0', 'scope', 'slotAmmo1',
  'death', 'deathVerb', 'deathBy', 'deathHow', 'deathTimer', 'deathFill', 'spectating', 'spawnShield', 'crosshair', 'hitmarker', 'damage', 'dmgDirs', 'notice', 'elim', 'killFeed', 'chatLog', 'hud']) el[id] = $(id)
const ch = ['ch-l', 'ch-r', 'ch-t', 'ch-b'].map(c => el.crosshair.querySelector('.' + c))
// Incoming damage: one marker per shooter. `level` is the drawn opacity and eases toward its target.
const ARC_HOLD = 900
const arcs = [...el.dmgDirs.children].map(node => ({ node, by: null, at: -1e9, x: 0, z: 0, tx: 0, tz: 0, level: 0, pop: 0 }))
const calm = matchMedia('(prefers-reduced-motion: reduce)')
const ease = (from, to, rate, dt) => Math.abs(to - from) < 0.004 ? to : to + (from - to) * Math.exp(-rate * dt)
let hitUntil = 0, damageUntil = 0, noticeUntil = 0, damageLevel = 0, lastFrame = 0

const span = (cls, text) => { const s = document.createElement('span'); s.className = cls; s.textContent = text; return s }

// ------------------------------------------------------------------------------ moments
export function reset() {
  hitUntil = noticeUntil = 0
  clearHurt()
  for (const id of ['killFeed', 'chatLog', 'elim']) el[id].replaceChildren()
  setText(el.notice, '')
  setHidden(el.death, true)
}
export function notice(text, seconds = 2, big = false) {
  setText(el.notice, text)
  el.notice.classList.toggle('big', big)
  noticeUntil = performance.now() + seconds * 1000
}
export const noticeText = () => el.notice.textContent
// kind: 'hit' | 'head' | 'kill'. Three different shapes, not three colours of one shape.
export function hit(kind, ms) { el.hitmarker.setAttribute('class', kind); hitUntil = performance.now() + ms }
// A repeat hit from the same shooter refreshes their marker; a new shooter takes the oldest one.
export function hurt(from, by = null) {
  const now = performance.now()
  damageUntil = now + 160
  if (!from) return
  let a = arcs.find(q => q.by === by && (q.level > 0 || now - q.at < ARC_HOLD))
  if (!a) {
    a = arcs.reduce((x, y) => (y.at < x.at ? y : x))
    Object.assign(a, { by, x: from.x, z: from.z, level: 0 })
  }
  Object.assign(a, { tx: from.x, tz: from.z, at: now, pop: 1 })
}
export function clearHurt() {
  damageUntil = 0
  for (const a of arcs) a.at = -1e9
}
export function elimination(name, head) {
  const row = document.createElement('div')
  row.className = head ? 'hs' : ''
  row.append(span('what', head ? 'Headshot' : 'Eliminated'), span('who', name), span('pts', head ? '+150' : '+100'))
  el.elim.replaceChildren(row)
  clearTimeout(elimination.t)
  elimination.t = setTimeout(() => row.remove(), 1800)
}
export function killFeed(e, selfId) {
  const row = document.createElement('div')
  row.className = e.by === selfId ? 'mine' : e.id === selfId ? 'victim' : ''
  if (e.by) row.append(span('k', e.killer), span('w', (WEAPON_TAGS[e.w] || '') + (e.part === 'head' ? ' HEAD' : '')), span('v', e.name))
  else row.append(span('v', e.name), span('w', 'FELL'))
  el.killFeed.prepend(row)
  while (el.killFeed.children.length > 5) el.killFeed.lastChild.remove()
  setTimeout(() => row.remove(), 6500)
}
export function chat(name, text, system = false) {
  const row = document.createElement('div'), b = document.createElement('b')
  if (system) { row.className = 'sys'; row.textContent = text } else { b.textContent = name; row.append(b, document.createTextNode(' ' + text)) }
  el.chatLog.append(row)
  while (el.chatLog.children.length > 5) el.chatLog.firstChild.remove()
  setTimeout(() => row.remove(), 12000)
}

// ------------------------------------------------------------------------------ every frame
export function frame({ now, me, yaw, gap, aim, playing, scoped }) {
  const dt = Math.min(0.1, Math.max(0, (now - lastFrame) / 1000))
  lastFrame = now
  // Full strength on the frame of the hit, then a short fade instead of a cut.
  setStyle(el.hitmarker, 'opacity', Math.max(0, Math.min(1, 1 - (now - hitUntil) / 110)).toFixed(2))
  const redness = now < damageUntil ? 0.8 : me && me.hp > 0 && me.hp <= 30 ? 0.4 : 0
  damageLevel = ease(damageLevel, redness, redness > damageLevel ? 28 : 5, dt)
  setStyle(el.damage, 'opacity', damageLevel.toFixed(2))
  if (noticeUntil && now > noticeUntil) { noticeUntil = 0; setText(el.notice, '') }
  setHidden(el.scope, !scoped)
  if (!playing || !me) return
  setStyle(el.crosshair, 'opacity', me.hp <= 0 ? '0' : Math.max(0, 1 - aim * 1.6).toFixed(2))
  const g = Math.round(gap)
  if (changed('gap', g)) {
    ch[0].style.transform = `translateX(${-g - 9}px)`; ch[1].style.transform = `translateX(${g}px)`
    ch[2].style.transform = `translateY(${-g - 9}px)`; ch[3].style.transform = `translateY(${g}px)`
  }
  // Markers keep pointing at where the shot came from while the player turns.
  arcs.forEach((a, i) => {
    const target = now - a.at < ARC_HOLD ? 1 : 0
    a.level = ease(a.level, target, target ? 30 : 5, dt)
    if (changed('arc' + i, a.level.toFixed(2))) a.node.style.opacity = a.level.toFixed(2)
    if (a.level === 0) return
    a.x = ease(a.x, a.tx, 12, dt); a.z = ease(a.z, a.tz, 12, dt)
    a.pop = ease(a.pop, 0, 11, dt)
    const deg = (-(Math.atan2(a.x - me.x, a.z - me.z) - yaw + Math.PI) * 57.2958).toFixed(1)
    const transform = `rotate(${deg}deg) scale(${(1 + (calm.matches ? 0 : a.pop * 0.14)).toFixed(3)})`
    if (changed('arcmove' + i, transform)) a.node.style.transform = transform
  })

  const hp = Math.max(0, Math.ceil(me.hp)), armor = Math.max(0, Math.ceil(me.armor))
  setText(el.health, hp)
  setStyle(el.healthFill, 'transform', `scaleX(${hp / 100})`)
  setText(el.armor, armor)
  setStyle(el.armorFill, 'transform', `scaleX(${armor / 50})`)
  setClass(el.hud, 'failing', hp > 0 && hp <= 30)

  const W = gunOf(me), ammo = me.ammo[me.weapon], reserve = me.reserve[me.weapon]
  const reloading = me.reload > 0 && W.reload > 0
  const low = !W.melee && !reloading && ammo <= Math.ceil(W.mag * 0.2)
  setText(el.ammo, W.melee ? 'KX-3' : ammo)
  setText(el.reserve, W.melee ? '' : reserve)
  setClass(el.ammoPlate, 'melee', !!W.melee)
  setClass(el.ammoPlate, 'low', low)
  setClass(el.ammoPlate, 'reloading', reloading)
  setText(el.ammoStateText, reloading ? 'Reloading' : !low ? '' : ammo + reserve === 0 ? 'No ammo' : reserve === 0 ? 'Last rounds' : ammo === 0 ? 'Empty' : 'Low ammo, press R')
  setStyle(el.reloadFill, 'transform', `scaleX(${reloading ? (1 - me.reload / W.reload).toFixed(3) : 0})`)
  setText(el.slotName0, gunOf(me, 0).name.split(' ')[0])
  setText(el.weaponName, W.name)
  setText(el.fireMode, W.melee ? 'Melee' : (W.auto ? 'Auto ' : W.scope ? 'Bolt ' : W.pellets ? 'Pump ' : 'Semi ') + W.caliber)
  for (let i = 0; i < 3; i++) setClass(el['slot' + i], 'active', me.weapon === i)
  for (let i = 0; i < 2; i++) setText(el['slotAmmo' + i], me.ammo[i] + me.reserve[i] === 0 ? 'Empty' : me.ammo[i])
}

// ------------------------------------------------------------------------------ ten times a second
export function slow({ state, me, serverMe, killer, leader, selfId, telemetry, ping }) {
  const s = Math.ceil(state.timer || 0)
  setText(el.timer, String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'))
  setClass(el.matchBar, 'low', s <= 30 && state.phase === 'playing')
  setText(el.modeSub, 'First to ' + (state.limit || 30))
  if (serverMe) {
    setText(el.myScore, serverMe.kills)
    setText(el.leadScore, leader?.kills ?? 0)
    setText(el.leadLabel, leader && leader.id !== selfId && leader.kills > 0 ? leader.name : 'Leader')
    setClass(el.matchBar, 'leading', leader?.id === selfId && leader.kills > 0)
  }
  setText(el.telemetryText, telemetry)
  if (changed('ping', ping > 150 ? 'bad' : ping > 80 ? 'mid' : '')) el.pingDot.className = last.get('ping')
  if (!me) return
  setHidden(el.spawnShield, !(me.protect > 0 && me.hp > 0 && state.phase === 'playing'))
  const dead = me.hp <= 0
  setHidden(el.death, !dead)
  if (!dead) return
  const left = Math.max(0, serverMe?.respawn ?? 0)
  setText(el.deathVerb, killer.id ? 'Eliminated by' : 'You fell in')
  setText(el.deathBy, killer.name || '')
  setText(el.deathHow, killer.id ? (WEAPONS[killer.weapon]?.name || '') + (killer.part === 'head' ? ', headshot' : '') : '')
  setText(el.deathTimer, 'Respawn in ' + Math.max(1, Math.ceil(left)))
  setStyle(el.deathFill, 'transform', `scaleX(${Math.min(1, 1 - left / RESPAWN_SECONDS).toFixed(2)})`)
  const k = killer.id && state.players.find(p => p.id === killer.id)
  setText(el.spectating, k && k.hp > 0 ? 'Watching ' + k.name : '')
}

// ------------------------------------------------------------------------------ score tables
export function scoreRows(element, players, { selfId, hostIsSelf }) {
  const key = players.map(p => [p.id, p.name, p.kills, p.deaths, p.score, p.ping, p.connected].join()).join('|') + selfId
  if (!changed(element, key)) return
  element.replaceChildren(...players.map((p, i) => {
    const row = document.createElement('div')
    row.className = 'score-row' + (p.id === selfId ? ' self' : '') + (p.hp <= 0 ? ' down' : '')
    const ping = p.bot ? 'Bot' : p.connected === false ? 'Lost' : p.id === selfId && hostIsSelf ? 'Host' : String(p.ping || 0)
    row.append(...[i + 1, p.name, p.kills, p.deaths, p.score, ping].map(t => span('', String(t))))
    return row
  }))
}
