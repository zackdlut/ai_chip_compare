import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar, MainTab } from './components/Navbar';
import { ChipNavTabs } from './components/ChipNavTabs';
import { TaalasVisualizer } from './components/animations/TaalasVisualizer';
import { DMatrixVisualizer } from './components/animations/DMatrixVisualizer';
import { EtchedVisualizer } from './components/animations/EtchedVisualizer';
import { GroqVisualizer } from './components/animations/GroqVisualizer';
import { CerebrasVisualizer } from './components/animations/CerebrasVisualizer';
import { ComparisonMatrix } from './components/ComparisonMatrix';
import { WorkloadBattleArena } from './components/WorkloadBattleArena';
import { ArchitectureKnowledge } from './components/ArchitectureKnowledge';
import { CHIPS_DATA } from './data/chipsData';
import { ChipId } from './types';
import { ShieldAlert, CheckCircle2, Sparkles, Cpu, Layers, HelpCircle } from 'lucide-react';

export default function App() {
  const [currentTab, setCurrentTab] = useState<MainTab>('chips');
  const [selectedChip, setSelectedChip] = useState<ChipId>('taalas');
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  const chipSpec = CHIPS_DATA[selectedChip];

  const handleSelectChip = (chipId: ChipId) => {
    setSelectedChip(chipId);
    setCurrentStep(0);
    if (currentTab !== 'chips') {
      setCurrentTab('chips');
    }
  };

  const renderVisualizer = () => {
    switch (selectedChip) {
      case 'taalas':
        return (
          <TaalasVisualizer
            currentStep={currentStep}
            steps={chipSpec.steps}
            isPlaying={isPlaying}
            onStepChange={setCurrentStep}
            onTogglePlay={() => setIsPlaying(!isPlaying)}
          />
        );
      case 'dmatrix':
        return (
          <DMatrixVisualizer
            currentStep={currentStep}
            steps={chipSpec.steps}
            isPlaying={isPlaying}
            onStepChange={setCurrentStep}
            onTogglePlay={() => setIsPlaying(!isPlaying)}
          />
        );
      case 'etched':
        return (
          <EtchedVisualizer
            currentStep={currentStep}
            steps={chipSpec.steps}
            isPlaying={isPlaying}
            onStepChange={setCurrentStep}
            onTogglePlay={() => setIsPlaying(!isPlaying)}
          />
        );
      case 'groq':
        return (
          <GroqVisualizer
            currentStep={currentStep}
            steps={chipSpec.steps}
            isPlaying={isPlaying}
            onStepChange={setCurrentStep}
            onTogglePlay={() => setIsPlaying(!isPlaying)}
          />
        );
      case 'cerebras':
        return (
          <CerebrasVisualizer
            currentStep={currentStep}
            steps={chipSpec.steps}
            isPlaying={isPlaying}
            onStepChange={setCurrentStep}
            onTogglePlay={() => setIsPlaying(!isPlaying)}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Top Navbar */}
      <Navbar currentTab={currentTab} onTabChange={setCurrentTab} />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        <AnimatePresence mode="wait">
          {currentTab === 'chips' && (
            <motion.div
              key="chips-view"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              {/* Chip Selector Bar */}
              <ChipNavTabs selectedChip={selectedChip} onSelectChip={handleSelectChip} />

              {/* Principle Highlight Card */}
              <div className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-lg">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-indigo-400">核心原理破局点：</span>
                    <span className="text-sm font-bold text-white">{chipSpec.corePrinciple}</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed max-w-4xl">
                    {chipSpec.chineseSummary}
                  </p>
                </div>
                <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 flex-shrink-0 text-right">
                  <div className="text-[10px] text-slate-400 font-mono">消灭的核心物理瓶颈</div>
                  <div className="text-xs font-bold text-indigo-300 mt-0.5">{chipSpec.keyFeature}</div>
                </div>
              </div>

              {/* Interactive Visualizer Canvas */}
              {renderVisualizer()}

              {/* Architecture Deep Specs & Pros/Cons Section */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                {/* Pros */}
                <div className="md:col-span-6 bg-slate-900/80 rounded-2xl p-5 border border-slate-800 shadow-md">
                  <h4 className="text-sm font-bold text-emerald-400 mb-3 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" /> 架构核心优势 (Architectural Advantages)
                  </h4>
                  <ul className="space-y-2 text-xs text-slate-300">
                    {chipSpec.pros.map((pro, i) => (
                      <li key={i} className="flex items-start gap-2 bg-slate-950/50 p-2.5 rounded-lg border border-slate-800/80">
                        <span className="text-emerald-400 font-bold">•</span>
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Cons & Trade-offs */}
                <div className="md:col-span-6 bg-slate-900/80 rounded-2xl p-5 border border-slate-800 shadow-md">
                  <h4 className="text-sm font-bold text-amber-400 mb-3 flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4" /> 工程权衡与限制 (Engineering Trade-offs)
                  </h4>
                  <ul className="space-y-2 text-xs text-slate-300">
                    {chipSpec.cons.map((con, i) => (
                      <li key={i} className="flex items-start gap-2 bg-slate-950/50 p-2.5 rounded-lg border border-slate-800/80">
                        <span className="text-amber-400 font-bold">•</span>
                        <span>{con}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          )}

          {currentTab === 'compare' && (
            <motion.div
              key="compare-view"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <ComparisonMatrix onSelectChip={handleSelectChip} />
            </motion.div>
          )}

          {currentTab === 'arena' && (
            <motion.div
              key="arena-view"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <WorkloadBattleArena />
            </motion.div>
          )}

          {currentTab === 'knowledge' && (
            <motion.div
              key="knowledge-view"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <ArchitectureKnowledge />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-slate-800 bg-slate-950/90 py-4 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
          <div>
            AI Chip Working Principles: <strong>Taalas</strong> (模型变芯片) · <strong>d-Matrix</strong> (参数驻留DIMC) · <strong>Etched</strong> (Transformer专用) · <strong>Groq</strong> (编译器定执行) · <strong>Cerebras</strong> (晶圆级大SRAM)
          </div>
          <div className="font-mono text-[11px]">
            Interactive Silicon Architecture Visualizer
          </div>
        </div>
      </footer>
    </div>
  );
}
