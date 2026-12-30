import { test } from 'node:test'
import assert from 'node:assert/strict'
import { rampGeometry } from '../src/game/arena.js'
import { boxes, ramps, rampHeight } from '../src/game/world.js'

// The ramps once shipped inside out: solid to walk on, but see-through from every side.
test('ramp meshes face outward and match the surface players walk on', () => {
  for (const r of ramps) {
    const p = rampGeometry(r).attributes.position, at = i => [p.getX(i), p.getY(i), p.getZ(i)]
    const centre = [r.x, r.h / 3, r.z + (r.axis === 'z' ? (r.sign * r.d) / 6 : 0)]
    for (let i = 0; i < p.count; i += 3) {
      const [a, b, c] = [at(i), at(i + 1), at(i + 2)], u = b.map((v, k) => v - a[k]), v = c.map((q, k) => q - a[k])
      const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
      assert.ok(n.reduce((s, q, k) => s + q * (a[k] - centre[k]), 0) > 0, `triangle ${i / 3} faces inward`)
    }
    for (let i = 0; i < 6; i++) { const [x, y, z] = at(i); assert.ok(Math.abs(rampHeight(r, x * 0.999 + r.x * 0.001, z * 0.999 + r.z * 0.001) - y) < 0.05) }
  }
})

test('no two map solids are pushed into each other', () => {
  const gap = (a, b, k, s) => Math.abs(a[k] - b[k]) - (a[s] + b[s]) / 2
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const a = boxes[i], b = boxes[j]
    assert.ok(Math.max(gap(a, b, 'x', 'w'), gap(a, b, 'y', 'h'), gap(a, b, 'z', 'd')) > -0.02, `${a.kind} at ${a.x},${a.z} overlaps ${b.kind} at ${b.x},${b.z}`)
  }
})
