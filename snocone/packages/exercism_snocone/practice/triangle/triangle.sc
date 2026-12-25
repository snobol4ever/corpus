/*----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------*/
// triangle: 1 when the sides 'a;b;c' make a triangle of the kind asked (equilateral, isosceles
// or scalene), else 0. A triangle has every side above 0 and no side longer than the other two.
/*----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------*/
function triangle(kind, sides) a, b, c {
    sides ? (POS(0) BREAK(';') . a ';' BREAK(';') . b ';' REM . c);
    triangle = 0;
    if (~GT(a, 0)) return;
    if (~GT(b, 0)) return;
    if (~GT(c, 0)) return;
    if (LT(a + b, c)) return;
    if (LT(b + c, a)) return;
    if (LT(a + c, b)) return;
    if (IDENT(kind, 'equilateral')) {
        if (EQ(a, b)) { if (EQ(b, c)) triangle = 1; }
    } else if (IDENT(kind, 'isosceles')) {
        if (EQ(a, b)) triangle = 1;
        if (EQ(b, c)) triangle = 1;
        if (EQ(a, c)) triangle = 1;
    } else {
        if (NE(a, b)) { if (NE(b, c)) { if (NE(a, c)) triangle = 1; } }
    }
    return;
}
