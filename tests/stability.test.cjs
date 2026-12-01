const assert = require("node:assert/strict");
const {readFileSync} = require("node:fs");
const test = require("node:test");
const vm = require("node:vm");

const html = readFileSync(require("node:path").join(__dirname, "..", "index.html"), "utf8");
const start = html.indexOf("(() => {", html.indexOf("<script>"));
const end = html.indexOf("  function A(n, e = 4)", start);
assert.ok(start >= 0 && end > start, "Rechenkern der HTML-Datei gefunden");
const {Rn, Bn, Gt, Ne, Zt} = vm.runInNewContext(`
  ${html.slice(start, end)}
  return {Rn, Bn, Gt, Ne, Zt};
  })();
`);
const system = {mass: 1, stiffness: 400, damping: 0};
const limitFor = (scheme, params, model = system) => Bn(Gt(scheme, params), model);
const near = (actual, expected, tolerance = 1e-8) =>
  assert.ok(Math.abs(actual - expected) < tolerance, `${actual} ≈ ${expected}`);

test("Newmark erkennt die Grenze oberhalb des alten Suchendes", () => {
  const params = {beta: 0.27, gamma: 0.55};
  near(Rn("newmark", params), Math.sqrt(200));
  near(limitFor("newmark", params), Math.sqrt(200) / 20);
  assert.ok(Ne("newmark", params, 10).rho < 1);
  assert.ok(Ne("newmark", params, 15).rho > 1);
});

test("Dämpfung verschiebt die Newmark-Grenze entsprechend der Schrittgleichung", () => {
  for (const [params, damping] of [
    [{beta: 0.27, gamma: 0.55}, 4],
    [{beta: 0.25, gamma: 0.40}, 4],
    [{beta: 1 / 6, gamma: 0.50}, 4],
  ]) {
    const model = {...system, damping};
    const stepper = Gt("newmark", params);
    const limit = Bn(stepper, model);
    assert.ok(Zt(stepper, model, 0.99 * limit).rho < 1 + 1e-8);
    assert.ok(Zt(stepper, model, 1.01 * limit).rho > 1 + 1e-8);
  }
});

test("Trapezregel und HHT sind im jeweiligen Parameterbereich unbedingt stabil", () => {
  assert.equal(Rn("newmark", {beta: 0.25, gamma: 0.5}), Infinity);
  assert.equal(Rn("newmark", {beta: 0.275, gamma: 0.55}), Infinity);
  assert.equal(Rn("newmark", {beta: 0.25, gamma: 0.49}), 0);
  for (const alpha of [-1 / 3, -0.1, 0]) {
    assert.equal(Rn("hht", {alpha}), Infinity);
    assert.equal(limitFor("hht", {alpha}, {...system, damping: 4}), Infinity);
    assert.ok(Ne("hht", {alpha}, 100).rho <= 1 + 1e-8);
  }
  assert.equal(Rn("hht", {alpha: -0.4}), null);
});

test("Ungedämpfte explizite Verfahren behalten ihre analytischen Grenzen", () => {
  assert.equal(Rn("rk4"), 2 * Math.SQRT2);
  assert.equal(Rn("central"), 2);
  assert.equal(Rn("eulerSymplectic"), 2);
  assert.equal(Rn("eulerExplicit"), 0);
  near(Ne("eulerExplicit", {}, 1).rho, Math.SQRT2);
});
