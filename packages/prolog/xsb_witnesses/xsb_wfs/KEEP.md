# KEEP.md -- tests/prolog/xsb_wfs (the cto, 2026-10-28, CEO-1996/1998)

The witnesses of DESIGN-PLAN: xsb-tabling-wfs (the project's private design notes section 8), kept loose on purpose and written in XSB's syntax as `.P` files (the package they stand for, corpus/packages/prolog/xsb_tests, vendors XSB's own test tree): each sits beside its `.ref` cut from XSB 5.0.0 by XSB's gentest protocol and is run by the project's suite runner in both modes exactly as the package runs an entry. They are not suite entries and are never converted into `ALL.pl`. `xw01_prog.P` and `xw02_p33.P` are the siblings `xw01_loader_table.P` and `xw02_wfs_driver.P` consult at run time and have no ref of their own.

## The keepers, each named

`xw01_loader_table.P` `xw01_prog.P` `xw02_wfs_driver.P` `xw02_p33.P` `xw03_reading.P` `xw04_auto_table.P` `xw05_suppl_table.P` `xw06_builtins.P` `xw07_once_per_body.P` `xw08_scc_ring.P` `xw09_delay_print.P` `xw10_cut_over_table.P` `xw11_subsumptive.P`

## 2026-10-31 (cao, step 6 landing)

`xw13_nested_resume.P` and `xw14_three_table_scc.P` are the W6 witnesses of 8.10 (10) (hq_collector's n2 and n3, 2026-10-29), refs cut from XSB 5.0.0 by the gentest protocol. Both were red on the step-6 branch before its park froze the live choice points' heap marks (n2 [1,2], n3 [1,2,3]) and are green after. `delay_tests_ac_tests` moved from step 6's probe to step 8's on the cto's ruling of 2026-10-31 (its one differing line of 173 is the delay-list text CEO-2008 gave step 8).

`xw15_throw_abandons.P` (cao, 2026-10-31): an exception escaping a tabled evaluation abandons its incomplete tables (hq_prolog's witness of the single-leader regression); the ref is cut from XSB 5.0.0, and `q` picks the answer 4 by value because the order of a completed table's answers is the engine's own.

## 2026-11-10 (cio, CIO-102: the table-inspection design, steps 12 to 16)

`xw16_table_record`, `xw17_visitors`, `xw18_tables_in_progress`, `xw19_table_dump` and `xw20_answer_order` (each a `.P` beside its `.ref`) are the inspection witnesses of GOAL-CIO.md CIO-102: what XSB reads inside a table (its calls, answers and component; the readers of a completed incremental table; the tables in progress and their dependency graph; table_dump). Every ref is cut from XSB 5.0.0 by the plan's protocol (consult, tell(temp), test, told, the lines sorted). Steps 12 to 16 name the first four; `xw20_answer_order` has no step and is kept for the measurement of the order a completed table's answers are returned. Each step is red on the day it is admitted.

## 2026-11-10 (cio, CTO-587 answer 5: step 22)

`xw26_negative_ring.P` beside its `.ref`: a ring of eleven calls under negation, each answer printed with the count of answers made before it, so the sorted lines carry the order the scheduler wakes the tables that wait on a negation. XSB 5.0.0 makes the answer of the oldest table's waiter first (10, then 0 to 9). The cto's first form of the program is `w5.P` in his evidence folder of CTO-587.

## 2026-11-11 (cfo, CIO-102 and CIO-111: steps 17 to 21)

Five witnesses, each a `.P` beside its `.ref`, copied from `/home/resources/progress/XSB-INSPECT-WITNESSES` where the cio staged them on 2026-11-10 and admitted as steps 17 to 21 by the rows `prolog-xsb-wfs-the-parsort-witness-is-admitted-to-the-plan-as-step-17-red` and `prolog-xsb-wfs-the-four-undefined-value-witnesses-are-admitted-to-the-plan-as-steps-18-to-21-each-red`: `xw23_parsort` (step 17, thirteen lines), `xw21_bounded_rationality` (step 18, 27), `xw22_unsafe_negation` (step 19, 3), `xw24_residual_sccs` (step 20, 20), `xw25_exception_dump` (step 21, 21). Every answer was cut again from XSB 5.0.0 by the harness's `--cut` on 2026-11-11 and equals the staged cut byte for byte. Each step reads RED in both modes on SCRIP 4e8ecf889, never a refusal; step 18's mode-3 run ends by its 300 s timeout (rc 124), the other four end rc 0 with a different answer.

## 2026-11-11 (cfo, the second re-cut of CIO-126: step 23)

`xw27_restraint_flags.P` beside its `.ref` (four lines, cut from XSB 5.0.0 twice by `--cut`, equal): the two answer-size flags set by directives, `max_table_answer_size` read back as an integer after the directive and after a run-time set, and `max_table_subgoal_size` set at run time alone. It is the first cause of step 18's red, MEASURED on SCRIP df8a8b31c: under the XSB dialect a directive that sets `max_table_answer_size` stores the text of its value (the flag reads `3` and `integer/1` fails on it), and a run-time `set_prolog_flag` of a restraint flag no directive made raises `domain_error(prolog_flag, ...)`; both sites are `by_name_dispatch.c`'s test `pl_swi_dialect() || pl_flag_find(fn)` (the leaves `set_prolog_flag` and `set_prolog_flag_declare`). Step 23 reads RED on that tree (`directive(3,other)`, and the last line missing) and GREEN in both modes on a scratch build that admits the XSB dialect at the two sites; step 18 now depends on it. NOT IN THE WITNESS, measured and left: XSB reads `max_table_answer_size_action` back as `abstract` after it is set to `bounded_rationality`; SCRIP reads `bounded_rationality`.

## 2026-12-02 (officer_04, the compl_semantics design: steps 24 to 26)

`xw29_cs_one_loop.P`, `xw30_cs_body_delays.P` and `xw31_cs_across_tables.P`, each beside its `.ref` cut from XSB 5.0.0 twice by the plan's protocol, equal: a positive loop through a `compl_semantics` table delayed on its call (step 24), a body's positive and negative delays in body order (step 25), and the SCC that a compl table makes completion-semantics, with a delayed call to a table that completes empty simplified away (step 26). Each prints its answers through `findall` and `sort`, so no line reads a completed table's answer order. MEASURED RED on SCRIP 0715e4471 on this road: 5 of 10, 4 of 8 and 2 of 6 lines missing, every one a WCS line, every line WFS already decides the same. The design: `/home/resources/evidence/officer_04/lane-p/wcs/DESIGN.md`; skill prolog-tabling section 4.

## 2026-12-02 (officer_04, the intern table design: steps 27 and 28)

`xi1_intern_term.P` and `xi2_table_as_intern.P`, each beside its `.ref` cut from XSB 5.0.0 twice by the plan's protocol, equal (the design: `/home/resources/evidence/officer_04/lane-p/intern/DESIGN.md`). xi1 reads `intern_term/2` (step 27): a ground term interned once and shared, a non-ground one copied with fresh variables, equal terms `==`, an atom itself; 20000 lists each interned on the one before and 4000 equal lists of 4000, all kept, fit the declared 128 MB only when an interned subterm is shared, never copied (XSB 25 MB). xi2 reads `:- table p/N as intern` (step 28): test_table_as_intern's buildlist at 20000 and the manual's left-recursive DCG `bas/2` over one b and 20000 a's, linear only when calls and answers are interned (XSB 34 MB). RED on SCRIP 0715e4471: xi1 6 of 6 lines `existence_error(... intern_term/2)`, xi2 0 of 3 lines with `Not enough resources: memory` at 236 MB.

## 2026-12-02 (officer_04, a call subsumed by an incomplete table: step 29)

`xs1_subsumed_by_incomplete.P` beside its `.ref` (`[a]`), cut from XSB 5.0.0 twice by the plan's protocol, equal: `p/1` tabled `as subsumptive` with `p(X) :- q(X). q(X) :- p(f(X)).`, so the call `p(f(X))` is subsumed by `p(X)` while that table is still incomplete. XSB consumes the subsumer's answers and ends (`[a]`, 15 MB, 0.4 s); variant tabling never ends, since `p(f(X))`, `p(f(f(X)))`, ... are each new. `compiler_options([spec_off])` stands so that XSB's own specialisation does not double-table `p/1` (MEASURED: the form without it times out at 60 s in XSB 5.0.0 unless `-S` is given, and this plan's cut passes no switch). The cause of sub_tests_pilegaard's hang. RED on SCRIP 0715e4471 on this road: m3=0/1 m4=0/1, mode 3 ending at the 128 MB hard cap, since SCRIP's subsumptive lookup takes a subsuming table only once it is complete.

## 2026-12-02 (officer_04, bounded rationality: steps 30 to 33)

Five witnesses, each `.ref` cut from XSB 5.0.0 twice by the plan's protocol, equal. The size N of `max_table_answer_size` is read on the answer SUBSTITUTION, each binding at depth 1: an answer exceeds N when a binding holds a term at depth N+2 (MEASURED on probes: `f(a)` kept and `f(f(a))` over at N=1, lists alike).
- `xr1_answer_size_error` (step 30): under the default action `error`, `g/1` stops at depth 2 and is kept; `h/1` reaches depth 3 and raises `table_error`.
- `xh2_bounded_rationality` and `xr2_brat_substitution` (step 31): under `max_table_answer_size_action` `bounded_rationality`, an answer over the size is abstracted (each subterm at depth N+2 a fresh variable) and kept undefined, its residual the derivation's own delays followed by `tnot brat_undefined`; so a table whose answers grow without bound completes. xr2 shows the size read on the substitution of the call `m(1,Y)`.
- `xr3_answer_abstract_declared` (step 32): `:- table l/1 as answer_abstract(1).` with no size flag gives the answers of the flag at 1.
- `xr4_explain_u_val` (step 33): `explain_u_val/3` names `radial_restraint` (XSB 5.0.0's word; its manual says `bounded_rationality`) beside `negative_loops(cycle)` and `negative_loops(dependent)`.
All four steps read RED on SCRIP 0715e4471 on this plan's road (xr1 prints `h_none` where XSB raises; the others run to the hard cap). They serve table_tests_test_brat_ansdepth, test_brat_ansdepth_i and test_euv.

## 2026-12-04 (designer_05, row prolog-xsb-a-ground-table-completes-early-on-a-new-unconditional-answer: step 34)

`xec1_early_completion.P` beside its `.ref` (ten lines, cut from XSB 5.0.0 twice, equal): a ground tabled call completes early on a NEW unconditional answer and prunes every choice point above its generator (the later clauses and the deriving body's own alternatives run no more: E1, E5, E8), while a conditional answer first (E2, E3) and a call with a variable (E7) run every clause. Officer_04's design and probes of 2026-12-03 12:3x CST. RED on SCRIP e12c81269: e1, e5 and e8 run the later clauses (e1_clause2_ran, e5_y(2), e5_y(3), e5_clause2_ran, e8_clause3_ran); the controls read as XSB. Step 34 of the plan.
