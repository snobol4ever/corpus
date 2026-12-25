/*----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------*/
// test.sc -- the Exercism tests of armstrong-numbers, in Snocone: each case of exercism/snobol4 4830193's
// exercises/practice/armstrong-numbers/test.sno, one line each, calling isArmstrong() of armstrong-numbers.sc. It prints one line a
// case (... OK or ... FAIL) and the count, as the SNOBOL4 test does, and ends with &CODE the failures.
/*----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------*/
import "armstrong-numbers";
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
OUTPUT = cmprep('Zero is an Armstrong number', isArmstrong(0), 1);
OUTPUT = cmprep('Single-digit numbers are Armstrong numbers', isArmstrong(5), 1);
OUTPUT = cmprep('There are no two-digit Armstrong numbers', isArmstrong(10), 0);
OUTPUT = cmprep('Three-digit number that is an Armstrong number', isArmstrong(153), 1);
OUTPUT = cmprep('Three-digit number that is not an Armstrong number', isArmstrong(100), 0);
OUTPUT = cmprep('Four-digit number that is an Armstrong number', isArmstrong(9474), 1);
OUTPUT = cmprep('Four-digit number that is not an Armstrong number', isArmstrong(9475), 0);
OUTPUT = cmprep('Seven-digit number that is an Armstrong number', isArmstrong(9926315), 1);
OUTPUT = cmprep('Seven-digit number that is not an Armstrong number', isArmstrong(9926314), 0);
OUTPUT = testCount ' tests. ' passCount ' passes, ' failCount ' failures.';
&CODE = failCount;
