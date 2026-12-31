:- setup_call_cleanup(open('lam_yall.pl', write, S), write(S, ":- use_module(library(yall)).\n:- use_module(library(apply)).\n"), close(S)).
:- ensure_loaded(lam_yall).
q(Es, Out) :- Es = [a,b], foldl([X,Es,Es1]>>(Es1 is Es+X), [1,2,3], 0, Out).
r(Es, Out) :- Es = [a,b], maplist({Es}/[X,Y]>>(Y = Es-X), [1,2], Out).
:- initialization((catch((q(_, O) -> R = yes(O) ; R = no), Ex, R = ex(Ex)), writeq(q(R)), nl)).
:- initialization((catch((r(_, O) -> R = yes(O) ; R = no), Ex, R = ex(Ex)), writeq(r(R)), nl)).
