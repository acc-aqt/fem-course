# Notes

- Learner is a mechanical engineer: strong in structural mechanics. Hook new ideas onto what they know (principle of virtual work, energy methods, beam theory). Don't re-teach statics.
- Codes in Python. Lessons are **mostly in-browser** (interactive widgets, quizzes); offer short optional Python snippets, never required.
- Prefers **longer deep dives** (~45–60 min per lesson).
- Ties to their own work in `~/SoftwareProjects/calculix-models`: IPE 200 / tube cantilever benchmarks (C3D20R, coarse/medium/fine convergence), NAFEMS LE10, explicit tennis string bed (SPRINGA+MASS, C3D8 not C3D8R), hyperelastic lens cap squeeze. Use these as running examples when a lesson reaches that topic.
- The website entry point is `index.html`; every new lesson and reference sheet gets a row there.
- Math: bundled KaTeX in `assets/vendor/katex`, loaded by `assets/math.js` (works offline and from file://; the CDN version failed in Safari).
- **Bilingual EN/DE on every page** (user request): mark text with `lang="en"`/`lang="de"` side by side; equations/code stay unmarked and shared. Load `assets/i18n.js` first in `<head>`. JS texts are `{ en, de }` (quiz, plot titles, `<option>`s via `I18n.t` + `I18n.onChange`). Callout labels: `data-label` + `data-label-de`. Body has `data-title` + `data-title-de`. Use standard German FEM terms (schwache Form, Ansatz-/Testfunktion, wesentliche/natürliche RB, Assemblierung, konsistente Knotenlasten, Dehnsteifigkeit, Streckenlast). The user speaks German and English.
- Asset links carry a cache-busting `?v=N` (currently 3). When any file in `assets/` changes, bump N in every page, or browsers keep serving the old asset (Safari did: quiz showed "[object Object]").
- Page structure: `<header class="hero"><div class="wrap">…</div></header>`, `<main class="wrap">`, `<footer class="wrap">`; `assets/layout.js` adds the top bar and table of contents. Callouts: `.why`, `.note`, `.task`, `details.predict`; equations in `.eq` (`.eq.key` for the main result).

## Planned roadmap (revise as learning records accumulate)

1. 1D bar: strong form → weak form → Galerkin → stiffness matrix ✔
2. Element matrices and assembly; the direct stiffness method seen through Galerkin
3. Error and convergence: h-refinement, rates, why stresses converge slower than displacements
4. Quadratic elements and Gauss quadrature
5. Small-strain continuum mechanics in tensor/Voigt notation
6. Virtual work in 3D = the weak form of elasticity
7. Isoparametric elements and the Jacobian
8. Locking, reduced integration and hourglassing (C3D8 vs C3D8R vs C3D20R)
9. Linear solvers: sparse direct vs iterative
10. Mass matrices and modal analysis
11. Explicit time integration and the stable time step
12. Newton–Raphson for nonlinear problems
13. Large-deformation kinematics
14. Hyperelasticity
15. Contact
