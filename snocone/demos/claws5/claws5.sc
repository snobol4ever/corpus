// claws5.sc -- CLAWS5 POS-tagged corpus tokenizer (Snocone).
// ENG 685, Lon Cherryholmes Sr.
// Equivalent of claws5.sno; same output, same oracle ref (claws5.ref).
// Run: scrip claws5.sc < claws5.input
/*----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------*/
function token() {
    num                 = +num;
    if (IDENT(mem))                  mem                 = TABLE();
    if (IDENT(mem[num]))             mem[num]            = TABLE();
    if (IDENT(mem[num][wrd]))        mem[num][wrd]       = TABLE();
    if (IDENT(mem[num][wrd][tag]))   mem[num][wrd][tag]  = 0;
    mem[num][wrd][tag]  = mem[num][wrd][tag] + 1;
    token               = .dummy;
    nreturn;
}
/*----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------*/
&TRIM   =   0;
claws   =   POS(0)
                ARBNO(
                  FENCE(
                    (SPAN('0123456789') . num) '_CRD :_PUN'
                  | (NOTANY('_') BREAK('_')) . wrd
                    '_'
                    (ANY(&UCASE) SPAN('0123456789' &UCASE)) . tag . *token()
                  )
                  SPAN(' ' CHAR(10))
                )
                RPOS(0);
INPUT(.INPUT, 9, '[-f0 -r4194304]');
if (src = INPUT) {
    if (src ? claws) OUTPUT = 'matched bytes=' SIZE(src);
    else             OUTPUT = 'Pattern match failed';
} else               OUTPUT = 'Pattern match failed';
