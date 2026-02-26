---
name: api-testing
description: 测试 REST API 端点，验证响应，生成测试报告。适用于 API 开发和测试场景。
category: 测试
license: Apache-2.0
allowed-tools: Bash(curl:*) Bash(jq:*)
---

# API Testing

用于自动化测试 RESTful API 的技能。

## 特性

- **端点测试**: 发送 GET, POST, PUT, DELETE 请求。
- **响应验证**: 检查状态码、响应头和 JSON 结构。
- **报告生成**: 生成 HTML 或 Markdown 格式的测试报告。

## 示例

测试 GET 请求：

```bash
curl -i https://api.example.com/users/1
```
