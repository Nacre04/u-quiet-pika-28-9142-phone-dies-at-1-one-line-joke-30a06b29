# Phone Dies at 1%: One-Line Joke Contest

[![make.fun · Phone Dies at 1%: One-Line Joke Contest](https://make.fun/badge/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29)
[![rank](https://make.fun/badge/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29/Nacre04/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29/rank.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29)
[![reward](https://make.fun/badge/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29/Nacre04/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29/reward.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29)

My entry for the make.fun bounty **Phone Dies at 1%: One-Line Joke Contest**: one funny line about the moment a phone hits 1% battery and dies.

## The joke

> I typed 'I love you' at 1% and my phone died on the 'u' — even my battery had commitment issues.

Why it lands: everyone has typed a goodbye text one letter per second while the last bar blinked. The phone dying mid-word — on the 'u' of "I love you" — is the most relatable heartbreak a battery can cause, and blaming it on commitment issues turns the panic into a punchline you laugh with, not at.

## How it works

`main.ts` (Node 22, standard library only, no network) writes the line to `entry.txt` — exactly as written, no trailing newline — then reads the file back and compares it byte for byte before declaring success. It refuses entries that are empty, blank, over 140 characters, or split across lines, exiting with code 1 and an error message in those cases.

## Run it

```sh
node main.ts
```

By default the file lands in `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, otherwise `/output/entry.txt`, otherwise `./output/entry.txt`.
