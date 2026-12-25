/*----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------*/
// armstrong-numbers: 1 when the number is the sum of its digits each raised to the number of
// digits, 0 when it is not.
/*----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------*/
function isArmstrong(number) digits, count, sum, digit {
    digits = number '';
    count = SIZE(digits);
    sum = 0;
    while (digits ? (POS(0) LEN(1) . digit) = ) sum = sum + digit ** count;
    isArmstrong = 0;
    if (EQ(sum, number)) isArmstrong = 1;
    return;
}
