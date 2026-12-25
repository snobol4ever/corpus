/*----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------*/
// test.sc -- the Exercism tests of triangle, in Snocone: each case of exercism/snobol4 4830193's
// exercises/practice/triangle/test.sno, one line each, calling triangle() of triangle.sc. It prints one line a
// case (... OK or ... FAIL) and the count, as the SNOBOL4 test does, and ends with &CODE the failures.
/*----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------*/
import "triangle";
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
OUTPUT = cmprep('all sides are equal', triangle('equilateral', '2;2;2'), 1);
OUTPUT = cmprep('any side is unequal', triangle('equilateral', '2;3;2'), 0);
OUTPUT = cmprep('no sides are equal', triangle('equilateral', '5;4;6'), 0);
OUTPUT = cmprep('all zero sides is not a triangle', triangle('equilateral', '0;0;0'), 0);
OUTPUT = cmprep('sides may be floats', triangle('equilateral', '0.5;0.5;0.5'), 1);
OUTPUT = cmprep('last two sides are equal', triangle('isosceles', '3;4;4'), 1);
OUTPUT = cmprep('first two sides are equal', triangle('isosceles', '4;4;3'), 1);
OUTPUT = cmprep('first and last sides are equal', triangle('isosceles', '4;3;4'), 1);
OUTPUT = cmprep('equilateral triangles are also isosceles', triangle('isosceles', '4;4;4'), 1);
OUTPUT = cmprep('no sides are equal', triangle('isosceles', '2;3;4'), 0);
OUTPUT = cmprep('first triangle inequality violation', triangle('isosceles', '1;1;3'), 0);
OUTPUT = cmprep('second triangle inequality violation', triangle('isosceles', '1;3;1'), 0);
OUTPUT = cmprep('third triangle inequality violation', triangle('isosceles', '3;1;1'), 0);
OUTPUT = cmprep('sides may be floats', triangle('isosceles', '0.5;0.4;0.5'), 1);
OUTPUT = cmprep('no sides are equal', triangle('scalene', '5;4;6'), 1);
OUTPUT = cmprep('all sides are equal', triangle('scalene', '4;4;4'), 0);
OUTPUT = cmprep('first and second sides are equal', triangle('scalene', '4;4;3'), 0);
OUTPUT = cmprep('first and third sides are equal', triangle('scalene', '3;4;3'), 0);
OUTPUT = cmprep('second and third sides are equal', triangle('scalene', '4;3;3'), 0);
OUTPUT = cmprep('may not violate triangle inequality', triangle('scalene', '7;3;2'), 0);
OUTPUT = cmprep('sides may be floats', triangle('scalene', '0.5;0.4;0.6'), 1);
OUTPUT = testCount ' tests. ' passCount ' passes, ' failCount ' failures.';
&CODE = failCount;
