:- module(c, [c_says/0]).
:- use_module(a, [a_says/0]).
:- use_module(b, [b_says/0]).
:- initialization((write(loaded_c), nl)).
c_says :- write(c_says), nl.
