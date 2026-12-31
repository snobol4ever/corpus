* (c) Copyright 1976 Bell Telephone Laboratories, Inc.
* (c) Copyright 1986, 1998 Catspaw, Inc.
* Program material provided courtesy of Dr. James F. Gimpel.
* Permission to distribute these programs was obtained by
* Catspaw, Inc. from James F. Gimpel and AT&T Bell Laboratories.
* Catspaw, Inc. grants permission to make and distribute verbatim
* copies of these programs provided the copyright notice and this
* permission notice are preserved on all copies.
* Catspaw, Inc. further grants permission to incorporate these
* programs and functions into programs you are developing for any
* commercial or non-commercial purpose.
* STACK.inc - STACK(SUF) will create unique stack functions
*	      with the given suffix.  STACK('A') will
*	      create functions PUSHA(V), POPA(), and TOPA().
*
-INCLUDE "repl.inc"
	DEFINE('STACK(SUF)S')
	DATA('LINK(VALUE,NEXT)')		:(STACK_END)
STACK	S  =
+	'PUSHSUF    STACK_SUF = LINK(V,STACK_SUF)           ;'
+	'           PUSHSUF = .VALUE(STACK_SUF)	:(NRETURN);'
+	'POPSUF     IDENT(STACK_SUF)		:S(FRETURN);'
+	'           POPSUF = VALUE(STACK_SUF)               ;'
+	'           STACK_SUF = NEXT(STACK_SUF)	:(RETURN);'
+	'TOPSUF     IDENT(STACK_SUF)		:S(FRETURN);'
+	'           TOPSUF = .VALUE(STACK_SUF)	:(NRETURN);'
	CODE(REPL(S,'SUF',SUF))
	DEFINE('PUSH' SUF '(V)')
	DEFINE('POP'  SUF '()' )
	DEFINE('TOP'  SUF '()' )		:(RETURN)
STACK_END
