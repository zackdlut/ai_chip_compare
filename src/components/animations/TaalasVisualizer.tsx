import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, Cpu, ArrowRight, Play, Pause, RotateCcw, HelpCircle, Layers, CheckCircle2 } from 'lucide-react';
import { ChipStep } from '../../types';

interface TaalasVisualizerProps {
  currentStep: number;
  steps: ChipStep[];
  isPlaying: boolean;
  onStepChange: (step: number) => void;
  onTogglePlay: () => void;
}

export const TaalasVisualizer: React.FC<TaalasVisualizerProps> = ({
  currentStep,
  steps,
  isPlaying,
  onStepChange,
  onTogglePlay,
}) => {
  const [activeWeight, setActiveWeight] = useState<{ r: number; c: number; val: string } | null>(null);
  const [viewMode, setViewMode] = useState<'taalas' | 'gpu'>('taalas');
  const [pulseKey, setPulseKey] = useState(0);

  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setPulseKey(prev => prev + 1);
      }, 1800);
      return () => clearInterval(interval);
    }
  }, [isPlaying]);

  // Hardwired weight matrix representation
  const weightsGrid = [
    ['+0.72', '-0.34', '+0.88', '+0.12', '-0.65'],
    ['-0.45', '+0.91', '+0.03', '-0.78', '+0.54'],
    ['+0.83', '+0.15', '-0.62', '+0.49', '-0.21'],
    ['-0.18', '+0.67', '+0.41', '-0.33', '+0.89'],
    ['+0.56', '-0.82', '+0.27', '+0.95', '-0.14']
  ];

  return (
    <div className="w-full bg-slate-900/90 rounded-2xl border border-emerald-500/30 p-4 md:p-6 text-slate-100 shadow-xl relative overflow-hidden">
      {/* Background Silicon Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header & Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 text-xs font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 rounded-full flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5" />
              模型直接变芯片 (Direct Model-to-Silicon)
            </span>
            <span className="text-xs text-slate-400 font-mono">0 SRAM/DRAM Weight Fetch</span>
          </div>
          <h3 className="text-xl font-bold text-white mt-1">Taalas 固化金属布线层计算模拟</h3>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center bg-slate-800/80 p-1 rounded-xl border border-slate-700">
          <button
            onClick={() => setViewMode('taalas')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
              viewMode === 'taalas'
                ? 'bg-emerald-500 text-slate-950 font-semibold shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            ⚡ Taalas 物理固化 (0访存)
          </button>
          <button
            onClick={() => setViewMode('gpu')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
              viewMode === 'gpu'
                ? 'bg-rose-500 text-white font-semibold shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            🐌 传统 GPU (需从HBM反复读权重)
          </button>
        </div>
      </div>

      {/* Comparison or Taalas Visualizer */}
      {viewMode === 'taalas' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Visual Schema (Silicon Cross-section & Circuit) */}
          <div className="lg:col-span-8 bg-slate-950/70 rounded-xl p-5 border border-slate-800 flex flex-col items-center relative">
            <div className="w-full flex items-center justify-between mb-3 text-xs text-slate-400">
              <span className="flex items-center gap-1.5 font-mono">
                <Layers className="w-4 h-4 text-emerald-400" />
                后端金属层 (BEOL Metal Stack 4-7)
              </span>
              <span className="text-emerald-400/90 font-mono text-[11px] bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/50">
                电信号物理直通 · 光速传播无时钟等待
              </span>
            </div>

            {/* Ingress Token Vector Bar */}
            <div className="w-full flex items-center justify-center gap-2 mb-4 p-2 bg-slate-900/80 rounded-lg border border-emerald-500/20">
              <span className="text-xs font-medium text-emerald-300">输入激活向量 (Input Activations):</span>
              <div className="flex gap-1.5">
                {['x₁: +1.2', 'x₂: -0.8', 'x₃: +2.1', 'x₄: +0.4', 'x₅: -1.5'].map((x, i) => (
                  <motion.span
                    key={i}
                    animate={
                      currentStep >= 1
                        ? { scale: [1, 1.08, 1], backgroundColor: ['rgba(16,185,129,0.1)', 'rgba(16,185,129,0.35)', 'rgba(16,185,129,0.1)'] }
                        : {}
                    }
                    transition={{ repeat: Infinity, duration: 2, delay: i * 0.2 }}
                    className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-950/60 text-emerald-300 border border-emerald-500/30"
                  >
                    {x}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Silicon Hardwired Grid */}
            <div className="relative w-full max-w-lg aspect-square max-h-[320px] bg-gradient-to-b from-slate-900 to-slate-950 rounded-xl p-4 border border-emerald-900/50 flex flex-col justify-between">
              {/* Horizontal Metal Wires (Inputs) */}
              <div className="absolute inset-x-8 inset-y-8 flex flex-col justify-between pointer-events-none">
                {[0, 1, 2, 3, 4].map(row => (
                  <div key={`h-${row}`} className="relative w-full h-0.5 bg-slate-700/80">
                    {/* Animated Electron Pulse */}
                    <motion.div
                      key={`pulse-${pulseKey}-${row}`}
                      initial={{ left: '0%', opacity: 0 }}
                      animate={{ left: '100%', opacity: [0, 1, 1, 0] }}
                      transition={{ duration: 1.2, delay: row * 0.15, ease: 'linear' }}
                      className="absolute -top-1 w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#10b981]"
                    />
                  </div>
                ))}
              </div>

              {/* Vertical Metal Wires (Accumulators) */}
              <div className="absolute inset-x-8 inset-y-8 flex justify-between pointer-events-none">
                {[0, 1, 2, 3, 4].map(col => (
                  <div key={`v-${col}`} className="relative h-full w-0.5 bg-slate-700/80">
                    <motion.div
                      key={`vpulse-${pulseKey}-${col}`}
                      initial={{ top: '0%', opacity: 0 }}
                      animate={{ top: '100%', opacity: [0, 1, 1, 0] }}
                      transition={{ duration: 1.2, delay: 0.6 + col * 0.1, ease: 'linear' }}
                      className="absolute -left-1 w-2.5 h-2.5 rounded-full bg-teal-300 shadow-[0_0_8px_#2dd4bf]"
                    />
                  </div>
                ))}
              </div>

              {/* Grid of Hardwired Metallization Crosspoints */}
              <div className="relative z-10 grid grid-cols-5 gap-3 h-full p-2">
                {weightsGrid.map((row, rIdx) =>
                  row.map((val, cIdx) => {
                    const isHovered = activeWeight?.r === rIdx && activeWeight?.c === cIdx;
                    return (
                      <div
                        key={`${rIdx}-${cIdx}`}
                        onMouseEnter={() => setActiveWeight({ r: rIdx, c: cIdx, val })}
                        onMouseLeave={() => setActiveWeight(null)}
                        className="relative flex flex-col items-center justify-center cursor-pointer group"
                      >
                        {/* Physical Via / Hardwired Cell */}
                        <motion.div
                          whileHover={{ scale: 1.25 }}
                          className={`w-7 h-7 rounded-md border flex items-center justify-center text-[10px] font-mono transition-all ${
                            isHovered
                              ? 'bg-emerald-500 text-slate-950 font-bold border-emerald-300 shadow-[0_0_12px_#10b981]'
                              : 'bg-slate-900/90 text-emerald-400/90 border-emerald-600/40 hover:border-emerald-400'
                          }`}
                        >
                          {val}
                        </motion.div>
                        <span className="text-[9px] text-slate-500 font-mono scale-90 mt-0.5 group-hover:text-emerald-400 transition-colors">
                          W_{rIdx}{cIdx}
                        </span>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Output Vector Bar */}
            <div className="w-full flex items-center justify-center gap-2 mt-4 p-2 bg-slate-900/80 rounded-lg border border-teal-500/20">
              <span className="text-xs font-medium text-teal-300">列线瞬时累加输出 (Instant Column Sum):</span>
              <div className="flex gap-1.5">
                {['y₁: +2.84', 'y₂: -0.41', 'y₃: +3.19', 'y₄: +1.02', 'y₅: -0.73'].map((y, i) => (
                  <motion.span
                    key={i}
                    animate={
                      currentStep >= 3
                        ? { scale: [1, 1.05, 1], borderColor: ['rgba(45,212,191,0.3)', 'rgba(45,212,191,0.8)', 'rgba(45,212,191,0.3)'] }
                        : {}
                    }
                    transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.15 }}
                    className="text-[11px] font-mono px-2 py-0.5 rounded bg-teal-950/60 text-teal-300 border border-teal-500/30"
                  >
                    {y}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Hover Tooltip Details */}
            <div className="w-full mt-3 text-xs bg-slate-900/90 p-2.5 rounded-lg border border-slate-800 flex items-center justify-between">
              {activeWeight ? (
                <div className="flex items-center gap-2 text-emerald-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>
                    选中物理交点 <strong>W_{activeWeight.r}{activeWeight.c} ({activeWeight.val})</strong>：铜导线微通孔物理固化，读取耗时 <strong>0 ns</strong>，能耗仅为普通SRAM的 <strong>1/30</strong>。
                  </span>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-slate-400">
                  <HelpCircle className="w-4 h-4 text-slate-400" />
                  <span>鼠标悬停在上方任意金属交叉点上，查看固化权重的物理实现特性。</span>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Step by step breakdown & Metrics */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-4">
            {/* Active Stage Card */}
            <div className="bg-slate-950/80 rounded-xl p-4 border border-emerald-500/30">
              <div className="flex items-center justify-between text-xs text-emerald-400 font-mono mb-2">
                <span>阶段 {currentStep + 1} / {steps.length}</span>
                <span className="px-2 py-0.5 rounded bg-emerald-950 border border-emerald-800 text-[10px]">
                  {steps[currentStep]?.subtitle}
                </span>
              </div>
              <h4 className="text-base font-bold text-white mb-1.5 flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-emerald-400" />
                {steps[currentStep]?.title}
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed mb-3">
                {steps[currentStep]?.description}
              </p>
              <div className="p-2.5 rounded bg-emerald-950/40 border border-emerald-500/20 text-[11px] text-emerald-200/90 leading-snug">
                <strong className="text-emerald-300 font-semibold block mb-0.5">🔬 硅物理机理：</strong>
                {steps[currentStep]?.techDetail}
              </div>
            </div>

            {/* Performance Metric Counters */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800">
                <div className="text-[11px] text-slate-400">权重访存能耗</div>
                <div className="text-lg font-bold text-emerald-400 font-mono">0 pJ/op</div>
                <div className="text-[10px] text-slate-400">无DRAM/SRAM读写</div>
              </div>
              <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800">
                <div className="text-[11px] text-slate-400">单Token生成延迟</div>
                <div className="text-lg font-bold text-teal-300 font-mono">&lt; 0.15 ms</div>
                <div className="text-[10px] text-slate-400">纯光电传导速度</div>
              </div>
              <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800">
                <div className="text-[11px] text-slate-400">芯片面积利用率</div>
                <div className="text-lg font-bold text-emerald-400 font-mono">98%</div>
                <div className="text-[10px] text-slate-400">无显存控制器开销</div>
              </div>
              <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800">
                <div className="text-[11px] text-slate-400">模型可塑性/灵活性</div>
                <div className="text-lg font-bold text-amber-400 font-mono">不可修改</div>
                <div className="text-[10px] text-slate-400">换模型需重新改版</div>
              </div>
            </div>

            {/* Stepper Control Buttons */}
            <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
              <button
                onClick={onTogglePlay}
                className="flex-1 py-2 px-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {isPlaying ? '暂停动画' : '播放完整流程'}
              </button>
              <button
                onClick={() => onStepChange((currentStep + 1) % steps.length)}
                className="py-2 px-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium text-xs rounded-lg transition-colors flex items-center gap-1"
              >
                单步步进 <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Traditional GPU Comparison View */
        <div className="bg-slate-950/80 rounded-xl p-6 border border-rose-900/40 text-slate-300 space-y-4">
          <div className="flex items-center gap-3 text-rose-400 font-bold text-base">
            <span className="p-2 rounded-lg bg-rose-950/80 border border-rose-800">⚠️ 传统 GPU 计算架构的“内存墙”困境</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="bg-slate-900 p-4 rounded-xl border border-rose-950 flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-rose-950 flex items-center justify-center text-rose-400 font-mono font-bold mb-2">
                HBM3e
              </div>
              <h5 className="font-semibold text-white mb-1">外部高带宽显存</h5>
              <p className="text-slate-400 leading-relaxed">
                每次生成一个Token，都必须从HBM中将数十GB的模型权重全部读出并输送至计算单元，消耗了80%以上的芯片电量。
              </p>
            </div>

            <div className="bg-slate-900 p-4 rounded-xl border border-rose-950 flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-amber-950 flex items-center justify-center text-amber-400 font-mono font-bold mb-2">
                Bus/PHY
              </div>
              <h5 className="font-semibold text-white mb-1">长距离中介层传输</h5>
              <p className="text-slate-400 leading-relaxed">
                数据必须通过硅中介层（Interposer）和庞大的物理接口控制器，产生纳秒级传输延迟，计算核心多数时间在等待数据喂饱。
              </p>
            </div>

            <div className="bg-slate-900 p-4 rounded-xl border border-rose-950 flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 font-mono font-bold mb-2">
                ALU
              </div>
              <h5 className="font-semibold text-white mb-1">Tensor Core 算力空载</h5>
              <p className="text-slate-400 leading-relaxed">
                在Batch Size=1的实时自回归推理中，算力核心利用率往往低于5%~10%，“算力过剩、访存严重饥渴”。
              </p>
            </div>
          </div>
          <div className="p-3 bg-emerald-950/30 rounded-lg border border-emerald-500/30 text-xs text-emerald-300 flex items-center justify-between">
            <span>✨ <strong>Taalas 的破解之道：</strong>既然权重已知且固定，直接把权重物理焊死在铜线里，将访存距离从厘米级缩短至 0 距离！</span>
            <button
              onClick={() => setViewMode('taalas')}
              className="text-xs bg-emerald-500 text-slate-950 px-3 py-1 font-semibold rounded hover:bg-emerald-400"
            >
              切回 Taalas 动画
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
