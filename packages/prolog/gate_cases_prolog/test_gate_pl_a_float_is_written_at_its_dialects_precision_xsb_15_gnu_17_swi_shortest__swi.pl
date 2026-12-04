:- initialization(main, main).
t(X) :- write(X), write(' '), writeq(X), nl.
main :- X1 is 1/3, t(X1), X2 is -2/3, t(X2), t(2.0), X3 is 0.1+0.2, t(X3), t(1.0e17), t(1.5e-7), t(1.0e22), t(123456789012345680.0), t(1.0e-300), t(0.5), t(100.0),
    t(1.0e15), t(1.0e16), t(3.0e-5), t(0.001), X4 is 10.0**20, t(X4), X5 is sqrt(2.0), t(X5), X6 is -1.0*0.0, t(X6).
