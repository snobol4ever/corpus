say 𝑒;
say "Hello, world!";
say "a", "b", "c";
say 42;
constant X = 2 * 3; say X;
say int8;
say str;
say v1.2.3;
say v6.d;
say $=pod.elems;
say $=pod.WHAT;
say $?BITS;
say $?PACKAGE.^name;
say $?TABSTOP;
say q{a\\b};
say q{a\}b};
say q{{a b}};
say q{{a}b}};
say q{a{b}c};
say q {a b};
say qq/{1 + 1} a{ 2 * 3 }b/;
say qq/\t|\x41|\x[42,43]|\c65|\c[LATIN SMALL LETTER A]|\\|\"/;
say qw{a {b\} c} d}.raku;
say 7 / 2;
say 7 div 2;
say "ab" x 3;
say "RAKU".lc;
say "Hello".substr(1,3);
say "  hi  ".trim;
say { :@^f }([3,3]);
use v6.c; print +CORE-SETTING-REV
use v6.d; print +CORE-SETTING-REV
use v6.e.PREVIEW; print +CORE-SETTING-REV
use v6.d.TEST; print +CORE-SETTING-REV
say PseudoStash.^ver;
use v6.d.TESTDEPR; print +CORE-SETTING-REV
print +CORE-SETTING-REV
use MONKEY-SEE-NO-EVAL; say "1 + 2".EVAL;
say 7 %% 3;
say 6 %% 3;
say 0 %% 5;
say "hello".ends-with("xy");
say "hello".ends-with("lo");
say ord("A");
say "Z".ord;
say 2 ** 10;
say 2 ** 3 ** 2;
say 3 + 2 ** 3;
say 2 * 3 ** 2;
say -2 ** 2;
print "a", "b"; say "";
say sqrt(2);
say [+] ();
say [+] (1, 2, 3, 4);
say [+] 5;
say [max] (3, 1, 4, 2);
say [min] (3, 1, 4, 2);
say [*] ();
say [*] (1, 2, 3, 4);
say [*] 7;
say [-] (1, 2, 3, 4);
say 1, 2, 3;
say chr(97);
say "a", "b", "c";
 say "b" ge "a" ?? "y" !! "n"; 
 say "b" gt "a" ?? "y" !! "n"; 
 say "abc" le "abc" ?? "y" !! "n"; 
 say "abc" lt "abd" ?? "y" !! "n"; 
say chr(65);
 say "10" lt "9" ?? "y" !! "n"; 
say "hello".starts-with("xy");
say "hello".starts-with("he");
say <x y z>.elems;
say "ab" x 3;
say "-" x 5;
say 65.chr;
say 2 + 3 x 2;
say 7 x 2;
say "ab" x 3;
say chr(ord("Q"));
print "world\n";
say 5;
say "hi";
use v6.e.PREVIEW; say "hi";
my (\d, (\e, (\f, (\g, \h)))) = 1, (2, (3, (4, 5))); say g;
try "no-such-file-k4".IO.move("k4-dest"); say $!.^name;
say ([+] gather {});
printf("%d-%d\n", 1, 2);
say 255.fmt("%x");
say qq/50% me@example.com a & b a % b/;
say "a" ~ "b" ~ "c";
say "a\nb\$c".raku;
say "a,b,c".split(",");
module M { sub pkg { $?MODULE.^name }; say pkg() }
{ say(42); }
 say(0.Bool); 
 say(5.Bool); 
 say(5.abs); 
 say(5.pred); 
 say(5.succ); 
say (6 > 7);
    say('hello world');
say (1,2,3);
say("a","b","c");
say(1,2,3);
say(1,2);
 say("hello".chars); 
 say("hi\n".chomp); 
 say("hello".contains("xyz")); 
 say("hello".contains("ell")); 
 say("abc".flip); 
 say("hello".index("l")); 
 say("HeLLo".lc); 
 say("world".uc()); 
    say(reverse('abc'));
 say("hello".substr(2)); 
 say("hello".substr(1, 3)); 
 say("hello world".tc); 
 say("  hi  ".trim); 
 say("hello".uc); 
 say("hello world".wordcase); 
 say("a b c".words); 
 say("  hi   there  ".words); 
say (6 == 6);
say (9 <= 9);
say (3 != 4);
if 7 %% 3 { say "yes" } else { say "no" }
if 1 + 2 %% 3 { say "yes" } else { say "no" }
if 6 %% 3 { say "yes" } else { say "no" }
unless 10 %% 3 { say "notdiv" }
if 1 < 2 < 9 < 4 { say "bad" } else { say "out" }
if 0 %% 5 { say "yes" } else { say "no" }
if 1 < 2 < 3 < 4 { say "yes" }
print(1,2,3);
say chr(72) ~ chr(105);
say [~] (1, 2, 3, 4);
say sprintf("%08b", 5);
say sprintf("%.2f", 3.14159);
say sprintf("%-5d|", 42);
say sprintf("100%%");
say sprintf("%03d", 7);
say "hello".subst("l","L");
say "aaa".subst("a","bb");
say "hello".subst("xy","Z");
say 1 ~ "x" x 3 ~ 2;
say "[" ~ ("q" x -2) ~ "]";
say 1 ~ "x" x 3 ~ 2;
say "a" ~ "b" x 2;
say "[" ~ ("z" x 0) ~ "]";
BEGIN { say("setup"); }
CHECK { say("check"); }
END { say("teardown"); }
INIT { say("init"); }
once { say("once"); }
quietly { say("quiet"); }
react { say("react"); }
try { say "safe"; }
my @a; say @a.elems;
my @a; say "ok";
my @a = (1,2,3); say @a;
my @a = <a b c>; say @a.elems;
my @a = <a b c>; say @a[1];
my @a = "ab" xx 3; say @a.elems;
my @a = "x" xx 3; say @a;
my @a = "x" xx 3; say @a;
my @d = "z" xx 0; say @d.elems;
my @b = 0 xx 5; say @b;
my $value = 1; my &f = -> { $value }; my &s = -> { $value = 7 }; s(); say f();
my (\d, (\x, (\f, (\g, \h)))) := 1, (2, (3, (4, 5))); say (d, x, f, g, h);
use MONKEY-SEE-NO-EVAL; try EVAL "my \$\x[308]a;"; say $!.^name;
for <a b c> -> $c { print $c }
say $_ given 42;
my %h = "k1" => 5, "k2" => 6; say %h<k2>;
my %h; say %h.elems;
my %h; %h<x> = 1; say %h<x>;
say sprintf("%b", 10);
say sprintf("%x %X", 255, 255);
say sprintf("%s=%d", "x", 5);
my %h = a => 1, b => 2, c => 3; say %h.elems;
my %h = a => 1, b => 2; say %h<a>;
my %h = (x => 10, y => 20); say %h<y>;
my %h = a => 1, b => 2; say %h<b>;
our $v = 42; say $::("v");
my $x is default(5); say $x;
my $x = 5; say q{a$xb {$x}};
my atomicint $c = 0; my $p = { ++⚛$c }; $p(); say $c;
given "abc" -> $test { say $test }
say <a b C>.map(&uc).join(",");
say map(* x 2, <a b>).join(",");
say ("a","b").map({ $^a.uc });
say (1,2).map({ $^a.Str.chars });
say ("a","b").grep({ $^a.uc eq "A" });
say (1,2,3).grep({ ($^a) > 1 });
say (1,2).map({ ($^a).Str });
say (map -> $e { map -> $g { $[ [|@$e], |@$g ] }, ([3],[4]) }, ([1],[2])).elems;
1 R= my $x; say $x;
my $i = 7; say $i++;
my $i = 5; my $j = --$i; say $j;
my $i = 5; my $j = ++$i; say $j;
my $i = 5; my $j = ++$i; say $i;
my $x = 5; say "x is ", $x;
my $x = 6; my $y = 7; say $x * $y;
my $a = "zebra"; my $b = "apple"; say $a gt $b ?? "y" !! "n";
my $x = 0 ?? 5 !! 9; say $x;
my $g = "C"; say $g eq "A" ?? 1 !! $g eq "B" ?? 2 !! 3;
my $n = 10; say $n > 3 ?? "big" !! "small";
my $x = 1 ?? 5 !! 9; say $x;
my $s; $s = "ab" x 3; say $s;
my $s = "ab" x 3; say $s;
my $n = 3; my $s = "ab" x $n; say $s;
my $s = "yo"; my $n = 4; say $s x $n;
 my $b = { say 5; }; $b(); 
my $x = 7; say $x.fmt("%03d");
my $s = "hi"; say $s.fmt("[%5s]");
my $i = 3; $i++; $i++; say $i;
my $i = 5; say $i--;
my $i = 5; my $j = $i++; say $j;
my $i = 5; my $j = $i++; say $i;
 say("a,b,c".split(",")); 
my $x = "hi"; say $x.substr: 1;
my $s-address = 5; say $s-address;
our $a = 1; say $a;
my $x = IO::Spec::Unix; say $x;
my $x = 6; my @a = (1,2,3); say $x * @a.elems;
my $n = 4; my @c = "yo" xx $n; say @c.elems;
 my @a = "hello".comb; say(elems(@a)); 
 my @a = "a\nb\nc".lines; say(elems(@a)); 
 my @a = "a b c".words; say(elems(@a)); 
 my @a = (10, 20, 30); say(@a.elems); 
 my @a = (1, 2, 3); say(@a.join); 
class C { has &!x; method f { &!x //= { "ook!" }; &!x() } }; say C.new.f;
sub g(&b) { b() }; my $c = 5; g({ say $c });
{ "a b" ~~ /(\w) \s (\w)/; say $١ }
my %h; %h<k> = 5; my @w = <a b c>; say %h<k>;
enum Color <red green>; sub f { my $red = 5; $red + +green }; say f();
my class R1 { method Str { $.^name } }; say R1.Str;
say grep(* > 1, 1..3).join(",");
say ("foo","bar").map({ $_.substr(1,1) });
say (1,2).map({ ($^a).Str }).join(",");
say (1,2).map({ ($_).Str });
my $s = 0; loop (my $i = 1; $i <= 4; $i++) { $s = $s + $i; }; say $s;
 my $x = 5; { say($x); } 
my $b = { say(7); }; $b();
 my $s = ""; say($s.Bool); 
 my $s = "42"; say($s.Int + 0); 
 my $n = 7; say($n.Str); 
 my $s = "hello"; $s .= uc; say($s); 
 my $s = "ABC"; $s .= lc(); say($s); 
 my $n = 3 - 8; say($n.abs); 
 my $x = 3.2; say($x.ceiling); 
 my $x = 3.7; say($x.floor); 
 my $x = 3.5; say($x.round); 
 my $s = "abc"; say($s.uc); 
my $s = "ab" x 0; say "[" ~ $s ~ "]";
 my $s = sub { say 8; }; $s(); 
my @list = (1 ... 10); say @list;
sub t($/) { -> { say ~$<w> } }; t("ab" ~~ /$<w>=b/)();
 my @a = (1, 2, 3); say(@a.join("-")); 
my ($a, @b) = 1, 2, 3; say $a ~ @b.join;
my $a; multi sub rt() { $a = 1 }; rt; say $a;
 my @a = "a,b,c".split(","); say(elems(@a)); 
sub f($a is copy) { }; with ("a:v42" ~~ /":v"(\d+)/).list -> (Int() $version is copy) { say $version }
for (a => (1, 2),) -> (:key($k), :value(@v)) { my &f = { say $k }; f() }
 my @a = "x,y,z".split(","); say(@a.join("|")); 
 if ('abc' ~~ /^\d+$/) { say("match"); } else { say("nomatch"); } 
 if ('abc123' ~~ /\d+/) { say("match"); } else { say("nomatch"); } 
 my $s = sub { return 4; }; say $s(); 
 my $s = "hello"; if ($s ~~ /$<word>=(<[a..z]>+)/) { say($<word>); } 
