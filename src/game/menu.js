// Menu screens: which one is showing, keyboard navigation, and the join / lobby / loadout /
// settings controls. Knows nothing about networking or simulation; main.js wires the callbacks.
import { WEAPONS, PRIMARIES } from './world.js'

const $ = id => document.getElementById(id)
const store = (key, value) => { try { localStorage.setItem(key, value) } catch {} }
export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

const BINDINGS = [
  ['Move', 'W', 'A', 'S', 'D'], ['Sprint', 'Shift'], ['Jump', 'Space'], ['Crouch, slide while sprinting', 'Ctrl', 'C'],
  ['Fire', 'Left mouse'], ['Aim', 'Right mouse'], ['Reload', 'R'], ['Pick weapon', '1', '2', '3', 'Wheel'],
  ['Swap rifle and sidearm', 'Q'], ['Scoreboard (hold)', 'Tab'], ['Chat', 'Enter'], ['Pause', 'Esc'], ['Network stats', 'F3'],
]

// What went wrong, and what to do about it. Reasons come from network.js.
export function explain(reason = '') {
  const r = reason.toLowerCase()
  if (r.includes('not found')) return ['No room with that code', 'Check it with your host. The room closes when the host leaves.']
  if (r.includes('full')) return ['That room is full', 'All 12 slots are taken. Try again when someone leaves.']
  if (r.includes('six-character')) return ['The code is not complete', 'Room codes have six characters.']
  if (r.includes('lost connection')) return ['Connection lost', 'The link to the host dropped and did not come back. Your code is still filled in, so you can rejoin.']
  if (r.includes('host closed')) return ['The host closed the room', 'Ask for a new code, or host a room yourself.']
  if (r.includes('timed out')) return ['The host did not answer', 'Check the code. If it is right, one of you may be on a network that blocks direct connections.']
  if (r.includes('version')) return ['Your game is out of date', 'Reload the page to get the version the host is running.']
  return ['Could not connect', reason]
}

export class Menu {
  constructor({ sound, settings, onShot, onScreen, onWeapon, onIntroSkip }) {
    Object.assign(this, { sound, settings, onShot, onScreen, onWeapon, onIntroSkip })
    this.current = null
    this.back = 'main'       // where Settings returns to
    this.focusMemory = {}
    this.lastInput = 'mouse'
    this.screens = Object.fromEntries([...document.querySelectorAll('.screen')].map(s => [s.dataset.screen, s]))
    this.main()
    this.code()
    this.loadout()
    this.settingsScreen()
    document.addEventListener('keydown', e => this.key(e), true)
    document.addEventListener('pointerdown', () => { this.lastInput = 'mouse'; this.onIntroSkip() }, true)
    for (const b of document.querySelectorAll('[data-back]')) b.onclick = () => this.goBack()
    // One listener gives every control its switch sound.
    document.addEventListener('click', e => { const b = e.target.closest('button'); if (b && this.current && !b.matches('[data-back]')) this.sound.switchThrow() }, true)
  }

  // ------------------------------------------------------------------------------ screens
  // Screens swap in the same frame as the input; the short CSS entrance never blocks anything.
  show(name, { focus = true } = {}) {
    const prev = this.current
    if (prev && prev !== name) this.focusMemory[prev] = document.activeElement?.closest('.screen') ? document.activeElement : null
    this.current = name
    for (const [key, s] of Object.entries(this.screens)) s.hidden = key !== name
    $('menu').hidden = !['main', 'solo', 'join', 'lobby', 'loadout'].includes(name)
    document.body.dataset.ui = name || 'match'
    this.onScreen(name)
    if (!name) { document.activeElement?.blur?.(); return }
    if (focus && prev !== name) {
      const s = this.screens[name], memory = this.focusMemory[name]
      const target = name !== 'pause' && memory && !memory.hidden && s.contains(memory) ? memory : s.querySelector('[data-autofocus]:not([hidden])')
      if (target) target.focus({ preventScroll: true })
      else document.activeElement?.blur?.()
    }
    this.aim()
  }
  aim() {
    const f = document.activeElement?.closest?.('[data-shot]')
    this.onShot(this.current === 'main' ? f?.dataset.shot || this.mainShot || 'idle' : { solo: 'solo', join: 'join', lobby: 'host', loadout: 'loadout', settings: 'settings', results: 'podium' }[this.current])
  }
  openSettings(from) { this.back = from; this.show('settings') }
  goBack() {
    this.sound.switchBack()
    if (this.current === 'settings' || this.current === 'loadout') this.show(this.back)
    else if (['solo', 'join'].includes(this.current)) { this.fault(null); this.show('main') }
  }

  // ------------------------------------------------------------------------------ keyboard
  focusables() {
    const list = [...this.screens[this.current].querySelectorAll('button, input')]
    if (!$('menu').hidden) list.push($('name'))
    return list.filter(b => !b.disabled && b.offsetParent !== null && b.tabIndex >= 0)
  }
  key(e) {
    if (!this.current) return
    this.lastInput = 'key'
    this.onIntroSkip()
    if (e.ctrlKey || e.metaKey || e.altKey) return
    const t = e.target, inText = t === $('name') || t === $('roomCode')
    if (e.code === 'Escape') {
      e.preventDefault()
      if (t === $('name')) { t.blur(); return }
      this.goBack()
      return
    }
    if (t === $('name') && e.code === 'Enter') { t.blur(); return }
    if (e.code === 'ArrowDown' || e.code === 'ArrowUp') {
      e.preventDefault()
      const list = this.focusables(), i = list.indexOf(document.activeElement), step = e.code === 'ArrowDown' ? 1 : -1
      if (list.length) list[i < 0 ? (step > 0 ? 0 : list.length - 1) : (i + step + list.length) % list.length].focus({ preventScroll: true })
    } else if ((e.code === 'ArrowLeft' || e.code === 'ArrowRight') && !inText) {
      const group = t.closest?.('[role=tablist], [role=radiogroup]'), step = e.code === 'ArrowRight' ? 1 : -1
      if (group) {
        e.preventDefault()
        const items = [...group.children], next = items[(items.indexOf(t) + step + items.length) % items.length]
        next.focus({ preventScroll: true })
        next.click()
      } else if (t.closest?.('.row, .lobby-foot, .results-actions')) {
        const items = [...t.parentElement.querySelectorAll('button')].filter(b => b.offsetParent)
        items[(items.indexOf(t) + step + items.length) % items.length].focus({ preventScroll: true })
      }
    }
  }

  // ------------------------------------------------------------------------------ main menu
  main() {
    for (const nav of document.querySelectorAll('.breakers')) {
      for (const b of nav.children) {
        b.addEventListener('pointermove', () => { if (document.activeElement !== b) b.focus({ preventScroll: true }) })
        b.addEventListener('focus', () => {
          this.sound.switchTick()
          if (nav.id === 'levels') $('levelHint').textContent = b.dataset.hint
          else if (b.dataset.shot) { this.mainShot = b.dataset.shot; $('menuHint').textContent = b.dataset.hint; this.aim() }
        })
      }
    }
    // The last level played is the one focused, so replaying is Enter, Enter.
    const levels = [...$('levels').children], mark = level => levels.forEach(b => b.toggleAttribute('data-autofocus', b.value === level))
    mark(levels.some(b => b.value === this.settings.botLevel) ? this.settings.botLevel : 'medium')
    for (const b of levels) b.onclick = () => { this.settings.botLevel = b.value; store('ob-bots', b.value); mark(b.value); this.onSolo?.(b.value) }
    $('practiceBtn').onclick = () => this.show('solo')
    $('navJoin').onclick = () => this.show('join')
    $('navLoadout').onclick = () => this.openLoadout('main')
    $('lobbyLoadout').onclick = () => this.openLoadout('lobby')
    $('pauseLoadout').onclick = () => this.openLoadout('pause')
    $('navSettings').onclick = () => this.openSettings('main')
    $('pauseSettings').onclick = () => this.openSettings('pause')
    $('name').onchange = e => store('ob-name', e.target.value)
  }
  // Power sequence: title panels are wired to the same four banks as the arena.
  power(lit, sounding) {
    const panels = document.querySelectorAll('#title i')
    panels.forEach((p, i) => p.classList.toggle('off', i >= lit))
    if (sounding && lit < 4 + 1) this.sound.relay()
  }

  // ------------------------------------------------------------------------------ room code
  // Six boxes drawn over one real input: paste, autofill, IME and screen readers all behave, and the
  // caret box is always a one-character selection, so typing replaces in place and moves on.
  code() {
    const input = $('roomCode'), cells = [...document.querySelectorAll('.code .cells b')]
    const draw = () => {
      const at = document.activeElement === input ? Math.min(input.selectionStart, 5) : -1
      cells.forEach((c, i) => { c.textContent = input.value[i] || ''; c.className = i === at ? 'at' : '' })
    }
    const put = i => {
      i = Math.max(0, Math.min(i, input.value.length))
      input.setSelectionRange(i, Math.min(i + 1, input.value.length))
      draw()
    }
    input.addEventListener('input', () => {
      const raw = input.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6)
      const at = input.selectionStart
      if (raw !== input.value) input.value = raw
      this.fault(null)
      this.sound.switchTick()
      put(at)
    })
    // maxlength would cut "ROOM: abc-123" before it can be cleaned up.
    input.addEventListener('paste', e => {
      e.preventDefault()
      const text = (e.clipboardData?.getData('text') || '').toUpperCase()
      const word = text.match(/(?:^|[^A-Z0-9])([A-Z2-9]{6})(?![A-Z0-9])/)?.[1]
      input.value = (word || text.replace(/[^A-Z0-9]/g, '')).slice(0, 6)
      this.fault(null)
      put(input.value.length)
    })
    input.addEventListener('keydown', e => {
      const at = input.selectionStart
      if (e.key === 'ArrowLeft') { e.preventDefault(); put(at - 1) }
      if (e.key === 'ArrowRight') { e.preventDefault(); put(at + 1) }
      if (e.key === 'Backspace' && !e.ctrlKey && at > 0 && input.selectionEnd - at <= 1) {
        e.preventDefault()
        // On an empty box, clear the one before it; on a filled box, clear that box.
        const cut = at < input.value.length ? at : at - 1
        input.value = input.value.slice(0, cut) + input.value.slice(cut + 1)
        this.fault(null)
        put(cut)
      }
    })
    input.addEventListener('pointerdown', e => {
      e.preventDefault()
      input.focus({ preventScroll: true })
      const r = input.getBoundingClientRect()
      put(Math.floor(((e.clientX - r.left) / r.width) * 6))
    })
    input.addEventListener('focus', () => put(input.value.length))
    input.addEventListener('blur', draw)
    this.setCode = v => { input.value = v; draw() }
  }
  fault(reason) {
    const box = $('joinError')
    box.hidden = !reason
    $('roomCode').toggleAttribute('aria-invalid', !!reason)
    if (!reason) return
    const [title, help] = explain(reason)
    box.querySelector('strong').textContent = title
    box.querySelector('span').textContent = help
  }
  busy(on) { $('joinBtn').disabled = on; $('joinBtn').textContent = on ? 'CONNECTING…' : 'JOIN' }

  // ------------------------------------------------------------------------------ lobby
  lobby({ code, players, selfId, hostId, isHost, ready, canStart, live, connecting }) {
    const guests = players.filter(p => p.id !== hostId), up = guests.filter(p => ready.has(p.id)).length, mine = ready.has(selfId)
    const key = JSON.stringify([code, players.map(p => [p.id, p.name, p.connected]), selfId, hostId, isHost, [...ready], canStart, live, connecting])
    if (key === this.lobbyKey) return
    this.lobbyKey = key
    $('codeDisplay').textContent = code
    $('roster').replaceChildren(...Array.from({ length: 12 }, (_, i) => {
      const p = players[i], li = document.createElement('li'), n = document.createElement('i'), name = document.createElement('b'), tag = document.createElement('span')
      n.textContent = String(i + 1).padStart(2, '0')
      name.textContent = p ? p.name + (p.id === selfId ? ' (you)' : '') : 'Open'
      const lost = p?.connected === false, isReady = p && ready.has(p.id)
      tag.textContent = !p ? '' : lost ? 'Reconnecting' : p.id === hostId ? 'Host' : isReady ? 'Ready' : 'Not ready'
      li.className = !p ? 'open' : (p.id === selfId ? 'self ' : '') + (p.id === hostId ? 'host' : isReady ? 'ready' : '')
      li.append(n, name, tag)
      return li
    }))
    const lostFocus = document.activeElement === $('startBtn') || document.activeElement === $('readyBtn') || document.activeElement === document.body
    $('startBtn').hidden = !canStart
    $('startBtn').disabled = connecting
    $('readyBtn').hidden = isHost || live || connecting
    $('readyBtn').textContent = mine ? 'CANCEL READY' : 'READY UP'
    $('readyBtn').setAttribute('aria-pressed', mine)
    $('lobbyHint').textContent = connecting ? 'Opening the room…' : live ? 'A match is running. You will drop in now.'
      : isHost ? (guests.length ? up + ' of ' + guests.length + ' ready. You can start at any time.' : 'Share the code. You can also start alone.') : 'Waiting for the host to start the match.'
    if (this.current === 'lobby' && lostFocus) (isHost ? $('startBtn') : $('readyBtn')).focus({ preventScroll: true })
  }

  // ------------------------------------------------------------------------------ loadout
  // Focusing a gun shows it; pressing it equips it.
  loadout() {
    const stats = $('weaponStats'), best = key => Math.max(...WEAPONS.map(key)), total = (W, part) => W.damage[part] * (W.pellets || 1)
    const buttons = new Map()
    let shown = -1
    const inspect = id => {
      if (id === shown) return
      shown = id
      const W = WEAPONS[id], per = W.pellets ? W.pellets + ' × ' : ''
      const bar = (label, part) => [label, per + W.damage[part], Math.min(1, total(W, part) / 150)]
      const rows = [
        bar('Damage, head', 'head'), bar('Damage, body', 'body'), bar('Damage, legs', 'legs'),
        ['Fire rate', Math.round(60 / W.interval) + (W.melee ? ' swings/min' : ' rounds/min'), (1 / W.interval) / best(w => 1 / w.interval)],
        ...(W.melee ? [] : [
          ['Magazine', W.mag], ['Reserve', W.reserve], ['Reload', W.reload + (W.shells ? ' s per shell' : ' s')],
          ['Trigger', W.auto ? 'Automatic' : W.scope ? 'Bolt action' : W.pellets ? 'Pump action' : 'Semi-automatic'], ['Aim zoom', W.adsZoom + '×' + (W.scope ? ' scope' : '')],
        ]),
        ['Range', W.falloff ? 'Best under ' + W.falloff[0] + ' m' : W.range + ' m'],
      ]
      const title = document.createElement('h3'), dl = document.createElement('dl')
      title.textContent = W.name
      for (const [k, v, share] of rows) {
        const d = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd')
        dt.textContent = k; dd.textContent = v
        d.append(dt, dd)
        if (share !== undefined) { const i = document.createElement('i'); i.style.setProperty('--v', share); d.append(i); d.className = 'barred' }
        dl.append(d)
      }
      stats.replaceChildren(title, dl)
      this.onWeapon(id)
    }
    const paint = () => { for (const [id, b] of buttons) if (PRIMARIES.includes(id)) {
      const on = id === this.settings.primary
      b.setAttribute('aria-checked', on); b.toggleAttribute('data-autofocus', on); b.lastElementChild.textContent = on ? 'Equipped' : b.dataset.kind
    } }
    const row = (id, equip) => {
      const [tag, ...kind] = WEAPONS[id].name.split(' '), b = document.createElement('button'), name = document.createElement('span'), small = document.createElement('small')
      name.textContent = tag; small.textContent = b.dataset.kind = kind.join(' ').toLowerCase()
      b.append(name, small)
      if (equip) b.setAttribute('role', 'radio')
      b.onclick = () => {
        inspect(id)
        if (!equip || id === this.settings.primary) return
        this.settings.primary = id
        store('ob-primary', id)
        paint()
        this.onEquip?.(id)
      }
      b.addEventListener('focus', () => { this.sound.switchTick(); inspect(id) })
      b.addEventListener('pointermove', () => { if (document.activeElement !== b) b.focus({ preventScroll: true }) })
      buttons.set(id, b)
      return b
    }
    $('primaries').replaceChildren(...PRIMARIES.map(id => row(id, true)))
    $('carried').replaceChildren(row(1), row(2))
    paint()
    inspect(this.settings.primary)
    this.showEquipped = () => inspect(this.settings.primary)
  }
  openLoadout(from) {
    this.back = from
    $('menu').dataset.from = from
    $('loadoutNote').textContent = from === 'pause' ? 'A new gun arrives with your next respawn.' : 'Pick one gun for your next match.'
    this.showEquipped()
    this.focusMemory.loadout = null
    this.show('loadout')
  }

  // ------------------------------------------------------------------------------ settings
  settingsScreen() {
    const { settings } = this
    const tabs = [...document.querySelectorAll('.tabs [role=tab]')]
    const select = tab => {
      for (const t of tabs) {
        const on = t === tab
        t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1
        $(t.getAttribute('aria-controls')).hidden = !on
      }
      $('settings').dataset.tab = tab.id.slice(4)
    }
    for (const t of tabs) t.onclick = () => select(t)
    select(tabs[0])

    const slider = (id, out, show, apply) => {
      const input = $(id)
      const paint = () => { input.style.setProperty('--v', (input.value - input.min) / (input.max - input.min)); $(out).textContent = show(Number(input.value)) }
      input.oninput = () => { apply(Number(input.value)); paint() }
      return paint
    }
    const paintSens = slider('sensitivity', 'sensValue', v => v.toFixed(1) + '×', v => { settings.sensitivity = v; store('ob-sensitivity', v) })
    const paintFov = slider('fov', 'fovValue', v => ($('fovLive').textContent = v + '°'), v => { settings.fov = v; store('ob-fov', v) })
    $('sensitivity').value = settings.sensitivity; paintSens()
    $('fov').value = settings.fov; paintFov()

    const quality = [...$('quality').children]
    const paintQuality = () => quality.forEach(b => { const on = b.value === settings.quality; b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1 })
    quality.forEach(b => { b.onclick = () => { if (b.value === settings.quality) return; settings.quality = b.value; paintQuality(); this.onQuality?.(); store('ob-quality', b.value) } })
    if (!quality.some(b => b.value === settings.quality)) settings.quality = 'auto'
    paintQuality()

    const paintSound = () => { $('sound').setAttribute('aria-checked', settings.sound); $('sound').lastElementChild.textContent = settings.sound ? 'On' : 'Off' }
    $('sound').onclick = () => {
      settings.sound = this.sound.enabled = !settings.sound
      paintSound()
      store('ob-sound', settings.sound ? 'on' : 'off')
      this.sound.switchThrow() // audible only when it was just turned on
    }
    this.sound.enabled = settings.sound
    paintSound()

    $('bindings').replaceChildren(...BINDINGS.map(([what, ...keys]) => {
      const row = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd')
      dt.textContent = what
      dd.append(...keys.map(k => { const kbd = document.createElement('kbd'); kbd.textContent = k; return kbd }))
      row.append(dt, dd)
      return row
    }))
  }
}
