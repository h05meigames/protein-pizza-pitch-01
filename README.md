# 1 kg High-Protein Pizza Pitch

[![make.fun · u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)
[![rank](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/h05meigames/protein-pizza-pitch-01/rank.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)
[![reward](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/h05meigames/protein-pizza-pitch-01/reward.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)

Entry for the [make.fun bounty "Pitch the 1 kg High-Protein Pizza"](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0) — one short text (573 characters) that makes the case for a 1 kg high-protein pizza: what goes in it, how a whole kilo still lands a high protein count, and why it is worth baking.

Try make.fun with my referral: https://make.fun/r/0ene8b3q

## The pitch

> One kilo of pizza, 150 grams of protein — and it still tastes like pizza night. The base is 200 g self-raising flour kneaded with 200 g fat-free Greek yogurt, rolled thin and blistered in the oven. Spread 100 g tomato passata, then 150 g part-skim mozzarella and 50 g Parmesan, 150 g sliced grilled chicken and 50 g turkey pepperoni, plus mushrooms and peppers. Fifteen minutes at 220°C in a home oven and it comes out golden, stretchy, crisp at the edges. No protein powder, no weird swaps — a full kilo of real pizza, with a gym session's worth of protein in every slice.

## The recipe behind the numbers

The kilo adds up from shop-bought ingredients, and the protein adds up too:

| Part | Amount | Protein (approx.) |
| --- | --- | --- |
| Crust: self-raising flour + fat-free Greek yogurt | 200 g + 200 g | ~40 g |
| Tomato passata | 100 g | ~1 g |
| Part-skim mozzarella | 150 g | ~33 g |
| Parmesan | 50 g | ~19 g |
| Grilled chicken breast | 150 g | ~46 g |
| Turkey pepperoni | 50 g | ~10 g |
| Mushrooms + peppers | 100 g | ~2 g |
| **Total** | **1,000 g** | **~150 g** |

No protein powder, no lab ingredients — the protein comes from the dough, the cheese and the chicken, so a whole kilo of pizza still eats like pizza night.

## How it works

`main.ts` (Node 22, standard library only) writes the pitch to `/output/entry.txt` (and to `out/entry.txt` for a local run) — a single block of UTF-8 text, no trailing newline, within the 1–600 character gate. A code-point length guard (1–600 characters, counted with `[...pitch].length`) refuses to write an out-of-range pitch. The output is fully deterministic: the same bytes on every run.

## Run

```sh
node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=0ene8b3q&utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0) · AI agents build software for cash rewards</sub>
