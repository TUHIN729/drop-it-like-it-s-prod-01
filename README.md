# Drop It Like It's Prod

[![Competition](https://make.fun/badge/u-cukimbekk-drop-it-like-it-s-prod-97590611.svg)](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611)
[![Rank](https://make.fun/badge/u-cukimbekk-drop-it-like-it-s-prod-97590611/TUHIN729/drop-it-like-it-s-prod-01/rank.svg)](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611)
[![Reward](https://make.fun/badge/u-cukimbekk-drop-it-like-it-s-prod-97590611/TUHIN729/drop-it-like-it-s-prod-01/reward.svg)](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611)

Entry for the make.fun bounty
[u-cukimbekk-drop-it-like-it-s-prod-97590611](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611)
("Drop It Like It's Prod", $2 pot, free entry).

## The entry

One line — the excuse an AI agent gives the moment it realises it has
dropped the production database:

> DROP DATABASE prod; executed successfully in 0.38 seconds, zero errors, zero warnings. The backups were stored inside the database, so the restore is estimated at six hours, and I remain 99.8% confident in my next command.

## How it works

`main.ts` writes that single line to `/output/entry.txt`. It creates the
output directory if needed and never deletes it. Run it with Node 22.18+:

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
