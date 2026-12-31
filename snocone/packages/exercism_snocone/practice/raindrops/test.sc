/*----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------*/
// test.sc -- the Exercism tests of raindrops, in Snocone: each case of exercism/snobol4 4830193's
// exercises/practice/raindrops/test.sno, one line each, calling raindrops() of raindrops.sc. It prints one line a
// case (... OK or ... FAIL) and the count, as the SNOBOL4 test does, and ends with &CODE the failures.
/*----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------*/
import "raindrops";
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
OUTPUT = cmprep('the sound for 1 is 1', raindrops(1), '1');
OUTPUT = cmprep('the sound for 3 is Pling', raindrops(3), 'Pling');
OUTPUT = cmprep('the sound for 5 is Plang', raindrops(5), 'Plang');
OUTPUT = cmprep('the sound for 7 is Plong', raindrops(7), 'Plong');
OUTPUT = cmprep('the sound for 6 is Pling as it has a factor 3', raindrops(6), 'Pling');
OUTPUT = cmprep('2 to the power 3 does not make a raindrop sound as 3 is the exponent not the base', raindrops(8), '8');
OUTPUT = cmprep('the sound for 9 is Pling as it has a factor 3', raindrops(9), 'Pling');
OUTPUT = cmprep('the sound for 10 is Plang as it has a factor 5', raindrops(10), 'Plang');
OUTPUT = cmprep('the sound for 14 is Plong as it has a factor of 7', raindrops(14), 'Plong');
OUTPUT = cmprep('the sound for 15 is PlingPlang as it has factors 3 and 5', raindrops(15), 'PlingPlang');
OUTPUT = cmprep('the sound for 21 is PlingPlong as it has factors 3 and 7', raindrops(21), 'PlingPlong');
OUTPUT = cmprep('the sound for 25 is Plang as it has a factor 5', raindrops(25), 'Plang');
OUTPUT = cmprep('the sound for 27 is Pling as it has a factor 3', raindrops(27), 'Pling');
OUTPUT = cmprep('the sound for 35 is PlangPlong as it has factors 5 and 7', raindrops(35), 'PlangPlong');
OUTPUT = cmprep('the sound for 49 is Plong as it has a factor 7', raindrops(49), 'Plong');
OUTPUT = cmprep('the sound for 52 is 52', raindrops(52), '52');
OUTPUT = cmprep('the sound for 105 is PlingPlangPlong as it has factors 3, 5 and 7', raindrops(105), 'PlingPlangPlong');
OUTPUT = cmprep('the sound for 3125 is Plang as it has a factor 5', raindrops(3125), 'Plang');
OUTPUT = testCount ' tests. ' passCount ' passes, ' failCount ' failures.';
&CODE = failCount;
