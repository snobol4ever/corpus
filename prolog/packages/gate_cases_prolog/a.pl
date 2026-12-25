:- module(a, [a_says/0]).
:- use_module(b, [b_says/0]).
:- use_module(c, [c_says/0]).
:- initialization((write(loaded_a), nl)).
a_says :- write(a_says), nl.
