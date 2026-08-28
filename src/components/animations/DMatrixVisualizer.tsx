import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Database, Cpu, ArrowRight, Play, Pause, Server, Check, Layers, RefreshCw, Zap } from 'lucide-react';
import { ChipStep } from '../../types';

interface DMatrixVisualizerProps {
  currentStep: number;
  steps: ChipStep[];
  isPlaying: boolean;
  onStepChange: (step: number) => void;
  onTogglePlay: () => void;
}

export const DMatrixVisualizer: React.FC<DMatrixVisualizerProps> = ({
  currentStep,
  steps,
  isPlaying,
  onStepChange,
  onTogglePlay,
}) => {
  const [activeTile, setActiveTile] = useState<number | null>(null);
  const [pulsePhase, setPulsePhase] = useState(0);

  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setPulsePhase(prev => (prev + 1) % 4);
      }, 1600);
      return () => clearInterval(interval);
    }
  }, [isPlaying]);

  // 4x4 DIMC Tile Array
  const dimcTiles = [
    { id: 0, label: 'Tile 0,0', weightBFP: 'W[0:63] (SRAM)', status: 'Resident' },
    { id: 1, label: 'Tile 0,1', weightBFP: 'W[64:127] (SRAM)', status: 'Resident' },
    { id: 2, label: 'Tile 0,2', weightBFP: 'W[128:191] (SRAM)', status: 'Resident' },
    { id: 3, label: 'Tile 0,3', weightBFP: 'W[192:255] (SRAM)', status: 'Resident' },
    { id: 4, label: 'Tile 1,0', weightBFP: 'W[256:319] (SRAM)', status: 'Resident' },
    { id: 5, label: 'Tile 1,1', weightBFP: 'W[320:383] (SRAM)', status: 'Resident' },
    { id: 6, label: 'Tile 1,2', weightBFP: 'W[384:447] (SRAM)', status: 'Resident' },
    { id: 7, label: 'Tile 1,3', weightBFP: 'W[448:511] (SRAM)', status: 'Resident' },
    { id: 8, label: 'Tile 2,0', weightBFP: 'KV-Cache [Slot A]', status: 'KV-Resident' },
    { id: 9, label: 'Tile 2,1', weightBFP: 'KV-Cache [Slot B]', status: 'KV-Resident' },
    { id: 10, label: 'Tile 2,2', weightBFP: 'KV-Cache [Slot C]', status: 'KV-Resident' },
    { id: 11, label: 'Tile 2,3', weightBFP: 'KV-Cache [Slot D]', status: 'KV-Resident' },
  ];

  return (
    <div className="w-full bg-slate-900/90 rounded-2xl border border-blue-500/30 p-4 md:p-6 text-slate-100 shadow-xl relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 text-xs font-semibold bg-blue-500/20 text-blue-400 border border-blue-500/40 rounded-full flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5" />
              参数驻留存储阵列 (Digital In-Memory Computing)
            </span>
            <span className="text-xs text-slate-400 font-mono">BFP16/8 Digital MAC Core</span>
          </div>
          <h3 className="text-xl font-bold text-white mt-1">d-Matrix DIMC 存算一体阵列架构</h3>
        </div>

        {/* Info Badges */}
        <div className="flex items-center gap-2">
          <span className="text-xs bg-slate-800 border border-slate-700 px-2.5 py-1 rounded-lg text-blue-300 font-mono">
            权重静止于SRAM · 激活值流式穿梭
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Canvas / Grid */}
        <div className="lg:col-span-8 bg-slate-950/70 rounded-xl p-5 border border-slate-800 flex flex-col items-center">
          <div className="w-full flex items-center justify-between mb-3 text-xs text-slate-400">
            <span className="flex items-center gap-1.5 font-mono text-blue-400">
              <Layers className="w-4 h-4" />
              DIMC 存储阵列阵列拓扑 (Corsair Architecture)
            </span>
            <span className="text-[11px] font-mono text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
              数字逻辑 · 100% 确定性精度 (No Analog Noise)
            </span>
          </div>

          {/* Activation Ingress Stream (Horizontal input vectors) */}
          <div className="w-full flex items-center gap-2 mb-3 bg-slate-900/90 p-2.5 rounded-lg border border-blue-500/30">
            <div className="text-xs font-semibold text-blue-300 whitespace-nowrap flex items-center gap-1">
              <Zap className="w-3.5 h-3.5 text-blue-400" />
              激活值流式广播 (Streaming Activations):
            </div>
            <div className="flex-1 flex items-center justify-around overflow-hidden">
              {[0, 1, 2, 3].map(row => (
                <motion.div
                  key={row}
                  animate={{
                    x: ['-20%', '100%'],
                    opacity: [0, 1, 1, 0],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 2.2,
                    delay: row * 0.3,
                    ease: 'linear',
                  }}
                  className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-400/40 text-[10px] font-mono whitespace-nowrap"
                >
                  Act_Row[{row}] ⇥ BFP8
                </motion.div>
              ))}
            </div>
          </div>

          {/* 3x4 DIMC Tile Grid */}
          <div className="w-full grid grid-cols-4 gap-3 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
            {dimcTiles.map(tile => {
              const isSelected = activeTile === tile.id;
              const isKV = tile.status === 'KV-Resident';
              return (
                <motion.div
                  key={tile.id}
                  onClick={() => setActiveTile(tile.id)}
                  whileHover={{ scale: 1.02 }}
                  className={`p-3 rounded-lg border cursor-pointer transition-all relative flex flex-col justify-between min-h-[95px] ${
                    isSelected
                      ? 'bg-blue-600/30 border-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.4)]'
                      : isKV
                      ? 'bg-purple-950/40 border-purple-800/60 hover:border-purple-600'
                      : 'bg-slate-950/80 border-slate-800 hover:border-blue-700'
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="font-mono font-bold text-slate-300">{tile.label}</span>
                    <span
                      className={`px-1.5 py-0.2 rounded text-[9px] font-mono ${
                        isKV ? 'bg-purple-900/70 text-purple-300' : 'bg-blue-950 text-blue-300'
                      }`}
                    >
                      {isKV ? 'KV缓存' : '权重常驻'}
                    </span>
                  </div>

                  {/* Micro SRAM + MAC Cell Representation */}
                  <div className="my-1.5 bg-slate-900/90 p-1.5 rounded border border-slate-800/80 text-[10px]">
                    <div className="flex items-center justify-between text-[9px] text-slate-400 font-mono">
                      <span>SRAM Block</span>
                      <span className="text-emerald-400 font-bold">In-Situ MAC</span>
                    </div>
                    <div className="font-mono text-blue-300 text-[10px] truncate mt-0.5">
                      {tile.weightBFP}
                    </div>
                  </div>

                  {/* In-situ Compute Indicator Pulse */}
                  <div className="flex items-center justify-between text-[9px] text-slate-500 font-mono">
                    <span>搬运开销: 0</span>
                    <motion.div
                      animate={
                        currentStep >= 2
                          ? { scale: [1, 1.4, 1], opacity: [0.4, 1, 0.4] }
                          : {}
                      }
                      transition={{ repeat: Infinity, duration: 1.5, delay: (tile.id % 4) * 0.2 }}
                      className="w-2 h-2 rounded-full bg-blue-400"
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Systolic Column Summation Rails */}
          <div className="w-full flex items-center justify-between mt-3 bg-slate-900/90 p-2.5 rounded-lg border border-slate-800">
            <span className="text-xs font-semibold text-slate-400">纵向脉动加法树 (Column Partial Sums):</span>
            <div className="flex gap-2">
              {['Col 0 ➔ Σ_0', 'Col 1 ➔ Σ_1', 'Col 2 ➔ Σ_2', 'Col 3 ➔ Σ_3'].map((col, i) => (
                <span
                  key={i}
                  className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-950/80 text-blue-300 border border-blue-800/50"
                >
                  {col}
                </span>
              ))}
            </div>
          </div>

          {/* Interactive Inspection Details */}
          <div className="w-full mt-3 text-xs bg-slate-900/90 p-3 rounded-lg border border-slate-800">
            {activeTile !== null ? (
              <div className="flex items-center justify-between text-blue-300">
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-blue-400" />
                  <span>
                    <strong>DIMC Tile #{activeTile}</strong>: 权重常驻于片上分布式 SRAM，本地算术逻辑直接利用存储单元读取电压进行原位数字乘加，消灭了将数据搬移到外部ALU的75%能耗！
                  </span>
                </div>
                <button
                  onClick={() => setActiveTile(null)}
                  className="text-[10px] text-slate-400 hover:text-white underline ml-2"
                >
                  清除选择
                </button>
              </div>
            ) : (
              <div className="text-slate-400 text-xs flex items-center gap-2">
                <span>💡 点击任意 DIMC Tile 单元查看其内部 SRAM 参数驻留与原位数字计算机制。</span>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Steps & Specs */}
        <div className="lg:col-span-4 flex flex-col justify-between space-y-4">
          <div className="bg-slate-950/80 rounded-xl p-4 border border-blue-500/30">
            <div className="flex items-center justify-between text-xs text-blue-400 font-mono mb-2">
              <span>阶段 {currentStep + 1} / {steps.length}</span>
              <span className="px-2 py-0.5 rounded bg-blue-950 border border-blue-800 text-[10px]">
                {steps[currentStep]?.subtitle}
              </span>
            </div>
            <h4 className="text-base font-bold text-white mb-1.5 flex items-center gap-1.5">
              <Server className="w-4 h-4 text-blue-400" />
              {steps[currentStep]?.title}
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed mb-3">
              {steps[currentStep]?.description}
            </p>
            <div className="p-2.5 rounded bg-blue-950/40 border border-blue-500/20 text-[11px] text-blue-200/90 leading-snug">
              <strong className="text-blue-300 font-semibold block mb-0.5">⚙️ 数字存算原理：</strong>
              {steps[currentStep]?.techDetail}
            </div>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800">
              <div className="text-[11px] text-slate-400">总线数据搬运节省</div>
              <div className="text-lg font-bold text-blue-400 font-mono">-75%</div>
              <div className="text-[10px] text-slate-400">权重无需出SRAM</div>
            </div>
            <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800">
              <div className="text-[11px] text-slate-400">数字计算精度</div>
              <div className="text-lg font-bold text-cyan-300 font-mono">100% 确定</div>
              <div className="text-[10px] text-slate-400">无模拟存算噪声</div>
            </div>
            <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800">
              <div className="text-[11px] text-slate-400">KV Cache 本地复用</div>
              <div className="text-lg font-bold text-blue-400 font-mono">SRAM驻留</div>
              <div className="text-[10px] text-slate-400">长上下文无访存墙</div>
            </div>
            <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800">
              <div className="text-[11px] text-slate-400">模型可重载性</div>
              <div className="text-lg font-bold text-emerald-400 font-mono">支持重载</div>
              <div className="text-[10px] text-slate-400">可通过PCIe换权重</div>
            </div>
          </div>

          {/* Stepper Buttons */}
          <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
            <button
              onClick={onTogglePlay}
              className="flex-1 py-2 px-3 bg-blue-500 hover:bg-blue-400 text-slate-950 font-semibold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5"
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
    </div>
  );
};
