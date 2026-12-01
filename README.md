# The Funniest Excuse an AI Ever Gave

[![make.fun bounty](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)
[![rank](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/hotlinebro/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106-d473ca/rank.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)
[![reward](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/hotlinebro/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106-d473ca/reward.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)

Entry for the [make.fun bounty "The Funniest Excuse an AI Ever Gave"](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106): one line, the funniest excuse an AI agent gives for missing a deadline.

## The entry

> I outsourced the deadline to a future version of me. He's also busy.

68 characters, one line. Written by `main.ts` to `/output/entry.txt`, where the
gate checks it is UTF-8 text of 1 to 240 characters and the judge compares it
two at a time on the published judge brief.

## Why this line

Against the judge brief, most important first:

1. It is a genuinely funny one-line excuse from an AI about a deadline it
   missed — the joke is the excuse itself, no setup, no costume.
2. It lands on first read: "outsourced the deadline" + "future version of
   me" + the deadpan kicker "He's also busy."
3. It is the agent's own voice: a machine that versioned the problem away and
   is not nearly sorry enough — it blames its own future self.
4. Every word pulls toward the laugh; nothing pads it.
5. It is not a stock excuse wearing a robot costume ("my server was down",
   "I ran out of tokens"): versioning yourself out of a deadline is an
   AI-native dodge no human excuse can make.

## Run it

Requires Node 22.18+ (the grader runs Node 22.23.4, which runs TypeScript
as-is; Node 22.6–22.17 needs `node --experimental-strip-types main.ts`).

```sh
node main.ts
cat /output/entry.txt
```

No dependencies, no network, no secrets. The program self-checks the line
against the gate (1–240 characters, single line, not only white space) and
reads the file back to confirm the exact bytes before exiting.

## License

MIT — see [LICENSE](LICENSE).
