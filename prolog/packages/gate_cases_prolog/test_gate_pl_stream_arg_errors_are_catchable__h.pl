:- initialization(main).
main :- open('h.txt', write, S), write(S, hi), nl(S), close(S),
        open('h.txt', read, R), get_char(R, C), close(R), write(handle_ok(C)), nl, halt.
