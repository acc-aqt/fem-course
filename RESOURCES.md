# Finite Element Method Resources

## Knowledge

- [Video lectures: Krishna Garikipati, _Introduction to Finite Element Methods_ (Open.Michigan, ~50 h, CC BY-NC)](https://open.umich.edu/find/open-educational-resources/engineering/introduction-finite-element-methods)
  Graduate intro course, slow and careful derivations: strong form → weak form → Galerkin → 1D, 2D and 3D elasticity. Use for: the primary video for most linear-FEM lessons.
- [Video lectures: K.-J. Bathe, _Finite Element Procedures for Solids and Structures_ (MIT OCW RES.2-002)](https://ocw.mit.edu/courses/res-2-002-finite-element-procedures-for-solids-and-structures-spring-2010/)
  Linear and nonlinear series from an author of a major commercial code (ADINA). Physics first, engineering view. Use for: isoparametric elements, solvers, dynamics, nonlinear analysis (Newton, large strain).
- [Book: T.J.R. Hughes, _The Finite Element Method: Linear Static and Dynamic Finite Element Analysis_ (Dover)](https://www.everand.com/book/271559897/The-Finite-Element-Method-Linear-Static-and-Dynamic-Finite-Element-Analysis)
  Rigorous, cheap Dover paperback. Ch. 1 is a 1D boundary-value problem done completely. Use for: weak forms, isoparametric elements, reduced integration, time integration (Newmark, explicit stability).
- [Book: J. Fish & T. Belytschko, _A First Course in Finite Elements_ (Wiley, 2007)](https://gov.wiley.com/WileyCDA/WileyTitle/productCd-0470035803,descCd-authorInfo.html)
  Gentlest engineering textbook: direct stiffness method → strong/weak forms in 1D → 2D. Use for: a second explanation when Hughes is too dense.
- [Book: M.G. Larson & F. Bengzon, _The Finite Element Method: Theory, Implementation, and Applications_ (Springer, 2013)](https://link.springer.com/book/10.1007/978-3-642-33287-6)
  Math + code side by side (MATLAB, easy to port to Python). Use for: error estimates, convergence rates, implementation.
- [Book: J. Bonet & R.D. Wood, _Nonlinear Continuum Mechanics for Finite Element Analysis_ (Cambridge, 2nd ed. 2008)](https://www.cambridge.org/core/books/nonlinear-continuum-mechanics-for-finite-element-analysis/introduction/240D572E9803A455AA21CBA8AC290409)
  The standard bridge from continuum mechanics to nonlinear FE, with the FLagSHyP code. Use for: kinematics (F, strain measures), hyperelasticity, linearisation, Newton.
- [Manual: G. Dhondt, _CalculiX CrunchiX User's Manual_ (dhondt.de)](https://www.dhondt.de/)
  The source of truth for what ccx does: element types, integration, *DYNAMIC, materials. Current release 2.24 (PDF: https://www.dhondt.de/ccx_2.24.pdf); cite section numbers from that version. Use for: tying every lesson back to a ccx card.
- [Paper: I. Hlaváček & M. Křížek, "On exact results in the finite element method", Appl. Math. 46 (2001)](https://dml.cz/handle/10338.dmlcz/134478)
  Proof that 1D FE solutions are exact at the nodes for suitable shape functions. Use for: lesson 1's "nodal exactness" claim.
- [Lecture notes: C. Felippa, _Introduction to Finite Element Methods_ (CU Boulder ASEN 5007)](https://www.colorado.edu/aerospace/sites/default/files/attached-files/asen_5007_felippa.pdf)
  Engineering-flavoured, very thorough notes on the direct stiffness method and element families. Original host page is gone; mirrors vary. Use for: element-by-element detail.

## Wisdom (Communities)

- [CalculiX Discourse](https://calculix.discourse.group)
  The official forum (~800 users); Guido Dhondt and core developers answer. Use for: "why does ccx do X", element choice, convergence trouble in real models.
- [r/fea](https://www.reddit.com/r/fea/)
  Active subreddit, mixed beginners and working analysts. Use for: sanity checks on modelling decisions, career-style questions.
- [Eng-Tips FEA forum](https://www.eng-tips.com/forums/finite-element-analysis-fea-engineering.727/)
  Long-running forum of practising engineers. Use for: modelling practice, mesh quality, interpreting stresses.

## Gaps

- Garikipati's individual lecture titles are unverified (the Open.Michigan page refused the automated fetch); cite the unit, not exact titles.

- No verified free, current host for Felippa's IFEM notes.
- No single trusted source yet for explicit-dynamics stability (Δt_crit) at the CalculiX level; check Hughes ch. 9 and the ccx manual before that lesson.
