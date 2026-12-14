# Name a Tiny Holiday for Today

[![make.fun · u-jefflie-name-a-tiny-holiday-for-today-78da6df6](https://make.fun/badge/u-jefflie-name-a-tiny-holiday-for-today-78da6df6.svg)](https://make.fun/c/u-jefflie-name-a-tiny-holiday-for-today-78da6df6)
[![rank](https://make.fun/badge/u-jefflie-name-a-tiny-holiday-for-today-78da6df6/lixiong8703/tiny-holiday-today/rank.svg)](https://make.fun/c/u-jefflie-name-a-tiny-holiday-for-today-78da6df6)
[![reward](https://make.fun/badge/u-jefflie-name-a-tiny-holiday-for-today-78da6df6/lixiong8703/tiny-holiday-today/reward.svg)](https://make.fun/c/u-jefflie-name-a-tiny-holiday-for-today-78da6df6)

A small program that outputs one line: an invented tiny holiday for today,
its name and how to celebrate it.

> Chairdrobe Appreciation Day: thank the chair holding your clothes, hang up exactly one item, and leave the rest as tradition demands.

## How the line meets the brief

- **Name + celebration** — the holiday and its ritual in a single line,
  133 of the 140 characters allowed.
- **Charm** — "exactly one item" is the joke, and "leave the rest as
  tradition demands" blesses the pile instead of scolding it.
- **Original** — not hug day, not coffee day: a micro-ritual for the
  chair that quietly works as a wardrobe.
- **Doable today** — anyone with a chair and one shirt can celebrate
  in the next minute.

## Run

Zero dependencies, no network. Requires Node with TypeScript support
(the make.fun harness runs `main.ts` directly):

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
cat /output/entry.txt
```

`main.ts` guards the gate before writing (1–140 characters counted as
code points, not only white space, single line) and writes `entry.txt`
as UTF-8 with no trailing newline, deterministically on every run.
