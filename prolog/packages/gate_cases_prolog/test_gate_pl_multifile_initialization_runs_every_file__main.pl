:- setup_call_cleanup(open('quiet.pl', write, S), write(S, "helper(X) :- X = 1.\n"), close(S)).
:- setup_call_cleanup(open('one.pl', write, S), write(S, "one :- write(one_ran), nl.\n:- initialization(one).\n"), close(S)).
:- setup_call_cleanup(open('two.pl', write, S), write(S, "two :- write(two_ran), nl.\n:- initialization(two).\n"), close(S)).
:- consult([quiet, one, two]).
