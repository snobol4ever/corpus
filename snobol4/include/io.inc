*---------------------------------------------------------------------------------------------------
* Provide SPITBOL input/output semantics within SNOBOL4 programs.
* Make INPUT() and OUTPUT() functions still accessible.
* Map INPUT() and OUTPUT() functions to the following user defined functions.
* The recognition and interpretation of the options is incomplete.
*---------------------------------------------------------------------------------------------------
               DEFINE('input_(name,channel,fileName)bch,cmd,maxreclen,opts,options')
               DEFINE('output_(name,channel,fileName)bch,cmd,maxreclen,opts,options')
               OPSYN('input__', 'INPUT')
               OPSYN('output__', 'OUTPUT')
*  Guard: OPSYN of INPUT/OUTPUT is forbidden under SPITBOL (error 248).
*  Skip remap under SPITBOL, told as IsSpitbol() of is.inc tells it (FENCE is a built-in pattern in CSNOBOL4 2.x too, so it cannot tell).
               dPATTERN       =  REPLACE(DATATYPE(LEN(1)), &LCASE, &UCASE)
               DIFFER(.NAME, 'NAME')                                                :S(io_no_remap)
               OPSYN('INPUT',  'input_')
               OPSYN('OUTPUT', 'output_')
io_no_remap
*  SPITBOL has no IO_FINDUNIT: give it one that hands out units from 256 down, as CSNOBOL4 does.
               IDENT(.NAME, 'NAME')                                                 :S(io_unit_end)
               DEFINE('IO_FINDUNIT()')
               io_unit        =  257                                                :(io_unit_end)
IO_FINDUNIT    io_unit        =  io_unit - 1
               IO_FINDUNIT    =  io_unit                                            :(RETURN)
io_unit_end
               ioFileOptDash  =  (  '-l'
+                                   SPAN(digits) . maxreclen . *assign(.options, *(options maxreclen))
+                                |  '-m' SPAN(digits)
+                                |  '-a' . *assign(.options, *(options 'a'))
+                                |  '-w' . *assign(.options, *(options 'w'))
+                                )
               ioFileOptList  =  *ioFileOptDash (SPAN(' ,') *ioFileOptList | epsilon)
               ioFileOptPat   =  '[' *ioFileOptList ']'
               ioFileOptPat0  =  *ioFileOptPat | epsilon
               ioCmdDlmtPat1  =  LEN(1) $ bch BREAK(*bch) . cmd *bch
               ioCmdDlmtPat2  =  LEN(1) REM . cmd                                   :(io_end)
input_         io             =  .input__                                           :(io)
output_        io             =  .output__                                          :(io)
io             fileName       POS(0) '!' ioCmdDlmtPat1 ioFileOptPat0 = '|' cmd      :S(io1)
               fileName       POS(0) '!' ioCmdDlmtPat2 = '|' cmd                    :S(io1)
               fileName       ioFileOptPat =                                        :S(io1)
io1            options        =  IDENT(maxreclen) options 1024
               APPLY(io, name, channel, options, fileName)                          :S(RETURN)F(FRETURN)
io_end
