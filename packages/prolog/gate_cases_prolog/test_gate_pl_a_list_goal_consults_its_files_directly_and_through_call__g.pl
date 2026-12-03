:- initialization(main).
t(G) :- copy_term(G, C), catch(findall(C, C, L), E, true), ( var(E) -> R = L ; E = error(F, _) -> R = error(F) ; R = ball(E) ), \+ \+ ( numbervars(G-R, 0, _), writeq(G), write(' => '), writeq(R), nl ).
main :- open('lq.pl', write, S), write(S, 'lq(7).'), nl(S), close(S), ['lq.pl'], lq(X), write(X), nl,
  t((['lq.pl'], lq(_))), t([lq]), t([nosuch]), G = ['lq.pl'], t((call(G), lq(_))).
