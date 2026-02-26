---
name: code-review
description: 审查代码质量，检测潜在问题，提供改进建议。用于代码审查和质量保证。
category: 开发工具
license: MIT
compatibility: Requires git and access to code repositories
---

# Code Review

自动代码审查工具，帮助提高代码质量。

## 检查项

1. **代码风格**: 检查是否符合 PEP8 (Python) 或 ESLint (JS/TS) 规范。
2. **安全性**: 扫描常见安全漏洞（如 SQL 注入、XSS）。
3. **性能**: 识别潜在的性能瓶颈。

## 使用方法

运行审查脚本：

```bash
./scripts/review.sh src/
```
