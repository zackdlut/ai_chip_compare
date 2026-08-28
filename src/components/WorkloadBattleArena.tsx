import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { Play, RotateCcw, Zap, Database, Sparkles, Clock, Disc, Activity, Cpu, Award } from 'lucide-react';

interface ModelPreset {
  id: string;
  name: string;
  params: string;
  contextLen: string;
  weightSizeGB: number;
}

export const WorkloadBattleArena: React.FC = () => {
  const models: ModelPreset[] = [
    { id: 'llama-8b', name: 'LLaMA-3 8B (单用户超低延迟对话)', params: '8B (FP16/INT8)', contextLen: '2,048 Tokens', weightSizeGB: 16 },
    { id: 'llama-70b', name: 'LLaMA-3 70B (企业级高并发服务)', params: '70B (FP8)', contextLen: '8,192 Tokens', weightSizeGB: 70 },
    { id: 'qwen-32b', name: 'Qwen-2.5 32B (长代码实时补全)', params: '32B (INT8)', contextLen: '16,384 Tokens', weightSizeGB: 32 },
  ];

  const [selectedModel, setSelectedModel] = useState<ModelPreset>(models[0]);
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [tokensGenerated, setTokensGenerated] = useState<Record<string, number>>({
    taalas: 0,
    dmatrix: 0,
    etched: 0,
    groq: 0,
    cerebras: 0,
    gpu: 0,
  });

  const chipPerformanceMultiplier: Record<string, { speed: number; memTrafficGBPerToken: number; latencyMs: number; color: string; name: string }> = {
    taalas: { speed: 850, memTrafficGBPerToken: 0, latencyMs: 0.12, color: 'bg-emerald-500', name: 'Taalas (模型变芯片)' },
    cerebras: { speed: 1800, memTrafficGBPerToken: 0.05, latencyMs: 0.35, color: 'bg-rose-500', name: 'Cerebras (晶圆级SRAM)' },
    groq: { speed: 560, memTrafficGBPerToken: 0.1, latencyMs: 0.45, color: 'bg-purple-500', name: 'Groq (编译器确定性LPU)' },
    etched: { speed: 1200, memTrafficGBPerToken: 0.8, latencyMs: 0.6, color: 'bg-amber-500', name: 'Etched Sohu (Transformer ASIC)' },
    dmatrix: { speed: 450, memTrafficGBPerToken: 0.4, latencyMs: 1.1, color: 'bg-blue-500', name: 'd-Matrix (DIMC 存算一体)' },
    gpu: { speed: 85, memTrafficGBPerToken: selectedModel.weightSizeGB, latencyMs: 12.5, color: 'bg-slate-600', name: '传统通用 GPU (H100 显存瓶颈)' },
  };

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isRunning) {
      const intervalMs = 50;
      timer = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            setIsRunning(false);
            confetti({
              particleCount: 80,
              spread: 70,
              origin: { y: 0.6 }
            });
            return 100;
          }
          const next = prev + 1.5;
          setTokensGenerated({
            cerebras: Math.floor((next / 100) * (chipPerformanceMultiplier.cerebras.speed * 0.2)),
            etched: Math.floor((next / 100) * (chipPerformanceMultiplier.etched.speed * 0.2)),
            taalas: Math.floor((next / 100) * (chipPerformanceMultiplier.taalas.speed * 0.2)),
            groq: Math.floor((next / 100) * (chipPerformanceMultiplier.groq.speed * 0.2)),
            dmatrix: Math.floor((next / 100) * (chipPerformanceMultiplier.dmatrix.speed * 0.2)),
            gpu: Math.floor((next / 100) * (chipPerformanceMultiplier.gpu.speed * 0.2)),
          });
          return next;
        });
      }, intervalMs);
    }
    return () => clearInterval(timer);
  }, [isRunning, selectedModel]);

  const handleStart = () => {
    setProgress(0);
    setTokensGenerated({
      taalas: 0,
      dmatrix: 0,
      etched: 0,
      groq: 0,
      cerebras: 0,
      gpu: 0,
    });
    setIsRunning(true);
  };

  return (
    <div className="w-full bg-slate-900/90 rounded-2xl border border-slate-800 p-6 shadow-xl space-y-6">
      {/* Title & Model Selector */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 text-xs font-semibold bg-indigo-500/20 text-indigo-400 border border-indigo-500/40 rounded-full flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5" />
              实测工作负载竞速仿真器 (Workload Simulation Arena)
            </span>
          </div>
          <h3 className="text-xl font-bold text-white mt-1">5 大创新架构实战推演：突破访存墙对比</h3>
        </div>

        {/* Model Presets */}
        <div className="flex items-center gap-2">
          {models.map(m => (
            <button
              key={m.id}
              onClick={() => {
                setSelectedModel(m);
                setProgress(0);
                setIsRunning(false);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-all ${
                selectedModel.id === m.id
                  ? 'bg-indigo-600 border-indigo-400 text-white shadow-sm'
                  : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200'
              }`}
            >
              {m.name.split('(')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Control Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-slate-950/80 rounded-xl border border-slate-800">
        <div className="text-xs text-slate-300 space-y-0.5">
          <div>
            当前模型负载: <strong className="text-white">{selectedModel.name}</strong>
          </div>
          <div className="text-slate-400 text-[11px]">
            模型权重尺寸: <strong className="text-indigo-300">{selectedModel.weightSizeGB} GB</strong> | 上下文窗口: {selectedModel.contextLen}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleStart}
            disabled={isRunning}
            className="py-2 px-5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-indigo-600/30 transition-all flex items-center gap-2 disabled:opacity-50"
          >
            <Play className="w-4 h-4" /> 开始生成推演 (Launch Benchmark)
          </button>
          <button
            onClick={() => {
              setIsRunning(false);
              setProgress(0);
              setTokensGenerated({ taalas: 0, dmatrix: 0, etched: 0, groq: 0, cerebras: 0, gpu: 0 });
            }}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Real-time Token Generation Race */}
      <div className="space-y-3">
        <h4 className="text-sm font-bold text-slate-200 flex items-center gap-2">
          <span>🚀 Token 生成吞吐与访存搬运实时竞速</span>
          {progress === 100 && (
            <span className="text-xs text-emerald-400 font-mono font-normal flex items-center gap-1">
              <Award className="w-3.5 h-3.5" /> 仿真完成！
            </span>
          )}
        </h4>

        <div className="space-y-3">
          {Object.entries(chipPerformanceMultiplier).map(([key, spec]) => {
            const count = tokensGenerated[key] || 0;
            const maxExpected = Math.max(...Object.values(tokensGenerated).map(v => Number(v)), 1);
            const widthPct = Math.min(100, Math.max(4, (count / (chipPerformanceMultiplier.cerebras.speed * 0.2)) * 100));

            return (
              <div key={key} className="bg-slate-950/70 p-3 rounded-xl border border-slate-800/80">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${spec.color}`} />
                    <span className="font-bold text-slate-200 font-mono">{spec.name}</span>
                  </div>
                  <div className="flex items-center gap-4 text-[11px] font-mono">
                    <span className="text-slate-400">
                      生成 Token: <strong className="text-white font-bold">{count}</strong>
                    </span>
                    <span className="text-slate-400">
                      单Token延迟: <strong className="text-indigo-300 font-bold">{spec.latencyMs} ms</strong>
                    </span>
                    <span className="text-slate-400">
                      每Token搬运量: <strong className={spec.memTrafficGBPerToken === 0 ? 'text-emerald-400' : 'text-rose-400'}>
                        {spec.memTrafficGBPerToken === 0 ? '0 GB (零搬运)' : `${spec.memTrafficGBPerToken} GB`}
                      </strong>
                    </span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                  <motion.div
                    className={`h-full ${spec.color} rounded-full transition-all`}
                    style={{ width: `${widthPct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Key Takeaways */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs">
          <div className="font-bold text-emerald-400 mb-1">物理固化与存算一体</div>
          <p className="text-slate-400 leading-relaxed">
            <strong>Taalas & d-Matrix</strong> 从根本上打破了数据必须经过外部总线的定律，将每次推理从HBM读取数十GB的能耗降为0。
          </p>
        </div>

        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs">
          <div className="font-bold text-amber-400 mb-1">硬编码与确定性流水</div>
          <p className="text-slate-400 leading-relaxed">
            <strong>Etched & Groq</strong> 消灭了传统GPU的通用多余指令和动态调度开销，实现每秒数千Token与纳秒级可预测延迟。
          </p>
        </div>

        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs">
          <div className="font-bold text-rose-400 mb-1">晶圆级巨型SRAM容量</div>
          <p className="text-slate-400 leading-relaxed">
            <strong>Cerebras</strong> 直接用整块晶圆装载大模型全部参数，以21 PB/s的片上带宽实现了无可匹敌的超大规模吞吐。
          </p>
        </div>
      </div>
    </div>
  );
};
