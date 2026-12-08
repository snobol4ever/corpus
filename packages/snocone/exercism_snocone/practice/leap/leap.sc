//---------------------------------------------------------------------------------------------------
// leap: 1 for a leap year of the Gregorian calendar (divisible by 4, but not by 100 unless by
// 400), else 0.
//---------------------------------------------------------------------------------------------------
function leapYear(year) {
    leapYear = 0;
    if (EQ(REMDR(year, 4), 0)) {
        leapYear = 1;
        if (EQ(REMDR(year, 100), 0)) {
            leapYear = 0;
            if (EQ(REMDR(year, 400), 0)) leapYear = 1;
        }
    }
    return;
}
