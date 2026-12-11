# JOHNSHAX.ATM — "EASY MONEY"

**A clean-room re-creation of the *Terminator 2* ATM-hack gag, as a tiny DOS program for the Atari Portfolio.** — v1.00

In *Terminator 2: Judgment Day* (1991), a young John Connor attaches a palmtop to
a cash machine, taps a key, and watches it churn through digits until it lands on
the card's PIN. That palmtop was a real, shipping machine — the **Atari
Portfolio** (1989), the first pocket MS-DOS computer. The real Portfolio could
never have done any such thing; the gag is pure Hollywood. But the computer on
screen was genuine, so here is a little program that behaves the way the film's
one appears to, running on the Portfolio's own DIP-DOS.

It's named for the folder it hides in: `JOHNSHAX.ATM` — John's ATM hack.

## Clean-room

`PIN.PAS` was written from scratch, from the **on-screen behaviour of the film**
— the title card, the racing digits, the narrowing search, the reveal — not
derived from anyone else's code. The effect belongs to the movie; the
implementation here is original.

## What it does

```
PIN          runs with the number the film lands on, 9003.
PIN 4821     uses any four-digit number of your own instead.
```

Anything that isn't exactly four digits is ignored and the default stands. On
screen you get a `PIN IDENTIFICATION PROGRAM` title card, a 39-wide row of
reference digits (sized for the Portfolio's 40-column screen), fourteen rows of
racing numbers while it "searches", the field narrowing five rows at a time, and
finally the answer flashed ten times with a closing identification line. It
exits to an `a>` prompt, as the film does.

## Building

Compiled with **Turbo Pascal 5.5** (a free Borland antique). Two directives make
it load on the palmtop:

- `{$N-,E-}` — software reals only, **no 80x87 coprocessor code** and no
  emulator (the Portfolio's 80C88 has no FPU).
- `{$M 4096,0,8192}` — a 4 KB stack and an **8 KB maximum heap**. A stock TP EXE
  asks DOS for all available memory at launch, which DIP-DOS refuses with an
  "Exec error"; capping the request to a small, fixed footprint lets it load.

Headless compile (DOSBox + TP 5.5):

```sh
SDL_VIDEODRIVER=dummy dosbox -c "mount c <dir>" -c "c:" -c "TPC PIN.PAS" -c exit
```

## The on-screen readme

`JOHNSHAX.ATM/README.TXT` is generated from `tools/README.src.txt`:

```sh
node tools/justify-readme.mjs
```

It wraps the prose to 39 columns and **fully justifies** it (distributing spaces
between words, with a small hyphenation dictionary that leaves proper nouns and
the film title intact), and writes **CRLF** line endings so DIP-DOS `TYPE`
renders it cleanly instead of stair-stepping. `readme.bat` (`cls` + `type
readme.txt /p`) pages it a screenful at a time.

## Layout

```
JOHNSHAX.ATM/      the payload, exactly as it sits in C:\SYSTEM\ on the Portfolio
  PIN.EXE          compiled, ~4 KB, runs on DIP-DOS 2.11
  PIN.PAS          the Turbo Pascal source (shipped beside the EXE)
  readme.bat       pages the readme   (cls + type readme.txt /p)
  README.TXT       the on-screen readme, justified to 39 cols, CRLF
tools/
  README.src.txt   editable source for README.TXT
  justify-readme.mjs  README.src.txt -> README.TXT  (no dependencies)
```

## On a real Portfolio

Copy the four files in `JOHNSHAX.ATM/` onto the machine (a memory card, or a
serial transfer) and run `PIN`. It fits comfortably on a stock 128 KB unit.

## Shipped in GenX-DOS

It also lives as a hidden easter egg in the Atari Portfolio bundle on
[GenX-DOS](https://genx-dos.fun), tucked into `C:\SYSTEM\JOHNSHAX.ATM` on every
machine — there for anyone who goes exploring.

## Licence

[MIT](LICENSE) © 2026 Retro Jack.
