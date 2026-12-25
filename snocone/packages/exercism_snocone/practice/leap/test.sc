/*----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------*/
// test.sc -- the Exercism tests of leap, in Snocone: each case of exercism/snobol4 4830193's
// exercises/practice/leap/test.sno, one line each, calling leapYear() of leap.sc. It prints one line a
// case (... OK or ... FAIL) and the count, as the SNOBOL4 test does, and ends with &CODE the failures.
/*----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------*/
import "leap";
/*----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------*/
function cmprep(testName, result, expected) {
    testCount = testCount + 1;
    if (IDENT(CONVERT(result, 'STRING'), CONVERT(expected, 'STRING'))) {
        passCount = passCount + 1;
        cmprep = testName ' ... OK';
        return;
    }
    failCount = failCount + 1;
    cmprep = testName ' ... FAIL';
    return;
}
/*----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------*/
testCount = 0;
passCount = 0;
failCount = 0;
OUTPUT = cmprep('year not divisible by 4 in common year', leapYear(2015), 0);
OUTPUT = cmprep('year divisible by 2, not divisible by 4 in common year', leapYear(1970), 0);
OUTPUT = cmprep('year divisible by 4, not divisible by 100 in leap year', leapYear(1996), 1);
OUTPUT = cmprep('year divisible by 4 and 5 is still a leap year', leapYear(1960), 1);
OUTPUT = cmprep('year divisible by 100, not divisible by 400 in common year', leapYear(2100), 0);
OUTPUT = cmprep('year divisible by 100 but not by 3 is still not a leap year', leapYear(1900), 0);
OUTPUT = cmprep('year divisible by 400 is leap year', leapYear(2000), 1);
OUTPUT = cmprep('year divisible by 400 but not by 125 is still a leap year', leapYear(2400), 1);
OUTPUT = cmprep('year divisible by 200, not divisible by 400 in common year', leapYear(1800), 0);
OUTPUT = testCount ' tests. ' passCount ' passes, ' failCount ' failures.';
&CODE = failCount;
