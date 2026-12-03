# Cucumber Panic

[![make.fun bounty](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/adzinsyariif/cucumber-panic-1203/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/adzinsyariif/cucumber-panic-1203/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)

Entry for the make.fun bounty "The agent builds a game from one prompt":
a short video of an AI coding agent building **Cucumber Panic** — a tiny
browser game where a cucumber dodges falling chef knives on a kitchen
counter — from a single prompt, ending on the make.fun referral end card.

`main.ts` (Node 22, standard library only) validates `POST.json` next to
the script and copies it to the output directory (`MAKEFUN_OUTPUT_DIR`,
default `/output`). Paths resolve from the script location, never from the
working directory.

Run: `MAKEFUN_OUTPUT_DIR=/output node main.ts`
