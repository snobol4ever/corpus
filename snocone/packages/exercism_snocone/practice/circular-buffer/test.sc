/*----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------*/
// test.sc -- the Exercism tests of circular-buffer, in Snocone: each case of exercism/snobol4 4830193's
// exercises/practice/circular-buffer/test.sno, one line each, calling run() of circular-buffer.sc. It prints one line a
// case (... OK or ... FAIL) and the count, as the SNOBOL4 test does, and ends with &CODE the failures.
/*----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------*/
import "circular-buffer";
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
OUTPUT = cmprep('reading empty buffer should fail', run(1, 'R'), 'R-');
OUTPUT = cmprep('can read an item just written', run(1, 'W1 R'), 'W+R1');
OUTPUT = cmprep('each item may only be read once', run(1, 'W1 R R'), 'W+R1R-');
OUTPUT = cmprep('items are read in the order they are written', run(2, 'W1 W2 R R'), 'W+W+R1R2');
OUTPUT = cmprep("full buffer can't be written to", run(1, 'W1 W2'), 'W+W-');
OUTPUT = cmprep('a read frees up capacity for another write', run(1, 'W1 R W2 R'), 'W+R1W+R2');
OUTPUT = cmprep('read position is maintained even across multiple writes', run(3, 'W1 W2 R W3 R R'), 'W+W+R1W+R2R3');
OUTPUT = cmprep("items cleared out of buffer can't be read", run(1, 'W1 C R'), 'W+CR-');
OUTPUT = cmprep('clear frees up capacity for another write', run(1, 'W1 C W2 R'), 'W+CW+R2');
OUTPUT = cmprep('clear does nothing on empty buffer', run(1, 'C W1 R'), 'CW+R1');
OUTPUT = cmprep('overwrite acts like write on non-full buffer', run(2, 'W1 O2 R R'), 'W+OR1R2');
OUTPUT = cmprep('overwrite replaces the oldest item on full buffer', run(2, 'W1 W2 O3 R R'), 'W+W+OR2R3');
OUTPUT = cmprep('overwrite replaces the oldest item remaining in buffer following a read', run(3, 'W1 W2 W3 R W4 O5 R R R'), 'W+W+W+R1W+OR3R4R5');
OUTPUT = cmprep('initial clear does not affect wrapping around', run(2, 'C W1 W2 O3 O4 R R R'), 'CW+W+OOR3R4R-');
OUTPUT = testCount ' tests. ' passCount ' passes, ' failCount ' failures.';
&CODE = failCount;
