:- module(b, [b_says/0]).
:- use_module(a, [a_says/0]).
:- use_module(c, [c_says/0]).
:- initialization((write(loaded_b), nl)).
b_says :- write(b_says), nl.
