/*----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------*/
// test.sc -- the Exercism tests of bob, in Snocone: each case of exercism/snobol4 4830193's
// exercises/practice/bob/test.sno, one line each, calling response() of bob.sc. It prints one line a
// case (... OK or ... FAIL) and the count, as the SNOBOL4 test does, and ends with &CODE the failures.
/*----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------*/
import "bob";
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
OUTPUT = cmprep('asking a question', response('Does this cryogenic chamber make me look fat?'), 'Sure.');
OUTPUT = cmprep('shouting', response('WATCH OUT!'), 'Whoa, chill out!');
OUTPUT = cmprep('forceful question', response("WHAT'S GOING ON?"), "Calm down, I know what I'm doing!");
OUTPUT = cmprep('silence', response(''), 'Fine. Be that way!');
OUTPUT = cmprep('stating something', response('Tom-ay-to, tom-aaaah-to.'), 'Whatever.');
OUTPUT = cmprep('asking a numeric question', response('You are, what, like 15?'), 'Sure.');
OUTPUT = cmprep('asking gibberish', response('fffbbcbeab?'), 'Sure.');
OUTPUT = cmprep('question with no letters', response('4?'), 'Sure.');
OUTPUT = cmprep('non-letters with question', response(':) ?'), 'Sure.');
OUTPUT = cmprep('prattling on', response('Wait! Hang on. Are you going to be OK?'), 'Sure.');
OUTPUT = cmprep('ending with whitespace', response('Okay if like my  spacebar  quite a bit?' '   '), 'Sure.');
OUTPUT = cmprep('multiple line question', response(CHAR(10) 'Does this cryogenic chamber make me look fat?' CHAR(10) 'No.'), 'Whatever.');
OUTPUT = cmprep('multiple line question', response(CHAR(10) 'Does this cryogenic chamber make' CHAR(10) ' me look fat?'), 'Sure.');
OUTPUT = cmprep('shouting gibberish', response('FCECDFCAAB'), 'Whoa, chill out!');
OUTPUT = cmprep('shouting a statement containing a question mark', response('DO LIONS EAT PEOPLE? AHHHHH.'), 'Whoa, chill out!');
OUTPUT = cmprep('shouting numbers', response('1, 2, 3 GO!'), 'Whoa, chill out!');
OUTPUT = cmprep('shouting with special characters', response('ZOMG THE %^*@#$(*^ ZOMBIES ARE COMING!!11!!1!'), 'Whoa, chill out!');
OUTPUT = cmprep('shouting with no exclamation mark', response('I HATE THE DENTIST'), 'Whoa, chill out!');
OUTPUT = cmprep('prolonged silence', response('          '), 'Fine. Be that way!');
OUTPUT = cmprep('alternate silence', response(CHAR(9) CHAR(9) CHAR(9) CHAR(9) CHAR(9) CHAR(9) CHAR(9) CHAR(9) CHAR(9) CHAR(9)), 'Fine. Be that way!');
OUTPUT = cmprep('other whitespace', response(CHAR(10) CHAR(13) ' ' CHAR(9)), 'Fine. Be that way!');
OUTPUT = cmprep('talking forcefully', response('Hi there!'), 'Whatever.');
OUTPUT = cmprep('using acronyms in regular speech', response("It's OK if you don't want to go work for NASA."), 'Whatever.');
OUTPUT = cmprep('no letters', response('1, 2, 3'), 'Whatever.');
OUTPUT = cmprep('statement containing question mark', response('Ending with ? means a question.'), 'Whatever.');
OUTPUT = cmprep('starting with whitespace', response('         hmmmmmmm...'), 'Whatever.');
OUTPUT = cmprep('non-question ending with whitespace', response('This is a statement ending with whitespace' '      '), 'Whatever.');
OUTPUT = testCount ' tests. ' passCount ' passes, ' failCount ' failures.';
&CODE = failCount;
