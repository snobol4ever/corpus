:- setup_call_cleanup(open('beside.txt', write, S), write(S, "a_term_beside.\n"), close(S)).
:- initialization(main, main).
main :- open('beside.txt', read, S), read_term(S, X, []), close(S), write(X), nl.
