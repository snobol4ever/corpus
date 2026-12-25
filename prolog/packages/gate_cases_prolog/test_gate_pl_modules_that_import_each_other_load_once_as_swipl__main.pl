:- setup_call_cleanup(open('a.pl', write, S), write(S, ":- module(a, [a_says/0]).\n:- use_module(b, [b_says/0]).\n:- use_module(c, [c_says/0]).\n:- initialization((write(loaded_a), nl)).\na_says :- write(a_says), nl.\n"), close(S)).
:- setup_call_cleanup(open('b.pl', write, S), write(S, ":- module(b, [b_says/0]).\n:- use_module(a, [a_says/0]).\n:- use_module(c, [c_says/0]).\n:- initialization((write(loaded_b), nl)).\nb_says :- write(b_says), nl.\n"), close(S)).
:- setup_call_cleanup(open('c.pl', write, S), write(S, ":- module(c, [c_says/0]).\n:- use_module(a, [a_says/0]).\n:- use_module(b, [b_says/0]).\n:- initialization((write(loaded_c), nl)).\nc_says :- write(c_says), nl.\n"), close(S)).
:- use_module(a).
:- initialization(main, main).
main :- a_says, b:b_says, c:c_says.
