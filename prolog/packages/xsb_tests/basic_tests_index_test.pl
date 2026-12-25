:- table m/2.
:- index m/2-2.

m(S, a) :- t(S,_) ; t(S,T), m(T,a).
m(_, b) :- fail.
m(_,_) :- fail.

t(1,2). t(2,1).

s(1). s(2). s(3).

test :- s(A), m(A,a), writeln(A), fail; true.

% DRIVER (appended by the vendoring, CEO-700): no XSB script runs it; the grader 2026-12-10 runs it as gentest.sh index_test "test.", the goal its file defines
xsb_nonempty_line(L) :- string_length(L, N), N > 0. xsb_write_lines([]). xsb_write_lines([X|Xs]) :- write(X), nl, xsb_write_lines(Xs).
xsb_sorted_output(G) :- with_output_to(string(S), catch(ignore(G), E, print_message(error, E))), split_string(S, '\n', '', L0), include(xsb_nonempty_line, L0, L1), msort(L1, L), xsb_write_lines(L).
:- initialization(xsb_sorted_output((test))).
