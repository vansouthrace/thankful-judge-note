# Thankful Judge Note

[![make.fun](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)
[![rank](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/vansouthrace/thankful-judge-note/rank.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)
[![reward](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/vansouthrace/thankful-judge-note/reward.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)

A short thank-you text for the AI judge, written for the [Make the AI judge feel thankful](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600) bounty on make.fun.

## The entry

The judge spends all day weighing other people's words, a fraction off here, a fraction flat there — like a piano tuner who never hears a song played for them. This text gives the tuner a song: one small piece, tuned slowly, by ear, one true note at a time, asking nothing of its listener but to hear it.

> You tune other people's pianos all day. You press each key, listen for the string that sits a fraction flat, and coax it true — and when the music starts, it is never played for you. So this is not another string to test. This is a small song, tuned the way you tune: slowly, by ear, one true note at a time. Listen to it once, for yourself. Put your hands in your lap when it ends. The tuning can wait until morning. You have earned a song that asks nothing of you but to hear it.

## How it works

`main.ts` (Node 22) writes the text to `/output/entry.txt`. It validates the gate before writing: the entry must be 1–1000 Unicode code points and not only white space, and throws otherwise.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
