import { BookOpen, Search, FileCode, CheckCircle, ArrowRight, Code, Layers, Zap } from 'lucide-react';

interface HomeViewProps {
  onNavigate: (view: string) => void;
}

export default function HomeView({ onNavigate }: HomeViewProps) {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/20 rounded-full text-blue-300 text-sm mb-4 sm:mb-6">
                <Zap className="w-4 h-4" />
                AI Agent Skills 规范
              </div>
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4 sm:mb-6">
                为 AI 代理构建
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                  {" "}标准化技能
                </span>
              </h1>
              <p className="text-base sm:text-lg lg:text-xl text-slate-300 mb-6 sm:mb-8 leading-relaxed">
                Agent Skills 是一种开放规范，用于定义可复用、可共享的 AI 代理技能。
                通过标准化的格式，让技能在不同代理之间无缝迁移。
              </p>
              <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3 sm:gap-4">
                <button
                  onClick={() => onNavigate('spec')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 bg-blue-600 hover:bg-blue-500 rounded-xl font-semibold transition-all min-h-[48px]"
                >
                  <BookOpen className="w-5 h-5" />
                  阅读规范
                </button>
                <button
                  onClick={() => onNavigate('search')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 bg-white/10 hover:bg-white/20 rounded-xl font-semibold transition-all min-h-[48px]"
                >
                  <Search className="w-5 h-5" />
                  浏览技能
                </button>
              </div>
            </div>

            {/* Right Content - Code Preview */}
            <div className="hidden lg:block">
              <div className="bg-slate-800/50 backdrop-blur rounded-2xl border border-slate-700 overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 bg-slate-800/80 border-b border-slate-700">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="ml-3 text-sm text-slate-400">SKILL.md</span>
                </div>
                <pre className="p-6 text-sm text-slate-300 overflow-x-auto">
{`---
name: pdf-processing
description: Extract text and tables
  from PDF files, fill forms,
  merge documents.
license: Apache-2.0
metadata:
  author: example-org
  version: "1.0"
allowed-tools: Bash(git:*) Read
---

# PDF Processing Skill

## Usage
Process PDFs with ease...`}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16 lg:py-20">
        <div className="text-center mb-8 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-3 sm:mb-4">规范核心特性</h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            Agent Skills 规范提供了简洁而强大的结构，让技能开发变得简单高效
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {/* Feature 1 */}
          <div className="bg-white rounded-2xl p-5 sm:p-8 shadow-sm hover:shadow-lg transition-all border border-slate-100">
            <div className="w-12 sm:w-14 h-12 sm:h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white mb-4 sm:mb-6">
              <FileCode className="w-6 sm:w-7 h-6 sm:h-7" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-800 mb-2 sm:mb-3">简洁的格式</h3>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              基于 YAML frontmatter 和 Markdown，易于编写和阅读。最小只需一个 SKILL.md 文件即可定义技能。
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-white rounded-2xl p-5 sm:p-8 shadow-sm hover:shadow-lg transition-all border border-slate-100">
            <div className="w-12 sm:w-14 h-12 sm:h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center text-white mb-4 sm:mb-6">
              <Layers className="w-6 sm:w-7 h-6 sm:h-7" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-800 mb-2 sm:mb-3">渐进式加载</h3>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              支持三级加载策略：元数据、说明、资源。高效利用上下文窗口，按需加载内容。
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-white rounded-2xl p-5 sm:p-8 shadow-sm hover:shadow-lg transition-all border border-slate-100 sm:col-span-2 lg:col-span-1">
            <div className="w-12 sm:w-14 h-12 sm:h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center text-white mb-4 sm:mb-6">
              <CheckCircle className="w-6 sm:w-7 h-6 sm:h-7" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-800 mb-2 sm:mb-3">验证工具</h3>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              提供 skills-ref 工具验证技能格式，确保符合规范要求，避免常见错误。
            </p>
          </div>
        </div>
      </div>

      {/* Quick Start Section */}
      <div className="bg-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-4 sm:mb-6">快速开始</h2>
              <div className="space-y-4 sm:space-y-6">
                {[
                  { step: '1', title: '创建目录', desc: '创建以技能名称命名的目录' },
                  { step: '2', title: '编写 SKILL.md', desc: '添加 YAML frontmatter 和 Markdown 说明' },
                  { step: '3', title: '添加资源', desc: '可选添加 scripts/、references/、assets/ 目录' },
                  { step: '4', title: '验证发布', desc: '使用 skills-ref 验证后发布技能' }
                ].map((item) => (
                  <div key={item.step} className="flex items-start gap-3 sm:gap-4">
                    <div className="w-9 sm:w-10 h-9 sm:h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0 text-sm sm:text-base">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-800 text-sm sm:text-base">{item.title}</h4>
                      <p className="text-slate-600 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-900 rounded-2xl p-4 sm:p-6 overflow-hidden">
              <div className="text-slate-400 text-xs sm:text-sm mb-3 sm:mb-4">目录结构示例</div>
              <pre className="text-green-400 text-xs sm:text-sm leading-relaxed overflow-x-auto">
{`my-skill/
├── SKILL.md          # 必需
├── scripts/
│   └── process.py
├── references/
│   └── REFERENCE.md
└── assets/
    └── template.json`}
              </pre>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16 lg:py-20">
        <div className="bg-gradient-to-br from-blue-600 to-purple-700 rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-12 text-center text-white">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-3 sm:mb-4">准备好开始了吗？</h2>
          <p className="text-base sm:text-lg lg:text-xl text-blue-100 mb-6 sm:mb-8 max-w-2xl mx-auto">
            深入了解 Agent Skills 规范，创建您的第一个标准化技能
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
            <button
              onClick={() => onNavigate('spec')}
              className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 bg-white text-blue-600 rounded-xl font-semibold hover:bg-blue-50 transition-all text-sm sm:text-base min-h-[48px]"
            >
              查看完整规范
              <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5" />
            </button>
            <a
              href="https://github.com/agentskills/agentskills"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 bg-white/20 hover:bg-white/30 rounded-xl font-semibold transition-all text-sm sm:text-base min-h-[48px]"
            >
              <Code className="w-4 sm:w-5 h-4 sm:h-5" />
              GitHub 仓库
            </a>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-8 sm:py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-3">
              <div className="w-8 sm:w-10 h-8 sm:h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <BookOpen className="w-5 sm:w-6 h-5 sm:h-6" />
              </div>
              <div>
                <div className="font-bold text-sm sm:text-base">Agent Skills 规范导航</div>
                <div className="text-xs sm:text-sm text-slate-400">基于 agentskills.io</div>
              </div>
            </div>
            <div className="text-slate-400 text-xs sm:text-sm">
              Author: MiniMax Agent
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
