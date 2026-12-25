:- (exists_directory(data) -> true ; make_directory(data)).
:- setup_call_cleanup(open('data/d.txt', write, S), write(S, "from_data.\n"), close(S)).
:- initialization((see('data/d.txt'), read(X), seen, write(X), nl)).
