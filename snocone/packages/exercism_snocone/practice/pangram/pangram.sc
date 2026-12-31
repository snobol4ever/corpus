/*----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------*/
// pangram: 1 when the sentence uses every letter of the alphabet at least once (case ignored),
// else 0.
/*----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------*/
function isPangram(sentence) seen, letter, missing {
    sentence = REPLACE(sentence, &LCASE, &UCASE);
    seen = TABLE();
    missing = SIZE(&UCASE);
    while (sentence ? (POS(0) LEN(1) . letter) = ) {
        if (letter ? ANY(&UCASE)) {
            if (IDENT(seen[letter])) {
                seen[letter] = 1;
                missing = missing - 1;
            }
        }
    }
    isPangram = 0;
    if (EQ(missing, 0)) isPangram = 1;
    return;
}
