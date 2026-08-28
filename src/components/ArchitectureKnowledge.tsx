import React from 'react';
import { BookOpen, Cpu, ShieldCheck, Zap, AlertTriangle, Layers, Database, Sparkles } from 'lucide-react';

export const ArchitectureKnowledge: React.FC = () => {
  return (
    <div className="w-full space-y-6 text-slate-200">
      {/* Hero Explainer */}
      <div className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800 shadow-xl space-y-4">
        <div className="flex items-center gap-2 text-indigo-400 font-mono text-xs">
          <BookOpen className="w-4 h-4" />
          <span>深度解析 · 为什么通用 GPU 在大模型推理中撞上“内存墙”？</span>
        </div>
        <h2 className="text-xl font-bold text-white">大模型推理的物理本质与五大架构破局之路</h2>
        <p className="text-xs text-slate-300 leading-relaxed max-w-4xl">
          在自回归生成（Autoregressive Token Generation）中，生成每个Token都需要将几十GB的模型权重从显存完整读入算力核心一次。对于单用户实时对话（Batch Size = 1），计算强度（Arithmetic Intensity）往往低于 <strong>1 FLOP / Byte</strong>。算力核心90%以上的时间都在“挨饿等待显存数据送达”。这五家创新芯片分别从物理材料、计算范式、算法定制、编译控制和制造尺度发动了彻底的革命。
        </p>
      </div>

      {/* 5 Chips In-Depth Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 1. Taalas */}
        <div className="bg-slate-900/80 rounded-2xl p-5 border border-emerald-500/30 space-y-3">
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-400 text-xs font-bold font-mono">
              1. Taalas · 模型直接变芯片
            </span>
            <span className="text-[11px] text-slate-400 font-mono">BEOL 金属布线固化</span>
          </div>
          <h4 className="text-base font-bold text-white">用物理连线替代存储读取</h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            Taalas 的核心创举是将神经网络训练完毕的静态权重，直接在芯片后道工艺（BEOL）中通过铜互连导线网格和微电阻/电容进行物理定型。
          </p>
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-[11px] text-slate-400 space-y-1 font-mono">
            <div>• <strong>访存延迟：</strong> 0 ns（信号以光电速度直穿硬连线）</div>
            <div>• <strong>能耗指标：</strong> 消除90%以上的DRAM访存能耗</div>
            <div>• <strong>商业取舍：</strong> 放弃模型升级灵活性，专攻高并发固定基座模型。</div>
          </div>
        </div>

        {/* 2. d-Matrix */}
        <div className="bg-slate-900/80 rounded-2xl p-5 border border-blue-500/30 space-y-3">
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-1 rounded bg-blue-500/20 text-blue-400 text-xs font-bold font-mono">
              2. d-Matrix · 参数驻留存储阵列
            </span>
            <span className="text-[11px] text-slate-400 font-mono">DIMC 数字存内计算</span>
          </div>
          <h4 className="text-base font-bold text-white">数据不离SRAM，算力就地原位完成</h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            d-Matrix 采用数字存内计算（DIMC）。权重常驻在分布式 SRAM 宏单元中，激活值流式广播进入，紧挨着存储单元的数字乘法器就地计算，并利用 BFP（块浮点）保持100%数字精度。
          </p>
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-[11px] text-slate-400 space-y-1 font-mono">
            <div>• <strong>技术优势：</strong> 相比模拟存算（Analog CIM）无噪声、无精度衰减</div>
            <div>• <strong>KV Cache：</strong> 生成的自注意力键值缓存直接就地驻留</div>
            <div>• <strong>总线减负：</strong> 削减70%以上的芯片内部数据搬运。</div>
          </div>
        </div>

        {/* 3. Etched */}
        <div className="bg-slate-900/80 rounded-2xl p-5 border border-amber-500/30 space-y-3">
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-1 rounded bg-amber-500/20 text-amber-400 text-xs font-bold font-mono">
              3. Etched · Transformer专用硬件
            </span>
            <span className="text-[11px] text-slate-400 font-mono">Sohu 纯定制 ASIC</span>
          </div>
          <h4 className="text-base font-bold text-white">100% 硅片纯为注意力与前馈网络硬编码</h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            Etched 彻底剔除通用GPU中为了照顾图形渲染、光追、通用科学计算所保留的庞大逻辑电路，将硅片面积100%用于硬编码 FlashAttention、Softmax 硬件树与 SwiGLU 激活前馈。
          </p>
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-[11px] text-slate-400 space-y-1 font-mono">
            <div>• <strong>电路密度：</strong> 单位面积 Transformer 算力达到 H100 的 10~20 倍</div>
            <div>• <strong>零Kernel开销：</strong> 硬件状态机自流转，无需CUDA Kernel启动调度</div>
            <div>• <strong>风险权衡：</strong> 若未来非Transformer架构（如SSM）崛起，芯片需重新流片。</div>
          </div>
        </div>

        {/* 4. Groq */}
        <div className="bg-slate-900/80 rounded-2xl p-5 border border-purple-500/30 space-y-3">
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-1 rounded bg-purple-500/20 text-purple-400 text-xs font-bold font-mono">
              4. Groq · 编译器决定硬件执行
            </span>
            <span className="text-[11px] text-slate-400 font-mono">TSP 纯确定性架构</span>
          </div>
          <h4 className="text-base font-bold text-white">无分支预测、无乱序，静态编译器时钟对齐</h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            Groq 认为硬件应该极其简单，所有数据流动的时空规划全交由软件编译器在编译期计算完毕。每个时钟周期每个ALU的数据流动完全确定，实现纳秒级可预测延迟与零气泡吞吐。
          </p>
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-[11px] text-slate-400 space-y-1 font-mono">
            <div>• <strong>确定性：</strong> 零 Cache Miss，零总线仲裁等待，首字响应极快</div>
            <div>• <strong>片上互连：</strong> 230MB 纯片上 SRAM 以 80 TB/s 速率点对点传送</div>
            <div>• <strong>代表体验：</strong> 500+ Tokens/s 的超流畅实时流式语音与代码生成。</div>
          </div>
        </div>
      </div>

      {/* 5. Cerebras Wide Card */}
      <div className="bg-slate-900/80 rounded-2xl p-6 border border-rose-500/30 space-y-3">
        <div className="flex items-center justify-between">
          <span className="px-2.5 py-1 rounded bg-rose-500/20 text-rose-400 text-xs font-bold font-mono">
            5. Cerebras · 大量SRAM减少搬运 (晶圆级巨型引擎)
          </span>
          <span className="text-[11px] text-slate-400 font-mono">WSE-3 · 46,225 mm² 单片晶圆</span>
        </div>
        <h4 className="text-base font-bold text-white">直接把整张晶圆做成单颗芯片，44GB片上SRAM消灭跨芯片线缆</h4>
        <p className="text-xs text-slate-300 leading-relaxed">
          传统芯片受制于光刻掩膜版尺寸（Reticle Limit），只能切成几百平方毫米的小芯片。多芯片通信需要经过漫长、耗电的 PCIe、NVLink 与光纤交换机。Cerebras 创新发明了跨划片槽（Scribe Line）的晶圆级互连工艺，将整张8.5英寸晶圆连为一体，拥有 <strong>900,000 个核心与 44GB 片上 SRAM</strong>，实现 <strong>21 PB/s</strong> 的超高速内存带宽，百亿参数模型完整常驻片上，彻底消灭跨机架网络延迟！
        </p>
      </div>
    </div>
  );
};
