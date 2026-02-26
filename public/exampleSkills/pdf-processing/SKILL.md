---
name: pdf-processing
description: 从 PDF 文件中提取文本和表格，填写表单，合并文档。当处理 PDF 文档或用户提及 PDF、表单或文档提取时使用。
category: 文档处理
license: Apache-2.0
metadata:
  author: example-org
  version: "1.0"
allowed-tools: Bash(git:*) Bash(jq:*) Read
compatibility: Requires git, docker, jq, and access to the internet
---

# PDF Processing

这个技能允许代理处理 PDF 文档。它使用 `pdfcpu` 和 `pdftotext` 等工具来执行常见任务。

## 功能

- **提取文本**: 从 PDF 中提取纯文本内容。
- **合并文档**: 将多个 PDF 文件合并为一个。
- **填写表单**: 自动填写 PDF 表单字段。

## 使用示例

### 提取文本

```bash
pdftotext document.pdf output.txt
```

### 合并 PDF

```bash
pdfcpu merge out.pdf in1.pdf in2.pdf
```
