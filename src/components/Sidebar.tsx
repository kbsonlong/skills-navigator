import { useState } from 'react';
import {
  BookOpen, FolderTree, FileText, Settings, Folder,
  Layers, Link, CheckCircle, ChevronDown, ChevronRight,
  Search, Home, BookMarked, X
} from 'lucide-react';
import { specSections } from '../data/skillsData';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  BookOpen, FolderTree, FileText, Settings, Folder, Layers, Link, CheckCircle
};

interface SidebarProps {
  activeSection: string;
  onSectionChange: (sectionId: string) => void;
  onNavigate: (view: string) => void;
  currentView: string;
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ activeSection, onSectionChange, onNavigate, currentView, isOpen, onClose }: SidebarProps) {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['overview']));

  const toggleSection = (sectionId: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(sectionId)) {
      newExpanded.delete(sectionId);
    } else {
      newExpanded.add(sectionId);
    }
    setExpandedSections(newExpanded);
  };

  const handleSectionClick = (sectionId: string) => {
    onSectionChange(sectionId);
    onNavigate('spec');
    if (!expandedSections.has(sectionId)) {
      toggleSection(sectionId);
    }
    onClose(); // Close sidebar on mobile after navigation
  };

  const handleNavClick = (view: string) => {
    onNavigate(view);
    onClose(); // Close sidebar on mobile after navigation
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        w-72 bg-slate-900 text-slate-100 flex flex-col h-screen fixed left-0 top-0 z-50
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0
      `}>
        {/* Logo */}
        <div className="p-4 lg:p-6 border-b border-slate-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <BookMarked className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold">Agent Skills</h1>
                <p className="text-xs text-slate-400">规范导航</p>
              </div>
            </div>
            {/* Close button for mobile */}
            <button
              onClick={onClose}
              className="lg:hidden p-2 hover:bg-slate-800 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4">
          {/* Main Nav */}
          <div className="px-3 sm:px-4 mb-4">
            <button
              onClick={() => handleNavClick('home')}
              className={`w-full flex items-center gap-3 px-4 py-3.5 sm:py-3 rounded-lg transition-all min-h-[44px] ${
                currentView === 'home'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Home className="w-5 h-5" />
              <span>首页</span>
            </button>
            <button
              onClick={() => handleNavClick('search')}
              className={`w-full flex items-center gap-3 px-4 py-3.5 sm:py-3 rounded-lg transition-all mt-2 min-h-[44px] ${
                currentView === 'search' || currentView === 'skill-detail'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Search className="w-5 h-5" />
              <span>搜索技能</span>
            </button>
          </div>

          {/* Spec Sections */}
          <div className="px-3 sm:px-4">
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 px-4">
              规范文档
            </h3>
            <div className="space-y-1">
              {specSections.map((section) => {
                const Icon = iconMap[section.icon] || BookOpen;
                const isExpanded = expandedSections.has(section.id);
                const isActive = activeSection === section.id && currentView === 'spec';
                const hasSubsections = section.subsections && section.subsections.length > 0;

                return (
                  <div key={section.id}>
                    <button
                      onClick={() => handleSectionClick(section.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 sm:py-2.5 rounded-lg transition-all min-h-[44px] ${
                        isActive
                          ? 'bg-slate-700 text-white'
                          : 'text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      <Icon className="w-4 h-4 flex-shrink-0" />
                      <span className="flex-1 text-left text-sm">{section.title}</span>
                      {hasSubsections && (
                        <span
                          onClick={(e) => { e.stopPropagation(); toggleSection(section.id); }}
                          className="p-1.5 sm:p-1 hover:bg-slate-600 rounded"
                        >
                          {isExpanded ? (
                            <ChevronDown className="w-4 h-4" />
                          ) : (
                            <ChevronRight className="w-4 h-4" />
                          )}
                        </span>
                      )}
                    </button>

                    {/* Subsections */}
                    {hasSubsections && isExpanded && (
                      <div className="ml-5 sm:ml-7 mt-1 space-y-1 border-l border-slate-700 pl-3 sm:pl-4">
                        {section.subsections?.map((sub) => (
                          <button
                            key={sub.id}
                            onClick={() => {
                              onSectionChange(sub.id);
                              onNavigate('spec');
                              onClose();
                            }}
                            className="w-full text-left text-sm py-2.5 sm:py-2 px-3 text-slate-400 hover:text-white hover:bg-slate-800 rounded transition-all min-h-[40px]"
                          >
                            {sub.title}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-slate-700">
          <div className="text-xs text-slate-500 text-center">
            基于 agentskills.io 规范
          </div>
        </div>
      </aside>
    </>
  );
}
