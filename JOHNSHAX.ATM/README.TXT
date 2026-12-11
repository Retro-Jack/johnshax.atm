EASY MONEY
==========

A  little  keepsake  tucked away in the
Portfolio's  SYSTEM folder: a re-creat-
ion  of  the  cash-machine  stunt  from
Terminator   2:  Judgment  Day  (1991),
where  a  palmtop just like this one is
attached  to  an  ATM and talks the PIN
out of it.

The  real  Atari Portfolio could not do
any  such  thing  --  the  gag  is pure
Hollywood -- but the little computer on
screen  was genuine, so we've recreated
the  movie  effect here in an authentic
environment.


RUNNING IT
----------

  PIN        the number the film lands
             on, 9003.

  PIN 4821   any four-digit number of
             your own instead.

Anything   that  is  not  exactly  four
digits   is  ignored  and  the  default
stands.


WHAT YOU SEE
------------

  1. A title card -- PIN IDENTIFICATION
     PROGRAM -- then a pause.
  2. A row of reference digits, 39 wide
     to suit the 40-column screen.
  3. Fourteen rows of racing numbers
     while it "searches".
  4. The field narrowing, five rows at
     a time, until it closes in.
  5. The answer, flashed ten times, and
     a closing identification line.


HOW IT WORKS
------------

No  magic, just a short Pascal program;
PIN.PAS  is  here  beside it if you are
curious. The racing digits are ordinary
pseudo-random  numbers and the "result"
is  simply  printed at the end. It only
ever looks clever.

Built small and plain so it runs on the
Portfolio's own DIP-DOS.
