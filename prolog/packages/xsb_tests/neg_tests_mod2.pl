test :- a, fail.
test :-
	( a -> writeln('a is true') ; writeln('a is false') ),
	( b -> writeln('b is true') ; writeln('b is false') ),
	( c -> writeln('c is true') ; writeln('c is false') ),
	( d -> writeln('d is true') ; writeln('d is false') ).

%-----------------------------------------------------------------------------
%%
%% Non left-to-right modularly-stratified program (but it is working fine...)
%%

:- table a/0, b/0, c/0, d/0.

a :- tnot(c), tnot(b).

b :- tnot(d).
b.

c :- tnot(d).

d :- tnot(b).

% DRIVER (appended by the vendoring, CEO-700): no XSB script runs it; the grader 2026-12-10 runs it as gentest.sh mod2 "test.", the goal its file defines
xsb_nonempty_line(L) :- string_length(L, N), N > 0. xsb_write_lines([]). xsb_write_lines([X|Xs]) :- write(X), nl, xsb_write_lines(Xs).
xsb_sorted_output(G) :- with_output_to(string(S), catch(ignore(G), E, print_message(error, E))), split_string(S, '\n', '', L0), include(xsb_nonempty_line, L0, L1), msort(L1, L), xsb_write_lines(L).
:- initialization(xsb_sorted_output((test))).
