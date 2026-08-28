import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Cpu, ArrowRight, Play, Pause, Layers, Sliders, ShieldAlert, CheckCircle } from 'lucide-react';
import { ChipStep } from '../../types';

interface EtchedVisualizerProps {
  currentStep: number;
  steps: ChipStep[];
  isPlaying: boolean;
  onStepChange: (step: number) => void;
  onTogglePlay: () => void;
}

export const EtchedVisualizer: React.FC<EtchedVisualizerProps> = ({
  currentStep,
  steps,
  isPlaying,
  onStepChange,
  onTogglePlay,
}) => {
  const [dieView, setDieView] = useState<'etched' | 'gpu'>('etched');
  const [activePipeline, setActivePipeline] = useState<string>('flash-attention');
  const [tokenFlowIndex, setTokenFlowIndex] = useState(0);

  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setTokenFlowIndex(prev => (prev + 1) % 5);
      }, 1500);
      return () => clearInterval(interval);
    }
  }, [isPlaying]);

  return (
    <div className="w-full bg-slate-900/90 rounded-2xl border border-amber-500/30 p-4 md:p-6 text-slate-100 shadow-xl relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 text-xs font-semibold bg-amber-500/20 text-amber-400 border border-amber-500/40 rounded-full flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Transformer专用硬件 (Hardwired Transformer ASIC)
            </span>
            <span className="text-xs text-slate-400 font-mono">Sohu Architecture · 100% Attention ASIC</span>
          </div>
          <h3 className="text-xl font-bold text-white mt-1">Etched Sohu 纯Transformer硬件加速流水线</h3>
        </div>

        {/* Die Comparison Toggle */}
        <div className="flex items-center bg-slate-800/80 p-1 rounded-xl border border-slate-700">
          <button
            onClick={() => setDieView('etched')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
              dieView === 'etched'
                ? 'bg-amber-500 text-slate-950 font-semibold shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            🔥 Etched 100% Transformer 硅片
          </button>
          <button
            onClick={() => setDieView('gpu')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
              dieView === 'gpu'
                ? 'bg-slate-700 text-white font-semibold shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            ⚖️ 晶圆面积对照 (GPU vs Sohu)
          </button>
        </div>
      </div>

      {dieView === 'etched' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Visual Schema */}
          <div className="lg:col-span-8 bg-slate-950/70 rounded-xl p-5 border border-slate-800 flex flex-col items-center">
            <div className="w-full flex items-center justify-between mb-3 text-xs text-slate-400">
              <span className="flex items-center gap-1.5 font-mono text-amber-400">
                <Layers className="w-4 h-4" />
                全硬件硬编码流水线 (Zero Software Kernel Overhead)
              </span>
              <span className="text-[11px] font-mono text-amber-300/90 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-800/50">
                FlashAttention + Softmax Tree + SwiGLU 物理硬件化
              </span>
            </div>

            {/* Token Ingress */}
            <div className="w-full flex items-center justify-center gap-2 mb-4 p-2 bg-slate-900/90 rounded-lg border border-amber-500/20">
              <span className="text-xs text-amber-300 font-medium">输入Token序列 (Token Sequence):</span>
              <div className="flex gap-1.5">
                {['[T₀: "Why"]', '[T₁: "Transformer"]', '[T₂: "ASIC"]', '[T₃: "Wins"]'].map((t, idx) => (
                  <motion.span
                    key={idx}
                    animate={{
                      scale: tokenFlowIndex === idx ? [1, 1.15, 1] : 1,
                      backgroundColor: tokenFlowIndex === idx ? 'rgba(245, 158, 11, 0.4)' : 'rgba(15, 23, 42, 0.8)',
                    }}
                    className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-950 text-amber-200 border border-amber-500/30"
                  >
                    {t}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Pipeline Stage Blocks */}
            <div className="w-full flex flex-col gap-3">
              {/* Stage 1: Hardware QKV Projection */}
              <div
                onClick={() => setActivePipeline('qkv')}
                className={`p-3 rounded-xl border transition-all cursor-pointer ${
                  activePipeline === 'qkv' || currentStep === 0
                    ? 'bg-amber-950/40 border-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.25)]'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-bold text-amber-300 flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded-full bg-amber-500 text-slate-950 font-bold flex items-center justify-center text-[10px]">1</span>
                    QKV 三路专用投影阵列 (Dedicated QKV Matrix Engines)
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">单周期并行出 Q, K, V</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-mono">
                  <div className="bg-slate-950/80 p-1.5 rounded border border-amber-900/40 text-amber-300">
                    Query 向量硬核 (Q-Core)
                  </div>
                  <div className="bg-slate-950/80 p-1.5 rounded border border-amber-900/40 text-amber-300">
                    Key 向量硬核 (K-Core)
                  </div>
                  <div className="bg-slate-950/80 p-1.5 rounded border border-amber-900/40 text-amber-300">
                    Value 向量硬核 (V-Core)
                  </div>
                </div>
              </div>

              {/* Stage 2 & 3: FlashAttention + Softmax Tree */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {/* FlashAttention Core */}
                <div
                  onClick={() => setActivePipeline('flash-attention')}
                  className={`p-3 rounded-xl border transition-all cursor-pointer ${
                    activePipeline === 'flash-attention' || currentStep === 1
                      ? 'bg-amber-950/40 border-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.25)]'
                      : 'bg-slate-900/60 border-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-bold text-amber-300 flex items-center gap-1.5">
                      <span className="w-5 h-5 rounded-full bg-amber-500 text-slate-950 font-bold flex items-center justify-center text-[10px]">2</span>
                      硬件化 FlashAttention
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-300 bg-slate-950/80 p-2 rounded border border-slate-800 leading-relaxed font-mono">
                    <div className="text-amber-400">SRAM分块流式内积 (Q·Kᵀ)</div>
                    <div className="text-slate-400 mt-0.5">无需向外部显存回写 $N \times N$ 注意力得分矩阵</div>
                  </div>
                </div>

                {/* Hardware Softmax Tree */}
                <div
                  onClick={() => setActivePipeline('softmax')}
                  className={`p-3 rounded-xl border transition-all cursor-pointer ${
                    activePipeline === 'softmax' || currentStep === 2
                      ? 'bg-amber-950/40 border-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.25)]'
                      : 'bg-slate-900/60 border-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-bold text-amber-300 flex items-center gap-1.5">
                      <span className="w-5 h-5 rounded-full bg-amber-500 text-slate-950 font-bold flex items-center justify-center text-[10px]">3</span>
                      单周期硬件 Softmax 树
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-300 bg-slate-950/80 p-2 rounded border border-slate-800 leading-relaxed font-mono">
                    <div className="text-amber-400">全定制硬件指数运算器阵列</div>
                    <div className="text-slate-400 mt-0.5">树状多级加法求和与即时除法归一化</div>
                  </div>
                </div>
              </div>

              {/* Stage 4: SwiGLU & FFN Hardware Accelerator */}
              <div
                onClick={() => setActivePipeline('swiglu')}
                className={`p-3 rounded-xl border transition-all cursor-pointer ${
                  activePipeline === 'swiglu' || currentStep === 3
                    ? 'bg-amber-950/40 border-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.25)]'
                    : 'bg-slate-900/60 border-slate-800'
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-bold text-amber-300 flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded-full bg-amber-500 text-slate-950 font-bold flex items-center justify-center text-[10px]">4</span>
                    SwiGLU 门控前馈专用运算器 (Gated MLP Core)
                  </span>
                  <span className="text-[10px] font-mono text-emerald-400">SiLU(x) ⊙ W_gate 逐元素硬件直连</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
                  <div className="bg-slate-950/80 p-1.5 rounded border border-slate-800 text-slate-300">
                    升维投影 (W₁ & W₃ 门控升维)
                  </div>
                  <div className="bg-slate-950/80 p-1.5 rounded border border-slate-800 text-slate-300">
                    降维聚合 (W₂ 极速收敛)
                  </div>
                </div>
              </div>
            </div>

            {/* Output Continuous Stream */}
            <div className="w-full flex items-center justify-between mt-3 bg-slate-900/90 p-2.5 rounded-lg border border-slate-800">
              <span className="text-xs font-semibold text-amber-300">高吞吐Token持续流 (Sustained Output):</span>
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] font-mono text-emerald-400 font-bold bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
                  ⚡ 5000+ Tokens/s (高并发集群)
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Step by step breakdown */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-4">
            <div className="bg-slate-950/80 rounded-xl p-4 border border-amber-500/30">
              <div className="flex items-center justify-between text-xs text-amber-400 font-mono mb-2">
                <span>阶段 {currentStep + 1} / {steps.length}</span>
                <span className="px-2 py-0.5 rounded bg-amber-950 border border-amber-800 text-[10px]">
                  {steps[currentStep]?.subtitle}
                </span>
              </div>
              <h4 className="text-base font-bold text-white mb-1.5 flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-amber-400" />
                {steps[currentStep]?.title}
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed mb-3">
                {steps[currentStep]?.description}
              </p>
              <div className="p-2.5 rounded bg-amber-950/40 border border-amber-500/20 text-[11px] text-amber-200/90 leading-snug">
                <strong className="text-amber-300 font-semibold block mb-0.5">📐 ASIC架构特性：</strong>
                {steps[currentStep]?.techDetail}
              </div>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800">
                <div className="text-[11px] text-slate-400">晶体管针对性</div>
                <div className="text-lg font-bold text-amber-400 font-mono">100%</div>
                <div className="text-[10px] text-slate-400">纯Transformer架构</div>
              </div>
              <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800">
                <div className="text-[11px] text-slate-400">推理吞吐提升</div>
                <div className="text-lg font-bold text-emerald-400 font-mono">10-20x</div>
                <div className="text-[10px] text-slate-400">vs H100 通用GPU</div>
              </div>
              <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800">
                <div className="text-[11px] text-slate-400">软件Kernel开销</div>
                <div className="text-lg font-bold text-amber-300 font-mono">0 ms</div>
                <div className="text-[10px] text-slate-400">全硬件状态机自流转</div>
              </div>
              <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800">
                <div className="text-[11px] text-slate-400">非Transformer兼容</div>
                <div className="text-lg font-bold text-rose-400 font-mono">不支持</div>
                <div className="text-[10px] text-slate-400">仅限Attention架构</div>
              </div>
            </div>

            {/* Stepper Buttons */}
            <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
              <button
                onClick={onTogglePlay}
                className="flex-1 py-2 px-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5"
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
        /* Die Comparison Diagram */
        <div className="bg-slate-950/80 rounded-xl p-6 border border-slate-800 space-y-6">
          <div className="text-sm font-bold text-white flex items-center gap-2">
            <span>🔍 晶圆硅片面积利用率剖析 (Die Area Allocation Breakdown)</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* GPU Die */}
            <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800">
              <div className="flex items-center justify-between mb-3">
                <span className="font-bold text-slate-200 text-sm">通用 GPU 晶圆面积 (General GPU)</span>
                <span className="text-xs text-rose-400 font-mono">仅约 40% 为Transformer算力</span>
              </div>
              <div className="w-full h-40 grid grid-cols-4 grid-rows-3 gap-1 p-1.5 bg-slate-950 rounded-lg border border-slate-800 text-[10px] text-center font-mono">
                <div className="col-span-2 row-span-2 bg-emerald-950/80 border border-emerald-700/60 rounded flex items-center justify-center text-emerald-300 font-bold p-1">
                  Tensor Core 矩阵单元 (35%)
                </div>
                <div className="bg-rose-950/70 border border-rose-800/50 rounded flex items-center justify-center text-rose-300 p-1">
                  光追/RT Core (15%)
                </div>
                <div className="bg-amber-950/70 border border-amber-800/50 rounded flex items-center justify-center text-amber-300 p-1">
                  图形光栅管线 (12%)
                </div>
                <div className="col-span-2 bg-slate-800 border border-slate-700 rounded flex items-center justify-center text-slate-300 p-1">
                  动态 Warp 调度与分支预测 (18%)
                </div>
                <div className="col-span-4 bg-blue-950/70 border border-blue-800/50 rounded flex items-center justify-center text-blue-300 p-1">
                  L2 Cache 一致性控制器与通用物理总线 (20%)
                </div>
              </div>
              <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
                在运行大语言模型时，光线追踪、图形纹理渲染、通用分支预测等电路完全处于闲置浪费状态。
              </p>
            </div>

            {/* Etched Sohu Die */}
            <div className="bg-slate-900/90 p-4 rounded-xl border border-amber-500/40">
              <div className="flex items-center justify-between mb-3">
                <span className="font-bold text-amber-300 text-sm">Etched Sohu 专用芯片 (100% Dedicated)</span>
                <span className="text-xs text-emerald-400 font-mono">100% 硅片为Transformer服务</span>
              </div>
              <div className="w-full h-40 grid grid-cols-4 grid-rows-3 gap-1 p-1.5 bg-slate-950 rounded-lg border border-amber-900/50 text-[10px] text-center font-mono">
                <div className="col-span-2 row-span-2 bg-amber-600/30 border border-amber-400 rounded flex flex-col items-center justify-center text-amber-200 font-bold p-1">
                  <span>FlashAttention 硬件引擎</span>
                  <span className="text-[9px] text-amber-400 font-normal">硬编码 QK·V 内积</span>
                </div>
                <div className="col-span-2 row-span-1 bg-amber-700/30 border border-amber-500 rounded flex items-center justify-center text-amber-200 font-bold p-1">
                  硬件 Softmax 树阵列
                </div>
                <div className="col-span-2 row-span-1 bg-teal-600/30 border border-teal-400 rounded flex items-center justify-center text-teal-200 font-bold p-1">
                  QKV 专用投影流水线
                </div>
                <div className="col-span-4 bg-orange-600/30 border border-orange-400 rounded flex items-center justify-center text-orange-200 font-bold p-1">
                  SwiGLU / FFN 门控前馈专用硬件矩阵
                </div>
              </div>
              <p className="text-[11px] text-slate-300 mt-2 leading-relaxed">
                没有1个多余的通用晶体管，每平方毫米硅片都在全速计算注意力与前馈网络，实现极高密度吞吐。
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
