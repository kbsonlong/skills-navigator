import { useState, useMemo } from 'react';
import { Search, Filter, Grid3X3, FileText, BarChart3, Code, TestTube, Image, Database, Tag, ExternalLink } from 'lucide-react';
import { exampleSkills, categories } from '../data/skillsData';

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Grid3X3, FileText, BarChart3, Code, TestTube, Image, Database
};

interface SearchViewProps {
  onSkillSelect?: (skillId: string) => void;
}

export default function SearchView({ onSkillSelect }: SearchViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredSkills = useMemo(() => {
    return exampleSkills.filter((skill) => {
      const matchesSearch = searchQuery === '' ||
        skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        skill.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory = selectedCategory === 'all' ||
        skill.category === categories.find(c => c.id === selectedCategory)?.name;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-600 to-purple-700 text-white py-8 sm:py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4">搜索 Agent Skills</h1>
          <p className="text-blue-100 text-base sm:text-lg mb-6 sm:mb-8">
            浏览和发现符合 Agent Skills 规范的技能
          </p>

          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="搜索技能名称或描述..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-4 rounded-xl text-base text-slate-800 shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-300"
            />
          </div>
        </div>
      </div>

      {/* Filter & Results */}
      <div className="max-w-6xl mx-auto px-3 sm:px-6 py-5 sm:py-8">
        {/* Category Filter */}
        <div className="flex items-center gap-2 mb-5 sm:mb-8 overflow-x-auto pb-2 -mx-3 px-3 sm:mx-0 sm:px-0">
          <Filter className="w-4 sm:w-5 h-4 sm:h-5 text-slate-500 flex-shrink-0" />
          {categories.map((cat) => {
            const Icon = categoryIcons[cat.icon] || Grid3X3;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                  selectedCategory === cat.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Results Count */}
        <div className="mb-4 sm:mb-6 text-slate-600 text-base sm:text-lg">
          找到 <span className="font-semibold text-slate-800">{filteredSkills.length}</span> 个技能
        </div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredSkills.map((skill) => (
            <div
              key={skill.id}
              onClick={(e) => {
                console.log('Card clicked:', skill.name);
                onSkillSelect?.(skill.name);
              }}
              className="bg-white rounded-xl p-4 sm:p-6 shadow-sm hover:shadow-lg transition-all border border-slate-100 group cursor-pointer relative z-0"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-3 sm:mb-4 gap-2">
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-base sm:text-lg text-slate-800 group-hover:text-blue-600 transition-colors truncate">
                    {skill.name}
                  </h3>
                  <span className="inline-flex items-center gap-1 mt-2 px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-full">
                    <Tag className="w-3 h-3" />
                    {skill.category}
                  </span>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onSkillSelect?.(skill.name);
                  }}
                  className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all flex-shrink-0"
                >
                  <ExternalLink className="w-5 h-5" />
                </button>
              </div>

              {/* Description */}
              <p className="text-slate-600 text-sm mb-4 sm:mb-5 line-clamp-3">
                {skill.description}
              </p>

              {/* Metadata */}
              <div className="flex flex-wrap gap-2 text-xs">
                {skill.license && (
                  <span className="px-2 py-1 bg-green-50 text-green-700 rounded whitespace-nowrap">
                    {skill.license}
                  </span>
                )}
                {skill.metadata?.version && (
                  <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded whitespace-nowrap">
                    v{skill.metadata.version}
                  </span>
                )}
                {skill.allowedTools && (
                  <span className="px-2 py-1 bg-purple-50 text-purple-700 rounded whitespace-nowrap">
                    {skill.allowedTools.length} 工具
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredSkills.length === 0 && (
          <div className="text-center py-12 sm:py-16">
            <div className="w-12 sm:w-16 h-12 sm:h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <Search className="w-6 sm:w-8 h-6 sm:h-8 text-slate-400" />
            </div>
            <h3 className="text-base sm:text-lg font-semibold text-slate-700 mb-1 sm:mb-2">未找到匹配的技能</h3>
            <p className="text-slate-500 text-sm">尝试调整搜索关键词或选择其他分类</p>
          </div>
        )}
      </div>
    </div>
  );
}
