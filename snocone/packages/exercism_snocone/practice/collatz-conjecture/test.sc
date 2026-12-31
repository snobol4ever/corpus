/*----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------*/
// test.sc -- the Exercism tests of collatz-conjecture, in Snocone: each case of exercism/snobol4 4830193's
// exercises/practice/collatz-conjecture/test.sno, one line each, calling steps() of collatz-conjecture.sc. It prints one line a
// case (... OK or ... FAIL) and the count, as the SNOBOL4 test does, and ends with &CODE the failures.
/*----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------*/
import "collatz-conjecture";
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
OUTPUT = cmprep('zero steps for one', steps(1), 0);
OUTPUT = cmprep('divide if even', steps(16), 4);
OUTPUT = cmprep('even and odd steps', steps(12), 9);
OUTPUT = cmprep('large number of even and odd steps', steps(1000000), 152);
OUTPUT = cmprep('zero is an error', steps(0), 'Only positive integers are allowed');
OUTPUT = cmprep('zero is an error', steps(0), 'Only positive integers are allowed');
OUTPUT = cmprep('negative value is an error', steps(-15), 'Only positive integers are allowed');
OUTPUT = cmprep('negative value is an error', steps(-15), 'Only positive integers are allowed');
OUTPUT = testCount ' tests. ' passCount ' passes, ' failCount ' failures.';
&CODE = failCount;
