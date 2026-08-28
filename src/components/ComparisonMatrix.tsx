import React, { useState } from 'react';
import { motion } from 'motion/react';
import { COMPARISON_METRICS, CHIPS_DATA } from '../data/chipsData';
import { ChipId } from '../types';
import { Check, X, Shield, ArrowUpRight, Zap, Database, Sparkles, Clock, Disc } from 'lucide-react';

interface ComparisonMatrixProps {
  onSelectChip: (chipId: ChipId) => void;
}

export const ComparisonMatrix: React.FC<ComparisonMatrixProps> = ({ onSelectChip }) => {
  const chipKeys: ChipId[] = ['taalas', 'dmatrix', 'etched', 'groq', 'cerebras'];

  const getChipIcon = (id: ChipId) => {
    switch (id) {
      case 'taalas': return <Zap className="w-4 h-4 text-emerald-400" />;
      case 'dmatrix': return <Database className="w-4 h-4 text-blue-400" />;
      case 'etched': return <Sparkles className="w-4 h-4 text-amber-400" />;
      case 'groq': return <Clock className="w-4 h-4 text-purple-400" />;
      case 'cerebras': return <Disc className="w-4 h-4 text-rose-400" />;
    }
  };

  return (
    <div className="w-full space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {chipKeys.map(id => {
          const chip = CHIPS_DATA[id];
          return (
            <motion.div
              key={id}
              whileHover={{ y: -4 }}
              onClick={() => onSelectChip(id)}
              className="bg-slate-900/90 rounded-xl p-4 border border-slate-800 hover:border-slate-600 transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="p-1.5 rounded-lg bg-slate-800">{getChipIcon(id)}</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                    {chip.badge}
                  </span>
                </div>
                <h4 className="text-base font-bold text-white mb-1">{chip.name}</h4>
                <p className="text-xs text-slate-400 font-medium mb-3">{chip.tagline.split('·')[0]}</p>
              </div>
              <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-300 font-mono flex items-center justify-between">
                <span>进入交互架构</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Main Detailed Comparison Table */}
      <div className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800 overflow-x-auto shadow-xl">
        <div className="mb-4">
          <h3 className="text-lg font-bold text-white">五大 AI 架构核心维度横向全景对比</h3>
          <p className="text-xs text-slate-400">
            从“模型如何固化”、“数据如何存储与搬运”、“控制流如何调度”三个底层物理维度剖析五种革命性路线。
          </p>
        </div>

        <table className="w-full text-xs text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-800 bg-slate-950/60 text-slate-300">
              <th className="p-3 font-semibold w-32">对比维度</th>
              <th className="p-3 font-semibold text-emerald-400">⚡ Taalas (模型变芯片)</th>
              <th className="p-3 font-semibold text-blue-400">💾 d-Matrix (参数驻留DIMC)</th>
              <th className="p-3 font-semibold text-amber-400">✨ Etched (Transformer ASIC)</th>
              <th className="p-3 font-semibold text-purple-400">⏱️ Groq (编译器静态调度)</th>
              <th className="p-3 font-semibold text-rose-400">💿 Cerebras (晶圆级大SRAM)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/80">
            {COMPARISON_METRICS.map((row, idx) => (
              <tr key={idx} className="hover:bg-slate-800/30 transition-colors">
                <td className="p-3 font-bold text-slate-300 bg-slate-950/30 whitespace-nowrap">
                  {row.category}
                </td>
                <td className="p-3 text-slate-300 leading-relaxed font-mono text-[11px]">
                  {row.taalas}
                </td>
                <td className="p-3 text-slate-300 leading-relaxed font-mono text-[11px]">
                  {row.dmatrix}
                </td>
                <td className="p-3 text-slate-300 leading-relaxed font-mono text-[11px]">
                  {row.etched}
                </td>
                <td className="p-3 text-slate-300 leading-relaxed font-mono text-[11px]">
                  {row.groq}
                </td>
                <td className="p-3 text-slate-300 leading-relaxed font-mono text-[11px]">
                  {row.cerebras}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Trade-off Spectrum Diagram */}
      <div className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800 shadow-xl space-y-4">
        <h3 className="text-base font-bold text-white">芯片设计“不可能三角”取舍分布 (Flexibility vs Efficiency vs Latency)</h3>
        <p className="text-xs text-slate-400">
          芯片设计永远是工程权衡（Trade-off）的艺术：通用性越高，冗余开销越大；专用性越高，极致能效越强但不可变。
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="bg-slate-950 p-4 rounded-xl border border-emerald-900/40">
            <span className="text-xs font-bold text-emerald-400 block mb-1">物理固化极端 (Extreme Customization)</span>
            <div className="text-sm font-bold text-white mb-2">Taalas ⚡</div>
            <p className="text-xs text-slate-400 leading-relaxed">
              将灵活性（Flexibility）压缩为0，换取绝对物理极限的0访存延迟与最高能效比。
            </p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-amber-900/40">
            <span className="text-xs font-bold text-amber-400 block mb-1">算法专一极端 (Algorithmic Specialization)</span>
            <div className="text-sm font-bold text-white mb-2">Etched Sohu ✨</div>
            <p className="text-xs text-slate-400 leading-relaxed">
              将算法范围限定为标准 Transformer，保留权重可变性，获得数倍于通用GPU的超高吞吐。
            </p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-purple-900/40">
            <span className="text-xs font-bold text-purple-400 block mb-1">存算与架构重塑 (Architectural Overhaul)</span>
            <div className="text-sm font-bold text-white mb-2">d-Matrix / Groq / Cerebras 🚀</div>
            <p className="text-xs text-slate-400 leading-relaxed">
              保留完全通用的模型重载能力，通过存内计算（DIMC）、确定性编译静态调度、或晶圆级大SRAM消灭搬运。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
