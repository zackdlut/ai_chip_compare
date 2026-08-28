import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Clock, Cpu, ArrowRight, Play, Pause, GitCommit, CheckCircle, Zap, FastForward } from 'lucide-react';
import { ChipStep } from '../../types';

interface GroqVisualizerProps {
  currentStep: number;
  steps: ChipStep[];
  isPlaying: boolean;
  onStepChange: (step: number) => void;
  onTogglePlay: () => void;
}

export const GroqVisualizer: React.FC<GroqVisualizerProps> = ({
  currentStep,
  steps,
  isPlaying,
  onStepChange,
  onTogglePlay,
}) => {
  const [clockTick, setClockTick] = useState(0);
  const [scheduleMode, setScheduleMode] = useState<'deterministic' | 'speculative'>('deterministic');

  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setClockTick(prev => (prev + 1) % 8);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isPlaying]);

  // Spatial Functional Lanes in Groq TSP
  const functionalLanes = [
    { id: 'instr', name: '指令发射通道 (Instruction)', color: 'border-purple-500 text-purple-300' },
    { id: 'sram', name: '片上 SRAM 存储通道 (Memory)', color: 'border-blue-500 text-blue-300' },
    { id: 'matrix', name: '矩阵乘法单元 (Matrix Execution)', color: 'border-emerald-500 text-emerald-300' },
    { id: 'vector', name: '向量处理单元 (Vector Execution)', color: 'border-amber-500 text-amber-300' },
    { id: 'switch', name: '转置/交换网络 (Switch Fabric)', color: 'border-teal-500 text-teal-300' },
  ];

  // Compiler pre-planned deterministic schedule table across 8 clock cycles
  const timeSlots = [
    { cycle: 'T₀', instr: 'FETCH(W₀)', sram: 'SRAM_READ(X₀)', matrix: 'IDLE', vector: 'IDLE', switch: 'ROUTE_NORTH' },
    { cycle: 'T₁', instr: 'DISPATCH_MAT', sram: 'STREAM(X₀➔MX)', matrix: 'MAC_IN(W₀, X₀)', vector: 'IDLE', switch: 'PASS_THROUGH' },
    { cycle: 'T₂', instr: 'DISPATCH_VEC', sram: 'SRAM_READ(Bias)', matrix: 'ACCUMULATE', vector: 'BIAS_ADD(Y₀)', switch: 'TRANSPOSE_XY' },
    { cycle: 'T₃', instr: 'DISPATCH_ACT', sram: 'SCRATCHPAD_W', matrix: 'MAC_IN(W₁, X₁)', vector: 'GELU_ELEM', switch: 'ROUTE_EAST' },
    { cycle: 'T₄', instr: 'DISPATCH_MAT', sram: 'SRAM_READ(X₂)', matrix: 'ACCUMULATE', vector: 'NORM_SCALE', switch: 'PASS_THROUGH' },
    { cycle: 'T₅', instr: 'DISPATCH_OUT', sram: 'SCRATCHPAD_W', matrix: 'MAC_IN(W₂, X₂)', vector: 'ARGMAX_TOPK', switch: 'ROUTE_SOUTH' },
    { cycle: 'T₆', instr: 'EMIT_TOKEN', sram: 'SRAM_READ(W_next)', matrix: 'IDLE', vector: 'EMIT_TOKEN_0', switch: 'OUTPUT_PIPE' },
    { cycle: 'T₇', instr: 'NEXT_CYCLE', sram: 'STREAM(X_next)', matrix: 'MAC_IN(W_next)', vector: 'IDLE', switch: 'PASS_THROUGH' },
  ];

  return (
    <div className="w-full bg-slate-900/90 rounded-2xl border border-purple-500/30 p-4 md:p-6 text-slate-100 shadow-xl relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 text-xs font-semibold bg-purple-500/20 text-purple-400 border border-purple-500/40 rounded-full flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              编译器决定硬件执行 (Deterministic TSP Architecture)
            </span>
            <span className="text-xs text-slate-400 font-mono">Zero Hardware Arbiters · 100% Predictable</span>
          </div>
          <h3 className="text-xl font-bold text-white mt-1">Groq LPU 静态确定性时钟流水线模拟</h3>
        </div>

        {/* Schedule Mode Toggle */}
        <div className="flex items-center bg-slate-800/80 p-1 rounded-xl border border-slate-700">
          <button
            onClick={() => setScheduleMode('deterministic')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
              scheduleMode === 'deterministic'
                ? 'bg-purple-500 text-slate-950 font-semibold shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            ⏱️ Groq 静态时钟调度 (零气泡)
          </button>
          <button
            onClick={() => setScheduleMode('speculative')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
              scheduleMode === 'speculative'
                ? 'bg-slate-700 text-white font-semibold shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            🎲 传统动态调度 (Cache Miss & 抖动)
          </button>
        </div>
      </div>

      {scheduleMode === 'deterministic' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Visual: 2D Spatial-Temporal Clock Schedule Matrix */}
          <div className="lg:col-span-8 bg-slate-950/70 rounded-xl p-5 border border-slate-800 flex flex-col items-center">
            <div className="w-full flex items-center justify-between mb-3 text-xs text-slate-400">
              <span className="flex items-center gap-1.5 font-mono text-purple-400">
                <GitCommit className="w-4 h-4" />
                编译器预编排 2D 时空流动图 (Spatial-Temporal Schedule)
              </span>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-slate-300">当前时钟周期:</span>
                <span className="px-2 py-0.5 rounded bg-purple-500 text-slate-950 font-bold font-mono text-xs shadow-[0_0_8px_rgba(168,85,247,0.5)]">
                  {timeSlots[clockTick].cycle} (Tick {clockTick})
                </span>
              </div>
            </div>

            {/* Spatial Conveyor Belts (Lanes) */}
            <div className="w-full overflow-x-auto pb-2">
              <table className="w-full text-[11px] font-mono border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="py-2 px-2 text-left font-semibold">时钟周期</th>
                    <th className="py-2 px-2 text-left text-purple-300 font-semibold">指令发射 (Instr)</th>
                    <th className="py-2 px-2 text-left text-blue-300 font-semibold">SRAM 存储流 (80TB/s)</th>
                    <th className="py-2 px-2 text-left text-emerald-300 font-semibold">矩阵乘法 (Matrix)</th>
                    <th className="py-2 px-2 text-left text-amber-300 font-semibold">向量/激活 (Vector)</th>
                    <th className="py-2 px-2 text-left text-teal-300 font-semibold">转置交换 (Switch)</th>
                  </tr>
                </thead>
                <tbody>
                  {timeSlots.map((slot, idx) => {
                    const isCurrentTick = clockTick === idx;
                    return (
                      <motion.tr
                        key={slot.cycle}
                        animate={{
                          backgroundColor: isCurrentTick ? 'rgba(168, 85, 247, 0.18)' : 'transparent',
                        }}
                        className={`border-b border-slate-800/60 transition-colors ${
                          isCurrentTick ? 'border-purple-500/60 font-semibold' : ''
                        }`}
                      >
                        <td className="py-2 px-2 font-bold text-slate-300 flex items-center gap-1">
                          {isCurrentTick && (
                            <motion.span
                              layoutId="active-tick-dot"
                              className="w-2 h-2 rounded-full bg-purple-400 inline-block shadow-[0_0_6px_#a855f7]"
                            />
                          )}
                          {slot.cycle}
                        </td>
                        <td className={`py-2 px-2 ${isCurrentTick ? 'text-purple-300 font-bold' : 'text-slate-400'}`}>
                          {slot.instr}
                        </td>
                        <td className={`py-2 px-2 ${isCurrentTick ? 'text-blue-300 font-bold' : 'text-slate-400'}`}>
                          {slot.sram}
                        </td>
                        <td className={`py-2 px-2 ${isCurrentTick ? 'text-emerald-300 font-bold' : 'text-slate-400'}`}>
                          {slot.matrix}
                        </td>
                        <td className={`py-2 px-2 ${isCurrentTick ? 'text-amber-300 font-bold' : 'text-slate-400'}`}>
                          {slot.vector}
                        </td>
                        <td className={`py-2 px-2 ${isCurrentTick ? 'text-teal-300 font-bold' : 'text-slate-400'}`}>
                          {slot.switch}
                        </td>
                      </motion.tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Conveyor Belt Animation Preview */}
            <div className="w-full mt-4 bg-slate-900/90 p-3 rounded-xl border border-slate-800">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                <span className="font-semibold text-white flex items-center gap-1.5">
                  <FastForward className="w-3.5 h-3.5 text-purple-400" />
                  空间数据流水线 (Spatial Conveyor Belt):
                </span>
                <span className="text-[10px] text-purple-300 font-mono">
                  数据准时到达，无冲突仲裁等待
                </span>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {functionalLanes.map((lane, lIdx) => (
                  <div
                    key={lane.id}
                    className={`p-2 rounded-lg bg-slate-950 border flex flex-col items-center justify-center text-center ${lane.color}`}
                  >
                    <span className="text-[9px] font-mono text-slate-400 leading-none mb-1">{lane.name.split(' ')[0]}</span>
                    <motion.div
                      animate={{
                        scale: (clockTick + lIdx) % 3 === 0 ? [1, 1.15, 1] : 1,
                        backgroundColor: (clockTick + lIdx) % 3 === 0 ? 'rgba(168, 85, 247, 0.4)' : 'rgba(30, 41, 59, 0.5)',
                      }}
                      className="w-full py-1 text-[10px] rounded font-mono font-bold truncate text-slate-200 border border-slate-700/50"
                    >
                      Packet #{clockTick + lIdx}
                    </motion.div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hardware Philosophy Callout */}
            <div className="w-full mt-3 text-xs bg-purple-950/30 p-2.5 rounded-lg border border-purple-500/20 text-purple-200 leading-relaxed flex items-center gap-2">
              <Zap className="w-4 h-4 text-purple-400 flex-shrink-0" />
              <span>
                <strong>Groq 核心理念：</strong>把芯片硬件做的极度纯粹。硬件不需要自己动脑思考“先算谁、缓存是否命中”，编译器在编译期就已经算好了纳秒级的物理行进时间，因此实现了 <strong>500+ Tokens/s</strong> 的超高速稳定输出！
              </span>
            </div>
          </div>

          {/* Right Column: Step by step breakdown */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-4">
            <div className="bg-slate-950/80 rounded-xl p-4 border border-purple-500/30">
              <div className="flex items-center justify-between text-xs text-purple-400 font-mono mb-2">
                <span>阶段 {currentStep + 1} / {steps.length}</span>
                <span className="px-2 py-0.5 rounded bg-purple-950 border border-purple-800 text-[10px]">
                  {steps[currentStep]?.subtitle}
                </span>
              </div>
              <h4 className="text-base font-bold text-white mb-1.5 flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-purple-400" />
                {steps[currentStep]?.title}
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed mb-3">
                {steps[currentStep]?.description}
              </p>
              <div className="p-2.5 rounded bg-purple-950/40 border border-purple-500/20 text-[11px] text-purple-200/90 leading-snug">
                <strong className="text-purple-300 font-semibold block mb-0.5">🧠 编译器时空调度机理：</strong>
                {steps[currentStep]?.techDetail}
              </div>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800">
                <div className="text-[11px] text-slate-400">执行确定性</div>
                <div className="text-lg font-bold text-purple-400 font-mono">100%</div>
                <div className="text-[10px] text-slate-400">零抖动 / 零气泡</div>
              </div>
              <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800">
                <div className="text-[11px] text-slate-400">片上SRAM带宽</div>
                <div className="text-lg font-bold text-blue-400 font-mono">80 TB/s</div>
                <div className="text-[10px] text-slate-400">230MB 纯片上SRAM</div>
              </div>
              <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800">
                <div className="text-[11px] text-slate-400">首字响应延迟 (TTFT)</div>
                <div className="text-lg font-bold text-emerald-400 font-mono">&lt; 30 ms</div>
                <div className="text-[10px] text-slate-400">极速即时响应</div>
              </div>
              <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800">
                <div className="text-[11px] text-slate-400">硬件分支预测器</div>
                <div className="text-lg font-bold text-slate-400 font-mono">无 (0%)</div>
                <div className="text-[10px] text-slate-400">纯静态软件排程</div>
              </div>
            </div>

            {/* Stepper Buttons */}
            <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
              <button
                onClick={onTogglePlay}
                className="flex-1 py-2 px-3 bg-purple-500 hover:bg-purple-400 text-slate-950 font-semibold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {isPlaying ? '暂停时钟' : '连续运行时钟'}
              </button>
              <button
                onClick={() => setClockTick((clockTick + 1) % 8)}
                className="py-2 px-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium text-xs rounded-lg transition-colors flex items-center gap-1"
              >
                单周期步进 <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Speculative / Dynamic GPU Breakdown */
        <div className="bg-slate-950/80 rounded-xl p-6 border border-slate-800 space-y-4">
          <div className="text-base font-bold text-slate-200 flex items-center gap-2">
            <span>🎲 传统动态硬件仲裁与乱序执行的困境 (Dynamic CPU/GPU Hardware Jitter)</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
              <h5 className="font-semibold text-amber-400 mb-1">1. Cache Miss 停顿气泡</h5>
              <p className="text-slate-400 leading-relaxed">
                硬件无法预知下一指令的数据是否在L1/L2缓存中。一旦发生Cache Miss，流水线必须停顿数百个周期等待DRAM搬运，产生大量空白气泡。
              </p>
            </div>

            <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
              <h5 className="font-semibold text-rose-400 mb-1">2. 硬件仲裁总线冲突</h5>
              <p className="text-slate-400 leading-relaxed">
                多核心并发争抢总线和显存通道，依赖动态仲裁器（Arbiter）。竞争导致严重的延迟抖动（Latency Jitter），实时性难以预测。
              </p>
            </div>

            <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
              <h5 className="font-semibold text-purple-400 mb-1">3. 分支预测失败与回滚</h5>
              <p className="text-slate-400 leading-relaxed">
                投机执行猜错分支后，必须冲刷整个深层流水线并重新发射，造成大量电量白白浪费。
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
