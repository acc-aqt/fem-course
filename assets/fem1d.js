// FEM1D: a tiny 1D bar solver with linear (2-node) elements.
//
// Bar on [0, L], axial stiffness EA, fixed at x = 0 (u = 0), tip force F at x = L,
// distributed load q(x) given as q0 + q1·x/L (linear, so the consistent load is exact).
//
// FEM1D.solveBar({ L, EA, nEl, q0, q1, F }) →
//   { x: node coords, u: nodal displacements, K: full stiffness matrix, f: full load vector,
//     elems: [{ xa, xb, N }] with element axial force N = EA·(u_b − u_a)/h }
// FEM1D.exactBar(params) → { u(x), N(x) } closed-form solution for comparison.
(function () {
  function qAt(p, x) {
    return p.q0 + p.q1 * (x / p.L);
  }

  function solveTridiagonal(K, f) {
    // K is symmetric tridiagonal here; Thomas algorithm on a dense copy keeps it explicit.
    const n = f.length;
    const a = K.map((r) => r.slice());
    const b = f.slice();
    for (let i = 1; i < n; i++) {
      const m = a[i][i - 1] / a[i - 1][i - 1];
      a[i][i] -= m * a[i - 1][i];
      a[i][i - 1] = 0;
      b[i] -= m * b[i - 1];
    }
    const u = new Array(n).fill(0);
    for (let i = n - 1; i >= 0; i--) {
      u[i] = (b[i] - (i + 1 < n ? a[i][i + 1] * u[i + 1] : 0)) / a[i][i];
    }
    return u;
  }

  function solveBar(p) {
    const n = p.nEl;
    const h = p.L / n;
    const nn = n + 1;
    const x = Array.from({ length: nn }, (_, i) => i * h);
    const K = Array.from({ length: nn }, () => new Array(nn).fill(0));
    const f = new Array(nn).fill(0);
    const k = p.EA / h;

    for (let e = 0; e < n; e++) {
      const [a, b] = [e, e + 1];
      K[a][a] += k; K[a][b] -= k;
      K[b][a] -= k; K[b][b] += k;
      const qa = qAt(p, x[a]);
      const qb = qAt(p, x[b]);
      f[a] += (h * (2 * qa + qb)) / 6;
      f[b] += (h * (qa + 2 * qb)) / 6;
    }
    f[nn - 1] += p.F;

    // Essential BC u(0) = 0: drop row and column 0, solve the rest.
    const Kr = K.slice(1).map((r) => r.slice(1));
    const ur = solveTridiagonal(Kr, f.slice(1));
    const u = [0, ...ur];

    const elems = [];
    for (let e = 0; e < n; e++) {
      elems.push({ xa: x[e], xb: x[e + 1], N: (p.EA * (u[e + 1] - u[e])) / h });
    }
    return { x, u, K, f, elems };
  }

  function exactBar(p) {
    const { L, EA, q0, q1, F } = p;
    // N(x) = F + ∫_x^L q(s) ds ;  u(x) = (1/EA) ∫_0^x N(s) ds
    const N = (x) => F + q0 * (L - x) + (q1 / (2 * L)) * (L * L - x * x);
    const u = (x) => (F * x + q0 * (L * x - (x * x) / 2) + (q1 / (2 * L)) * (L * L * x - (x * x * x) / 3)) / EA;
    return { u, N };
  }

  const api = { solveBar, exactBar };
  if (typeof module !== "undefined") module.exports = api;
  else window.FEM1D = api;
})();
