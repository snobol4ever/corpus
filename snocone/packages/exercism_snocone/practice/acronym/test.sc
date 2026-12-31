/*----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------*/
// test.sc -- the Exercism tests of acronym, in Snocone: each case of exercism/snobol4 4830193's
// exercises/practice/acronym/test.sno, one line each, calling abbreviate() of acronym.sc. It prints one line a
// case (... OK or ... FAIL) and the count, as the SNOBOL4 test does, and ends with &CODE the failures.
/*----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------*/
import "acronym";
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
OUTPUT = cmprep('basic', abbreviate('Portable Network Graphics'), 'PNG');
OUTPUT = cmprep('lowercase words', abbreviate('Ruby on Rails'), 'ROR');
OUTPUT = cmprep('punctuation', abbreviate('First In, First Out'), 'FIFO');
OUTPUT = cmprep('all caps word', abbreviate('GNU Image Manipulation Program'), 'GIMP');
OUTPUT = cmprep('punctuation without whitespace', abbreviate('Complementary metal-oxide semiconductor'), 'CMOS');
OUTPUT = cmprep('very long abbreviation', abbreviate('Rolling On The Floor Laughing So Hard That My Dogs Came Over And Licked Me'), 'ROTFLSHTMDCOALM');
OUTPUT = cmprep('consecutive delimiters', abbreviate('Something - I made up from thin air'), 'SIMUFTA');
OUTPUT = cmprep('apostrophes', abbreviate("Halley's Comet"), 'HC');
OUTPUT = cmprep('underscore emphasis', abbreviate('The Road _Not_ Taken'), 'TRNT');
OUTPUT = testCount ' tests. ' passCount ' passes, ' failCount ' failures.';
&CODE = failCount;
