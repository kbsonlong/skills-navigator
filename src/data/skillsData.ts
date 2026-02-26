// Agent Skills 规范数据模型

export interface SkillField {
  name: string;
  required: boolean;
  constraints: string;
  description: string;
  examples?: { good?: string[]; bad?: string[] };
}

export interface SpecSection {
  id: string;
  title: string;
  icon: string;
  content: string;
  subsections?: SubSection[];
}

export interface SubSection {
  id: string;
  title: string;
  content: string;
  codeExample?: string;
  table?: { headers: string[]; rows: string[][] };
}

export interface Skill {
  id: string;
  name: string;
  description: string;
  category: string;
  license?: string;
  compatibility?: string;
  metadata?: Record<string, string>;
  allowedTools?: string[];
}

// 规范字段定义
export const specFields: SkillField[] = [
  {
    name: "name",
    required: true,
    constraints: "最大64字符，仅限小写字母、数字和连字符",
    description: "技能的唯一标识符，必须与父目录名称匹配",
    examples: {
      good: ["pdf-processing", "data-analysis", "code-review"],
      bad: ["PDF-Processing", "-pdf", "pdf--processing"]
    }
  },
  {
    name: "description",
    required: true,
    constraints: "最大1024字符，非空",
    description: "描述技能的功能和使用场景，应包含帮助代理识别相关任务的关键词",
    examples: {
      good: ["Extracts text and tables from PDF files, fills PDF forms, and merges multiple PDFs. Use when working with PDF documents or when the user mentions PDFs, forms, or document extraction."],
      bad: ["Helps with PDFs."]
    }
  },
  {
    name: "license",
    required: false,
    constraints: "无限制",
    description: "指定应用于技能的许可证，建议简短（许可证名称或捆绑许可证文件名）",
    examples: {
      good: ["Apache-2.0", "MIT", "Proprietary. LICENSE.txt has complete terms"]
    }
  },
  {
    name: "compatibility",
    required: false,
    constraints: "最大500字符",
    description: "指示环境要求（目标产品、系统包、网络访问等）",
    examples: {
      good: ["Designed for Claude Code (or similar products)", "Requires git, docker, jq, and access to the internet"]
    }
  },
  {
    name: "metadata",
    required: false,
    constraints: "字符串键值对映射",
    description: "存储Agent Skills规范未定义的附加属性",
    examples: {
      good: ["author: example-org\nversion: \"1.0\""]
    }
  },
  {
    name: "allowed-tools",
    required: false,
    constraints: "空格分隔的工具列表（实验性）",
    description: "预先批准可运行的工具列表",
    examples: {
      good: ["Bash(git:*) Bash(jq:*) Read"]
    }
  }
];

// 规范章节
export const specSections: SpecSection[] = [
  {
    id: "overview",
    title: "概述",
    icon: "BookOpen",
    content: "Agent Skills 是一种标准化格式，用于定义AI代理可以使用的技能。每个技能是一个包含 SKILL.md 文件的目录。"
  },
  {
    id: "directory-structure",
    title: "目录结构",
    icon: "FolderTree",
    content: "技能是一个至少包含 SKILL.md 文件的目录。可选包含 scripts/、references/ 和 assets/ 目录来支持技能。",
    subsections: [
      {
        id: "minimum-structure",
        title: "最小结构",
        content: "技能的最小必需结构",
        codeExample: `skill-name/
└── SKILL.md          # 必需`
      },
      {
        id: "full-structure",
        title: "完整结构",
        content: "包含所有可选目录的完整结构",
        codeExample: `skill-name/
├── SKILL.md          # 必需 - 技能定义
├── scripts/          # 可选 - 可执行代码
├── references/       # 可选 - 附加文档
└── assets/           # 可选 - 静态资源`
      }
    ]
  },
  {
    id: "skill-md-format",
    title: "SKILL.md 格式",
    icon: "FileText",
    content: "SKILL.md 文件必须包含 YAML frontmatter，后跟 Markdown 内容。",
    subsections: [
      {
        id: "frontmatter",
        title: "Frontmatter（必需）",
        content: "YAML frontmatter 定义技能的元数据",
        codeExample: `---
name: pdf-processing
description: Extract text and tables from PDF files, fill forms, merge documents.
license: Apache-2.0
metadata:
  author: example-org
  version: "1.0"
allowed-tools: Bash(git:*) Bash(jq:*) Read
compatibility: Requires git, docker, jq, and access to the internet
---`
      },
      {
        id: "body-content",
        title: "正文内容",
        content: "frontmatter 之后的 Markdown 正文包含技能说明。没有格式限制。推荐包含：步骤说明、输入输出示例、常见边缘情况。"
      }
    ]
  },
  {
    id: "frontmatter-fields",
    title: "Frontmatter 字段",
    icon: "Settings",
    content: "详细说明每个 frontmatter 字段的要求和约束。",
    subsections: [
      {
        id: "name-field",
        title: "name 字段",
        content: "必需的 name 字段规则：\n• 1-64 个字符\n• 仅限 Unicode 小写字母、数字和连字符\n• 不能以连字符开头或结尾\n• 不能包含连续连字符\n• 必须与父目录名称匹配",
        codeExample: `# 有效示例
name: pdf-processing
name: data-analysis
name: code-review

# 无效示例
name: PDF-Processing  # 不允许大写
name: -pdf            # 不能以连字符开头
name: pdf--processing # 不允许连续连字符`
      },
      {
        id: "description-field",
        title: "description 字段",
        content: "必需的 description 字段规则：\n• 1-1024 个字符\n• 应描述技能的功能和使用场景\n• 应包含帮助代理识别相关任务的关键词"
      },
      {
        id: "optional-fields",
        title: "可选字段",
        content: "license、compatibility、metadata 和 allowed-tools 是可选字段，用于提供额外的技能信息。"
      }
    ]
  },
  {
    id: "optional-directories",
    title: "可选目录",
    icon: "Folder",
    content: "技能可以包含额外的目录来支持其功能。",
    subsections: [
      {
        id: "scripts-dir",
        title: "scripts/",
        content: "包含代理可以运行的可执行代码。脚本应该：\n• 自包含或清晰记录依赖\n• 包含有用的错误消息\n• 优雅处理边缘情况\n\n支持的语言取决于代理实现，常见选项包括 Python、Bash 和 JavaScript。"
      },
      {
        id: "references-dir",
        title: "references/",
        content: "包含代理在需要时可以读取的附加文档：\n• REFERENCE.md - 详细技术参考\n• FORMS.md - 表单模板或结构化数据格式\n• 特定领域文件（finance.md、legal.md 等）"
      },
      {
        id: "assets-dir",
        title: "assets/",
        content: "包含静态资源：\n• 模板（文档模板、配置模板）\n• 图像（图表、示例）\n• 数据文件（查找表、模式）"
      }
    ]
  },
  {
    id: "progressive-disclosure",
    title: "渐进式加载",
    icon: "Layers",
    content: "技能应该结构化以高效使用上下文。",
    subsections: [
      {
        id: "disclosure-levels",
        title: "加载级别",
        content: "1. **元数据**（~100 tokens）：启动时加载所有技能的 name 和 description\n2. **说明**（推荐 <5000 tokens）：激活技能时加载完整的 SKILL.md 正文\n3. **资源**（按需）：仅在需要时加载文件"
      },
      {
        id: "best-practices",
        title: "最佳实践",
        content: "• 保持 SKILL.md 在 500 行以内\n• 将详细参考材料移至单独文件\n• 保持文件引用深度为一层"
      }
    ]
  },
  {
    id: "file-references",
    title: "文件引用",
    icon: "Link",
    content: "在技能中引用其他文件时，使用从技能根目录开始的相对路径。",
    subsections: [
      {
        id: "reference-examples",
        title: "引用示例",
        content: "使用相对路径引用文件",
        codeExample: `See [the reference guide](references/REFERENCE.md) for details.

Run the extraction script:
\`scripts/extract.py\``
      }
    ]
  },
  {
    id: "validation",
    title: "验证",
    icon: "CheckCircle",
    content: "使用 skills-ref 参考库来验证您的技能。",
    subsections: [
      {
        id: "validation-command",
        title: "验证命令",
        content: "运行验证命令检查 SKILL.md frontmatter 是否有效并遵循所有命名约定",
        codeExample: `skills-ref validate ./my-skill`
      }
    ]
  }
];

// 示例技能（用于展示）
export const exampleSkills: Skill[] = [
  {
    id: "pdf-processing",
    name: "pdf-processing",
    description: "从 PDF 文件中提取文本和表格，填写表单，合并文档。当处理 PDF 文档或用户提及 PDF、表单或文档提取时使用。",
    category: "文档处理",
    license: "Apache-2.0",
    metadata: { author: "example-org", version: "1.0" },
    allowedTools: ["Bash(git:*)", "Bash(jq:*)", "Read"]
  },
  {
    id: "data-analysis",
    name: "data-analysis",
    description: "分析数据集，生成统计摘要，创建可视化图表。适用于数据探索和分析任务。",
    category: "数据分析",
    license: "MIT",
    metadata: { author: "data-team", version: "2.0" }
  },
  {
    id: "code-review",
    name: "code-review",
    description: "审查代码质量，检测潜在问题，提供改进建议。用于代码审查和质量保证。",
    category: "开发工具",
    license: "MIT",
    compatibility: "Requires git and access to code repositories"
  },
  {
    id: "api-testing",
    name: "api-testing",
    description: "测试 REST API 端点，验证响应，生成测试报告。适用于 API 开发和测试场景。",
    category: "测试",
    license: "Apache-2.0",
    allowedTools: ["Bash(curl:*)", "Bash(jq:*)"]
  },
  {
    id: "image-processing",
    name: "image-processing",
    description: "处理和转换图像文件，调整大小，应用滤镜，转换格式。",
    category: "媒体处理",
    license: "MIT",
    compatibility: "Requires imagemagick or similar tools"
  },
  {
    id: "database-ops",
    name: "database-ops",
    description: "执行数据库操作，查询数据，管理表结构，备份和恢复数据。",
    category: "数据库",
    license: "Apache-2.0",
    compatibility: "Requires database client tools"
  }
];

// 分类列表
export const categories = [
  { id: "all", name: "全部", icon: "Grid3X3" },
  { id: "doc", name: "文档处理", icon: "FileText" },
  { id: "data", name: "数据分析", icon: "BarChart3" },
  { id: "dev", name: "开发工具", icon: "Code" },
  { id: "test", name: "测试", icon: "TestTube" },
  { id: "media", name: "媒体处理", icon: "Image" },
  { id: "db", name: "数据库", icon: "Database" }
];
