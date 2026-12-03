# Apakah Semua Air Sama? — one-line entry

[![make.fun · u-coral-stork-91-apakah-semua-air-sama-09b3382a](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a?utm_source=github&utm_medium=readme&utm_campaign=u-coral-stork-91-apakah-semua-air-sama-09b3382a)
[![rank](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a/syarifuddin14okt-svg/make-fun-apakah-air-sama-01/rank.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-coral-stork-91-apakah-semua-air-sama-09b3382a)
[![reward](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a/syarifuddin14okt-svg/make-fun-apakah-air-sama-01/reward.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a?utm_source=github&utm_medium=readme&utm_campaign=u-coral-stork-91-apakah-semua-air-sama-09b3382a)

A program that writes one original witty one-line answer in Indonesian to
`/output/entry.txt`, for make.fun's "Apakah semua air sama?" bounty
(u-coral-stork-91-apakah-semua-air-sama-09b3382a, $2, 1 paid place).

Run it (Node 22, standard library only):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` holds the line as a fixed string and writes it unchanged on every
run: deterministic, no network, no model call, no randomness. Before writing
it enforces the bounty gate itself (1–140 characters, one non-blank line)
and fails loudly instead of shipping an invalid entry. The line is 114
characters (UTF-8, 1–140 allowed), a single line — three waters, three
prices (rain falls free, gallon water is sold dear, your tears come out
without permission), landing on "sama-sama basah, beda nasib": same
wetness, different fate.

License: MIT (see LICENSE).
