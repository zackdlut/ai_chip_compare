import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Disc, Cpu, ArrowRight, Play, Pause, Layers, ZoomIn, ZoomOut, Zap, Network, Shield } from 'lucide-react';
import { ChipStep } from '../../types';

interface CerebrasVisualizerProps {
  currentStep: number;
  steps: ChipStep[];
  isPlaying: boolean;
  onStepChange: (step: number) => void;
  onTogglePlay: () => void;
}

export const CerebrasVisualizer: React.FC<CerebrasVisualizerProps> = ({
  currentStep,
  steps,
  isPlaying,
  onStepChange,
  onTogglePlay,
}) => {
  const [zoomLevel, setZoomLevel] = useState<'wafer' | 'tile'>('wafer');
  const [activeTileId, setActiveTileId] = useState<number | null>(4);
  const [meshPulse, setMeshPulse] = useState(0);

  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setMeshPulse(prev => prev + 1);
      }, 1400);
      return () => clearInterval(interval);
    }
  }, [isPlaying]);

  return (
    <div className="w-full bg-slate-900/90 rounded-2xl border border-rose-500/30 p-4 md:p-6 text-slate-100 shadow-xl relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 text-xs font-semibold bg-rose-500/20 text-rose-400 border border-rose-500/40 rounded-full flex items-center gap-1.5">
              <Disc className="w-3.5 h-3.5" />
              大量SRAM减少搬运 (Wafer-Scale Engine 3)
            </span>
            <span className="text-xs text-slate-400 font-mono">44GB On-Wafer SRAM · 21 PB/s Bandwidth</span>
          </div>
          <h3 className="text-xl font-bold text-white mt-1">Cerebras WSE-3 晶圆级超大SRAM计算引擎</h3>
        </div>

        {/* Zoom Controls */}
        <div className="flex items-center bg-slate-800/80 p-1 rounded-xl border border-slate-700">
          <button
            onClick={() => setZoomLevel('wafer')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all flex items-center gap-1.5 ${
              zoomLevel === 'wafer'
                ? 'bg-rose-500 text-slate-950 font-semibold shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <ZoomOut className="w-3.5 h-3.5" /> 8.5英寸整片晶圆级宏观
          </button>
          <button
            onClick={() => setZoomLevel('tile')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all flex items-center gap-1.5 ${
              zoomLevel === 'tile'
                ? 'bg-rose-500 text-slate-950 font-semibold shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <ZoomIn className="w-3.5 h-3.5" /> 放大微核心 (48KB SRAM + 2D Mesh)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Interactive Stage */}
        <div className="lg:col-span-8 bg-slate-950/70 rounded-xl p-5 border border-slate-800 flex flex-col items-center">
          <div className="w-full flex items-center justify-between mb-3 text-xs text-slate-400">
            <span className="flex items-center gap-1.5 font-mono text-rose-400">
              <Layers className="w-4 h-4" />
              {zoomLevel === 'wafer' ? '整张晶圆无缝互连 (46,225 mm² Silicon)' : '微算力单元 (Single PE with 48KB Local SRAM)'}
            </span>
            <span className="text-[11px] font-mono text-rose-300 bg-rose-950/60 px-2 py-0.5 rounded border border-rose-800/50">
              21 PB/s 聚合片上内存带宽 · 0 外部总线拥堵
            </span>
          </div>

          {zoomLevel === 'wafer' ? (
            /* Wafer Scale Interactive Map */
            <div className="relative w-full max-w-md aspect-square rounded-full border-4 border-rose-500/40 bg-gradient-to-br from-slate-900 via-rose-950/30 to-slate-950 p-6 flex flex-col items-center justify-center shadow-[0_0_30px_rgba(244,63,94,0.2)]">
              {/* Wafer Silicon Grid Pattern */}
              <div className="w-full h-full grid grid-cols-6 grid-rows-6 gap-1 p-2 rounded-xl bg-slate-950/60 border border-rose-900/50">
                {Array.from({ length: 36 }).map((_, i) => (
                  <motion.div
                    key={i}
                    onClick={() => {
                      setActiveTileId(i);
                      setZoomLevel('tile');
                    }}
                    whileHover={{ scale: 1.15, zIndex: 10 }}
                    animate={{
                      borderColor: (i + meshPulse) % 5 === 0 ? 'rgba(244, 63, 94, 0.9)' : 'rgba(244, 63, 94, 0.2)',
                      backgroundColor: (i + meshPulse) % 5 === 0 ? 'rgba(244, 63, 94, 0.25)' : 'rgba(15, 23, 42, 0.6)',
                    }}
                    className="rounded border flex flex-col items-center justify-center cursor-pointer transition-colors p-0.5 text-[8px] font-mono text-rose-300"
                  >
                    <span>Die {i}</span>
                    <span className="text-[7px] text-slate-500">25K Cores</span>
                  </motion.div>
                ))}
              </div>

              {/* Wafer Center Label */}
              <div className="absolute bottom-2 px-3 py-1 rounded-full bg-slate-950/90 border border-rose-500/50 text-[10px] font-mono text-rose-300 shadow">
                900,000 AI Cores + 44GB SRAM on 1 Single Wafer
              </div>
            </div>
          ) : (
            /* Single Core PE Zoom View */
            <div className="w-full max-w-md bg-slate-900/90 rounded-xl p-5 border border-rose-500/40 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-bold text-rose-400 text-sm flex items-center gap-1.5">
                  <Cpu className="w-4 h-4" /> 微处理单元 PE Tile #{activeTileId} 结构
                </span>
                <span className="text-[10px] font-mono bg-rose-950 px-2 py-0.5 rounded text-rose-300 border border-rose-800">
                  Swarm Fabric Node
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {/* Dedicated 48KB SRAM */}
                <div className="bg-slate-950 p-3 rounded-lg border border-rose-800/60 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-bold text-rose-300 mb-1">专属 48KB 片上SRAM</div>
                    <p className="text-[10px] text-slate-400 leading-relaxed">
                      模型权重参数直接存放在此，距离计算核心仅几十微米，1周期极速读写。
                    </p>
                  </div>
                  <div className="mt-2 text-xs font-mono font-bold text-emerald-400">带宽: ~23 GB/s /核心</div>
                </div>

                {/* 2D Mesh Swarm Router */}
                <div className="bg-slate-950 p-3 rounded-lg border border-teal-800/60 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-bold text-teal-300 mb-1">2D Mesh 硬件路由器</div>
                    <p className="text-[10px] text-slate-400 leading-relaxed">
                      东/西/南/北 4 向无阻塞光速转发激活值，跨越整张晶圆仅需数十纳秒。
                    </p>
                  </div>
                  <div className="mt-2 text-xs font-mono font-bold text-teal-400">延迟: 1 Clock / Hop</div>
                </div>
              </div>

              {/* Tensor ALU */}
              <div className="bg-slate-950 p-3 rounded-lg border border-amber-800/60 text-center">
                <div className="text-xs font-bold text-amber-300">Tensor FMAC 算力单元 + 稀疏感知引擎</div>
                <div className="text-[10px] text-slate-400 mt-1 font-mono">
                  自动跳过零值乘法，超高效支持张量乘加
                </div>
              </div>

              <button
                onClick={() => setZoomLevel('wafer')}
                className="w-full py-1.5 bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-300 rounded transition-colors"
              >
                返回整片晶圆宏观视角
              </button>
            </div>
          )}

          {/* Comparison summary box */}
          <div className="w-full mt-4 bg-slate-900/90 p-3 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
            <span className="text-slate-300">
              💡 <strong>为什么需要整张晶圆？</strong> 传统GPU切小片后，跨芯片通信只能靠笨重的铜线/光纤（NVLink/PCIe），带宽骤降千倍；Cerebras把全模型装在44GB片上SRAM里，<strong>彻底把通信留在了芯片硅基导线内部！</strong>
            </span>
          </div>
        </div>

        {/* Right Column: Step by step & Metrics */}
        <div className="lg:col-span-4 flex flex-col justify-between space-y-4">
          <div className="bg-slate-950/80 rounded-xl p-4 border border-rose-500/30">
            <div className="flex items-center justify-between text-xs text-rose-400 font-mono mb-2">
              <span>阶段 {currentStep + 1} / {steps.length}</span>
              <span className="px-2 py-0.5 rounded bg-rose-950 border border-rose-800 text-[10px]">
                {steps[currentStep]?.subtitle}
              </span>
            </div>
            <h4 className="text-base font-bold text-white mb-1.5 flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-rose-400" />
              {steps[currentStep]?.title}
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed mb-3">
              {steps[currentStep]?.description}
            </p>
            <div className="p-2.5 rounded bg-rose-950/40 border border-rose-500/20 text-[11px] text-rose-200/90 leading-snug">
              <strong className="text-rose-300 font-semibold block mb-0.5">🌐 晶圆级互连物理：</strong>
              {steps[currentStep]?.techDetail}
            </div>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800">
              <div className="text-[11px] text-slate-400">片上SRAM容量</div>
              <div className="text-lg font-bold text-rose-400 font-mono">44 GB</div>
              <div className="text-[10px] text-slate-400">单芯片容纳百亿模型</div>
            </div>
            <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800">
              <div className="text-[11px] text-slate-400">片上内存带宽</div>
              <div className="text-lg font-bold text-teal-300 font-mono">21 PB/s</div>
              <div className="text-[10px] text-slate-400">21,000 TB/s 极限吞吐</div>
            </div>
            <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800">
              <div className="text-[11px] text-slate-400">AI 计算核心数</div>
              <div className="text-lg font-bold text-amber-300 font-mono">900,000+</div>
              <div className="text-[10px] text-slate-400">全晶圆超密并发</div>
            </div>
            <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800">
              <div className="text-[11px] text-slate-400">外部网络线缆瓶颈</div>
              <div className="text-lg font-bold text-emerald-400 font-mono">0 依赖</div>
              <div className="text-[10px] text-slate-400">无跨机架交换机延迟</div>
            </div>
          </div>

          {/* Stepper Buttons */}
          <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
            <button
              onClick={onTogglePlay}
              className="flex-1 py-2 px-3 bg-rose-500 hover:bg-rose-400 text-slate-950 font-semibold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5"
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
