:- use_module(library(lists)).
:- initialization(main).
t(G) :- copy_term(G, C), catch(findall(C, C, L), E, true), ( var(E) -> R = L ; E = error(F, _) -> R = error(F) ; R = ball(E) ), \+ \+ ( numbervars(G-R, 0, _), writeq(G), write(' => '), writeq(R), nl ).
main :- open('lq.pl', write, S), write(S, 'lq(7).'), nl(S), close(S), open('lr.pl', write, S2), write(S2, 'lr(8).'), nl(S2), close(S2),
  ['lq.pl'], lq(X), write(X), nl, G = ['lr.pl'], t((call(G), lr(_))), t([nosuch]).
