/*----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------*/
// acronym: the first letter of each word, upper-cased; a word ends at a space or a hyphen, and
// any other character that is not a letter is passed over.
/*----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------*/
function abbreviate(phrase) letter, inWord {
    phrase = REPLACE(phrase, &LCASE, &UCASE);
    abbreviate = '';
    inWord = 0;
    while (phrase ? (POS(0) LEN(1) . letter) = ) {
        if (IDENT(letter, ' ')) inWord = 0;
        else if (IDENT(letter, '-')) inWord = 0;
        else if (letter ? ANY(&UCASE)) {
            if (EQ(inWord, 0)) abbreviate = abbreviate letter;
            inWord = 1;
        }
    }
    return;
}
