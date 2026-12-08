---
title: 期望值是一种加权平均
description: 用一个离散例子，把期望值和长期平均联系起来。
date: 2026-11-19
lang: zh-CN
translationKey: expected-value
category: statistics
tags: [probability, modeling]
sample: true
related: [notes:conditional-probability]
---

## 先写出所有结果

某个随机量取值为 $0$ 或 $3$，对应概率分别为 $2/3$ 和 $1/3$。把每个取值乘以相应概率，再相加，得到期望值。

$$
\operatorname{E}[X]=0\cdot\frac{2}{3}+3\cdot\frac{1}{3}=1.
$$

## 用重复试验理解平均值

重复进行独立试验时，结果出现的相对频率会逐渐靠近各自的概率。频率进入加权平均后，样本平均值也会逐渐靠近期望值。这说明了为什么单次结果可以只取 $0$ 或 $3$，而期望值取 $1$。
