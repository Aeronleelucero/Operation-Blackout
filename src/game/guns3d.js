// The alternative primaries: FAMAS, AK-47, M870 shotgun, M24 sniper. Same local frame as the rifle in
// weapons3d.js: origin at the trigger, -Z toward the muzzle, +Y up, +X right. All of them share the
// rifle's grip position, so one right-hand pose fits every gun.
import * as T from 'three'
import { Kit, muzzleFlash, buildRifle, buildPistol, buildKnife } from './weapons3d.js'

const V = (x, y, z) => new T.Vector3(x, y, z)

function gripAndTrigger(k, M, grip) {
  k.box(M.metalDark, 0, -0.075, 0.024, 0.012, 0.007, 0.07)
  k.box(M.metalDark, 0, -0.056, -0.01, 0.012, 0.038, 0.007)
  k.box(M.edge, 0, -0.05, 0.016, 0.005, 0.026, 0.006, 0.35)
  k.profile(grip, s => {
    s.moveTo(-0.046, -0.03); s.lineTo(-0.09, -0.03)
    s.quadraticCurveTo(-0.128, -0.095, -0.126, -0.16); s.lineTo(-0.11, -0.172); s.lineTo(-0.078, -0.166)
    s.quadraticCurveTo(-0.068, -0.12, -0.048, -0.07); s.closePath()
  }, 0.032, 0.006)
}
// Moving part with its own origin.
function part(root, fill, x = 0, y = 0, z = 0) {
  const k = new Kit()
  fill(k)
  const g = k.build()
  g.position.set(x, y, z)
  root.add(g)
  return g
}
function finish(root, k, { muzzle, flashSize = 1, ...rest }) {
  k.build(root)
  const flash = muzzleFlash(flashSize)
  flash.position.copy(muzzle)
  root.add(flash)
  return { root, flash, muzzle, port: V(0.03, 0.03, 0), magHome: rest.magazine ? rest.magazine.position.clone() : V(0, 0, 0), ...rest }
}

// ------------------------------------------------------------------------------ AK-47
export function buildAK(M) {
  const root = new T.Group(), k = new Kit(), AXIS = 0.024
  // Stamped receiver, rivets, ribbed dust cover.
  k.profile(M.metal, [[0.115, -0.03], [0.115, 0.03], [-0.17, 0.034], [-0.17, -0.034]], 0.046, 0.002)
  k.profile(M.metalDark, [[0.112, 0.03], [0.104, 0.05], [0.09, 0.057], [-0.115, 0.057], [-0.125, 0.034]], 0.042, 0.006)
  for (let i = 0; i < 5; i++) k.box(M.metal, 0, 0.056, 0.075 - i * 0.034, 0.034, 0.005, 0.007)
  for (const s of [-1, 1]) for (const [y, z] of [[-0.016, 0.095], [-0.018, -0.145], [0.012, -0.15], [-0.02, 0.05]]) k.cylX(M.edge, s * 0.0235, y, z, 0.0035, 0.003, 8)
  k.box(M.black, 0.0235, 0.022, -0.045, 0.003, 0.018, 0.08)            // ejection port
  k.box(M.edge, 0.026, 0.0, 0.0, 0.003, 0.009, 0.13, 0.1)              // long safety lever
  // Rear sight block with leaf and notch.
  k.box(M.metalDark, 0, 0.05, -0.155, 0.036, 0.034, 0.05)
  k.box(M.metalDark, 0, 0.069, -0.17, 0.018, 0.006, 0.07, -0.06)
  for (const s of [-1, 1]) k.box(M.black, s * 0.0065, 0.08, -0.14, 0.007, 0.016, 0.006)
  // Wooden handguard above and below, with vent slots.
  k.profile(M.wood, [[-0.18, -0.03], [-0.18, 0.02], [-0.37, 0.02], [-0.37, -0.014], [-0.33, -0.03]], 0.05, 0.006)
  k.profile(M.wood, [[-0.185, 0.034], [-0.185, 0.066], [-0.35, 0.064], [-0.35, 0.034]], 0.036, 0.008)
  for (let i = 0; i < 2; i++) for (const s of [-1, 1]) k.box(M.black, s * 0.0255, 0.027, -0.24 - i * 0.07, 0.003, 0.007, 0.045)
  k.box(M.metalDark, 0, 0.02, -0.378, 0.05, 0.072, 0.012)
  // Barrel, gas tube and block, hooded front post, slant brake, cleaning rod.
  k.cylZ(M.steel, 0, AXIS, -0.48, 0.0092, 0.26, 14)
  k.cylZ(M.metalDark, 0, 0.05, -0.4, 0.0105, 0.1, 12)
  k.box(M.metalDark, 0, 0.038, -0.455, 0.022, 0.044, 0.03, 0.3)
  k.box(M.metalDark, 0, 0.044, -0.565, 0.018, 0.05, 0.026)
  k.box(M.black, 0, 0.074, -0.565, 0.0035, 0.024, 0.0035)
  k.box(M.dot, 0, 0.0868, -0.563, 0.0034, 0.0034, 0.003)
  for (const s of [-1, 1]) k.box(M.metalDark, s * 0.011, 0.078, -0.565, 0.0035, 0.026, 0.014)
  k.cylZ(M.steel, 0, AXIS, -0.625, 0.0128, 0.05, 14)
  k.box(M.black, 0.004, AXIS + 0.009, -0.642, 0.016, 0.009, 0.018, 0.4)
  k.cylZ(M.edge, 0, 0.004, -0.47, 0.003, 0.2, 8)
  // Wooden stock and steel butt plate.
  k.profile(M.wood, [[0.11, 0.022], [0.17, 0.02], [0.365, 0.004], [0.365, -0.115], [0.35, -0.12], [0.18, -0.04], [0.11, -0.026]], 0.038, 0.007)
  k.rbox(M.metalDark, 0, -0.055, 0.369, 0.04, 0.128, 0.008, 0.003)
  gripAndTrigger(k, M, M.woodDark)
  const magazine = part(root, m => {
    m.profile(M.metal, s => {
      s.moveTo(0.05, 0.012); s.lineTo(0.118, 0.012)
      s.quadraticCurveTo(0.128, -0.08, 0.176, -0.17); s.lineTo(0.118, -0.202)
      s.quadraticCurveTo(0.066, -0.1, 0.05, 0.012); s.closePath()
    }, 0.026, 0.0025)
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) m.box(M.metalDark, s * 0.0135, -0.075 - i * 0.034, -0.098 - i * 0.017, 0.002, 0.006, 0.05, -0.36 - i * 0.05)
    m.rbox(M.metalDark, 0, -0.19, -0.147, 0.03, 0.008, 0.068, 0.003, -0.5)
  }, 0, -0.03, 0)
  const chargingHandle = part(root, c => { c.cylX(M.edge, 0.036, 0.024, -0.075, 0.005, 0.03, 10); c.box(M.steel, 0.024, 0.024, -0.06, 0.006, 0.014, 0.06) })
  return finish(root, k, { magazine, chargingHandle, muzzle: V(0, AXIS, -0.655), flashSize: 1.15, sight: V(0, 0.088, -0.14) })
}

// ------------------------------------------------------------------------------ FAMAS
export function buildFamas(M) {
  const root = new T.Group(), k = new Kit(), AXIS = 0.03
  // One-piece polymer body: action and magazine sit behind the grip.
  k.profile(M.polymer, [[0.36, 0.05], [0.33, 0.062], [0.1, 0.062], [-0.19, 0.056], [-0.2, 0.004], [-0.08, -0.022], [0.1, -0.034], [0.21, -0.05], [0.33, -0.095], [0.36, -0.09]], 0.05, 0.005)
  k.rbox(M.rubber, 0, -0.022, 0.366, 0.05, 0.15, 0.016, 0.005)
  k.rbox(M.black, 0, 0.066, 0.24, 0.04, 0.014, 0.16, 0.005)            // cheek rest
  k.box(M.black, 0.0265, 0.03, 0.17, 0.003, 0.026, 0.075)              // ejection port
  // The tall carry handle that gives it its outline.
  for (const s of [-1, 1]) k.profile(M.polymer, [[0.13, 0.058], [0.1, 0.112], [0.08, 0.122], [-0.155, 0.122], [-0.18, 0.112], [-0.2, 0.05], [-0.17, 0.05], [-0.15, 0.1], [0.07, 0.1], [0.095, 0.058]], 0.008, 0.002, s * 0.015)
  k.box(M.polymer, 0, 0.11, 0.075, 0.03, 0.018, 0.02)
  k.box(M.polymer, 0, 0.11, -0.16, 0.03, 0.018, 0.02)
  // Sights on top of the handle.
  for (const s of [-1, 1]) k.box(M.black, s * 0.007, 0.13, 0.06, 0.007, 0.018, 0.006)
  k.box(M.black, 0, 0.127, -0.15, 0.0035, 0.018, 0.0035)
  k.box(M.dot, 0, 0.137, -0.148, 0.0022, 0.0022, 0.003)
  for (const s of [-1, 1]) k.box(M.metalDark, s * 0.012, 0.13, -0.15, 0.003, 0.022, 0.012)
  // Handguard, folded bipod legs, barrel and flash hider.
  k.profile(M.black, [[-0.19, 0.05], [-0.31, 0.046], [-0.325, 0.036], [-0.325, 0.012], [-0.19, -0.004]], 0.044, 0.005)
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) k.box(M.polymer, s * 0.0225, 0.026, -0.215 - i * 0.026, 0.003, 0.026, 0.008, 0.25)
  for (const s of [-1, 1]) { k.cylZ(M.metalDark, s * 0.029, 0.052, -0.14, 0.0055, 0.24, 8); k.box(M.edge, s * 0.029, 0.052, -0.265, 0.012, 0.014, 0.014) }
  k.cylZ(M.steel, 0, AXIS, -0.4, 0.0095, 0.17, 14)
  k.cylZ(M.edge, 0, AXIS, -0.37, 0.0125, 0.012, 14)
  k.cylZ(M.steel, 0, AXIS, -0.495, 0.0125, 0.05, 14)
  for (let i = 0; i < 4; i++) k.box(M.black, 0, AXIS, -0.482 - i * 0.009, 0.026, 0.006, 0.004)
  gripAndTrigger(k, M, M.polymer)
  const magazine = part(root, m => {
    m.rbox(M.metalDark, 0, -0.07, 0, 0.025, 0.17, 0.062, 0.003, 0.06)
    for (let i = 0; i < 3; i++) for (const s of [-1, 1]) m.box(M.edge, s * 0.013, -0.075, -0.018 + i * 0.018, 0.002, 0.1, 0.004, 0.06)
    m.rbox(M.black, 0, -0.156, -0.006, 0.03, 0.009, 0.07, 0.003, 0.06)
  }, 0, -0.03, 0.178)
  const chargingHandle = part(root, c => c.rbox(M.edge, 0, 0.078, -0.06, 0.016, 0.018, 0.022, 0.003))
  return finish(root, k, { magazine, chargingHandle, muzzle: V(0, AXIS, -0.525), port: V(0.03, 0.03, 0.17), sight: V(0, 0.138, 0.06) })
}

// ------------------------------------------------------------------------------ M870
export function buildShotgun(M) {
  const root = new T.Group(), k = new Kit(), AXIS = 0.036
  k.profile(M.metal, [[0.115, 0.03], [0.09, 0.054], [-0.13, 0.054], [-0.13, -0.026], [0.09, -0.034], [0.115, -0.02]], 0.044, 0.004)
  k.box(M.black, 0.0225, 0.026, -0.03, 0.003, 0.024, 0.08)             // ejection port
  k.box(M.edge, 0.021, 0.026, -0.03, 0.003, 0.017, 0.07)               // bolt
  k.box(M.black, 0, -0.031, -0.05, 0.026, 0.006, 0.1)                  // loading port
  k.cylX(M.edge, 0, -0.045, 0.045, 0.004, 0.026, 10)
  // Barrel over the magazine tube, clamp, cap.
  k.cylZ(M.steel, 0, AXIS, -0.37, 0.0125, 0.49, 18)
  k.cylZ(M.black, 0, AXIS, -0.6155, 0.0098, 0.003, 16)
  k.cylZ(M.metalDark, 0, 0.004, -0.34, 0.0135, 0.42, 16)
  k.cylZ(M.edge, 0, 0.004, -0.555, 0.0148, 0.016, 16)
  k.rbox(M.metalDark, 0, 0.021, -0.52, 0.034, 0.058, 0.018, 0.005)
  // Ghost-ring rear sight, blade front.
  k.box(M.metalDark, 0, 0.057, 0.03, 0.02, 0.008, 0.03)
  for (const s of [-1, 1]) k.box(M.metalDark, s * 0.011, 0.071, 0.035, 0.0035, 0.024, 0.006)
  k.box(M.metalDark, 0, 0.0835, 0.035, 0.0255, 0.0035, 0.006)
  k.box(M.metalDark, 0, 0.053, -0.595, 0.012, 0.012, 0.022)
  k.box(M.metalDark, 0, 0.062, -0.595, 0.004, 0.014, 0.005)
  k.box(M.dot, 0, 0.0705, -0.594, 0.0036, 0.0036, 0.004)
  // Shells carried on the left side of the receiver.
  k.box(M.black, -0.0245, 0.012, -0.03, 0.005, 0.03, 0.11)
  for (let i = 0; i < 4; i++) { k.cylY(M.redShell, -0.033, 0.018, -0.07 + i * 0.026, 0.0095, 0.05, 12); k.cylY(M.brass, -0.033, -0.01, -0.07 + i * 0.026, 0.0098, 0.012, 12) }
  // Synthetic stock.
  k.profile(M.polymer, [[0.11, 0.026], [0.15, 0.026], [0.345, 0.012], [0.345, -0.11], [0.33, -0.114], [0.17, -0.04], [0.11, -0.022]], 0.04, 0.007)
  k.rbox(M.rubber, 0, -0.05, 0.353, 0.042, 0.13, 0.016, 0.005)
  gripAndTrigger(k, M, M.polymer)
  const pump = part(root, p => {
    p.cylZ(M.polymer, 0, 0.002, -0.3, 0.0255, 0.17, 12)
    for (let i = 0; i < 8; i++) p.cylZ(M.black, 0, 0.002, -0.235 - i * 0.0185, 0.0272, 0.007, 12)
    for (const s of [-1, 1]) p.box(M.metalDark, s * 0.014, 0.01, -0.17, 0.003, 0.012, 0.12)
  })
  return finish(root, k, { pump, muzzle: V(0, AXIS, -0.625), flashSize: 1.5, port: V(0.03, 0.03, -0.03), sight: V(0, 0.071, 0.035) })
}

// ------------------------------------------------------------------------------ M24
export function buildSniper(M) {
  const root = new T.Group(), k = new Kit(), AXIS = 0.03, SCOPE = 0.098
  // Olive stock in one sweep from the fore-end to the butt.
  k.profile(M.olive, s => {
    s.moveTo(0.4, 0.022); s.lineTo(-0.1, 0.018); s.quadraticCurveTo(-0.14, 0.0, -0.17, 0.02); s.lineTo(-0.35, 0.026); s.lineTo(-0.36, 0.016)
    s.lineTo(-0.36, -0.11); s.lineTo(-0.34, -0.114); s.quadraticCurveTo(-0.22, -0.05, -0.09, -0.032); s.lineTo(0.12, -0.03); s.lineTo(0.38, -0.008); s.quadraticCurveTo(0.405, 0.004, 0.4, 0.022)
  }, 0.046, 0.007)
  k.rbox(M.olive, 0, 0.034, 0.27, 0.036, 0.03, 0.14, 0.008)            // raised cheek piece
  k.rbox(M.rubber, 0, -0.044, 0.366, 0.044, 0.142, 0.016, 0.005)
  gripAndTrigger(k, M, M.olive)
  // Round action and heavy barrel.
  k.cylZ(M.metalDark, 0, AXIS, -0.01, 0.0185, 0.24, 18)
  k.box(M.black, 0.0165, 0.036, -0.03, 0.006, 0.018, 0.08)
  k.cylZ(M.steel, 0, AXIS, -0.27, 0.0165, 0.3, 18, 0.0135)
  k.cylZ(M.steel, 0, AXIS, -0.6, 0.0135, 0.38, 18, 0.0118)
  k.cylZ(M.metalDark, 0, AXIS, -0.815, 0.0165, 0.06, 16)
  for (let i = 0; i < 3; i++) k.box(M.black, 0, AXIS, -0.8 - i * 0.015, 0.035, 0.014, 0.006)
  // Folded bipod under the fore-end.
  for (const s of [-1, 1]) { k.cylZ(M.metalDark, s * 0.016, -0.022, -0.27, 0.0055, 0.22, 10); k.cylZ(M.rubber, s * 0.016, -0.022, -0.16, 0.0075, 0.024, 10) }
  k.box(M.metalDark, 0, -0.014, -0.37, 0.046, 0.018, 0.022)
  // Scope: rail, rings, tube, bells, turrets, glass.
  k.box(M.metalDark, 0, 0.054, -0.03, 0.02, 0.01, 0.2)
  for (const z of [0.03, -0.09]) { k.box(M.black, 0, 0.068, z, 0.022, 0.024, 0.02); k.cylZ(M.black, 0, SCOPE, z, 0.021, 0.02, 18) }
  k.cylZ(M.black, 0, SCOPE, -0.03, 0.0165, 0.26, 20)
  k.cylZ(M.black, 0, SCOPE, -0.18, 0.0265, 0.075, 22, 0.0275)
  k.cylZ(M.black, 0, SCOPE, -0.135, 0.0165, 0.03, 20, 0.0265)
  k.cylZ(M.black, 0, SCOPE, 0.115, 0.0225, 0.06, 22, 0.0195)
  k.cylZ(M.edge, 0, SCOPE, 0.079, 0.0195, 0.012, 18)
  k.cylY(M.metalDark, 0, SCOPE + 0.023, -0.03, 0.0105, 0.018, 14)
  k.cylX(M.metalDark, 0.023, SCOPE, -0.03, 0.0105, 0.018, 14)
  k.cylZ(M.lens, 0, SCOPE, -0.2182, 0.0235, 0.002, 22)
  k.cylZ(M.lens, 0, SCOPE, 0.1455, 0.0185, 0.002, 22)
  const magazine = part(root, m => {
    m.rbox(M.metalDark, 0, -0.03, -0.07, 0.026, 0.06, 0.075, 0.003)
    m.rbox(M.black, 0, -0.06, -0.07, 0.03, 0.008, 0.08, 0.003)
  }, 0, -0.028, 0)
  const bolt = part(root, b => {
    b.cylZ(M.edge, 0, 0, 0.0, 0.011, 0.12, 14)
    b.box(M.edge, 0.022, -0.012, 0.03, 0.034, 0.008, 0.01, 0, 0, -0.5)
    b.add(M.black, new T.SphereGeometry(0.0095, 12, 10).translate(0.041, -0.023, 0.03))
  }, 0, AXIS, 0.06)
  return finish(root, k, { magazine, bolt, muzzle: V(0, AXIS, -0.85), flashSize: 1.4, sight: V(0, SCOPE, 0.14) })
}

// Indexed by gun id (see WEAPONS in world.js).
export const GUN_BUILDERS = [buildRifle, buildPistol, buildKnife, buildFamas, buildAK, buildShotgun, buildSniper]
