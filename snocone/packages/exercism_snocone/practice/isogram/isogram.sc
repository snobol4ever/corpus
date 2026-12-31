/*----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------*/
// isogram: 1 when no letter appears twice (case ignored; spaces and hyphens may repeat), else 0.
/*----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------*/
function isIsogram(phrase) seen, letter {
    phrase = REPLACE(phrase, &LCASE, &UCASE);
    seen = TABLE();
    isIsogram = 1;
    while (phrase ? (POS(0) LEN(1) . letter) = ) {
        if (letter ? ANY(&UCASE)) {
            if (DIFFER(seen[letter])) {
                isIsogram = 0;
                return;
            }
            seen[letter] = 1;
        }
    }
    return;
}
