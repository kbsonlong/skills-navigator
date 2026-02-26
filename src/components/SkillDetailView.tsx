import { useState, useEffect } from 'react';
import { ArrowLeft, Copy, Check, FileText, Tag, Calendar, User, Scale } from 'lucide-react';

interface SkillDetailViewProps {
  skillId: string;
  onBack: () => void;
}

interface Frontmatter {
  name?: string;
  description?: string;
  category?: string;
  license?: string;
  compatibility?: string;
  metadata?: Record<string, string>;
  'allowed-tools'?: string;
  [key: string]: any;
}

function CodeBlock({ code, language = 'bash' }: { code: string; language?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group my-4">
      <div className="bg-slate-900 rounded-lg overflow-hidden">
        <div className="flex items-center justify-between px-3 sm:px-4 py-2 bg-slate-800">
          <span className="text-xs text-slate-400">{language}</span>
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

function parseFrontmatter(text: string): { frontmatter: Frontmatter; content: string } {
  const match = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) {
    return { frontmatter: {}, content: text };
  }

  const frontmatterRaw = match[1];
  const content = match[2];
  const frontmatter: Frontmatter = {};

  frontmatterRaw.split('\n').forEach(line => {
    const colonIndex = line.indexOf(':');
    if (colonIndex !== -1) {
      const key = line.slice(0, colonIndex).trim();
      let value = line.slice(colonIndex + 1).trim();
      // Simple quote removal
      if (value.startsWith('"') && value.endsWith('"')) {
        value = value.slice(1, -1);
      }
      
      // Handle metadata nested object (very simple parser)
      if (key === 'metadata') {
         // Skip for now or implement better parser if needed
      } else if (!line.startsWith('  ')) {
        frontmatter[key] = value;
      }
    }
  });

  return { frontmatter, content };
}

function MarkdownRenderer({ content }: { content: string }) {
  // Simple markdown renderer
  const lines = content.split('\n');
  const elements: React.ReactNode[] = [];
  let codeBlockBuffer: string[] | null = null;
  let codeLanguage = '';

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Code blocks
    if (line.startsWith('```')) {
      if (codeBlockBuffer) {
        // End of code block
        elements.push(
          <CodeBlock 
            key={`code-${i}`} 
            code={codeBlockBuffer.join('\n')} 
            language={codeLanguage || 'text'} 
          />
        );
        codeBlockBuffer = null;
      } else {
        // Start of code block
        codeBlockBuffer = [];
        codeLanguage = line.slice(3).trim();
      }
      continue;
    }

    if (codeBlockBuffer) {
      codeBlockBuffer.push(line);
      continue;
    }

    // Headings
    if (line.startsWith('# ')) {
      elements.push(<h1 key={i} className="text-3xl font-bold text-slate-800 mt-8 mb-4">{line.slice(2)}</h1>);
    } else if (line.startsWith('## ')) {
      elements.push(<h2 key={i} className="text-2xl font-bold text-slate-800 mt-6 mb-3 pb-2 border-b border-slate-200">{line.slice(3)}</h2>);
    } else if (line.startsWith('### ')) {
      elements.push(<h3 key={i} className="text-xl font-bold text-slate-800 mt-4 mb-2">{line.slice(4)}</h3>);
    } 
    // Lists
    else if (line.trim().startsWith('- ')) {
      elements.push(
        <li key={i} className="ml-4 list-disc text-slate-700 mb-1">
          {line.trim().slice(2).split('**').map((part, idx) => 
            idx % 2 === 1 ? <strong key={idx}>{part}</strong> : part
          )}
        </li>
      );
    }
    // Numbered Lists
    else if (/^\d+\.\s/.test(line.trim())) {
      elements.push(
        <div key={i} className="ml-4 text-slate-700 mb-1 flex gap-2">
           <span className="font-bold text-slate-500">{line.trim().match(/^\d+\./)?.[0]}</span>
           <span>
             {line.trim().replace(/^\d+\.\s/, '').split('**').map((part, idx) => 
               idx % 2 === 1 ? <strong key={idx}>{part}</strong> : part
             )}
           </span>
        </div>
      );
    }
    // Paragraphs (simple)
    else if (line.trim() !== '') {
       // Handle bold text
       const parts = line.split('**');
       elements.push(
         <p key={i} className="text-slate-700 mb-2 leading-relaxed">
           {parts.map((part, idx) => 
             idx % 2 === 1 ? <strong key={idx}>{part}</strong> : part
           )}
         </p>
       );
    }
  }

  return <div className="prose prose-slate max-w-none">{elements}</div>;
}

export default function SkillDetailView({ skillId, onBack }: SkillDetailViewProps) {
  const [content, setContent] = useState<string>('');
  const [frontmatter, setFrontmatter] = useState<Frontmatter>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchSkill() {
      try {
        setLoading(true);
        const response = await fetch(`/exampleSkills/${skillId}/SKILL.md`);
        if (!response.ok) {
          throw new Error('Failed to load skill definition');
        }
        const text = await response.text();
        const { frontmatter, content } = parseFrontmatter(text);
        setFrontmatter(frontmatter);
        setContent(content);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    }

    if (skillId) {
      fetchSkill();
    }
  }, [skillId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
        <div className="text-red-500 text-lg font-semibold mb-2">Error loading skill</div>
        <p className="text-slate-600 mb-4">{error}</p>
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Search
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-14 lg:top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-slate-600 hover:text-blue-600 transition-colors text-sm font-medium mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            返回列表
          </button>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-800 flex items-center gap-3">
            {frontmatter.name || skillId}
            {frontmatter.category && (
              <span className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full font-normal">
                {frontmatter.category}
              </span>
            )}
          </h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Metadata Card */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4 sm:p-6 mb-6 sm:mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {frontmatter.license && (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center text-green-600">
                  <Scale className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-slate-500">License</div>
                  <div className="text-sm font-medium text-slate-800">{frontmatter.license}</div>
                </div>
              </div>
            )}
            {frontmatter['allowed-tools'] && (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center text-purple-600">
                  <Tag className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-slate-500">Allowed Tools</div>
                  <div className="text-sm font-medium text-slate-800">{frontmatter['allowed-tools']}</div>
                </div>
              </div>
            )}
            {frontmatter.compatibility && (
               <div className="flex items-center gap-3 sm:col-span-2">
                <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center text-orange-600">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-slate-500">Compatibility</div>
                  <div className="text-sm font-medium text-slate-800">{frontmatter.compatibility}</div>
                </div>
              </div>
            )}
          </div>
          {frontmatter.description && (
            <div className="mt-4 pt-4 border-t border-slate-100">
              <div className="text-xs text-slate-500 mb-1">Description</div>
              <p className="text-slate-700 leading-relaxed">{frontmatter.description}</p>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 sm:p-8">
          <MarkdownRenderer content={content} />
        </div>
      </div>
    </div>
  );
}
