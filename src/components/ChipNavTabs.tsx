import React from 'react';
import { motion } from 'motion/react';
import { ChipId } from '../types';
import { CHIPS_DATA } from '../data/chipsData';
import { Zap, Database, Sparkles, Clock, Disc } from 'lucide-react';

interface ChipNavTabsProps {
  selectedChip: ChipId;
  onSelectChip: (chipId: ChipId) => void;
}

export const ChipNavTabs: React.FC<ChipNavTabsProps> = ({ selectedChip, onSelectChip }) => {
  const chips: ChipId[] = ['taalas', 'dmatrix', 'etched', 'groq', 'cerebras'];

  const getChipIcon = (id: ChipId) => {
    switch (id) {
      case 'taalas': return Zap;
      case 'dmatrix': return Database;
      case 'etched': return Sparkles;
      case 'groq': return Clock;
      case 'cerebras': return Disc;
    }
  };

  const getActiveStyles = (id: ChipId) => {
    switch (id) {
      case 'taalas':
        return 'bg-emerald-500/10 text-emerald-300 border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.25)]';
      case 'dmatrix':
        return 'bg-blue-500/10 text-blue-300 border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.25)]';
      case 'etched':
        return 'bg-amber-500/10 text-amber-300 border-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.25)]';
      case 'groq':
        return 'bg-purple-500/10 text-purple-300 border-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.25)]';
      case 'cerebras':
        return 'bg-rose-500/10 text-rose-300 border-rose-500 shadow-[0_0_15px_rgba(244,63,94,0.25)]';
    }
  };

  return (
    <div className="w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
      {chips.map(id => {
        const chip = CHIPS_DATA[id];
        const isSelected = selectedChip === id;
        const Icon = getChipIcon(id);

        return (
          <motion.button
            key={id}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelectChip(id)}
            className={`p-3.5 rounded-xl border text-left transition-all relative flex flex-col justify-between ${
              isSelected
                ? getActiveStyles(id)
                : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className={`p-1.5 rounded-lg ${isSelected ? 'bg-slate-950/80' : 'bg-slate-800'}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950/60 border border-slate-800">
                  {chip.badge}
                </span>
              </div>
              <div className="font-bold text-sm text-white">{chip.name}</div>
              <div className="text-[11px] font-medium mt-0.5 truncate text-slate-300">
                {chip.tagline.split('·')[0]}
              </div>
            </div>

            <div className="mt-2.5 pt-2 border-t border-slate-800/80 text-[10px] font-mono text-slate-400 truncate">
              {chip.keyFeature}
            </div>
          </motion.button>
        );
      })}
    </div>
  );
};
