// Logic tests for the ShipDate simulation core.
// Run: node tests/core.test.js
const fs = require("fs"), assert = require("assert"), path = require("path");
const html = fs.readFileSync(path.join(__dirname, "..", "public", "index.html"), "utf8");
const core = html.match(/\/\*CORE_START\*\/([\s\S]*?)\/\*CORE_END\*\//)[1];
eval(core);

// deterministic chain: 3 + 4 = 7
let s = simulate([{id:1,o:3,m:3,p:3,after:null},{id:2,o:4,m:4,p:4,after:1}], 500, 1, null);
assert.strictEqual(s.p50, 7);
assert.strictEqual(s.probBy(7), 1);
assert.strictEqual(s.probBy(6.9), 0);

// parallel tasks: finish = max(5, 3) = 5; only task 1 is ever critical
s = simulate([{id:1,o:5,m:5,p:5,after:null},{id:2,o:3,m:3,p:3,after:null}], 500, 1, null);
assert.strictEqual(s.p50, 5);
assert.strictEqual(s.criticality[1], 1);
assert.strictEqual(s.criticality[2], 0);

// dependency cycle is detected, not simulated
assert.strictEqual(
  simulate([{id:1,o:1,m:1,p:1,after:2},{id:2,o:1,m:1,p:1,after:1}], 10, 1, null), null);

// triangular mean ≈ (o + m + p) / 3, percentiles ordered
s = simulate([{id:1,o:0,m:3,p:12,after:null}], 20000, 7, null);
assert.ok(Math.abs(s.mean - 5) < 0.15, "mean " + s.mean);
assert.ok(s.p50 < s.p80 && s.p80 < s.p95);

// cutting a task removes its duration but keeps the chain connected
s = simulate([{id:1,o:5,m:5,p:5,after:null},{id:2,o:5,m:5,p:5,after:1}], 100, 1, 2);
assert.strictEqual(s.p50, 5);

// fixed seed = reproducible numbers (the UI only moves when the plan does)
const t = [{id:1,o:1,m:3,p:9,after:null}];
assert.strictEqual(simulate(t, 1000, 42, null).p80, simulate(t, 1000, 42, null).p80);

console.log("ALL TESTS PASS");
