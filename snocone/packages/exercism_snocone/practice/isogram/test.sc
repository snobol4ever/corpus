/*----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------*/
// test.sc -- the Exercism tests of isogram, in Snocone: each case of exercism/snobol4 4830193's
// exercises/practice/isogram/test.sno, one line each, calling isIsogram() of isogram.sc. It prints one line a
// case (... OK or ... FAIL) and the count, as the SNOBOL4 test does, and ends with &CODE the failures.
/*----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------*/
import "isogram";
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
OUTPUT = cmprep('empty string', isIsogram(''), 1);
OUTPUT = cmprep('isogram with only lower case characters', isIsogram('isogram'), 1);
OUTPUT = cmprep('word with one duplicated character', isIsogram('eleven'), 0);
OUTPUT = cmprep('word with one duplicated character from the end of the alphabet', isIsogram('zzyzx'), 0);
OUTPUT = cmprep('longest reported english isogram', isIsogram('subdermatoglyphic'), 1);
OUTPUT = cmprep('word with duplicated character in mixed case', isIsogram('Alphabet'), 0);
OUTPUT = cmprep('word with duplicated character in mixed case, lowercase first', isIsogram('alphAbet'), 0);
OUTPUT = cmprep('hypothetical isogrammic word with hyphen', isIsogram('thumbscrew-japingly'), 1);
OUTPUT = cmprep('hypothetical word with duplicated character following hyphen', isIsogram('thumbscrew-jappingly'), 0);
OUTPUT = cmprep('isogram with duplicated hyphen', isIsogram('six-year-old'), 1);
OUTPUT = cmprep('made-up name that is an isogram', isIsogram('Emily Jung Schwartzkopf'), 1);
OUTPUT = cmprep('duplicated character in the middle', isIsogram('accentor'), 0);
OUTPUT = cmprep('same first and last characters', isIsogram('angola'), 0);
OUTPUT = cmprep('word with duplicated character and with two hyphens', isIsogram('up-to-date'), 0);
OUTPUT = testCount ' tests. ' passCount ' passes, ' failCount ' failures.';
&CODE = failCount;
