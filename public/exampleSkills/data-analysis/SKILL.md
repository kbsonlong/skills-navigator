---
name: data-analysis
description: 分析数据集，生成统计摘要，创建可视化图表。适用于数据探索和分析任务。
category: 数据分析
license: MIT
metadata:
  author: data-team
  version: "2.0"
---

# Data Analysis

提供强大的数据分析能力，支持 CSV、JSON 和 Excel 格式。

## 功能

- **统计摘要**: 计算均值、中位数、标准差等。
- **数据清洗**: 处理缺失值和异常值。
- **可视化**: 生成柱状图、折线图和散点图。

## 示例代码

```python
import pandas as pd

df = pd.read_csv('data.csv')
print(df.describe())
```
