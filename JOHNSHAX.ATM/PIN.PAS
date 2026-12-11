{$N-,E-}
{$M 4096,0,8192}
{
  EASY MONEY  --  PIN identification demo for the Atari Portfolio.

  A clean-room recreation of the cash-machine routine the kid runs in
  Terminator 2: Judgment Day (1991), written from the film's on-screen
  behaviour.  Compiles to a tiny 8086 / DIP-DOS executable.

  Run it as  PIN        to reveal the film's number (9003), or
             PIN 1234   to force your own four-digit number.
}

program EasyMoney;

uses Dos;

const
  CardPin  = '9003';    { the number the machine settles on in the film }
  Columns  = 39;        { one short of the Portfolio's 40-column screen }
  Churn    = 14;        { full-width rows before the search narrows }
  Reveals  = 10;        { how many times the answer flashes up }

var
  code : String[4];
  r, w : Integer;
  trim : Integer;       { 2, then 1, then 2 ... as the band tightens }
  regs : Registers;     { for the exit-to-A: DOS call }

{ A run of n random decimal digits, built one glyph at a time. }
function Scramble(n : Integer) : String;
var
  out : String;
  k   : Integer;
begin
  out := '';
  for k := 1 to n do
    out := out + Chr(Ord('0') + Random(10));
  Scramble := out;
end;

begin
  Randomize;

  code := CardPin;
  if ParamCount >= 1 then
    if Length(ParamStr(1)) = 4 then
      code := ParamStr(1);

  { 1 -- the title card: each letter drawn from its own glyph, with
    IDENTIFICATION / PROGRAM alongside as in the film; inside 40 columns }
  WriteLn;
  WriteLn('PPPPP  IIIIIII  N     N');
  WriteLn('P   P     I     NN    N IDENTIFICATION');
  WriteLn('PPPPP     I     N N   N');
  WriteLn('P         I     N  N  N   PROGRAM');
  WriteLn('P         I     N   N N');
  WriteLn('P      IIIIIII  N    NN');
  WriteLn;
  Write('Strike a key when ready ...');
  ReadLn;

  { 2 -- the reference ruler: 1..0 three times, the last run losing its 9 }
  WriteLn;
  WriteLn('123456789012345678901234567890123456780');

  { 3 -- the search: fourteen full rows stream past }
  for r := 1 to Churn do
    WriteLn(Scramble(Columns));

  { 4 -- lock-on: the band tightens five rows at a time, 2 off then 1 off }
  w := Columns - 1;
  trim := 2;
  while w >= 4 do
  begin
    for r := 1 to 5 do
      WriteLn(Scramble(w));
    w := w - trim;
    trim := 3 - trim;         { flips 2 <-> 1 }
  end;

  { 5 -- locked: the number, then the identification line }
  for r := 1 to Reveals do
    WriteLn(code);
  WriteLn;
  WriteLn('IDENTIFICATION COMPLETE -- PIN ', code);

  { leave the user on drive A: (the card) as we bow out --
    DOS "select disk", DL = 0 selects A: and the shell keeps it }
  regs.AH := $0E;
  regs.DL := 0;
  MsDos(regs);
end.
