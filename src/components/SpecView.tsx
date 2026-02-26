import { specSections, specFields, SpecSection, SubSection } from '../data/skillsData';
import { Copy, Check, Info, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useState, useEffect } from 'react';

interface SpecViewProps {
  activeSection: string;
}

function CodeBlock({ code, title }: { code: string; title?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group">
      {title && (
        <div className="text-xs sm:text-sm text-slate-500 mb-2">{title}</div>
      )}
      <div className="bg-slate-900 rounded-lg overflow-hidden">
        <div className="flex items-center justify-between px-3 sm:px-4 py-2 bg-slate-800">
          <span className="text-xs text-slate-400">YAML / Bash</span>
          <button
            onClick={handleCopy}
            className="p-1.5 rounded hover:bg-slate-700 text-slate-400 hover:text-white transition-all"
          >
            {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>
        <div className="overflow-x-auto">
          <pre className="p-3 sm:p-4 text-xs sm:text-sm text-slate-300 whitespace-pre">
            <code>{code}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}

function FieldsTable() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs sm:text-sm min-w-[500px]">
        <thead>
          <tr className="bg-slate-50">
            <th className="text-left px-3 sm:px-4 py-2.5 sm:py-3 font-semibold text-slate-700 whitespace-nowrap">字段</th>
            <th className="text-left px-3 sm:px-4 py-2.5 sm:py-3 font-semibold text-slate-700 whitespace-nowrap">必需</th>
            <th className="text-left px-3 sm:px-4 py-2.5 sm:py-3 font-semibold text-slate-700">约束</th>
          </tr>
        </thead>
        <tbody>
          {specFields.map((field, index) => (
            <tr key={field.name} className={index % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
              <td className="px-3 sm:px-4 py-2.5 sm:py-3">
                <code className="text-blue-600 bg-blue-50 px-1.5 sm:px-2 py-0.5 rounded text-xs sm:text-sm whitespace-nowrap">
                  {field.name}
                </code>
              </td>
              <td className="px-3 sm:px-4 py-2.5 sm:py-3">
                {field.required ? (
                  <span className="text-green-600 flex items-center gap-1">
                    <CheckCircle2 className="w-3 sm:w-4 h-3 sm:h-4 flex-shrink-0" />
                    <span className="whitespace-nowrap">是</span>
                  </span>
                ) : (
                  <span className="text-slate-400">否</span>
                )}
              </td>
              <td className="px-3 sm:px-4 py-2.5 sm:py-3 text-slate-600">{field.constraints}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SubSectionContent({ subsection }: { subsection: SubSection }) {
  return (
    <div id={subsection.id} className="bg-slate-50 rounded-xl p-4 sm:p-6 mb-4 scroll-mt-20 lg:scroll-mt-24">
      <h4 className="text-base sm:text-lg font-semibold text-slate-800 mb-2 sm:mb-3">{subsection.title}</h4>
      <div className="text-slate-600 text-sm whitespace-pre-line mb-3 sm:mb-4">{subsection.content}</div>
      {subsection.codeExample && (
        <CodeBlock code={subsection.codeExample} />
      )}
    </div>
  );
}

function SectionContent({ section }: { section: SpecSection }) {
  return (
    <section id={section.id} className="mb-8 sm:mb-12 scroll-mt-20 lg:scroll-mt-24">
      {/* Section Header */}
      <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
        <div className="w-10 sm:w-12 h-10 sm:h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-white flex-shrink-0">
          <span className="text-lg sm:text-xl font-bold">
            {section.title.charAt(0)}
          </span>
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-800">{section.title}</h2>
        </div>
      </div>

      {/* Section Content */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4 sm:p-6 mb-4 sm:mb-6">
        <p className="text-slate-600 text-base sm:text-lg leading-relaxed">{section.content}</p>
      </div>

      {/* Show fields table for frontmatter-fields section */}
      {section.id === 'frontmatter-fields' && (
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden mb-4 sm:mb-6">
          <div className="p-3 sm:p-4 border-b border-slate-100">
            <h3 className="font-semibold text-slate-800 text-sm sm:text-base">字段规范表</h3>
          </div>
          <FieldsTable />
        </div>
      )}

      {/* Subsections */}
      {section.subsections && section.subsections.length > 0 && (
        <div className="space-y-3 sm:space-y-4">
          {section.subsections.map((sub) => (
            <SubSectionContent key={sub.id} subsection={sub} />
          ))}
        </div>
      )}

      {/* Field Examples for frontmatter-fields */}
      {section.id === 'frontmatter-fields' && (
        <div className="mt-4 sm:mt-6 space-y-3 sm:space-y-4">
          {specFields.map((field) => (
            <div key={field.name} className="bg-white rounded-xl shadow-sm border border-slate-100 p-4 sm:p-6">
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                <code className="text-sm sm:text-base font-mono text-blue-600 bg-blue-50 px-2 sm:px-3 py-1 rounded">
                  {field.name}
                </code>
                {field.required && (
                  <span className="text-xs sm:text-sm bg-green-100 text-green-700 px-2 py-1 rounded-full whitespace-nowrap">
                    必需
                  </span>
                )}
              </div>
              <p className="text-slate-600 text-sm sm:text-base mb-3 sm:mb-4">{field.description}</p>

              {field.examples && (
                <div className="space-y-2 sm:space-y-3">
                  {field.examples.good && (
                    <div>
                      <div className="flex items-center gap-2 text-xs sm:text-sm text-green-600 mb-1.5 sm:mb-2">
                        <CheckCircle2 className="w-3 sm:w-4 h-3 sm:h-4 flex-shrink-0" />
                        <span className="font-medium">有效示例</span>
                      </div>
                      <div className="bg-green-50 rounded-lg p-3 sm:p-4 overflow-x-auto">
                        {field.examples.good.map((ex, i) => (
                          <code key={i} className="block text-xs sm:text-sm text-green-800 mb-1 last:mb-0 whitespace-pre-wrap break-all">
                            {ex}
                          </code>
                        ))}
                      </div>
                    </div>
                  )}
                  {field.examples.bad && (
                    <div>
                      <div className="flex items-center gap-2 text-xs sm:text-sm text-red-600 mb-1.5 sm:mb-2">
                        <AlertCircle className="w-3 sm:w-4 h-3 sm:h-4 flex-shrink-0" />
                        <span className="font-medium">无效示例</span>
                      </div>
                      <div className="bg-red-50 rounded-lg p-3 sm:p-4 overflow-x-auto">
                        {field.examples.bad.map((ex, i) => (
                          <code key={i} className="block text-xs sm:text-sm text-red-800 mb-1 last:mb-0 whitespace-pre-wrap break-all">
                            {ex}
                          </code>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default function SpecView({ activeSection }: SpecViewProps) {
  useEffect(() => {
    if (activeSection) {
      // Use setTimeout to ensure DOM is fully rendered and layout is stable
      const timer = setTimeout(() => {
        const element = document.getElementById(activeSection);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [activeSection]);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-14 lg:top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-start gap-2 sm:gap-3">
            <Info className="w-4 sm:w-5 h-4 sm:h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <span className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Agent Skills 规范文档 - 定义 AI 代理技能的标准格式
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-3 sm:px-6 py-5 sm:py-8">
        {specSections.map((section) => (
          <SectionContent key={section.id} section={section} />
        ))}
      </div>
    </div>
  );
}
