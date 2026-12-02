# Mission: The finite element method, numerics and continuum mechanics

## Why
I build and verify CalculiX models (benchmarks against beam theory and NAFEMS, plus my own studies: an explicit tennis-racket impact and a hyperelastic lens cap squeezed by fingers). I want to understand what the solver does inside, so I can trust, explain and choose: elements, meshes, integration, time steps, solvers. I also want to own the theory well enough to write a small FE code myself.

## Success looks like
- Derive the weak form and element matrices for a bar, a beam and a 2D/3D solid element by hand, and explain every term.
- Predict how a CalculiX result converges under mesh refinement, and explain an error I see (locking, hourglassing, a stress singularity, too large a Δt).
- Pick between C3D8, C3D8R, C3D20R and C3D10 for a job and justify it.
- Explain Newton–Raphson, explicit central differences and its stable time step, and a hyperelastic material model at the level of the CalculiX manual's theory chapters.
- Write a small Python FE solver (1D → 2D) whose results match a CalculiX run of the same model.

## Constraints
- Background: mechanical engineering degree, strong structural mechanics (beams, stress, strain, energy methods); only basic numerics and FEM.
- Prefers mostly in-browser lessons (quizzes, interactive widgets); Python only now and then.
- Prefers longer deep dives (~45–60 min per lesson).
- The course is a website: lessons, quizzes, examples and reference sheets in one place.

## Out of scope (for now)
- Fluids/CFD, electromagnetics, mixed and discontinuous Galerkin methods.
- Functional-analysis proofs beyond what is needed to understand convergence rates.
- Commercial-tool GUIs.
