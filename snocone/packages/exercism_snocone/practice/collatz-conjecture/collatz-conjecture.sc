/*----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------*/
// collatz-conjecture: the number of steps to reach 1, halving an even number and taking 3n + 1
// of an odd one; a number below 1 answers 'Only positive integers are allowed'.
/*----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------*/
function steps(number) n {
    if (LT(number, 1)) {
        steps = 'Only positive integers are allowed';
        return;
    }
    steps = 0;
    n = number;
    while (NE(n, 1)) {
        if (EQ(REMDR(n, 2), 0)) n = n / 2;
        else n = 3 * n + 1;
        steps = steps + 1;
    }
    return;
}
