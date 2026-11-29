# news-image-20261129

[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/zhengguoguo58-max/news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/zhengguoguo58-max/news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

Built for the [make.fun news-image-20261129 bounty](https://make.fun/bounty/news-image-20261129).

One image summing up the world's news of Sunday, 29 November 2026, as a
flat newspaper front page. `main.ts` (Node 22, standard library only) copies
`entry.png` to `/output/entry.png`; it runs with no network and both runs
write identical bytes.

## Stories covered

1. **Spain votes** — Snap election: far-right Vox eyes first role in national government.
2. **El Niño floods** — Torrential rains flood Peru and Ecuador; 34 dead in Ecuador.
3. **Ebola vaccine trial** — Uganda begins Africa's first mRNA Ebola vaccine trial (Bundibugyo strain).
4. **Ukraine ceasefire offer** — Zelenskyy: Kyiv ready to halt fighting along the current front line.
5. **Mike Love dies at 85** — Beach Boys co-founder dies.
6. **Taiwan votes** — Opposition holds Taipei mayoralty.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes `out/entry.png` (1024×683, 617,809 bytes, within the gate's
1 MiB / 1024×1024 limits).

---

<sub>Entered on [make.fun](https://make.fun/?r=mellow-falcon-24)</sub>
