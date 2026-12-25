:- use_module(library(lists)).   % the dialect marker (see README): the oracle is swipl, so SCRIP reads this program as SWI-Prolog does
:- table p/2.
:- dynamic p/2.

test:- assert(p(a,b)), assert(p(a,c)),assert(p(b,c)),fail.
test:- test1.
test:- test2.
test:- test3.
test:- test4.
test:- test5.
test:- test6.
test:- test7.
test:- test8.
test:- test9.
test:- test10.
test:- test11.
test.

/* abolish and gc variant call */
test1:- p(a,X), abolish_table_call(p(a,X)),writeln(a1(X)),fail.
test1:- gc_tables(N),writeln(N),fail.
test1:- get_residual(p(a,X),_),writeln(a1_2(X)),fail.
test1:- writeln('---------------'),fail.

/* abolish and gc unifying call */
test2:- p(a,X), abolish_table_call(p(a,b)),writeln(a2(X)),fail.
test2:- gc_tables(N),writeln(N),fail.
test2:- get_residual(p(a,X),_),writeln(a2_2(X)),fail.
test2:- writeln('---------------'),fail.

/* make sure p(b,X) does not get abolished. */
test3:- p(b,X), abolish_table_call(p(a,b)),writeln(a3(X)),fail.
test3:- gc_tables(N),writeln(N),fail.
test3:- get_residual(p(b,X),_),writeln(a3_2(X)),fail.
test3:- writeln('---------------'),fail.

/* make sure p(b,X) does not get abolished. */
test4:- p(b,X), p(a,_),abolish_table_call(p(a,b)),writeln(a4(X)),fail.
test4:- gc_tables(N),writeln(N),fail.
test4:- get_residual(p(b,X),_),writeln(a4_2(X)),fail.
test4:- get_residual(p(a,X),_),writeln(a4_3(X)),fail.
test4:- writeln('---------------'),fail.

/* Redundant abolish atc-v + atc-u */
test5:- p(a,X),abolish_table_call(p(a,b)),
	abolish_table_call(p(a,X)),writeln(a5(X)),fail.
test5:- gc_tables(N),writeln(N),fail.
test5:- get_residual(p(b,X),_),writeln(a5_3(b,X)),fail.
test5:- get_residual(p(a,X),_),writeln(a5_3(X)),fail.
test5:- writeln('---------------'),fail.

/* Redundant abolish atc + atp */
test6:- p(a,X),abolish_table_call(p(a,b)),
	       abolish_table_pred(p/2),writeln(a6(X)),fail.
test6:- gc_tables(N),writeln(N),fail.
test6:- get_residual(p(b,X),_),writeln(a6_3(b,X)),fail.
test6:- get_residual(p(a,X),_),writeln(a6_3(X)),fail.
test6:- writeln('---------------'),fail.

/* Redundant abolish atp + atc */
test7:- p(a,X),abolish_table_pred(p/2),abolish_table_call(p(a,b)),
	       writeln(a7(X)),fail.
test7:- gc_tables(N),writeln(N),fail.
test7:- get_residual(p(a,X),_),writeln(a7_3(X)),fail.
test7:- writeln('---------------'),fail.

/* Redundant abolish atc-v + atc-v */
test8:- p(a,X),abolish_table_call(p(a,b)),abolish_table_call(p(a,b)),
	       writeln(a8(X)),fail.
test8:- gc_tables(N),writeln(N),fail.
test8:- get_residual(p(a,X),_),writeln(a8_3(X)),fail.
test8:- writeln('---------------'),fail.

/* check on safety of gc -- old subgoal */
test9:- p(a,X),abolish_table_call(p(a,b)),
	       writeln(a9(X)),fail.
test9:- p(a,_X),gc_tables(N),writeln(N),fail.
test9:- gc_tables(N),writeln(N),fail.
test9:- get_residual(p(a,X),_),writeln(a9_3(X)),fail.
test9:- writeln('---------------'),fail.

/* check on safety of gc -- same subgoal */
test10:- p(a,_X),abolish_table_call(p(a,b)),gc_tables(_N),fail.
test10:- get_residual(p(a,X),_),writeln(a10_2(X)),fail.
test10:- gc_tables(N),writeln(N),fail.
test10:- get_residual(p(a,X),_),writeln(a10_3(X)),fail.
test10:- writeln('---------------'),fail.

/* check on safety of gc -- same table */
test11:- p(a,_X),abolish_table_pred(p/2),gc_tables(_N),fail.
test11:- get_residual(p(a,X),_),writeln(a11_2(X)),fail.
test11:- gc_tables(N),writeln(N),fail.
test11:- get_residual(p(a,X),_),writeln(a11_3(X)),fail.
test11:- writeln('---------------'),fail.

% WITNESS (the grader 2026-12-11, on the president's word): table_tests_atc_test without its writes of a10(X,N) and a11(X,N), which read
% the order of a completed table (EXCLUDED.tsv); its answer cut from XSB 5.0.0 as gentest.sh runs atc_test "test.", twice and equal, and equal with p(a,b) and p(a,c) swapped.
% DRIVER (appended by the vendoring, CEO-700): XSB table_tests/test.sh runs gentest.sh atc_test "test."
xsb_nonempty_line(L) :- string_length(L, N), N > 0. xsb_write_lines([]). xsb_write_lines([X|Xs]) :- write(X), nl, xsb_write_lines(Xs).
xsb_sorted_output(G) :- with_output_to(string(S), catch(ignore(G), E, print_message(error, E))), split_string(S, '\n', '', L0), include(xsb_nonempty_line, L0, L1), msort(L1, L), xsb_write_lines(L).
:- initialization(xsb_sorted_output((test))).
end_of_file.


Proper output: 

| ?- test.
Delaying abolish of call in use for: p/2
a1(c)
a1(b)
Garbage Collecting Subgoal: p/2
0
---------------
Delaying abolish of call in use for: p/2
a2(c)
a2(b)
Garbage Collecting Subgoal: p/2
0
---------------
a3(c)
0
a3_2(c)
---------------
Delaying abolish of call in use for: p/2
a4(c)
a4(c)
Garbage Collecting Subgoal: p/2
0
a4_2(c)
---------------
Delaying abolish of call in use for: p/2
a5(c)
a5(b)
Garbage Collecting Subgoal: p/2
0
a5_3(b,c)
---------------
Delaying abolish of call in use for: p/2
Delaying abolish of table in use: p/2
Predicate over-riding subgoal for p/2
a6(c)
a6(b)
Garbage Collecting Predicate: p/2
0
---------------
Delaying abolish of table in use: p/2
a7(c)
a7(b)
Garbage Collecting Predicate: p/2
0
---------------
Delaying abolish of call in use for: p/2
a8(c)
a8(b)
Garbage Collecting Subgoal: p/2
0
---------------
Delaying abolish of call in use for: p/2
a9(c)
a9(b)
Garbage Collecting Subgoal: p/2
0
0
0
a9_3(c)
a9_3(b)
---------------
Delaying abolish of call in use for: p/2
Skipping: p/2
a10(c,1)
Garbage Collecting Subgoal: p/2
a10(b,0)
0
---------------
Delaying abolish of table in use: p/2
Skipping: p/2
a11(c,1)
Garbage Collecting Predicate: p/2
a11(b,0)
0
---------------


