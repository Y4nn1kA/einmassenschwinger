// Die Zahlen aus docs/pruefprotokoll.md (Yanniks Handrechnungen) als Tests.
// Ausgangslage: m = 1 kg, c = 400 N/m, d = 4 N·s/m.
import assert from "node:assert/strict";
import test from "node:test";
import {rt, Wt, ot, $n} from "../seite/js/kern/schwinger.js";
import {Ne} from "../seite/js/kern/stabilitaet.js";

const near = (ist, soll, tol) => assert.ok(Math.abs(ist - soll) <= tol, `${ist} ≈ ${soll} (±${tol})`);
const basis = {mass: 1, stiffness: 400, damping: 4};

test("Eigenkreisfrequenz 20 rad/s und Eigenfrequenz 3,1831 Hz", () => {
  const k = rt(basis);
  near(k.omega0, 20, 1e-12);
  near(k.f0, 3.1831, 5e-5);
});

test("Dämpfungsgrad D = 0,1", () => {
  near(rt(basis).D, 0.1, 1e-12);
});

test("Vergrößerung bei Krafterregung V1(η = 0,9, D = 0,1) = 3,8208", () => {
  near(Wt(0.9, 0.1), 3.8208, 5e-5);
});

test("Fußpunkterregung: V_T = 1 bei η = √2 für jedes D", () => {
  for (const D of [0, 0.1, 1]) near(ot(Math.SQRT2, D), 1, 1e-12);
});

test("Expliziter Euler bei D = 0: ρ = √2 bei ω₀·h = 1, nie stabil", () => {
  const r = Ne("eulerExplicit", {}, 1);
  near(r.rho, Math.SQRT2, 1e-12);
  assert.equal(r.stable, false);
  assert.ok(Ne("eulerExplicit", {}, 1e-3).rho > 1);
});

test("Vorlesungsbeispiel m = 50 kg, k = 5·10⁵ N/m: 100 rad/s und 15,9155 Hz", () => {
  const k = rt({mass: 50, stiffness: 5e5, damping: 0});
  near(k.omega0, 100, 1e-9);
  near(k.f0, 15.9155, 5e-5);
});

test("Resonanzspitze: η_res = √(1 − 2D²) und V1,max = 1/(2D√(1 − D²))", () => {
  const r = $n(0.1);
  near(r.etaResV1, Math.sqrt(0.98), 1e-12);
  near(r.V1max, 1 / (0.2 * Math.sqrt(0.99)), 1e-12);
  near(Wt(r.etaResV1, 0.1), r.V1max, 1e-12);
});

test("RK4 mit 200 Schritten je Periode trifft die exakte freie Schwingung auf wenige nm", async () => {
  const {Yt} = await import("../seite/js/kern/modell.js");
  const {Gt} = await import("../seite/js/kern/integratoren.js");
  const {Ae} = await import("../seite/js/kern/schwinger.js");
  const modell = Yt(basis), rk4 = Gt("rk4");
  const h = (2 * Math.PI / 20) / 200;
  let z = {t: 0, q: 0.01, v: 0};
  let maxAbw = 0;
  for (let i = 0; i < 1000; i++) {
    z = rk4.step(z, h, modell);
    maxAbw = Math.max(maxAbw, Math.abs(z.q - Ae(basis, 0.01, 0, z.t).x));
  }
  assert.ok(maxAbw < 5e-9, `größte Wegabweichung ${maxAbw} m`);
});
