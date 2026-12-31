:- setup_call_cleanup(open('at.P', write, S), write(S, ":- import put_attr/3, get_attr/3 from machine.\na1(V) :- put_attr(X, ct, v(a)), get_attr(X, ct, V).\n"), close(S)).
:- setup_call_cleanup(open('mp.P', write, S), write(S, ":- export pa/2.\n:- import append/3 from basics.\n:- meta_predicate pa(2, +).\npa(M:Nt, _S) :- Nt =.. Tl, append(Tl, [0,3], Ntl), C =.. Ntl, call(M:C).\n"), close(S)).
:- setup_call_cleanup(open('mc.P', write, S), write(S, ":- import pa/2 from mp.\ns(x, 0, 3).\nt(X) :- pa(s(X), foo).\n"), close(S)).
:- setup_call_cleanup(open('hm.P', write, S), write(S, ":- export mp1/1.\nmp1(Y) :- arc(1, Y).\n"), close(S)).
:- setup_call_cleanup(open('im.P', write, S), write(S, "arc(1,2).\narc(1,3).\n:- import mp1/1 from hm.\n:- prolog_load_context(module, M), hm:import(M:arc/2).\nw3(Y) :- mp1(Y).\n"), close(S)).
:- setup_call_cleanup(open('factsP', write, S), write(S, "node(a).\nnode(b).\n"), close(S)).
:- setup_call_cleanup(open('dl.P', write, S), write(S, ":- import ensure_dync_loaded/1 from consult.\n:- ensure_dync_loaded('factsP').\nn(X) :- node(X).\n"), close(S)).
:- setup_call_cleanup(open('ab.P', write, S), write(S, ":- import abolish_module_tables/1 from tables.\n:- table tp/1.\ntp(1).\ntp(2).\nc1(B-A) :- context_module(M), tp(_), findall(x, current_table(M:tp(_), _), L0), length(L0, B), abolish_module_tables(M), findall(x, current_table(M:tp(_), _), L1), length(L1, A).\n"), close(S)).
:- setup_call_cleanup(open('lt.P', write, S), write(S, ":- table lp(_, lattice(gt(_,_,_))).\nlp(a,1).\nlp(a,3).\nlp(a,2).\ngt(X,Y,Z) :- ( X > Y -> Z = X ; Z = Y ).\n"), close(S)).
:- use_module(library(lists)).
:- table tt/1.
tt(1).
tt(2).
:- initialization(main).
in(M, G) :- M:G.
main :- load_files(m1:'at.P', [dialect(xsb)]), in(m1, a1(V1)), write(V1), nl,
        load_files(m2:'mc.P', [dialect(xsb)]), in(m2, t(V2)), write(V2), nl,
        load_files(m3:'im.P', [dialect(xsb)]), findall(Y, in(m3, w3(Y)), L3), msort(L3, S3), write(S3), nl,
        load_files(m4:'dl.P', [dialect(xsb)]), findall(N, in(m4, n(N)), L4), msort(L4, S4), write(S4), nl,
        load_files(m6:'lt.P', [dialect(xsb)]), findall(R7, in(m6, lp(a, R7)), L7), write(L7), nl,
        load_files(m5:'ab.P', [dialect(xsb)]), in(m5, c1(C6)), write(C6), nl,
        tt(_), '$tbl_trienode'(R),
        findall(A, ( current_table(M5:V5, T), subsumes_term(user:tt(_), M5:V5), '$tbl_table_status'(T, _, user:A, Sk), trie_gen(T, Sk, R) ), L5), msort(L5, S5), write(S5), nl,
        halt.
