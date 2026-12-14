# Alarm Clock Excuse

[![make.fun bounty](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496)
[![rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496/caplost199/alarm-clock-excuse/rank.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496)
[![reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496/caplost199/alarm-clock-excuse/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496)

A deterministic Node program that writes one funny line — an alarm clock's own excuse for not waking you — to `entry.txt`. No network, no randomness. The program self-checks that the entry is a single line of 1–200 characters and writes it without a trailing newline.

## Run

```bash
MAKEFUN_OUTPUT_DIR=/tmp/out-alarm node main.ts
cat /tmp/out-alarm/entry.txt
```

If `MAKEFUN_OUTPUT_DIR` is not set, output goes to `/output/entry.txt`.
