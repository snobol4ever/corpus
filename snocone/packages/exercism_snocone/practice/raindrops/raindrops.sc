/*----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------*/
// raindrops: Pling for a factor 3, Plang for 5, Plong for 7, in that order; the number itself
// when it has none of them.
/*----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------*/
function raindrops(number) {
    raindrops = '';
    if (EQ(REMDR(number, 3), 0)) raindrops = raindrops 'Pling';
    if (EQ(REMDR(number, 5), 0)) raindrops = raindrops 'Plang';
    if (EQ(REMDR(number, 7), 0)) raindrops = raindrops 'Plong';
    if (IDENT(raindrops)) raindrops = number;
    return;
}
