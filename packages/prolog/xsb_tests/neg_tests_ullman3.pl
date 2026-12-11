%
% The well-founded model is: {t(1), ~t(2), t(3)}
% Ground atoms t(4), t(5), and t(6) have ``unknown'' truth value.
%

:- table t/1.

t(Z) :- t0(Z).
t(Z) :- g(X,_,Z), t(X).
t(Z) :- g(_,Y,Z), tnot(t(Y)).

t0(1).

g(1,2,3).
g(2,5,4).
g(2,4,5).
g(5,3,6).

%------------------------------------------------------

test :- t(X), writeln(t(X)), fail.
test :- ( t(1), tnot(t(2)), t(3) -> writeln('Success') ; writeln('Failure') ).

% DRIVER (appended by the vendoring, CEO-700): no XSB script runs it; the grader 2026-12-10 runs it as gentest.sh ullman3 "test.", the goal its file defines
xsb_nonempty_line(L) :- string_length(L, N), N > 0. xsb_write_lines([]). xsb_write_lines([X|Xs]) :- write(X), nl, xsb_write_lines(Xs).
xsb_sorted_output(G) :- with_output_to(string(S), catch(ignore(G), E, print_message(error, E))), split_string(S, '\n', '', L0), include(xsb_nonempty_line, L0, L1), msort(L1, L), xsb_write_lines(L).
:- initialization(xsb_sorted_output((test))).
