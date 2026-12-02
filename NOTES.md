# Notes

- Learner is a mechanical engineer: strong in structural mechanics. Hook new ideas onto what they know (principle of virtual work, energy methods, beam theory). Don't re-teach statics.
- Codes in Python. Lessons are **mostly in-browser** (interactive widgets, quizzes); offer short optional Python snippets, never required.
- Prefers **longer deep dives** (~45–60 min per lesson).
- Ties to their own work in `~/SoftwareProjects/calculix-models`: IPE 200 / tube cantilever benchmarks (C3D20R, coarse/medium/fine convergence), NAFEMS LE10, explicit tennis string bed (SPRINGA+MASS, C3D8 not C3D8R), hyperelastic lens cap squeeze. Use these as running examples when a lesson reaches that topic.
- The website entry point is `index.html`; every new lesson and reference sheet gets a row there.
- Math: bundled KaTeX in `assets/vendor/katex`, loaded by `assets/math.js` (works offline and from file://; the CDN version failed in Safari).
- **Bilingual EN/DE on every page** (user request): mark text with `lang="en"`/`lang="de"` side by side; equations/code stay unmarked and shared. Load `assets/i18n.js` first in `<head>`. JS texts are `{ en, de }` (quiz, plot titles, `<option>`s via `I18n.t` + `I18n.onChange`). Callout labels: `data-label` + `data-label-de`. Body has `data-title` + `data-title-de`. Use standard German FEM terms (schwache Form, Ansatz-/Testfunktion, wesentliche/natürliche RB, Assemblierung, konsistente Knotenlasten, Dehnsteifigkeit, Streckenlast). The user speaks German and English.
- Asset links carry a cache-busting `?v=N` (currently 5). When any file in `assets/` changes, bump N in every page, or browsers keep serving the old asset (Safari did: quiz showed "[object Object]").
- Page structure: `<header class="hero"><div class="wrap">…</div></header>`, `<main class="wrap">`, `<footer class="wrap">`; `assets/layout.js` adds the top bar and table of contents. Callouts: `.why`, `.note`, `.task`, `details.predict`; equations in `.eq` (`.eq.key` for the main result).

- The user chats with the teacher in **German** (since lesson 01). Answer in German unless they switch.

## Where we stand (2026-12-02, session 2)

- Session 1 results: lesson 01 quiz all right; the four lab tasks were **skipped** ("zu faul zum Rechnen"). Wrong answer on w(0) for a settlement → see learning record 0002.
- **Preference learned:** the learner won't do pen-and-paper tasks. Put every calculation into an in-browser drill with instant feedback (`assets/matrix-drill.js` for matrices/vectors, `Quiz` number questions for scalars). Avoid "write it down" lab tasks; use "predict, then click" instead.
- Lesson 02 published (assembly, connectivity, sparsity, partitioned system for prescribed displacements). New components: `assets/assembly.js` (step-by-step assembly widget), `assets/matrix-drill.js`.
- At the start of next session ask for: Drill A/B/C results, the final quiz score, and re-test essential BCs in a new form (learning record 0002).
- Deferred idea: Galerkin vs collocation widget on the 1D bar (didn't fit lesson 02's scope).
- Sources verified this session: ccx 2.24 manual (current release; §7.4 *BOUNDARY, §7.50 *ELEMENT, §6.11.6 RF). Garikipati's exact video titles could not be verified (Open.Michigan fetch failed), so lessons cite the series and unit, not single titles.

## Planned roadmap (revise as learning records accumulate)

1. 1D bar: strong form → weak form → Galerkin → stiffness matrix ✔
2. Element matrices and assembly; the direct stiffness method seen through Galerkin; prescribed displacements ✔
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
