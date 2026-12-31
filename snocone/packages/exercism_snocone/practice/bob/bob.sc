/*----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------*/
// bob: the lackadaisical teenager's answer. Silence (nothing but white space) is answered
// 'Fine. Be that way!'; a question ends in '?' before any trailing white space; yelling has a
// letter and no lower-case letter.
/*----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------*/
function response(heyBob) ws, asks, yells {
    ws = ' ' CHAR(9) CHAR(10) CHAR(13);
    if (heyBob ? (POS(0) (SPAN(ws) | '') RPOS(0))) {
        response = 'Fine. Be that way!';
        return;
    }
    asks = 0;
    yells = 0;
    if (heyBob ? ('?' (SPAN(ws) | '') RPOS(0))) asks = 1;
    if (heyBob ? ANY(&UCASE &LCASE)) {
        if (IDENT(REPLACE(heyBob, &LCASE, &UCASE), heyBob)) yells = 1;
    }
    if (EQ(yells, 1)) {
        if (EQ(asks, 1)) response = "Calm down, I know what I'm doing!";
        else response = 'Whoa, chill out!';
    } else {
        if (EQ(asks, 1)) response = 'Sure.';
        else response = 'Whatever.';
    }
    return;
}
