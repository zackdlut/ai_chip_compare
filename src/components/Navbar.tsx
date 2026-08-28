import React from 'react';
import { Cpu, Layers, Activity, Table, Sparkles, BookOpen } from 'lucide-react';

export type MainTab = 'chips' | 'compare' | 'arena' | 'knowledge';

interface NavbarProps {
  currentTab: MainTab;
  onTabChange: (tab: MainTab) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentTab, onTabChange }) => {
  const tabs = [
    { id: 'chips' as MainTab, label: '芯片原理动画 (Interactive Chips)', icon: Cpu },
    { id: 'compare' as MainTab, label: '五大架构全景横评 (Matrix)', icon: Table },
    { id: 'arena' as MainTab, label: '工作负载竞速推演 (Battle Arena)', icon: Activity },
    { id: 'knowledge' as MainTab, label: '架构设计深度专栏 (Deep Dive)', icon: BookOpen },
  ];

  return (
    <header className="w-full bg-slate-900/95 backdrop-blur border-b border-slate-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-bold text-white tracking-tight">AI 芯片架构原理动画解析</h1>
              <span className="px-2 py-0.5 text-[10px] font-mono bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 rounded-full">
                Interactive Visualizer
              </span>
            </div>
            <p className="text-[11px] text-slate-400">Taalas · d-Matrix · Etched · Groq · Cerebras</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1 bg-slate-950/60 p-1 rounded-xl border border-slate-800">
          {tabs.map(tab => {
            const Icon = tab.icon;
            const isActive = currentTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-indigo-600 text-white font-semibold shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
