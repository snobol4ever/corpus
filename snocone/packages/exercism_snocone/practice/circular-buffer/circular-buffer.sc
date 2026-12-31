/*----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------*/
// circular-buffer: run a list of operations on a buffer of the given capacity and answer what
// each one did, joined: Wn write n (W+ written, W- full), R read (Rn the item, R- empty),
// On overwrite n (O), C clear (C). Any other operation answers 'Invalid operation'.
/*----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------*/
function run(capacity, operations) ws, data, head, tail, count, token, op, item {
    ws = ' ' CHAR(9) CHAR(10) CHAR(13);
    run = '';
    head = 1;
    tail = 1;
    count = 0;
    data = TABLE();
    operations = operations ' ';
    while (operations ? (POS(0) (SPAN(ws) | '') BREAK(ws) . token SPAN(ws)) = ) {
        op = SUBSTR(token, 1, 1);
        if (IDENT(op, 'W')) {
            item = 0 + SUBSTR(token, 2);
            if (LT(count, capacity)) {
                data[tail] = item;
                tail = tail + 1;
                if (GT(tail, capacity)) tail = 1;
                count = count + 1;
                run = run 'W+';
            } else run = run 'W-';
        } else if (IDENT(op, 'R')) {
            if (EQ(count, 0)) run = run 'R-';
            else {
                item = data[head];
                data[head] = '';
                head = head + 1;
                if (GT(head, capacity)) head = 1;
                count = count - 1;
                run = run 'R' item;
            }
        } else if (IDENT(op, 'O')) {
            item = 0 + SUBSTR(token, 2);
            if (EQ(count, capacity)) {
                data[head] = '';
                head = head + 1;
                if (GT(head, capacity)) head = 1;
                count = count - 1;
            }
            data[tail] = item;
            tail = tail + 1;
            if (GT(tail, capacity)) tail = 1;
            count = count + 1;
            run = run 'O';
        } else if (IDENT(op, 'C')) {
            head = 1;
            tail = 1;
            count = 0;
            data = TABLE();
            run = run 'C';
        } else {
            run = 'Invalid operation';
            return;
        }
    }
    return;
}
