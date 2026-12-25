/*----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------*/
// test.sc -- the Exercism tests of pangram, in Snocone: each case of exercism/snobol4 4830193's
// exercises/practice/pangram/test.sno, one line each, calling isPangram() of pangram.sc. It prints one line a
// case (... OK or ... FAIL) and the count, as the SNOBOL4 test does, and ends with &CODE the failures.
/*----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------*/
import "pangram";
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
OUTPUT = cmprep('empty sentence', isPangram(''), 0);
OUTPUT = cmprep('perfect lower case', isPangram('abcdefghijklmnopqrstuvwxyz'), 1);
OUTPUT = cmprep('only lower case', isPangram('the quick brown fox jumps over the lazy dog'), 1);
OUTPUT = cmprep('missing the letter "x"', isPangram('a quick movement of the enemy will jeopardize five gunboats'), 0);
OUTPUT = cmprep('missing the letter "h"', isPangram('five boxing wizards jump quickly at it'), 0);
OUTPUT = cmprep('with underscores', isPangram('the_quick_brown_fox_jumps_over_the_lazy_dog'), 1);
OUTPUT = cmprep('with numbers', isPangram('the 1 quick brown fox jumps over the 2 lazy dogs'), 1);
OUTPUT = cmprep('missing letters replaced by numbers', isPangram('7h3 qu1ck brown fox jumps ov3r 7h3 lazy dog'), 0);
OUTPUT = cmprep('mixed case and punctuation', isPangram('"Five quacking Zephyrs jolt my wax bed."'), 1);
OUTPUT = cmprep('case insensitive', isPangram('the quick brown fox jumps over with lazy FX'), 0);
OUTPUT = cmprep('a-m and A-M are 26 different characters but not a pangram', isPangram('abcdefghijklm ABCDEFGHIJKLM'), 0);
OUTPUT = testCount ' tests. ' passCount ' passes, ' failCount ' failures.';
&CODE = failCount;
