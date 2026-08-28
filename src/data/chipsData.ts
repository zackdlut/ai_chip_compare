import { ChipSpec } from '../types';

export const CHIPS_DATA: Record<string, ChipSpec> = {
  taalas: {
    id: 'taalas',
    name: 'Taalas',
    company: 'Taalas Inc.',
    tagline: '模型直接变芯片 · 0内存访存延迟',
    corePrinciple: 'Direct-to-Silicon Hardwired Neural Networks (后端金属布线固化模型)',
    chineseSummary: '将神经网络的固定权重直接通过芯片后端金属布线层(BEOL)或固定阻抗阵列固化为物理电路。计算过程无需从任何DRAM/SRAM加载权重，电信号流过电路即可瞬间完成矩阵计算。',
    badge: '模型即硬件',
    color: 'emerald',
    accentColor: '#10b981',
    glowColor: 'rgba(16, 185, 129, 0.3)',
    keyFeature: '0 外部显存访存 (Zero Weight Memory Fetch)',
    memoryArchitecture: '无权重存储器（权重已烧录为金属布线）',
    siliconType: '专用定制ASIC (Hardwired ASIC)',
    programmingModel: '单模型专用芯片（不可重新加载模型权重）',
    idealUseCases: ['超高频实时推理', '固定模型大批量部署 (如LLaMA-3 8B高并发服务)', '极低功耗边缘智能设备'],
    pros: [
      '彻底消除“内存墙”，权重读取耗时为0',
      '极高的能效比 (传统GPU的10~50倍)',
      '单Token生成延迟可低至0.1ms级别',
      '无显存芯片成本（无需昂贵的HBM3e）'
    ],
    cons: [
      '模型不可更改，模型升级需重新制造芯片',
      '灵活性为0，仅支持特定预定结构与权重',
      '初次流片或金属层定制存在掩膜周期'
    ],
    specs: [
      { label: '访存开销', value: '0', unit: 'Bytes/Weight' },
      { label: '生成延迟', value: '< 0.2', unit: 'ms/Token' },
      { label: '能效提升', value: '10-30x', unit: 'vs H100' },
      { label: 'HBM需求', value: '0', unit: 'GB' }
    ],
    bottleneckEliminated: '打破冯·诺依曼架构的存储与计算分离瓶颈，消除每次推理向显存读取数十GB权重的开销。',
    steps: [
      {
        id: 1,
        title: '输入Token向量广播',
        subtitle: 'Token Ingestion',
        description: '客户端输入的Prompt经过Embedding后转换为高维浮点/量化向量，直接通过超宽输入并行总线广播进入芯片引脚。',
        techDetail: '无前置缓存加载与指令调度握手，输入信号以纯流水线电平直接注入第一层前向通路。',
        activeElements: ['input-bus', 'token-ingress']
      },
      {
        id: 2,
        title: '穿透固化金属层 (Hardwired Weights)',
        subtitle: 'BEOL Metallization Matrix Multiplier',
        description: '输入电信号穿过后端金属布线层（Metal Stack），每个交叉点的导通孔与特定阻抗代表一个固化的权重常数，瞬时完成乘法运算。',
        techDetail: '物理电阻/电容与硬连线直接构成矩阵点积，计算与信号传播速度同频，耗时仅受限光速与RC延迟。',
        activeElements: ['hardwired-matrix', 'metal-layers', 'resistor-grid']
      },
      {
        id: 3,
        title: '模拟/超快并行电荷累加',
        subtitle: 'Direct Voltage/Digital Accumulation',
        description: '流经硬连线网格的分流电流/电荷在列线汇聚，通过超低功耗求和网络瞬间完成累加（Accumulate）。',
        techDetail: '列导线汇总各行权重与输入的分量相乘结果，无需寄存器频繁读写即可得到当前层的中间特征。',
        activeElements: ['accumulator-rails', 'sum-nodes']
      },
      {
        id: 4,
        title: '即时非线性激活并直通下层',
        subtitle: 'Pipelined Activation & Feedforward',
        description: '计算结果通过紧凑的硬化激活函数单元（如SwiGLU/GELU），无需经过全局内存缓冲，直接流入下一层固化网络。',
        techDetail: '层与层之间紧密相连，形成从物理芯片顶层到底层的直通流水线，无中间数据回写DRAM。',
        activeElements: ['activation-units', 'inter-layer-bus']
      },
      {
        id: 5,
        title: '高帧率预测Logits输出',
        subtitle: 'Logits Generation & Sampling',
        description: '最后一层固化解码层计算出Vocabulary Logits，通过高速输出接口实时输出下一Token，准备开始下一次闪电循环。',
        techDetail: '端到端延迟仅受限于物理门电路延迟，推理吞吐达到前所未有的物理极限。',
        activeElements: ['logits-engine', 'token-output']
      }
    ]
  },
  dmatrix: {
    id: 'dmatrix',
    name: 'd-Matrix',
    company: 'd-Matrix Corp.',
    tagline: '参数驻留存储阵列 · 数字存内计算 (DIMC)',
    corePrinciple: 'Digital In-Memory Computing (DIMC) + BFP Block Floating Point',
    chineseSummary: '将大模型权重参数持久驻留在分布式SRAM存储阵列内部。输入激活向量（Activations）广播流过存储阵列，在SRAM单元边缘直接就地执行数字矩阵乘加（GEMM），数据无需在算力核心与外部显存之间频繁往返搬运。',
    badge: '存内计算 DIMC',
    color: 'blue',
    accentColor: '#3b82f6',
    glowColor: 'rgba(59, 130, 246, 0.3)',
    keyFeature: '权重驻留SRAM (Stationary Weights In-Situ)',
    memoryArchitecture: '全数字SRAM存内计算宏单元 + BFP量化引擎',
    siliconType: '存算一体ASIC (Chiplet-based DIMC)',
    programmingModel: '软件可编程（权重可通过PCIe加载刷新）',
    idealUseCases: ['LLM高并发推理集群', '企业级私有化模型服务', '长上下文KV Cache高效检索'],
    pros: [
      '数字计算，100%确定性精度，无模拟计算漂移与噪声',
      '大幅削减内部总线数据搬运能耗 (约70%能耗节省)',
      '支持权重重载与多种不同模型（相比Taalas更具灵活性）',
      '原生优化Transformer KV Cache存算需求'
    ],
    cons: [
      '单芯片SRAM容量受限，超大模型需要多Chiplet拼接',
      '对稀疏矩阵与动态控制流支持相对复杂',
      '制造工艺相比普通逻辑芯片更考验SRAM密度'
    ],
    specs: [
      { label: '计算模式', value: '全数字', unit: 'DIMC' },
      { label: '能耗降低', value: '4-8x', unit: 'vs GPU' },
      { label: '数据精度', value: 'BFP16/8/4', unit: 'Native' },
      { label: '总线搬运', value: '-75%', unit: 'Data Movement' }
    ],
    bottleneckEliminated: '消除矩阵计算中权重频繁在SRAM缓存与ALU寄存器之间的来回搬运，在数据存储处直接完成计算。',
    steps: [
      {
        id: 1,
        title: '权重静态预加载并驻留',
        subtitle: 'Weight Stationary in SRAM Macro',
        description: '大模型的权重矩阵在推理启动时一次性加载进分布式SRAM存内计算宏单元（DIMC Tiles）中，并在整个推理会话中保持静态驻留。',
        techDetail: '每个SRAM Cell紧邻数字乘法逻辑门，权重数据不再需要通过长距离高功耗总线传输。',
        activeElements: ['sram-array', 'stationary-weights']
      },
      {
        id: 2,
        title: '输入激活向量流水广播',
        subtitle: 'Streaming Activation Broadcast',
        description: '客户端输入的Token激活向量以流水线节拍广播注入各DIMC Tile行线，所有SRAM单元同时接收相同的输入数据。',
        techDetail: '采用BFP（Block Floating Point）块浮点压缩，极大降低广播带宽开销与动态功耗。',
        activeElements: ['activation-streamer', 'row-broadcast-bus']
      },
      {
        id: 3,
        title: 'SRAM原位数字乘法',
        subtitle: 'In-Situ Digital MAC Execution',
        description: 'SRAM内部单元的读取电路与本地数字算术逻辑紧密结合，当激活值通过时直接触发原位乘法运算（In-Situ MAC）。',
        techDetail: '纯数字逻辑实现，完全避免传统模拟存算一体（Analog CIM）的ADC/DAC精度衰减与温漂问题。',
        activeElements: ['dimc-alu-cells', 'in-situ-mac']
      },
      {
        id: 4,
        title: '脉动式列部分和聚合',
        subtitle: 'Systolic Column Summation',
        description: '各SRAM单元产生的局部乘积在纵向列线上进行高速并行加法树累加，并在Tile边界完成块浮点对齐。',
        techDetail: '部分和（Partial Sum）沿短距离金属线快速汇总，减少长导线分布电容损耗。',
        activeElements: ['column-adder-tree', 'partial-sum-reg']
      },
      {
        id: 5,
        title: 'KV Cache本地驻留与自注意力复用',
        subtitle: 'Local KV-Cache In-Memory Reuse',
        description: '生成的Key/Value缓存直接留在附近的SRAM存储块中，随后的自注意力解码直接在本地阵列中检索与计算，无需外部显存回写。',
        techDetail: '彻底击碎长文本生成时KV Cache爆炸导致的显存带宽瓶颈。',
        activeElements: ['kv-sram-block', 'attention-feed']
      }
    ]
  },
  etched: {
    id: 'etched',
    name: 'Etched',
    company: 'Etched.ai',
    tagline: 'Transformer专用硬件 · 100%晶体管为注意力服务',
    corePrinciple: 'Hardwired Transformer ASIC (Sohu架构，专为Attention+FFN定制)',
    chineseSummary: '完全抛弃通用GPU的图形管线、动态调度器、通用流多处理器与光追单元，将100%的芯片硅片面积纯粹用来硬编码Transformer的Attention机制、Softmax树以及SwiGLU前馈网络。',
    badge: 'Transformer ASIC',
    color: 'amber',
    accentColor: '#f59e0b',
    glowColor: 'rgba(245, 158, 11, 0.3)',
    keyFeature: '100% 硅片为Transformer硬编码 (Zero GPU Overhead)',
    memoryArchitecture: '超高带宽专用Attention流水线缓存 + HBM3e',
    siliconType: '专用全定制ASIC (Custom Dedicated ASIC)',
    programmingModel: 'Transformer模型专用编译器与指令集',
    idealUseCases: ['超大规模Transformer模型 (LLaMA/Mistral/Gemma)', '每秒万Token级吞吐数据中心', '极致低成本Token生成'],
    pros: [
      '同代制程下，Transformer吞吐量可达通用GPU的10~20倍',
      '硬件级FlashAttention与Softmax树，计算延迟极低',
      '无通用GPU的Warp调度与分支开销，电路利用率接近100%',
      '单卡即可支撑极高并发的推理用户流'
    ],
    cons: [
      '只支持Transformer架构，无法运行CNN、RNN或新型非Transformer模型 (如Mamba/RWKV/State Space)',
      '架构结构更新风险高（若未来AI架构发生质变，芯片可能过时）'
    ],
    specs: [
      { label: '架构针对性', value: '100%', unit: 'Transformer' },
      { label: '吞吐对比', value: '10-20x', unit: 'vs H100 GPU' },
      { label: '冗余面积', value: '0%', unit: 'Zero GPU Bloat' },
      { label: '硬件流水', value: 'Attention专用', unit: 'Pipeline' }
    ],
    bottleneckEliminated: '消除通用GPU中为兼容通用图形/科学计算所保留的50%以上冗余硅片面积与复杂动态指令译码开销。',
    steps: [
      {
        id: 1,
        title: 'QKV专用硬件投影通道',
        subtitle: 'Dedicated QKV Projection Engine',
        description: '输入激活直接流入专用的三路并行矩阵乘法硬件引擎，零软件调度开销同时计算生成Query、Key、Value张量。',
        techDetail: '无CUDA线程块分配，硬件自动按Attention Head宽度分发到对应的物理算力流水线。',
        activeElements: ['qkv-projector', 'q-pipeline', 'k-pipeline', 'v-pipeline']
      },
      {
        id: 2,
        title: '硬件级FlashAttention流水线',
        subtitle: 'Hardwired FlashAttention Engine',
        description: '将FlashAttention的分块矩阵乘法（Tiling Matrix Multiply）硬编码到硅片中，Q与K^T的内积在紧凑片上SRAM中以流式方式完成。',
        techDetail: '无需通用的寄存器溢出与共享内存管理，硬件状态机以单周期吞吐持续推进注意力分数计算。',
        activeElements: ['flash-attention-core', 'tiling-sram']
      },
      {
        id: 3,
        title: '单周期硬件Softmax树阵列',
        subtitle: 'Hardware Softmax Tree & Exponent Array',
        description: '利用全定制的指数函数电路与多级树状加法器，瞬间计算出归一化注意力权重矩阵，无需软件循环迭代。',
        techDetail: '相比通用GPU需要多次访存与多轮CUDA Kernel同步，硬件Softmax延迟缩减近90%。',
        activeElements: ['softmax-tree', 'exp-unit']
      },
      {
        id: 4,
        title: 'SwiGLU/FFN专用前馈硬件块',
        subtitle: 'SwiGLU & MLP Hardwired Unit',
        description: '注意力输出直接流向专为SwiGLU门控线性单元设计的乘法门控电路，一气呵成完成前馈层升维与降维计算。',
        techDetail: '硬件集成SiLU激活与逐元素乘法，零多余内存中间交换。',
        activeElements: ['swiglu-unit', 'ffn-projection']
      },
      {
        id: 5,
        title: '超高吞吐连续Token发射',
        subtitle: 'Sustained High-FPS Token Streaming',
        description: '全芯片硅片100%处于饱和运算状态，以每秒数千Token的超高吞吐量持续喷射生成结果。',
        techDetail: '不存在由于通用GPU Warp Divergence或调度冲突导致的空闲等待气泡。',
        activeElements: ['token-stream-emitter', 'continuous-out']
      }
    ]
  },
  groq: {
    id: 'groq',
    name: 'Groq',
    company: 'Groq Inc.',
    tagline: '编译器决定硬件执行 · 纯确定性软件调度 (TSP / LPU)',
    corePrinciple: 'Deterministic Software-Driven Tensor Streaming Processor (TSP / LPU)',
    chineseSummary: '硬件极简且完全确定性。芯片内部没有动态分支预测、没有动态乱序执行、没有运行时Cache一致性控制器或总线仲裁。一切数据移动与计算在编译阶段被毫秒/纳秒级精确排定（精确到第几个时钟周期哪个ALU取哪里的数据），硬件像机械钟表一样精密运转。',
    badge: '编译器定乾坤',
    color: 'purple',
    accentColor: '#a855f7',
    glowColor: 'rgba(168, 85, 247, 0.3)',
    keyFeature: '100% 确定性时钟流水 (Deterministic Static Scheduling)',
    memoryArchitecture: '230MB 超高速分布片上SRAM (80TB/s带宽，无外部DRAM延迟)',
    siliconType: '张量流处理器 (Tensor Streaming Processor - TSP)',
    programmingModel: '空间显式调度编译器 (Spatial Static Compiler)',
    idealUseCases: ['超低首字延迟对话 (TTFT < 50ms)', '实时语音AI与即时翻译', '超高TPS代码生成与Agent交互'],
    pros: [
      '首字延迟与Token生成速度极快 (可达500+ Tokens/sec)',
      '延迟100%确定可预测，无抖动，无Cache Miss气泡',
      '硬件极简，省去复杂的动态硬件仲裁与乱序电路',
      '片上SRAM极速互联，延迟微秒级'
    ],
    cons: [
      '单芯片SRAM仅230MB，部署大模型需要数百颗芯片组网（成本较高）',
      '完全依赖超复杂的编译器排程算法，编译时间较长',
      '对动态控制流（如复杂分支条件）处理效率不如静态算子'
    ],
    specs: [
      { label: '执行模式', value: '100% 确定性', unit: 'Static Clock' },
      { label: '片上SRAM带宽', value: '80', unit: 'TB/s' },
      { label: 'Token生成速度', value: '500+', unit: 'Tokens/s' },
      { label: '动态开销', value: '0%', unit: 'Zero Bubbles' }
    ],
    bottleneckEliminated: '消除传统GPU/CPU中由于动态分支预测失败、Cache Miss、硬件仲裁冲突带来的流水线停顿与延迟抖动。',
    steps: [
      {
        id: 1,
        title: '编译器空间时空排程 (Static Schedule)',
        subtitle: 'Spatial-Temporal Compilation',
        description: '在代码运行前，Groq编译器已将整个模型的计算拆解为二维时空网格，精确指派每个时钟周期（Clock T0, T1, T2...）的数据位置与算子动作。',
        techDetail: '编译器完全知晓每个指令在物理晶体管上的传播延迟，生成无竞争冲突的静态执行序列。',
        activeElements: ['compiler-plan', 'temporal-grid']
      },
      {
        id: 2,
        title: '时钟节拍精准指令发射',
        subtitle: 'Clock-Synchronized Dispatch',
        description: '指令以固定的纳秒节拍同步发射，硬件无需进行动态译码、动态重命名（Register Renaming）或乱序缓冲区管理。',
        techDetail: '硬件结构极度纯粹，执行单元直接响应时钟沿信号进行无脑且高速的操作。',
        activeElements: ['clock-tick-generator', 'dispatch-lanes']
      },
      {
        id: 3,
        title: '数据在2D计算通道中传送带式流动',
        subtitle: 'Conveyor Belt Vector/Matrix Lanes',
        description: '数据像搭乘精确的高铁列车，在东/西/南/北空间通道中按时钟准时到达指定ALU，与另一个通道传来的权重相遇并计算。',
        techDetail: '点到点无阻塞传输，每个时钟周期恰好移动一个物理跳步，零仲裁碰撞。',
        activeElements: ['conveyor-lanes', 'alu-matrix-core']
      },
      {
        id: 4,
        title: '零Cache Miss的局部临时暂存读写',
        subtitle: 'Zero-Miss Scratchpad Sync',
        description: '中间结果直接写入预定好的片上SRAM Scratchpad，下个周期的消费者算子刚好在此刻读取，命中率物理上保证100%。',
        techDetail: '无硬件LRU换页，无Tag匹配开销，数据在需要它的那一纳秒准时到达。',
        activeElements: ['scratchpad-sram', 'zero-miss-bus']
      },
      {
        id: 5,
        title: '零气泡平稳Token飞速喷涌',
        subtitle: 'Bubble-Free Continuous Output',
        description: '由于整条流水线在时间与空间上被编译器完美填满，Token以惊人的恒定500+ Tokens/s速率均匀输出，首字延迟低至极限。',
        techDetail: '彻底消灭传统计算中不可控的延迟尖刺（Jitter-Free）。',
        activeElements: ['steady-output-pipe', 'instant-tokens']
      }
    ]
  },
  cerebras: {
    id: 'cerebras',
    name: 'Cerebras',
    company: 'Cerebras Systems',
    tagline: '大量SRAM减少搬运 · 晶圆级巨型引擎 (WSE-3)',
    corePrinciple: 'Wafer-Scale Engine (WSE-3, 900,000+ Cores + 44GB On-Wafer SRAM)',
    chineseSummary: '打破传统“切片芯片”概念，将整张8.5英寸完整硅晶圆做成一块面积高达46,225 mm²的巨型超级芯片（WSE-3）。单晶圆集成90万个AI核心与44GB超大容量超高速片上SRAM（21 PB/s带宽），将庞大模型直接装入片上SRAM，彻底消除跨芯片PCIe/NVLink和外部HBM的漫长搬运。',
    badge: '晶圆级庞然巨物',
    color: 'rose',
    accentColor: '#f43f5e',
    glowColor: 'rgba(244, 63, 94, 0.3)',
    keyFeature: '44GB 片上SRAM + 21 PB/s 内存带宽 (Wafer-Scale SRAM)',
    memoryArchitecture: '全晶圆分布式44GB SRAM (每个核心配备48KB专属SRAM)',
    siliconType: '晶圆级全片芯片 (Wafer-Scale Engine 3)',
    programmingModel: 'Cerebras Software Platform (CST) + 2D Mesh Swarm',
    idealUseCases: ['超大模型训练与超高并发推理', '科学计算模拟 (分子动力学/流体力学)', '长上下文无显存回写推理'],
    pros: [
      '21 PB/s 的片上内存带宽，是传统H100 GPU集群的数千倍',
      '消除跨芯片通信瓶颈，无需昂贵的复杂服务器线缆与网络交换机',
      '单晶圆即可完整容纳数十亿参数大模型，无DRAM传输延迟',
      '超大规模90万核心并行，计算密度无与伦比'
    ],
    cons: [
      '单块晶圆功耗极高（约23kW），需要专用液冷与配电供电柜机架',
      '晶圆级良率管理与容错布线极为复杂（需预留冗余核心自动重连）',
      '单台整机系统（CS-3）体积庞大且造价昂贵'
    ],
    specs: [
      { label: '核心数量', value: '900,000+', unit: 'AI Cores' },
      { label: '片上SRAM容量', value: '44', unit: 'GB' },
      { label: '片上SRAM带宽', value: '21', unit: 'PB/s' },
      { label: '晶圆芯片面积', value: '46,225', unit: 'mm² (整张晶圆)' }
    ],
    bottleneckEliminated: '消除数千张分立GPU之间通过慢速PCIe总线、光纤网络交换机以及片外HBM显存来回搬运数据的巨大延迟与功耗。',
    steps: [
      {
        id: 1,
        title: '模型权重全晶圆SRAM平铺',
        subtitle: 'Full Model Ingested into 44GB SRAM',
        description: '数十亿参数的大模型权重被均匀切分并完整装载进晶圆上90万个核心的片上48KB专属SRAM中，没有任何权重需要存放在芯片之外。',
        techDetail: '权重与计算单元距离仅微米级，完全摆脱传统GPU对外部HBM显存颗粒的依赖。',
        activeElements: ['wafer-sram-mesh', 'sram-distribution']
      },
      {
        id: 2,
        title: 'Swarm Fabric 2D Mesh超高速互联',
        subtitle: '21 PB/s On-Wafer Fabric Routing',
        description: '90万个计算核心通过晶圆级2D Mesh硬件路由器相连，以21 PB/s的惊人聚合带宽在晶圆表面光速交换激活值。',
        techDetail: '点对点通信仅需1个单时钟周期，跨越整张晶圆仅需数十纳秒，比跨机架光纤快数万倍。',
        activeElements: ['swarm-mesh-router', 'wafer-interconnect']
      },
      {
        id: 3,
        title: '零跨芯片通信开销运算',
        subtitle: 'Zero Off-Chip Interconnect Penalty',
        description: '传统GPU集群必须等待网络包同步（All-Reduce通信墙），而在Cerebras晶圆上，所有通信在芯片内部硅基导线瞬间完成。',
        techDetail: '无SerDes转换、无网卡包解封、无光电转换延迟，数据搬运开销无限趋近于0。',
        activeElements: ['silicon-interconnect', 'tile-compute-engine']
      },
      {
        id: 4,
        title: '全晶圆90万核心协同并发',
        subtitle: 'Massive 900K-Core Parallelism',
        description: '各个微算力单元同步处理注意力头（Multi-Head Attention）与前馈网络，计算流水线如同千军万马整齐划一。',
        techDetail: '稀疏计算感知引擎可跳过所有0权重乘法，进一步将算力利用率推向物理极致。',
        activeElements: ['parallel-cores', 'sparsity-harvester']
      },
      {
        id: 5,
        title: '即时全模型端到端闪电生成',
        subtitle: 'Instantaneous Wafer-Scale Generation',
        description: '整张硅晶圆作为一个不可分割的整体，以无与伦比的超高吞吐输出预测Token，数据搬运能耗仅为传统服务器集群的几分之一。',
        techDetail: '单晶圆实现过去数个机柜GPU集群才能完成的超大模型无瓶颈实时推理。',
        activeElements: ['wafer-output-engine', 'global-token-stream']
      }
    ]
  }
};

export const COMPARISON_METRICS = [
  {
    category: '核心设计哲学',
    taalas: '模型权重直接烧录为物理金属线，0内存访存',
    dmatrix: '参数常驻分布式SRAM存储宏，原位数字存内计算',
    etched: '100%晶体管专为Transformer Attention+FFN硬编码',
    groq: '消除所有动态硬件仲裁，纯靠编译器确定性静态调度',
    cerebras: '整张晶圆做成一颗巨型芯片，44GB片上SRAM消灭搬运'
  },
  {
    category: '权重存储位置',
    taalas: '后端金属布线层 (BEOL Metallization)',
    dmatrix: '片上分布式 SRAM 存算宏单元 (DIMC Tiles)',
    etched: '片上专用 Attention 缓存 + 外部超宽 HBM3e',
    groq: '230MB 纯片上 SRAM (多芯片互联扩展)',
    cerebras: '44GB 晶圆级超大超高速片上 SRAM'
  },
  {
    category: '权重灵活性 (模型更新)',
    taalas: '★☆☆☆☆ (不可更新，需重新流片或改版)',
    dmatrix: '★★★★☆ (完全可重载，支持任意兼容模型)',
    etched: '★★★☆☆ (支持任意Transformer，不支持非Transformer)',
    groq: '★★★★★ (完全可编程，通过静态编译器重新编译)',
    cerebras: '★★★★★ (完全可编程，软件平台一键加载)'
  },
  {
    category: '单Token延迟 (Latency)',
    taalas: '极低 (<0.1ms 物理极限)',
    dmatrix: '超低 (0.5~1.5ms 存内低延迟)',
    etched: '超低 (硬件流水线极速直通)',
    groq: '极低 (纳秒级确定性时钟流水)',
    cerebras: '超低 (片上21 PB/s带宽零等待)'
  },
  {
    category: '解决的核心痛点',
    taalas: '消灭向内存读取权重的物理延迟与能耗',
    dmatrix: '消灭SRAM与ALU之间无休止的数据总线搬运',
    etched: '消灭通用GPU中50%与Transformer无关的冗余硅片',
    groq: '消灭Cache Miss、分支预测失误与硬件仲裁气泡',
    cerebras: '消灭跨芯片分立GPU之间的低速光纤与PCIe通信墙'
  },
  {
    category: '典型工作模式',
    taalas: '专用加速，固定大模型极低成本海量部署',
    dmatrix: '高并发企业级私有化LLM推理与KV-Cache加速',
    etched: '超大规模公有云Transformer超高吞吐推理中心',
    groq: '极致交互式实时AI对话、实时语音与代码生成',
    cerebras: '超大模型极速训练、百亿参数单机无显存通信推理'
  }
];
