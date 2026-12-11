
:- use_module(tfv_1,[p_m/1]).

:- import start_forest_view/1, stop_forest_view/0, set_forest_logging_for_pred/2  from tables.
%?- start_forest_view(test_forest_view_new).
?- start_forest_view(userout).

:- table p/1, q/1, r/1.

p(X):- q(X).
q(X):- r(X).

r(1). 

test:- p(X),fail.
test:- writeln('---------------------------'),fail.
test:- set_forest_logging_for_pred(q/1,off),fail.
%test:- abolish_all_tables,fail.
test:- abolish_table_pred(p/1),abolish_table_pred(q/1),abolish_table_pred(r/1),fail.
test:- writeln('---------------------------'),fail.
test:- p(X),fail.
test:- writeln('---------------------------'),fail.
test:- p(X),fail.
test:- writeln('---------------------------'),fail.
test:- p_m(X),fail.
test:- writeln('---------------------------'),fail.
test:- set_forest_logging_for_pred(tfv_1:q_m/1,off),fail.
test:- abolish_table_pred(tfv_1:p_m/1),abolish_table_pred(tfv_1:q_m/1),abolish_table_pred(tfv_1:r_m/1),fail.
%test:- abolish_all_tables,fail.
test:- writeln('---------------------------'),fail.
test:- p_m(X),fail.
test.
% DRIVER (appended by the vendoring, CEO-700): no XSB script runs it; the grader 2026-12-10 runs it as gentest.sh test_forest_view_turnoff "test.", the goal its file defines
xsb_nonempty_line(L) :- string_length(L, N), N > 0. xsb_write_lines([]). xsb_write_lines([X|Xs]) :- write(X), nl, xsb_write_lines(Xs).
xsb_sorted_output(G) :- with_output_to(string(S), catch(ignore(G), E, print_message(error, E))), split_string(S, '\n', '', L0), include(xsb_nonempty_line, L0, L1), msort(L1, L), xsb_write_lines(L).
:- initialization(xsb_sorted_output((test))).
