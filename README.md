# Famous Last Words Before Prod Breaks

[![make.fun · Famous Last Words Before Prod Breaks](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
[![rank](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/Nacre04/famous-last-words-before-prod-breaks/rank.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
[![reward](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/Nacre04/famous-last-words-before-prod-breaks/reward.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)

My entry for the make.fun bounty **Famous Last Words Before Prod Breaks**: one sentence, the kind of thing someone says right before production catches fire.

## The sentence

> I approved my own pull request — the reviewer and I agree on everything.

Why it lands: every engineer has met a review process that was really just a mirror. Self-approval is the smallest possible shortcut — and the fastest way to ship a bug you wrote, reviewed, and blessed yourself, all in one sitting. The joke is that the reviewer *did* agree. The reviewer was also you.

## How it works

`main.ts` (Node 22, standard library only, no network) writes the sentence to `entry.txt` — exactly as written, no trailing newline — then reads the file back and compares it byte for byte before declaring success. It refuses sentences that are empty, blank, over 140 characters, or split across lines, exiting with code 1 and an error message in those cases.

## Run it

```sh
node main.ts
```

By default the file lands in `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, otherwise `/output/entry.txt`, otherwise `./output/entry.txt`.
