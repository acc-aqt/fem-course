# Notes

- Learner is a mechanical engineer: strong in structural mechanics. Hook new ideas onto what they know (principle of virtual work, energy methods, beam theory). Don't re-teach statics.
- Codes in Python. Lessons are **mostly in-browser** (interactive widgets, quizzes); offer short optional Python snippets, never required.
- Prefers **longer deep dives** (~45–60 min per lesson).
- Ties to their own work in `~/SoftwareProjects/calculix-models`: IPE 200 / tube cantilever benchmarks (C3D20R, coarse/medium/fine convergence), NAFEMS LE10, explicit tennis string bed (SPRINGA+MASS, C3D8 not C3D8R), hyperelastic lens cap squeeze. Use these as running examples when a lesson reaches that topic.
- The website entry point is `index.html`; every new lesson and reference sheet gets a row there.
- Math: bundled KaTeX in `assets/vendor/katex`, loaded by `assets/math.js` (works offline and from file://; the CDN version failed in Safari).
- **Bilingual EN/DE on every page** (user request): mark text with `lang="en"`/`lang="de"` side by side; equations/code stay unmarked and shared. Load `assets/i18n.js` first in `<head>`. JS texts are `{ en, de }` (quiz, plot titles, `<option>`s via `I18n.t` + `I18n.onChange`). Callout labels: `data-label` + `data-label-de`. Body has `data-title` + `data-title-de`. Use standard German FEM terms (schwache Form, Ansatz-/Testfunktion, wesentliche/natürliche RB, Assemblierung, konsistente Knotenlasten, Dehnsteifigkeit, Streckenlast). The user speaks German and English.
- Asset links carry a cache-busting `?v=N` (currently 4). When any file in `assets/` changes, bump N in every page, or browsers keep serving the old asset (Safari did: quiz showed "[object Object]").
- Page structure: `<header class="hero"><div class="wrap">…</div></header>`, `<main class="wrap">`, `<footer class="wrap">`; `assets/layout.js` adds the top bar and table of contents. Callouts: `.why`, `.note`, `.task`, `details.predict`; equations in `.eq` (`.eq.key` for the main result).

- The user chats with the teacher in **German** (since lesson 01). Answer in German unless they switch.

## Where we stand (2026-12-02, end of session 1)

- Lesson 01 is published. The user has **not yet reported** quiz results or answers to the four lab tasks. Ask for them at the start of the next session; they decide the level of lesson 02 and whether a learning record is warranted.
- The user asked two follow-ups, a good sign of engagement (coverage, not yet evidence of mastery):
  1. "Warum brauchen wir w(0)=0?" Answered: kinematic admissibility, the unknown wall force drops out of the boundary term, and the dropped row 0 is exactly the missing w = N₀ equation that gives R.
  2. "Varianten zu Galerkin?" Answered with the weighted-residual family; became `reference/weighted-residuals.html`.
- **Open retrieval question** posed to the user, not yet answered: "Bei einer Lagersenkung u(0) = 2 mm, gilt dann auch w(0) = 2 mm?" (Correct: no, w(0) = 0 still; w is the difference of two admissible fields, and u_h = ū·N₀ + Σ free terms.) Ask for their answer first; a correct one is evidence for a learning record on essential BCs.
- Idea for lesson 02: an in-browser widget comparing Galerkin vs collocation on the 1D bar, alongside assembly/connectivity.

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
