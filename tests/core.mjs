import { quote } from "../core.js";
import assert from "node:assert/strict";
const codes = new Set();
for (let a = 0; a < 5; a++)
  for (let b = 0; b < 3; b++)
    for (let c = 0; c < 2; c++)
      for (let d = 0; d < 2; d++) {
        const q = quote([a, b, c, d], 3);
        assert.equal(
          q.total,
          3 * (189 + [0, 20, 10, 20, 0][a] + [0, 15, 10][b] + 25 * c + 35 * d),
        );
        codes.add(q.code);
      }
assert.equal(codes.size, 60);
for (const q of [0, 1.5, 51]) assert.throws(() => quote([0, 0, 0, 0], q));
assert.throws(() => quote([9, 0, 0, 0], 1));
