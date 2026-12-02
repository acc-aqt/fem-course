# Misconception: test functions take the value of a prescribed displacement

Asked from memory at the start of session 2 (2026-12-02): "For a support settlement u(0) = 2 mm, is w(0) = 2 mm too?" The learner answered "yes, because w must satisfy the essential BCs". That is half right: w satisfies only the **homogeneous** version (w = 0 at every prescribed node). The learner hadn't separated "w lives in the admissible space" from "w is the difference of two admissible fields".

Lesson 01 quiz: all answers right, but the four lab tasks were skipped ("too lazy to calculate"). So the quiz shows fluency; the misconception shows the storage-level model of essential BCs was not yet right.

**Implications**: Lesson 02 corrects this explicitly (partitioned system, ū moves to the RHS via K_fp) and puts it into the final quiz. Ask it again in a later session in a new form (e.g. a 2D support or a ccx `*BOUNDARY` with a magnitude) before treating it as learned. Hand calculations only happen when they are in-browser drills with instant feedback; pen-and-paper "lab tasks" get skipped.
