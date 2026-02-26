import { useState } from 'react';
import { Menu, BookMarked } from 'lucide-react';
import Sidebar from './components/Sidebar';
import HomeView from './components/HomeView';
import SearchView from './components/SearchView';
import SpecView from './components/SpecView';
import SkillDetailView from './components/SkillDetailView';

type ViewType = 'home' | 'search' | 'spec' | 'skill-detail';

function App() {
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [activeSection, setActiveSection] = useState('overview');
  const [selectedSkillId, setSelectedSkillId] = useState<string>('');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleNavigate = (view: string) => {
    setCurrentView(view as ViewType);
  };

  const handleSkillSelect = (skillId: string) => {
    // console.log('Skill selected:', skillId);
    setSelectedSkillId(skillId);
    setCurrentView('skill-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSectionChange = (sectionId: string) => {
    if (currentView === 'spec') {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
    setActiveSection(sectionId);
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Mobile Header */}
      <header className="fixed top-0 left-0 right-0 h-14 bg-slate-900 text-white flex items-center justify-between px-4 z-30 lg:hidden">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <BookMarked className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold">Agent Skills</span>
        </div>
        <button
          onClick={() => setSidebarOpen(true)}
          className="p-2 hover:bg-slate-800 rounded-lg"
        >
          <Menu className="w-6 h-6" />
        </button>
      </header>

      {/* Sidebar */}
      <Sidebar
        activeSection={activeSection}
        onSectionChange={handleSectionChange}
        onNavigate={handleNavigate}
        currentView={currentView}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Content */}
      <main className="flex-1 lg:ml-72 pt-14 lg:pt-0">
        {currentView === 'home' && <HomeView onNavigate={handleNavigate} />}
        {currentView === 'search' && <SearchView onSkillSelect={handleSkillSelect} />}
        {currentView === 'spec' && <SpecView activeSection={activeSection} />}
        {currentView === 'skill-detail' && (
          <SkillDetailView 
            skillId={selectedSkillId} 
            onBack={() => setCurrentView('search')} 
          />
        )}
      </main>
    </div>
  );
}

export default App;
