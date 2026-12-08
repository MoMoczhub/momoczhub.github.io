---
title: 从条件概率出发
subtitle: 缩小样本空间，是理解条件概率的一种方式。
description: 用抽签和样本空间重新理解条件概率，再用一个小例子核对公式。
date: 2026-11-15
updatedDate: 2026-11-21
lang: zh-CN
translationKey: conditional-probability
category: statistics
tags: [probability, inference]
featured: true
sample: true
related: [projects:decision-under-uncertainty, journal:reading-into-writing]
---

## 缩小样本空间

盒里有三张红色和两张蓝色卡片。已经知道抽到的卡片带圆点，此时计算颜色的概率，从带圆点的卡片重新计数。若事件 $B$ 的概率大于零，有

$$
\Pr(A\mid B) = \frac{\Pr(A\cap B)}{\Pr(B)}.
$$

> 条件决定了分母，也决定了哪些结果还值得考虑。

### 一组可以数清的卡片

假设五张卡片等可能抽到，其中两张红卡和一张蓝卡带圆点。

| 颜色 | 有圆点 | 无圆点 |
| :--- | ---: | ---: |
| 红色 | 2 | 1 |
| 蓝色 | 1 | 1 |

一旦观察到圆点，样本空间就从五张缩小到三张，红色卡片的条件概率为 $2/3$。表中频数能直接作为权重，是因为这里采用了等可能抽取的假设。[^sampling]

## 把过程画出来

```mermaid
flowchart LR
  accTitle: 条件概率的计算过程
  accDescr: 五张卡片经带圆点这一条件筛选为三张，其中两张为红色。
  A[全部五张卡片] --> B[筛选带圆点的卡片]
  B --> C[两张红色，一张蓝色]
```

## 用代码核对

```python
cards = [('red', True), ('red', True), ('red', False),
         ('blue', True), ('blue', False)]
dotted = [color for color, has_dot in cards if has_dot]
probability = dotted.count('red') / len(dotted)
print(probability)
```

遇到新的题目时，可以先写下条件，再检查交集中的结果。把这两步分开，会更容易发现分母是否用错。

[^sampling]: 如果卡片被抽到的概率不同，应当分别累加这些概率，再计算比值。
