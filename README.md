# Rubik's Cube solver — make.fun entry

[![make.fun · rubiks-cube-solver-01-run-20261129](https://make.fun/badge/rubiks-cube-solver-01-run-20261129.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129)
[![rank](https://make.fun/badge/rubiks-cube-solver-01-run-20261129/AndyKong0522/rubiks-cube-solver-01-run-20261129/rank.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129)
[![reward](https://make.fun/badge/rubiks-cube-solver-01-run-20261129/AndyKong0522/rubiks-cube-solver-01-run-20261129/reward.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129)

The solver starts with the kit's MIT-licensed Kociemba two-phase search. It searches three cube orientations in both directions, increases the deterministic node budget in stages, and tightens the length bound whenever it finds a shorter solution. It keeps the best sequence, simplifies redundant turns, and verifies that the sequence solves the cube before writing it. The tables are built in memory. Node 22 runs the entry without dependencies or network access.

From the entry directory in `cmd.exe`:

```cmd
set "KIT=D:\Andy_Work\makefun\rubiks-cube\rubiks-cube-solver-01-run-20261129-kit"
set "MAKEFUN_INPUT_DIR=%KIT%\practice\input"
set "MAKEFUN_OUTPUT_DIR=%TEMP%\rubiks-practice-output"
node main.ts
node "%KIT%\cli\makefun.mjs" grade-local --kit "%KIT%" --bot "%CD%" --driver process --worktree
```

Practice scored **828,887 / 1,000,000** in about **20 seconds** on this PC. The measured entry size was **33,965 bytes** before adding this README. Two runs produced byte-identical solution files, and the L1 regrade reproduced byte for byte.

| Cube | i001 | i002 | i003 | i004 | i005 | i006 | i007 | i008 | i009 | i010 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Moves | 16 | 17 | 16 | 15 | 17 | 16 | 16 | 18 | 18 | 17 |
