---
title: Starting with conditional probability
subtitle: A condition changes the sample space.
description: Revisit conditional probability with five cards, a small table, and a check in Python.
date: 2026-11-15
updatedDate: 2026-11-21
lang: en
translationKey: conditional-probability
category: statistics
tags: [probability, inference]
featured: true
sample: true
related: [projects:decision-under-uncertainty, journal:reading-into-writing]
---

## Restrict the sample space

There are three red cards and two blue cards in a box. Once a dot has been observed on the drawn card, count only the dotted cards. For an event $B$ with positive probability,

$$
\Pr(A\mid B) = \frac{\Pr(A\cap B)}{\Pr(B)}.
$$

> A condition determines the denominator and the outcomes that still matter.

### A small deck

Suppose two red cards and one blue card are dotted. Each card is equally likely to be drawn.

| Color | Dotted | Plain |
| :--- | ---: | ---: |
| Red | 2 | 1 |
| Blue | 1 | 1 |

The dot leaves three possible cards. Two are red, so the conditional probability is $2/3$. The counts act as weights here because the draw is uniform.[^sampling]

## Draw the process

```mermaid
flowchart LR
  accTitle: How conditioning changes the sample space
  accDescr: Five cards are filtered down to three dotted cards; two are red.
  A[Five cards] --> B[Keep the dotted cards]
  B --> C[Two red and one blue]
```

## Check it with code

```python
cards = [('red', True), ('red', True), ('red', False),
         ('blue', True), ('blue', False)]
dotted = [color for color, has_dot in cards if has_dot]
probability = dotted.count('red') / len(dotted)
print(probability)
```

When approaching a new problem, write down the condition first. Then identify the outcomes in the intersection. The two steps make it easier to check the denominator.

[^sampling]: For a non-uniform draw, add the probabilities of the relevant cards before taking the ratio.
