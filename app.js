(function () {
  'use strict';

  var HOURS_PER_MONTH = 730.5;
  var SECONDS_PER_MONTH = 30 * 24 * 3600; // 2,592,000 seconds

  var HARDWARE_CATALOG = {
    b200: {
      id: 'b200',
      name: 'NVIDIA B200 (a4-highgpu-8g)',
      shortName: 'NVIDIA B200 (A4)',
      machineType: 'a4-highgpu-8g (8× B200)',
      devicesPerNode: 8,
      memPerDeviceGB: 180,
      memPerNodeGB: 1440,
      bwTBps: 8.0,
      fp8Tflops: 4500,
      bf16Tflops: 2250,
      fabric: '1.8 TB/s NVLink 5 + 3.2 Tbps RoCEv2',
      pricing: { ondemand: 14.20, cud1y: 11.36, cud3y: 8.506 },
      pitchDecks: [
        { label: 'go/a4-pitchdeck', url: 'https://goto.google.com/a4-pitchdeck' },
        { label: 'go/a4-price', url: 'https://goto.google.com/a4-price' },
        { label: 'go/a4x-pitchdeck', url: 'https://goto.google.com/a4x-pitchdeck' },
        { label: 'go/b200-skus', url: 'https://goto.google.com/b200-skus' }
      ],
      plainWords: 'Google Cloud flagship Blackwell GPU machine with 180 GB HBM3e per GPU (1,440 GB per 8-GPU node) and 8.0 TB/s memory bandwidth. Delivers 2.5–3x higher decode throughput than Hopper on 70B–671B models.',
      rationales: [
        'Memory Capacity & Bandwidth: 180 GB HBM3e per GPU (8.0 TB/s) holds 70B FP8 weights on a single GPU or 671B MoE across a single 8-GPU node (1,440 GB).',
        '2nd-Gen FP8 Transformer Engine: 4,500 TFLOPs FP8 per GPU accelerates prefill TTFT and high-batch continuous batching.',
        'Scale-Out Networking: 3.2 Tbps Titanium ML RoCEv2 + NVLink 5 enables low-jitter disaggregated llm-d serving.'
      ]
    },
    h200: {
      id: 'h200',
      name: 'NVIDIA H200 (a3-ultragpu-8g)',
      shortName: 'NVIDIA H200 (A3 Ultra)',
      machineType: 'a3-ultragpu-8g (8× H200)',
      devicesPerNode: 8,
      memPerDeviceGB: 141,
      memPerNodeGB: 1128,
      bwTBps: 4.8,
      fp8Tflops: 1979,
      bf16Tflops: 989,
      fabric: '900 GB/s NVLink 4 + 3.2 Tbps RoCEv2',
      pricing: { ondemand: 10.80, cud1y: 7.56, cud3y: 4.86 },
      pitchDecks: [
        { label: 'go/a3ultra-preview-guide', url: 'https://goto.google.com/a3ultra-preview-guide' },
        { label: 'go/a3-ultra-pricing-template', url: 'https://goto.google.com/a3-ultra-pricing-template' },
        { label: 'go/gpus-pricing', url: 'https://goto.google.com/gpus-pricing' }
      ],
      plainWords: 'High-memory Hopper flagship with 141 GB HBM3e per GPU (1,128 GB per 8-GPU node) and 4.8 TB/s bandwidth. Ideal for long-context 70B–405B inference and multi-node fine-tuning.',
      rationales: [
        '141 GB HBM3e per GPU: Fits 70B FP8 (~70 GB) on TP=1 with >55 GB left for KV cache, doubling replica density vs 80 GB H100.',
        '4.8 TB/s HBM3e Bandwidth: 1.43x higher memory bandwidth than H100 directly boosts autoregressive decode TPOT.',
        'Mature Hopper Ecosystem: Turnkey compatibility with vLLM, TensorRT-LLM, SGLang, and NeMo.'
      ]
    },
    h100: {
      id: 'h100',
      name: 'NVIDIA H100 80GB (a3-megagpu-8g)',
      shortName: 'NVIDIA H100 (A3 Mega)',
      machineType: 'a3-megagpu-8g (8× H100)',
      devicesPerNode: 8,
      memPerDeviceGB: 80,
      memPerNodeGB: 640,
      bwTBps: 3.35,
      fp8Tflops: 1979,
      bf16Tflops: 989,
      fabric: '900 GB/s NVLink 4 + 1.6 Tbps GPUDirect-TCPXO',
      pricing: { ondemand: 9.80, cud1y: 6.86, cud3y: 4.41 },
      pitchDecks: [
        { label: 'go/a3mega-preview-guide', url: 'https://goto.google.com/a3mega-preview-guide' },
        { label: 'go/ai-infra-pitch', url: 'https://goto.google.com/ai-infra-pitch' },
        { label: 'go/gpus-pricing', url: 'https://goto.google.com/gpus-pricing' }
      ],
      plainWords: 'Proven enterprise workhorse with broad global and APAC regional availability (including Singapore asia-southeast1). Runs 70B FP8 smoothly at TP=2 (4 replicas per 8-GPU node).',
      rationales: [
        'Broad Regional Availability: Primary large-model GPU family with immediate actionable capacity in constrained APAC regions (including asia-southeast1).',
        'Optimal TP=2 for 70B FP8: 2× H100 GPUs provide 160 GB HBM3 (70 GB weights + ~74 GB KV cache) at 6.7 TB/s combined bandwidth.',
        'Predictable 3-Year CUD Economics: $4.41/GPU-hr 3Y CUD reference rate for steady-state enterprise production.'
      ]
    },
    g4: {
      id: 'g4',
      name: 'RTX PRO 6000 Blackwell (g4-standard)',
      shortName: 'RTX PRO 6000 (G4 96GB)',
      machineType: 'g4-standard-384 (8× G4 96GB)',
      devicesPerNode: 8,
      memPerDeviceGB: 96,
      memPerNodeGB: 768,
      bwTBps: 1.5,
      fp8Tflops: 1000,
      bf16Tflops: 500,
      fabric: 'PCIe Gen5 + 200 Gbps gVNIC',
      pricing: { ondemand: 2.95, cud1y: 2.06, cud3y: 1.33 },
      pitchDecks: [
        { label: 'go/g4-pitch-deck', url: 'https://goto.google.com/g4-pitch-deck' },
        { label: 'go/g4-overview', url: 'https://goto.google.com/g4-overview' },
        { label: 'go/g4-price', url: 'https://goto.google.com/g4-price' }
      ],
      plainWords: 'Blackwell Server Edition GPU with 96 GB GDDR7 per GPU and ultra-low hourly cost ($1.33/GPU-hr 3Y CUD). Fits 70B FP8 (~70 GB) on a single GPU (TP=1) or TP=2 (192 GB) with immediate APAC pools.',
      rationales: [
        '96 GB Memory per GPU at $1.33/hr: Holds 70B FP8 weights on a single GPU without tensor-parallel communication overhead.',
        'Flexible VM Shapes: Provision 1, 2, 4, or 8 GPUs per VM for right-sized regional deployments.',
        'Immediate APAC Capacity: Live pools in Tokyo (asia-northeast1) and India (asia-south1 / asia-south2).'
      ]
    },
    l4: {
      id: 'l4',
      name: 'NVIDIA L4 (g2-standard)',
      shortName: 'NVIDIA L4 (G2 24GB)',
      machineType: 'g2-standard-96 (8× L4 24GB)',
      devicesPerNode: 8,
      memPerDeviceGB: 24,
      memPerNodeGB: 192,
      bwTBps: 0.30,
      fp8Tflops: 242,
      bf16Tflops: 121,
      fabric: 'PCIe Gen4 + 100 Gbps gVNIC',
      pricing: { ondemand: 0.81, cud1y: 0.57, cud3y: 0.36 },
      pitchDecks: [
        { label: 'go/which-gpu', url: 'https://goto.google.com/which-gpu' },
        { label: 'go/g2-bpr', url: 'https://goto.google.com/g2-bpr' },
        { label: 'go/gpus-pricing', url: 'https://goto.google.com/gpus-pricing' }
      ],
      plainWords: 'Cost-optimized 24 GB inference accelerator ($0.36/GPU-hr 3Y CUD) available across almost all Google Cloud regions for <=14B models, embeddings, and rerankers.',
      rationales: [
        'Lowest Entry Cost ($0.36/GPU-hr): Ideal for 7B–14B models, embeddings, Guardrails, and audio/vision pipelines.',
        'Ubiquitous Multi-Zone Availability: Available across all 3 zones in Singapore (asia-southeast1-a/b/c) and global regions.'
      ]
    },
    tpu7x: {
      id: 'tpu7x',
      name: 'Cloud TPU7x (Ironwood, 2 Devices/Chip)',
      shortName: 'Cloud TPU7x (Device Parity)',
      machineType: 'tpu7x-8 (4 Chips = 8 Devices)',
      devicesPerNode: 8,
      memPerDeviceGB: 96,
      memPerNodeGB: 768,
      bwTBps: 7.37,
      fp8Tflops: 2307,
      bf16Tflops: 1153.5,
      fabric: '1,200 GB/s 3D Torus ICI',
      pricing: { ondemand: 9.50, cud1y: 6.65, cud3y: 4.28 },
      pitchDecks: [
        { label: 'TPU7x Docs', url: 'https://docs.cloud.google.com/tpu/docs/tpu7x' },
        { label: 'go/cloudtpu-launchpad', url: 'https://goto.google.com/cloudtpu-launchpad/ironwood/ironwood-overview' },
        { label: 'go/ironwood-customer-faqs', url: 'https://goto.google.com/ironwood-customer-faqs' }
      ],
      plainWords: 'Each TPU7x chip contains 2 dies (2 software devices), each with 1 TensorCore + 96 GB HBM3e (7.37 TB/s BW) and 2,307 TFLOPs FP8 (4,614 TFLOPs FP8 / 2,307 TFLOPs BF16 per chip). A 4-chip TPU7x VM exposes 8 devices, matching an 8-GPU VM 1:1 by device count.',
      rationales: [
        '1:1 Device Parity: 1 TPU7x device (die) = 96 GB HBM3e + 7.37 TB/s bandwidth; 4-chip VM = 8 devices = 768 GB HBM.',
        '2,307 TFLOPs FP8 / 1,153.5 TFLOPs BF16 per Device (4,614 FP8 / 2,307 BF16 per 2-die Chip) + 3D Torus ICI.'
      ]
    },
    tpuv6e: {
      id: 'tpuv6e',
      name: 'Cloud TPU v6e (Trillium, 1 Device/Chip)',
      shortName: 'Cloud TPU v6e (Trillium 32GB)',
      machineType: 'ct6e-standard-1t/4t/8t (1 Chip = 1 Device)',
      granularMachineType: 'ct6e-standard-1t (1 Chip = 1 Device)',
      devicesPerNode: 8,
      supportsSingleDeviceVm: true,
      memPerDeviceGB: 32,
      memPerNodeGB: 256,
      bwTBps: 1.60,
      fp8Tflops: 918,
      bf16Tflops: 918,
      int8Tops: 1836,
      fabric: 'ICI 2D Torus + 200 Gbps gVNIC',
      pricing: { ondemand: 2.70, cud1y: 1.89, cud3y: 1.215 },
      pitchDecks: [
        { label: 'TPU v6e Docs', url: 'https://docs.cloud.google.com/tpu/docs/v6e' },
        { label: 'go/cloudtpu-launchpad', url: 'https://goto.google.com/cloudtpu-launchpad' }
      ],
      plainWords: 'Cost-efficiency Trillium TPU where 1 chip = 1 TensorCore + 2 SparseCores = 1 software device with 32 GB HBM (1.60 TB/s BW), 918 TFLOPs BF16, and 1,836 TOPs INT8. Supports single-chip slices (ct6e-standard-1t) ideal for PyTorch torch.compile vision encoders, classifiers, and <=32B serving.',
      rationales: [
        '1 Chip = 1 Device Granularity (ct6e-standard-1t/4t/8t): Deploy isolated 1-chip CV & embedding microservices ($1.22/chip-hr 3Y CUD) without 8-device node waste.',
        '918 TFLOPs BF16 & 1,836 TOPs INT8 per Chip: 3.4x–3.8x speedup on standard PyTorch vision backbones (SigLIP2, ConvNeXt, EfficientNet) via torch.compile(dynamic=False).',
        'Broad APAC & Global Availability: Live in asia-southeast1 (Singapore), asia-northeast1 (Tokyo), asia-south1 (Mumbai), us-central1, us-east1, and europe-west4.'
      ]
    }
  };

  // Overview Enterprise Use-Case Tier Definitions
  var OVERVIEW_TIERS = {
    small: {
      name: 'Conversational AI & Assistants',
      preferredGpu: 'RTX PRO 6000 (g4-standard)',
      sku: 'g4',
      contextDesc: 'Sized Reference: Gemma-3 27B (FP8, ~27 GB) • 100 QPS avg (1K in / 512 out • 50,000 output tok/s)',
      presetKey: 'gemma27b_g4',
      postTrain: { gpus: '16 GPUs (2 Nodes)', duration: '~3.5 Days / campaign', cost: '$15.9K / campaign', sub: '2× a3-ultragpu-8g (H200) • 20B tokens SFT' },
      preTrain: { gpus: '128 GPUs (16 Nodes)', duration: '~24 Days', cost: '$358K / mo', sub: '16× a4-highgpu-8g (B200) • 2T tokens' }
    },
    medium: {
      name: 'Agentic AI & High-Rate 70B Serving',
      preferredGpu: 'NVIDIA B200 (a4-highgpu-8g)',
      sku: 'b200',
      contextDesc: 'Sized Reference: Llama-3.3 70B Dense (FP8, ~70 GB weights) • 6.0M tok/min (100,000 tok/s aggregate, 259.2B tok/mo)',
      presetKey: 'llama70b_3k',
      postTrain: { gpus: '64 GPUs (8 Nodes)', duration: '~6.2 Days / campaign', cost: '$81.0K / campaign', sub: '8× a4-highgpu-8g (B200) • 100B tokens SFT + RLHF' },
      preTrain: { gpus: '256 GPUs (32 Nodes)', duration: '~38 Days', cost: '$1.59M / mo', sub: '32× a4-highgpu-8g (B200) • 5T tokens BF16/FP8' }
    },
    large: {
      name: 'Long-Context & Frontier MoE RAG',
      preferredGpu: 'NVIDIA B200 (a4-highgpu-8g)',
      sku: 'b200',
      contextDesc: 'Sized Reference: Qwen3.5-397B-A17B MoE (FP8, ~397 GB weights) • 16K in / 1K out • Disaggregated llm-d',
      presetKey: 'qwen397b_moe',
      postTrain: { gpus: '128 GPUs (16 Nodes)', duration: '~9.5 Days / campaign', cost: '$248K / campaign', sub: '16× a4-highgpu-8g (B200) • 150B tokens Long-Context SFT' },
      preTrain: { gpus: '512 GPUs (64 Nodes)', duration: '~45 Days', cost: '$3.18M / mo', sub: '64× a4-highgpu-8g (B200) • 10T tokens MoE' }
    },
    frontier: {
      name: 'Frontier Model Training & RL',
      preferredGpu: 'NVIDIA B200 (a4-highgpu-8g)',
      sku: 'b200',
      contextDesc: 'Sized Reference: DeepSeek-R1 671B-A37B MoE • 15T-token pre-training & GRPO reinforcement learning',
      presetKey: 'deepseek671b',
      postTrain: { gpus: '256 GPUs (32 Nodes)', duration: '~14 Days / campaign', cost: '$731K / campaign', sub: '32× a4-highgpu-8g (B200) • Reasoning RL & Distillation' },
      preTrain: { gpus: '512 GPUs (64 Nodes)', duration: '~42 Days (1.4 Mos)', cost: '$3.18M / mo', sub: '64× a4-highgpu-8g (B200) • 15T tokens • 3.2 Tbps RoCEv2' }
    },
    vision_cv: {
      name: 'Vision, Geo-Perception & Batch CV',
      preferredGpu: 'Hybrid: G4 96GB (1-GPU) + Cloud TPU v6e (1t)',
      sku: 'g4',
      isVisionCv: true,
      cvPresetKey: 'cv_hybrid_geo',
      contextDesc: 'Sized Reference: 2M new + 30M/mo re-run images (~12 MB/img = 36.0 TB/day) • 20 K8s CV microservices + 3,650 GPU-hrs/mo retraining',
      postTrain: { gpus: '5× G4 or H100 GPUs (continuous equivalent)', duration: '3,650 GPU-hrs / mo', cost: '$4.9K–$16.1K / mo', sub: 'Continuous detector retraining & active-learning loops' },
      preTrain: { gpus: '32 GPUs (4 Nodes)', duration: '~9 Days / backbone', cost: '$103K / campaign', sub: '4× a3-megagpu-8g (H100) • Vision foundation encoder pre-training' }
    }
  };

  // Cockpit Presets (100% Generalized, Customer-Agnostic)
  var WORKLOAD_PRESETS = {
    llama70b_3k: {
      sku: 'b200',
      arch: 'dense',
      totalParamsB: 70,
      activeParamsB: 70,
      precisionBytes: 1,
      tpmMillions: 6.0,
      ctxLen: 2048,
      outLen: 512,
      sizingMethod: 'empirical',
      empiricalTps: 3000,
      utilPct: 80,
      batchSize: 96,
      mfuPct: 50,
      mbuPct: 65
    },
    llama70b_1k: {
      sku: 'b200',
      arch: 'dense',
      totalParamsB: 70,
      activeParamsB: 70,
      precisionBytes: 1,
      tpmMillions: 6.0,
      ctxLen: 2048,
      outLen: 512,
      sizingMethod: 'empirical',
      empiricalTps: 1000,
      utilPct: 80,
      batchSize: 64,
      mfuPct: 50,
      mbuPct: 65
    },
    llama70b_roofline: {
      sku: 'h100',
      arch: 'dense',
      totalParamsB: 70,
      activeParamsB: 70,
      precisionBytes: 1,
      tpmMillions: 6.0,
      ctxLen: 4096,
      outLen: 512,
      sizingMethod: 'roofline',
      empiricalTps: 1350,
      utilPct: 80,
      batchSize: 96,
      mfuPct: 50,
      mbuPct: 65
    },
    qwen397b_moe: {
      sku: 'b200',
      arch: 'moe',
      totalParamsB: 397,
      activeParamsB: 17,
      precisionBytes: 1,
      tpmMillions: 7.2,
      ctxLen: 8192,
      outLen: 1024,
      sizingMethod: 'roofline',
      empiricalTps: 2800,
      utilPct: 80,
      batchSize: 96,
      mfuPct: 45,
      mbuPct: 65
    },
    deepseek671b: {
      sku: 'b200',
      arch: 'moe',
      totalParamsB: 671,
      activeParamsB: 37,
      precisionBytes: 1,
      tpmMillions: 6.0,
      ctxLen: 8192,
      outLen: 1024,
      sizingMethod: 'roofline',
      empiricalTps: 2200,
      utilPct: 80,
      batchSize: 96,
      mfuPct: 40,
      mbuPct: 60
    },
    gemma27b_g4: {
      sku: 'g4',
      arch: 'dense',
      totalParamsB: 27,
      activeParamsB: 27,
      precisionBytes: 1,
      tpmMillions: 3.0,
      ctxLen: 2048,
      outLen: 512,
      sizingMethod: 'empirical',
      empiricalTps: 1200,
      utilPct: 80,
      batchSize: 64,
      mfuPct: 50,
      mbuPct: 65
    }
  };

  // =============================================================================================
  // v1.5.0 — Open-weight frontier MoE models (public facts only; every number has a source URL).
  // All specs were read from the primary sources below on 2026-12-07.
  //
  //  memParamsB           Parameter count used for memory-fit math = everything that must be loaded.
  //  activeParamsB        Active parameters per decoded token (drives the roofline decode estimate).
  //  maxContextTokens     Maximum context window of the model (NOT the example prompt length of the preset).
  //  servingBytesPerParam Precision the recommender treats as primary: 1 = FP8, 0.5 = 4-bit.
  //  unverified[]         Anything that could not be confirmed from a vendor primary source. Shown in the UI.
  //
  // No throughput (tok/s) has been measured for any of these models on any GPU. Their presets carry
  // empiricalTps: null ("not measured") and are locked to roofline sizing. Do not add a number here
  // unless it comes from a real benchmark run.
  // =============================================================================================
  var OPEN_WEIGHT_MODELS = {
    deepseek_v41_flash: {
      key: 'deepseek_v41_flash',
      name: 'DeepSeek-V4.1-Flash',
      hfRepo: 'deepseek-ai/DeepSeek-V4.1-Flash',
      archText: 'MoE, 40-layer Causal Encoder-Decoder (20 encoder + 20 decoder layers); 384 routed + 1 shared expert per MoE layer, 6 routed experts active per token; Engram lookup memory',
      // Model card: "552B backbone parameters"; "Engram conditional memory (196B parameters, sparsely accessed via token-based lookup)".
      // HF API safetensors metadata: 763,205,315,794 tensor elements in the released checkpoint (backbone + Engram + drafter + scales).
      memParamsB: 763,
      totalText: '552B backbone + 196B Engram memory (model card). The released checkpoint holds 763.2B tensor elements (Hugging Face safetensors metadata); 763B is used for memory fit.',
      // Model card: "activate only 8B parameters per token during prefill and 16B during decode".
      activeParamsB: 16,
      activeText: '8B per token in prefill / 16B per token in decode (model card). The decode value (16B) is used for the roofline.',
      // Model card: "contexts of up to one million tokens"; config.json max_position_embeddings = 1048576.
      maxContextTokens: 1048576,
      contextText: '1M tokens (model card); max_position_embeddings 1,048,576 (config.json)',
      // config.json quantization_config: quant_method fp8, expert_dtype fp4.
      releasedFormat: 'FP8 with FP4 expert weights (config.json). The FP8 row below is therefore conservative for this model.',
      servingBytesPerParam: 1,
      license: 'MIT',
      sources: [
        { label: 'Hugging Face model card', url: 'https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash' },
        { label: 'config.json', url: 'https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash/blob/main/config.json' },
        { label: 'HF API (safetensors parameter count)', url: 'https://huggingface.co/api/models/deepseek-ai/DeepSeek-V4.1-Flash' }
      ],
      unverified: []
    },
    glm_53: {
      key: 'glm_53',
      name: 'GLM-5.3',
      hfRepo: 'zai-org/GLM-5.3',
      archText: 'MoE, 78 layers; 256 routed + 1 shared expert, 8 routed experts active per token (config.json); text-only',
      // HF API safetensors metadata: 753,329,940,480 parameters. The Z.ai model card and docs do not state a parameter count.
      // AWS Bedrock model card: "753B total parameters (744B excluding the multi-token-prediction layer) and approximately 40B active per token".
      memParamsB: 753,
      totalText: '753.3B parameters in the released checkpoint (Hugging Face safetensors metadata). The Z.ai model card does not state a total; the AWS Bedrock model card says 753B (744B excluding the multi-token-prediction layer).',
      activeParamsB: 40,
      activeText: 'About 40B per token (AWS Bedrock model card). Not stated on the Z.ai model card or docs.',
      // Z.ai docs: "a 1M-token context window and a maximum output length of 128K tokens"; config.json max_position_embeddings = 1048576.
      maxContextTokens: 1048576,
      contextText: '1M tokens, 128K max output (Z.ai docs); max_position_embeddings 1,048,576 (config.json)',
      // config.json quantization_config: quant_method fp8, fmt e4m3.
      releasedFormat: 'FP8 (e4m3) checkpoint (config.json)',
      servingBytesPerParam: 1,
      license: 'Custom "glm-5.3" license (see repository)',
      sources: [
        { label: 'Hugging Face model card', url: 'https://huggingface.co/zai-org/GLM-5.3' },
        { label: 'HF API (safetensors parameter count)', url: 'https://huggingface.co/api/models/zai-org/GLM-5.3' },
        { label: 'Z.ai docs (context window)', url: 'https://docs.z.ai/guides/llm/glm-5.3' },
        { label: 'AWS Bedrock model card (total / active parameters, third party)', url: 'https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-zai-glm-5-3.html' }
      ],
      unverified: [
        'Active parameters (about 40B per token) are unverified against a vendor source: the Z.ai model card and docs do not state them. The value is from the AWS Bedrock model card; the vLLM recipe page lists 743B / 39B.'
      ]
    },
    glm_53_flash: {
      key: 'glm_53_flash',
      name: 'GLM-5.3-Flash',
      hfRepo: 'zai-org/GLM-5.3-Flash',
      archText: 'MoE, 45 layers, hybrid linear (KDA) + sparse attention; 288 routed + 1 shared expert, 8 routed experts active per token (config.json); text + image',
      // Model card: "With 320B total parameters and just 18B active parameters". HF API safetensors metadata: 321,323,031,390.
      memParamsB: 320,
      totalText: '320B total (model card); 321.3B tensor elements in the released checkpoint (Hugging Face safetensors metadata)',
      activeParamsB: 18,
      activeText: '18B per token (model card)',
      // Z.ai docs: "support for a 1M-token context window"; config.json text_config.max_position_embeddings = 1048576.
      maxContextTokens: 1048576,
      contextText: '1M tokens (Z.ai docs); max_position_embeddings 1,048,576 (config.json)',
      releasedFormat: 'FP8 (e4m3) checkpoint (config.json)',
      servingBytesPerParam: 1,
      license: 'MIT',
      sources: [
        { label: 'Hugging Face model card', url: 'https://huggingface.co/zai-org/GLM-5.3-Flash' },
        { label: 'config.json', url: 'https://huggingface.co/zai-org/GLM-5.3-Flash/blob/main/config.json' },
        { label: 'Z.ai docs (context window)', url: 'https://docs.z.ai/guides/llm/glm-5.3-flash' }
      ],
      unverified: []
    },
    hy4_flash: {
      key: 'hy4_flash',
      name: 'Hy4 flash (Tencent Hunyuan)',
      hfRepo: 'tencent/Hy4-flash',
      archText: 'MoE, 42 layers (1 dense + 41 MoE), hybrid sparse + sliding-window attention; 512 routed + 1 shared expert, 16 routed experts active per token; n-gram (Engram) embedding; text + image',
      // Model card: "220B total parameters (including 64B Engram parameters) with just 12B active parameters per token".
      // Card table: 155.5B excluding Engram, ViT and DFly2; Engram 63.5B; activated per token: text 11.3B + vision 0.43B.
      // HF API safetensors metadata: 220,251,201,958.
      memParamsB: 220,
      totalText: '220B total including 64B Engram (n-gram embedding) parameters (model card); 220.3B tensor elements (Hugging Face safetensors metadata)',
      activeParamsB: 12,
      activeText: '12B per token (model card; the spec table lists text 11.3B + vision 0.43B)',
      // Card table: "Context Length | 1M (1,048,576 tokens)".
      maxContextTokens: 1048576,
      contextText: '1M (1,048,576 tokens) (model card)',
      // Card: releases "Hy4 flash", "Hy4 flash-FP8" and "Hy4 flash-base"; the main repo is BF16 (safetensors metadata).
      releasedFormat: 'BF16 in tencent/Hy4-flash; an FP8 checkpoint is published as tencent/Hy4-flash-FP8 (model card)',
      servingBytesPerParam: 1,
      license: 'Tencent Hy License (custom, derived from Apache 2.0 with extra terms for large model-as-a-service businesses)',
      sources: [
        { label: 'Hugging Face model card', url: 'https://huggingface.co/tencent/Hy4-flash' },
        { label: 'HF API (safetensors parameter count)', url: 'https://huggingface.co/api/models/tencent/Hy4-flash' }
      ],
      unverified: []
    },
    kimi_k31_pro: {
      key: 'kimi_k31_pro',
      name: 'Kimi K3.1 Pro',
      hfRepo: 'moonshotai/Kimi-K3.1-Pro',
      archText: 'MoE, 93 layers (69 KDA + 24 gated DSA attention layers); 896 experts, 16 selected per token + 2 shared; text + image',
      // Model card table: Total Parameters 2.8T; Activated Parameters 104B; Context Length 1048576;
      // Quantization: MXFP4 weights / MXFP8 activations (quantization-aware training).
      // HF API safetensors metadata: 2,780,110,363,392.
      memParamsB: 2780,
      totalText: '2.8T total (model card); 2,780.1B tensor elements in the released checkpoint (Hugging Face safetensors metadata); 2,780B is used for memory fit',
      activeParamsB: 104,
      activeText: '104B per token (model card)',
      maxContextTokens: 1048576,
      contextText: '1,048,576 tokens (model card)',
      releasedFormat: 'MXFP4 weights / MXFP8 activations, quantization-aware trained (model card). 4-bit is the native format, so the 4-bit row is the primary one; the FP8 row is hypothetical.',
      servingBytesPerParam: 0.5,
      license: 'Kimi K3.1 Pro License (custom; a separate agreement is required for model-as-a-service businesses above 20M USD revenue per 12 months)',
      sources: [
        { label: 'Hugging Face model card', url: 'https://huggingface.co/moonshotai/Kimi-K3.1-Pro' },
        { label: 'License', url: 'https://huggingface.co/moonshotai/Kimi-K3.1-Pro/blob/main/LICENSE' },
        { label: 'HF API (safetensors parameter count)', url: 'https://huggingface.co/api/models/moonshotai/Kimi-K3.1-Pro' }
      ],
      unverified: []
    }
  };
  var OPEN_WEIGHT_MODEL_ORDER = ['deepseek_v41_flash', 'glm_53', 'glm_53_flash', 'hy4_flash', 'kimi_k31_pro'];

  // Cockpit presets for the models above (preset key = model key).
  // tpmMillions / ctxLen / outLen / utilPct / batchSize / mfuPct / mbuPct are example workload inputs copied
  // from the existing qwen397b_moe preset; they are not model data and the user can change them.
  // empiricalTps is null: not measured. sku is null: applyPreset() takes the platform from the
  // memory-fit aware recommender instead of hard-coding one here.
  OPEN_WEIGHT_MODEL_ORDER.forEach(function (k) {
    var m = OPEN_WEIGHT_MODELS[k];
    WORKLOAD_PRESETS[k] = {
      modelKey: k,
      sku: null,
      arch: 'moe',
      totalParamsB: m.memParamsB,
      activeParamsB: m.activeParamsB,
      precisionBytes: m.servingBytesPerParam,
      tpmMillions: 7.2,
      ctxLen: 8192,
      outLen: 1024,
      sizingMethod: 'roofline',
      empiricalTps: null,
      utilPct: 80,
      batchSize: 96,
      mfuPct: 45,
      mbuPct: 65
    };
  });

  // ##  hides the evidence panels when it is absent.                                            ##
  // #############################################################################################

  // Returns the internal measurement object, or null in a public build where the block above was removed.
  function getInternalMeasurements() {
    return (typeof INTERNAL_MEASUREMENTS !== 'undefined' && INTERNAL_MEASUREMENTS) ? INTERNAL_MEASUREMENTS : null;
  }

  function getInternalItem(id) {
    var im = getInternalMeasurements();
    if (!im) return null;
    for (var i = 0; i < im.items.length; i++) {
      if (im.items[i].id === id) return im.items[i];
    }
    return null;
  }

  // G4 / H100 ratio range for one row of a measured internal item, e.g. { min: 0.30, max: 0.60 }.
  function getInternalRatioRange(itemId, rowKey) {
    var item = getInternalItem(itemId);
    if (!item || item.status !== 'measured') return null;
    for (var i = 0; i < item.rows.length; i++) {
      if (item.rows[i].key === rowKey) {
        var r = item.rows[i];
        var ratios = r.g4ReqPerSec.map(function (v, idx) { return v / r.h100ReqPerSec[idx]; });
        return { min: Math.min.apply(null, ratios), max: Math.max.apply(null, ratios), ratios: ratios };
      }
    }
    return null;
  }

  // Generalized Computer Vision, Geo-Perception & Legacy Fleet Migration Presets (100% Customer-Agnostic)
  var CV_PRESETS = {
    cv_hybrid_geo: {
      dailyMillions: 2.0,
      rerunMillions: 30.0,
      imgSizeMB: 12,
      peakFactor: 1.6,
      archetype: 'hybrid_pipeline',
      portablePct: 40,
      portableSku: 'tpuv6e',
      cudaSku: 'g4',
      deployments: 20,
      retrainHrs: 3650,
      packModels: false,
      legacy: { a10: 8, l40s: 0, t4: 0, a100: 24, h100: 8 }
    },
    cv_siglip2_v6e: {
      dailyMillions: 5.0,
      rerunMillions: 30.0,
      imgSizeMB: 6,
      peakFactor: 1.5,
      archetype: 'siglip2_giant',
      portablePct: 100,
      portableSku: 'tpuv6e',
      cudaSku: 'g4',
      deployments: 4,
      retrainHrs: 0,
      packModels: false,
      legacy: { a10: 0, l40s: 8, t4: 0, a100: 8, h100: 0 }
    },
    cv_backbone_v6e: {
      dailyMillions: 25.0,
      rerunMillions: 50.0,
      imgSizeMB: 4,
      peakFactor: 1.5,
      archetype: 'convnext_effnet',
      portablePct: 100,
      portableSku: 'tpuv6e',
      cudaSku: 'l4',
      deployments: 6,
      retrainHrs: 720,
      packModels: true,
      legacy: { a10: 16, l40s: 0, t4: 12, a100: 0, h100: 0 }
    },
    cv_cuda_detectors_g4: {
      dailyMillions: 2.0,
      rerunMillions: 15.0,
      imgSizeMB: 18,
      peakFactor: 1.6,
      archetype: 'custom_cuda_det',
      portablePct: 0,
      portableSku: 'g4',
      cudaSku: 'g4',
      deployments: 20,
      retrainHrs: 2920,
      packModels: false,
      legacy: { a10: 12, l40s: 6, t4: 0, a100: 16, h100: 2 }
    }
  };

  // Empirical Host-Fed CV Throughput Anchors (images/sec per single GPU or single TPU v6e chip, batch=8, torch.compile, 64-image COCO parity verified)
  // Measured: tpuv6e, g4, h100, l4 on siglip2_giant and convnext_effnet (L4: SigLIP2 12.9 img/s in FP32+TF32; ConvNeXt-Tiny 1,821-1,863 and
  // EfficientNet-B0 1,143-1,153 in BF16). h200, b200 and tpu7x values are extrapolations, not measurements.
  // custom_cuda_det: the G4 value (8.5) is a planning placeholder for heavy high-resolution detectors, not a measurement. The ratios to it are
  // calibrated from public torchvision detectors at 640px, batch 8 (Faster R-CNN / RetinaNet img/s: H100 139 / 136, G4 116 / 119, L4 24 / 24):
  // H100 = 1.2x G4, L4 = 0.2x G4. h200 and b200 keep the earlier extrapolation factors over H100 (1.08x, 1.84x) and are not measured.
  // Detectors do not run on TPU v6e (NMS, RoIAlign and deformable convolution are not implemented in TorchTPU), hence 0.
  var CV_EMPIRICAL_IMGS_PER_SEC = {
    siglip2_giant: {
      label: 'SigLIP2-Giant 384px (1.16B • TPU FP32 vs GPU TF32, 63-64/64 Recall)',
      portableRates: { tpuv6e: 195, g4: 87, l4: 13, h100: 133, h200: 145, b200: 260, tpu7x: 420 },
      cudaRates: { g4: 87, l4: 13, h100: 133, h200: 145, b200: 260 }
    },
    convnext_effnet: {
      label: 'ConvNeXt-Tiny / EfficientNet-B0 224px (BF16 • 62-63/64 Top-1)',
      portableRates: { tpuv6e: 2080, g4: 5150, l4: 1495, h100: 3100, h200: 3300, b200: 5600, tpu7x: 3400 },
      cudaRates: { g4: 5150, l4: 1495, h100: 3100, h200: 3300, b200: 5600 }
    },
    custom_cuda_det: {
      label: 'Custom-CUDA Detector / 3D Point-Cloud (MMDetection/MMCV • planning rate, GPU ratios from public detectors)',
      portableRates: { tpuv6e: 0, g4: 8.5, l4: 1.8, h100: 10.2, h200: 11.0, b200: 18.7, tpu7x: 0 },
      cudaRates: { g4: 8.5, l4: 1.8, h100: 10.2, h200: 11.0, b200: 18.7 }
    },
    hybrid_pipeline: {
      label: 'Mixed CV Pipeline (ViT Encoders + CNNs + Custom-CUDA Detectors)',
      portableRates: { tpuv6e: 355, g4: 170, l4: 25, h100: 255, h200: 278, b200: 495, tpu7x: 745 },
      cudaRates: { g4: 8.5, l4: 1.8, h100: 10.2, h200: 11.0, b200: 18.7 }
    }
  };

  // Verified Live GCP Regional GPU & TPU Catalog (43 GCP Regions + Global)
  var REGION_CATALOG = {
    'global': {
      id: 'global',
      label: 'Global / All Regions (Unconstrained)',
      group: 'Global / Multi-Region',
      skus: { b200: ['all'], h200: ['all'], h100: ['all'], g4: ['all'], l4: ['all'], tpu7x: ['all'], tpuv6e: ['all'] },
      otherAccels: 'GB200, A100 80GB/40GB, TPU v5p/v5e, V100, T4',
      advisory: 'All 7 primary catalog accelerators (B200, H200, H100, G4 RTX PRO 6000, L4, Cloud TPU7x, Cloud TPU v6e) are evaluated globally without regional filtering. Select a specific GCP region to filter by live GCE zone availability.'
    },
    // --- Australia & New Zealand (AuNZ) ---
    'australia-southeast1': {
      id: 'australia-southeast1',
      label: 'australia-southeast1 (Sydney, Australia)',
      group: 'Australia & New Zealand (AuNZ)',
      skus: { h100: ['c'] },
      otherAccels: 'NVIDIA T4 (zones a, c), P4 (zones a, b)',
      advisory: 'Sydney hosts NVIDIA H100 80GB (a3-megagpu-8g / a3-highgpu-8g) in zone c (plus legacy T4 in zones a,c). B200, H200, G4, L4, and TPU7x are NOT deployed in Sydney. For G4 RTX PRO 6000 (96 GB) inside Australia, use australia-southeast2 (Melbourne zone c); for B200 or L4 in APAC, overflow to asia-southeast1 (Singapore).'
    },
    'australia-southeast2': {
      id: 'australia-southeast2',
      label: 'australia-southeast2 (Melbourne, Australia)',
      group: 'Australia & New Zealand (AuNZ)',
      skus: { h100: ['b'], g4: ['c'] },
      otherAccels: 'None',
      advisory: 'Melbourne hosts both NVIDIA H100 80GB (zone b) and NVIDIA RTX PRO 6000 Blackwell G4 96GB (zone c) — making Melbourne the primary Australian sovereign region for G4 96GB inference and H100 workloads. B200, H200, L4, and TPU7x are not deployed in Melbourne.'
    },
    // --- Asia Pacific (APAC) ---
    'asia-southeast1': {
      id: 'asia-southeast1',
      label: 'asia-southeast1 (Singapore)',
      group: 'Asia Pacific (APAC)',
      skus: { b200: ['b'], h100: ['b', 'c'], g4: ['a', 'b', 'c'], l4: ['a', 'b', 'c'], tpuv6e: ['b'] },
      otherAccels: 'A100 80GB (zone c), A100 40GB (zones a, b, c), TPU v5e (zone b), T4 (zones a, b, c)',
      advisory: 'Primary SEA & AuNZ low-latency hub: hosts B200 (zone b), H100 (zones b, c), G4 RTX PRO 6000 96GB (zones a, b, c), L4 (zones a, b, c), and Cloud TPU v6e (zone b), plus A100 80GB/40GB. H200 and TPU7x are not currently in Singapore (use asia-south1/south2 for H200 or us-central1 for TPU7x).'
    },
    'asia-northeast1': {
      id: 'asia-northeast1',
      label: 'asia-northeast1 (Tokyo, Japan)',
      group: 'Asia Pacific (APAC)',
      skus: { b200: ['b'], h100: ['b', 'c'], g4: ['b'], l4: ['a', 'b', 'c'], tpuv6e: ['b'] },
      otherAccels: 'A100 40GB (zones a, c), TPU v5e (zone b), T4 (zones a, c)',
      advisory: 'Major North Asia hub: hosts B200 (zone b, 576 GPUs in APAC Q2 tracker), H100 (zones b, c), G4 RTX PRO 6000 (zone b, 180 GPUs ready), L4 (zones a, b, c), and Cloud TPU v6e (zone b).'
    },
    'asia-south1': {
      id: 'asia-south1',
      label: 'asia-south1 (Mumbai, India)',
      group: 'Asia Pacific (APAC)',
      skus: { h200: ['b'], h100: ['b', 'c'], g4: ['c'], l4: ['a', 'b', 'c'], tpuv6e: ['b', 'c'] },
      otherAccels: 'T4 (zones a, b)',
      advisory: 'Mumbai hosts H200 141GB (zone b), H100 80GB (zones b, c), G4 RTX PRO 6000 96GB (zone c, 480 GPUs in India pool), L4 (zones a, b, c), and Cloud TPU v6e (zones b, c). For B200 in India, use asia-south2 (Delhi zone c).'
    },
    'asia-south2': {
      id: 'asia-south2',
      label: 'asia-south2 (Delhi, India)',
      group: 'Asia Pacific (APAC)',
      skus: { b200: ['c'], h200: ['c'], h100: ['b'], g4: ['a', 'c'] },
      otherAccels: 'None',
      advisory: 'Delhi hosts full high-memory GPU coverage: B200 180GB (zone c), H200 141GB (zone c), H100 80GB (zone b), and G4 RTX PRO 6000 96GB (zones a, c). L4 is served from asia-south1 (Mumbai).'
    },
    'asia-east1': {
      id: 'asia-east1',
      label: 'asia-east1 (Changhua County, Taiwan)',
      group: 'Asia Pacific (APAC)',
      skus: { h100: ['c'], g4: ['a', 'b'], l4: ['a', 'b', 'c'], tpuv6e: ['c'] },
      otherAccels: 'TPU v5e (zones a, b, c), V100 (zone c), T4 (zones a, c)',
      advisory: 'Taiwan hosts H100 80GB (zone c), G4 RTX PRO 6000 96GB (zones a, b), L4 (zones a, b, c), and Cloud TPU v6e (zone c).'
    },
    'asia-northeast3': {
      id: 'asia-northeast3',
      label: 'asia-northeast3 (Seoul, South Korea)',
      group: 'Asia Pacific (APAC)',
      skus: { h100: ['a', 'c'], l4: ['a', 'b'] },
      otherAccels: 'A100 40GB (zones a, b), T4 (zones b, c), RTX PRO 6000 vWS (zone a)',
      advisory: 'Seoul hosts H100 80GB (zones a, c) and L4 (zones a, b), plus A100 40GB. For B200 or bare-metal G4 in North Asia, use asia-northeast1 (Tokyo).'
    },
    'asia-southeast2': {
      id: 'asia-southeast2',
      label: 'asia-southeast2 (Jakarta, Indonesia)',
      group: 'Asia Pacific (APAC)',
      skus: { g4: ['b', 'c'] },
      otherAccels: 'NVIDIA T4 (zones a, b)',
      advisory: 'Jakarta hosts NVIDIA RTX PRO 6000 Blackwell G4 96GB (zones b, c) and legacy T4 (zones a, b). Ideal for in-country 70B/8B and CV inference on G4; for H100, B200, or TPU v6e, pair with asia-southeast1 (Singapore).'
    },
    'asia-east2': {
      id: 'asia-east2',
      label: 'asia-east2 (Hong Kong)',
      group: 'Asia Pacific (APAC)',
      skus: {},
      otherAccels: 'NVIDIA T4 (zones a, c) only',
      advisory: 'Hong Kong only hosts legacy NVIDIA T4 GPUs (zones a, c) — none of the 7 modern catalog SKUs (B200, H200, H100, G4, L4, TPU7x, TPU v6e) are deployed here. Route workloads to asia-east1 (Taiwan) or asia-southeast1 (Singapore).'
    },
    'asia-northeast2': {
      id: 'asia-northeast2',
      label: 'asia-northeast2 (Osaka, Japan)',
      group: 'Asia Pacific (APAC)',
      skus: {},
      otherAccels: 'No GPU/TPU accelerators',
      advisory: 'Osaka has no GPU or TPU accelerators deployed. Route all Japanese GPU/TPU workloads to asia-northeast1 (Tokyo).'
    },
    'asia-southeast3': {
      id: 'asia-southeast3',
      label: 'asia-southeast3 (Bangkok, Thailand)',
      group: 'Asia Pacific (APAC)',
      skus: {},
      otherAccels: 'No GPU/TPU accelerators',
      advisory: 'Bangkok has no GPU or TPU accelerators deployed. Route SEA GPU/TPU workloads to asia-southeast1 (Singapore) or asia-southeast2 (Jakarta).'
    },
    // --- Americas (US, Canada, LATAM) ---
    'us-central1': {
      id: 'us-central1',
      label: 'us-central1 (Iowa, USA)',
      group: 'Americas (US, Canada, LATAM)',
      skus: { b200: ['b'], h200: ['b'], h100: ['a', 'b', 'c'], g4: ['b', 'c', 'f'], l4: ['a', 'b', 'c'], tpu7x: ['b', 'c'], tpuv6e: ['a', 'b', 'c'] },
      otherAccels: 'GB200 (zones a, b), A100 80GB (zones a, c), A100 40GB (zones a, b, c, f), TPU v5p (zone a), TPU v5e (zone a)',
      advisory: 'Flagship US region with 100% catalog coverage: hosts all 7 primary SKUs — B200 (zone b), H200 (zone b), H100 (zones a, b, c), G4 (zones b, c, f), L4 (zones a, b, c), Cloud TPU7x (zones b, c), and Cloud TPU v6e (zones a, b, c).'
    },
    'us-east1': {
      id: 'us-east1',
      label: 'us-east1 (South Carolina, USA)',
      group: 'Americas (US, Canada, LATAM)',
      skus: { b200: ['b', 'd'], g4: ['b', 'd'], l4: ['b', 'c', 'd'], tpu7x: ['b'], tpuv6e: ['d'] },
      otherAccels: 'GB200 (zone d), A100 40GB (zone b), TPU v5p (zone d), TPU v5e (zones b, c)',
      advisory: 'Major US East AI hub: hosts B200 (zones b, d), G4 (zones b, d), L4 (zones b, c, d), Cloud TPU7x (zone b), and Cloud TPU v6e (zone d), plus GB200 (zone d). For H100/H200 on US East Coast, use us-east4 (N. Virginia) or us-east5 (Columbus).'
    },
    'us-east4': {
      id: 'us-east4',
      label: 'us-east4 (Northern Virginia, USA)',
      group: 'Americas (US, Canada, LATAM)',
      skus: { b200: ['b'], h200: ['b'], h100: ['a', 'b', 'c'], g4: ['b', 'c'], l4: ['a', 'c'], tpuv6e: ['a'] },
      otherAccels: 'GB200 (zone b), A100 80GB (zone c), TPU v5e (zone b), T4 (zones a, b, c)',
      advisory: 'Full GPU + Trillium coverage on US East Coast: hosts B200 (zone b), H200 (zone b), H100 (zones a, b, c), G4 (zones b, c), L4 (zones a, c), and Cloud TPU v6e (zone a). For TPU7x on US East, use us-east1 or us-east5.'
    },
    'us-east5': {
      id: 'us-east5',
      label: 'us-east5 (Columbus, Ohio, USA)',
      group: 'Americas (US, Canada, LATAM)',
      skus: { h200: ['a'], h100: ['a'], g4: ['a', 'b', 'c'], tpu7x: ['a'], tpuv6e: ['a', 'b', 'c'] },
      otherAccels: 'A100 80GB (zones a, b), TPU v5p (zones a, b, c), TPU v5e (zones a, b, c)',
      advisory: 'Columbus hosts H200 (zone a), H100 (zone a), G4 (zones a, b, c), Cloud TPU7x (zone a), and Cloud TPU v6e (zones a, b, c).'
    },
    'us-south1': {
      id: 'us-south1',
      label: 'us-south1 (Dallas, Texas, USA)',
      group: 'Americas (US, Canada, LATAM)',
      skus: { b200: ['b'], h200: ['b'], g4: ['a', 'b'], tpu7x: ['b'], tpuv6e: ['a', 'ai1b', 'c'] },
      otherAccels: 'TPU v5p (zones a, c), TPU v5e (zone a)',
      advisory: 'Dallas hosts B200 (zone b), H200 (zone b), G4 (zones a, b), Cloud TPU7x (zone b), and Cloud TPU v6e (zones a, ai1b AI-zone, c), plus TPU v5p/v5e.'
    },
    'us-west1': {
      id: 'us-west1',
      label: 'us-west1 (Oregon, USA)',
      group: 'Americas (US, Canada, LATAM)',
      skus: { h200: ['c'], h100: ['a', 'b'], g4: ['a', 'b', 'c'], l4: ['a', 'b', 'c'], tpuv6e: ['c'] },
      otherAccels: 'A100 40GB (zone b), TPU v5e (zones a, c), V100/T4 (zones a, b)',
      advisory: 'US West flagship: hosts H200 (zone c), H100 (zones a, b), G4 (zones a, b, c), L4 (zones a, b, c), and Cloud TPU v6e (zone c). For B200 on US West Coast, use us-west2 (Los Angeles) or us-west3 (Salt Lake City).'
    },
    'us-west2': {
      id: 'us-west2',
      label: 'us-west2 (Los Angeles, California, USA)',
      group: 'Americas (US, Canada, LATAM)',
      skus: { b200: ['c'] },
      otherAccels: 'NVIDIA T4 (zones b, c), P4 (zones b, c)',
      advisory: 'Los Angeles hosts NVIDIA B200 180GB (zone c) plus legacy T4/P4. For H100, H200, G4, or L4 on US West, use us-west1 (Oregon) or us-west4 (Las Vegas).'
    },
    'us-west3': {
      id: 'us-west3',
      label: 'us-west3 (Salt Lake City, Utah, USA)',
      group: 'Americas (US, Canada, LATAM)',
      skus: { b200: ['b', 'c'], g4: ['a'] },
      otherAccels: 'A100 40GB (zone b), T4 (zone b)',
      advisory: 'Salt Lake City hosts B200 180GB across two zones (zones b, c) and G4 RTX PRO 6000 (zone a).'
    },
    'us-west4': {
      id: 'us-west4',
      label: 'us-west4 (Las Vegas, Nevada, USA)',
      group: 'Americas (US, Canada, LATAM)',
      skus: { h100: ['a'], g4: ['a', 'b', 'c'], l4: ['a', 'c'] },
      otherAccels: 'A100 40GB (zone b), TPU v5e (zones a, b), T4 (zones a, b)',
      advisory: 'Las Vegas hosts H100 (zone a), G4 RTX PRO 6000 across three zones (zones a, b, c), and L4 (zones a, c), plus TPU v5e.'
    },
    'northamerica-northeast1': {
      id: 'northamerica-northeast1',
      label: 'northamerica-northeast1 (Montréal, Canada)',
      group: 'Americas (US, Canada, LATAM)',
      skus: { l4: ['b', 'c'] },
      otherAccels: 'TPU v5e (zone b), T4 (zone c), P4 (zones a, b, c)',
      advisory: 'Montréal hosts NVIDIA L4 (zones b, c) and TPU v5e (zone b). For H100 in Canada, use northamerica-northeast2 (Toronto zone c).'
    },
    'northamerica-northeast2': {
      id: 'northamerica-northeast2',
      label: 'northamerica-northeast2 (Toronto, Canada)',
      group: 'Americas (US, Canada, LATAM)',
      skus: { h100: ['c'], l4: ['a', 'b'] },
      otherAccels: 'None',
      advisory: 'Toronto hosts NVIDIA H100 80GB (zone c) and L4 (zones a, b) for Canadian data-sovereign LLM serving.'
    },
    'northamerica-south1': {
      id: 'northamerica-south1',
      label: 'northamerica-south1 (Querétaro, Mexico)',
      group: 'Americas (US, Canada, LATAM)',
      skus: {},
      otherAccels: 'No GPU/TPU accelerators',
      advisory: 'Querétaro has no GPU or TPU accelerators deployed. Route workloads to us-south1 (Dallas) or us-central1 (Iowa).'
    },
    'southamerica-east1': {
      id: 'southamerica-east1',
      label: 'southamerica-east1 (São Paulo, Brazil)',
      group: 'Americas (US, Canada, LATAM)',
      skus: { g4: ['a', 'b'], tpuv6e: ['c'] },
      otherAccels: 'T4 (zones a, b, c)',
      advisory: 'São Paulo hosts NVIDIA RTX PRO 6000 Blackwell G4 96GB (zones a, b) and Cloud TPU v6e (zone c), plus legacy T4.'
    },
    'southamerica-west1': {
      id: 'southamerica-west1',
      label: 'southamerica-west1 (Santiago, Chile)',
      group: 'Americas (US, Canada, LATAM)',
      skus: { tpuv6e: ['a'] },
      otherAccels: 'TPU v5e (zone c)',
      advisory: 'Santiago hosts Cloud TPU v6e (zone a) and TPU v5e (zone c), with no GPU SKUs. For GPUs in South America, use southamerica-east1 (São Paulo G4).'
    },
    // --- Europe, Middle East & Africa (EMEA) ---
    'europe-west4': {
      id: 'europe-west4',
      label: 'europe-west4 (Eemshaven, Netherlands)',
      group: 'Europe, Middle East & Africa (EMEA)',
      skus: { b200: ['b'], h200: ['a'], h100: ['b', 'c'], g4: ['a', 'b', 'c'], l4: ['a', 'b', 'c'], tpuv6e: ['a'] },
      otherAccels: 'GB200 (zone b), A100 80GB/40GB (zones a, b), TPU v5p (zone b), TPU v5e (zones a, b)',
      advisory: 'Flagship European AI hub: hosts B200 (zone b), H200 (zone a), H100 (zones b, c), G4 (zones a, b, c), L4 (zones a, b, c), and Cloud TPU v6e (zone a), plus GB200. For TPU7x in Europe, use europe-west2 (London zone a).'
    },
    'europe-west1': {
      id: 'europe-west1',
      label: 'europe-west1 (St. Ghislain, Belgium)',
      group: 'Europe, Middle East & Africa (EMEA)',
      skus: { b200: ['b'], h200: ['b'], h100: ['b', 'c'], g4: ['b', 'c'], l4: ['b', 'c'] },
      otherAccels: 'TPU v5p (zones b, c, d), TPU v5e (zones b, c), T4 (zones b, c, d)',
      advisory: 'Belgium hosts all 5 primary GPU SKUs: B200 (zone b), H200 (zone b), H100 (zones b, c), G4 (zones b, c), and L4 (zones b, c), plus TPU v5p/v5e.'
    },
    'europe-west2': {
      id: 'europe-west2',
      label: 'europe-west2 (London, UK)',
      group: 'Europe, Middle East & Africa (EMEA)',
      skus: { h100: ['b', 'c'], g4: ['b', 'c'], l4: ['a', 'b'], tpu7x: ['a'] },
      otherAccels: 'NVIDIA T4 (zones a, b)',
      advisory: 'London hosts H100 (zones b, c), G4 (zones b, c), L4 (zones a, b), and is the primary European region for Cloud TPU7x (zone a).'
    },
    'europe-west3': {
      id: 'europe-west3',
      label: 'europe-west3 (Frankfurt, Germany)',
      group: 'Europe, Middle East & Africa (EMEA)',
      skus: { h100: ['a', 'c'], l4: ['a', 'b'] },
      otherAccels: 'TPU v5e (zone c), T4 (zone b)',
      advisory: 'Frankfurt hosts H100 80GB (zones a, c) and L4 (zones a, b), plus TPU v5e. For G4 in Germany, use europe-west10 (Berlin zone b).'
    },
    'europe-north1': {
      id: 'europe-north1',
      label: 'europe-north1 (Hamina, Finland)',
      group: 'Europe, Middle East & Africa (EMEA)',
      skus: { b200: ['b', 'c'], h100: ['c'], g4: ['a', 'b', 'c'] },
      otherAccels: 'TPU v5e (zones a, c)',
      advisory: 'Finland hosts B200 180GB across two zones (zones b, c), H100 (zone c), and G4 RTX PRO 6000 across three zones (zones a, b, c), plus TPU v5e.'
    },
    'europe-west6': {
      id: 'europe-west6',
      label: 'europe-west6 (Zurich, Switzerland)',
      group: 'Europe, Middle East & Africa (EMEA)',
      skus: { l4: ['b', 'c'] },
      otherAccels: 'None',
      advisory: 'Zurich hosts NVIDIA L4 (zones b, c). For H100, B200, or G4 in Europe, use europe-west4 (Netherlands), europe-west1 (Belgium), or europe-west8 (Milan G4).'
    },
    'europe-west8': {
      id: 'europe-west8',
      label: 'europe-west8 (Milan, Italy)',
      group: 'Europe, Middle East & Africa (EMEA)',
      skus: { g4: ['b', 'c'] },
      otherAccels: 'None',
      advisory: 'Milan hosts NVIDIA RTX PRO 6000 Blackwell G4 96GB across zones b and c.'
    },
    'europe-west9': {
      id: 'europe-west9',
      label: 'europe-west9 (Paris, France)',
      group: 'Europe, Middle East & Africa (EMEA)',
      skus: { h100: ['c'] },
      otherAccels: 'None',
      advisory: 'Paris hosts NVIDIA H100 80GB (zone c) for French sovereign AI workloads.'
    },
    'europe-west10': {
      id: 'europe-west10',
      label: 'europe-west10 (Berlin, Germany)',
      group: 'Europe, Middle East & Africa (EMEA)',
      skus: { g4: ['b'] },
      otherAccels: 'None',
      advisory: 'Berlin hosts NVIDIA RTX PRO 6000 Blackwell G4 96GB (zone b). Pair with europe-west3 (Frankfurt) for H100/L4 in Germany.'
    },
    'europe-central2': {
      id: 'europe-central2',
      label: 'europe-central2 (Warsaw, Poland)',
      group: 'Europe, Middle East & Africa (EMEA)',
      skus: {},
      otherAccels: 'NVIDIA T4 (zones b, c) only',
      advisory: 'Warsaw only hosts legacy NVIDIA T4 GPUs (zones b, c). Route LLM workloads to europe-north1 (Finland), europe-west3 (Frankfurt), or europe-west4 (Netherlands).'
    },
    'europe-north2': {
      id: 'europe-north2',
      label: 'europe-north2 (Stockholm, Sweden)',
      group: 'Europe, Middle East & Africa (EMEA)',
      skus: {},
      otherAccels: 'No GPU/TPU accelerators',
      advisory: 'Stockholm has no GPU or TPU accelerators deployed. Route Nordic AI workloads to europe-north1 (Finland).'
    },
    'europe-southwest1': {
      id: 'europe-southwest1',
      label: 'europe-southwest1 (Madrid, Spain)',
      group: 'Europe, Middle East & Africa (EMEA)',
      skus: {},
      otherAccels: 'No GPU/TPU accelerators',
      advisory: 'Madrid has no GPU or TPU accelerators deployed. Route European AI workloads to europe-west9 (Paris), europe-west1 (Belgium), or europe-west4 (Netherlands).'
    },
    'europe-west12': {
      id: 'europe-west12',
      label: 'europe-west12 (Turin, Italy)',
      group: 'Europe, Middle East & Africa (EMEA)',
      skus: {},
      otherAccels: 'No GPU/TPU accelerators',
      advisory: 'Turin has no GPU or TPU accelerators deployed. Use europe-west8 (Milan zones b, c) for G4 96GB in Italy.'
    },
    'me-central2': {
      id: 'me-central2',
      label: 'me-central2 (Dammam, Saudi Arabia)',
      group: 'Europe, Middle East & Africa (EMEA)',
      skus: { g4: ['a'], l4: ['a', 'c'] },
      otherAccels: 'None',
      advisory: 'Dammam hosts NVIDIA RTX PRO 6000 Blackwell G4 96GB (zone a) and NVIDIA L4 (zones a, c).'
    },
    'me-west1': {
      id: 'me-west1',
      label: 'me-west1 (Tel Aviv, Israel)',
      group: 'Europe, Middle East & Africa (EMEA)',
      skus: {},
      otherAccels: 'A100 40GB (zones a, c), T4 (zones b, c) only',
      advisory: 'Tel Aviv hosts NVIDIA A100 40GB (zones a, c) and T4 (zones b, c), but none of the 7 primary catalog SKUs.'
    },
    'me-central1': {
      id: 'me-central1',
      label: 'me-central1 (Doha, Qatar)',
      group: 'Europe, Middle East & Africa (EMEA)',
      skus: {},
      otherAccels: 'No GPU/TPU accelerators',
      advisory: 'Doha has no GPU or TPU accelerators deployed. Use me-central2 (Dammam) for G4/L4 in the Middle East.'
    },
    'africa-south1': {
      id: 'africa-south1',
      label: 'africa-south1 (Johannesburg, South Africa)',
      group: 'Europe, Middle East & Africa (EMEA)',
      skus: {},
      otherAccels: 'No GPU/TPU accelerators',
      advisory: 'Johannesburg has no GPU or TPU accelerators deployed. Route workloads to europe-west1/west4 or me-central2.'
    }
  };

  var state = {
    activeView: 'overview',
    overviewTier: 'medium',
    overviewLens: 'serving',
    region: 'us-central1',
    pricingBasis: 'cud3y',
    cockpitDomain: 'inference',
    activePreset: 'llama70b_3k',
    // Inference Cockpit State
    sku: 'b200',
    arch: 'dense',
    totalParamsB: 70,
    activeParamsB: 70,
    precisionBytes: 1,
    peakQps: 195.31,
    qpsBasis: 'decode',
    trafficDriver: 'tpm',
    tpmMillions: 6.0,
    targetTokSec: 100000,
    ctxLen: 2048,
    outLen: 512,
    sizingMethod: 'empirical',
    empiricalTps: 3000,
    utilPct: 80,
    batchSize: 96,
    mfuPct: 50,
    mbuPct: 65,
    customRate: 8.506,
    memAware: false,        // true while an open-weight model preset is active: replicas may span nodes
    activeModelKey: null,   // key into OPEN_WEIGHT_MODELS while such a preset is active
    empiricalLocked: false, // true when the active preset has no measured tok/s (roofline only)
    // Recommender State
    recSubMode: 'business',
    recPriority: 'cost',
    recModelScale: '32b-120b',
    recLongCtx: false,
    recWorkload: 'inference_online',
    recRegion: 'global',
    recRuntime: 'vllm',
    recModelKey: '',
    // Training State
    trGpu: 'b200',
    trParamsB: 70,
    trTokensT: 2.0,
    trNodes: 32,
    trMfu: 45,
    // Vision / CV & Legacy Migration Cockpit State
    activeCvPreset: 'cv_hybrid_geo',
    cvDailyMillions: 2.0,
    cvRerunMillions: 30.0,
    cvImgSizeMB: 12,
    cvPeakFactor: 1.6,
    cvArchetype: 'hybrid_pipeline',
    cvPortablePct: 40,
    cvPortableSku: 'tpuv6e',
    cvCudaSku: 'g4',
    cvDeployments: 20,
    cvRetrainHrs: 3650,
    cvPackModels: false,
    cvExportMode: 'cca',
    legacyFleet: { a10: 8, l40s: 0, t4: 0, a100: 24, h100: 8 }
  };

  function getRegionInfo(regId) {
    return REGION_CATALOG[regId] || REGION_CATALOG['global'];
  }

  function getRegionSkuZones(regId, skuKey) {
    var info = getRegionInfo(regId);
    if (!info || !info.skus) return [];
    return info.skus[skuKey] || [];
  }

  function formatRegionSkuSummary(regObj) {
    if (regObj.id === 'global') return '[All 7 SKUs]';
    var order = ['b200', 'h200', 'h100', 'g4', 'l4', 'tpu7x', 'tpuv6e'];
    var names = { b200: 'B200', h200: 'H200', h100: 'H100', g4: 'G4', l4: 'L4', tpu7x: 'TPU7x', tpuv6e: 'TPU v6e' };
    var present = [];
    order.forEach(function (k) {
      if (regObj.skus && regObj.skus[k] && regObj.skus[k].length > 0) {
        present.push(names[k]);
      }
    });
    if (present.length === 7) return '[All 7 SKUs: B200, H200, H100, G4, L4, TPU7x, TPU v6e]';
    if (present.length > 0) return '[' + present.join(', ') + ']';
    if (regObj.otherAccels && regObj.otherAccels.indexOf('No GPU') === -1 && regObj.otherAccels !== 'None') {
      return '[Legacy/Other: ' + regObj.otherAccels.split('(')[0].trim() + ']';
    }
    return '[No GPU/TPU]';
  }

  function getBestAvailableSkuInRegion(regId, preferredOrder) {
    var info = getRegionInfo(regId);
    var order = preferredOrder || ['b200', 'h200', 'h100', 'g4', 'l4', 'tpu7x', 'tpuv6e'];
    for (var i = 0; i < order.length; i++) {
      var k = order[i];
      if (info.skus && info.skus[k] && info.skus[k].length > 0) {
        return k;
      }
    }
    return null;
  }

  function populateRegionSelects() {
    var selectConfigs = [
      { id: 'ovRegionSelect', includeGlobal: true, defaultVal: state.region },
      { id: 'recSelectRegion', includeGlobal: true, defaultVal: state.recRegion },
      { id: 'infRegionSelect', includeGlobal: true, defaultVal: state.region },
      { id: 'cvRegionSelect', includeGlobal: true, defaultVal: state.region }
    ];
    var groupsOrder = [
      'Global / Multi-Region',
      'Australia & New Zealand (AuNZ)',
      'Asia Pacific (APAC)',
      'Americas (US, Canada, LATAM)',
      'Europe, Middle East & Africa (EMEA)'
    ];
    selectConfigs.forEach(function (cfg) {
      var sel = document.getElementById(cfg.id);
      if (!sel) return;
      sel.replaceChildren();
      groupsOrder.forEach(function (grpName) {
        var optgroup = document.createElement('optgroup');
        optgroup.label = grpName;
        Object.keys(REGION_CATALOG).forEach(function (regKey) {
          var regObj = REGION_CATALOG[regKey];
          if (regObj.group !== grpName) return;
          var opt = document.createElement('option');
          opt.value = regObj.id;
          opt.textContent = regObj.label + ' — ' + formatRegionSkuSummary(regObj);
          optgroup.appendChild(opt);
        });
        if (optgroup.children.length > 0) {
          sel.appendChild(optgroup);
        }
      });
      sel.value = cfg.defaultVal;
    });
  }

  function getTokensPerReq() {
    var out = Math.max(1, state.outLen || 512);
    var ctx = Math.max(1, state.ctxLen || 2048);
    return state.qpsBasis === 'total' ? (ctx + out) : out;
  }

  function syncTrafficFromQps() {
    var tokPerReq = getTokensPerReq();
    state.targetTokSec = Math.max(10, Math.round(state.peakQps * tokPerReq));
    state.tpmMillions = (state.targetTokSec * 60.0) / 1e6;
  }

  function syncQpsFromTargetTokSec() {
    var tokPerReq = getTokensPerReq();
    state.peakQps = state.targetTokSec / tokPerReq;
  }

  function fmtInt(n) {
    return Math.round(n).toLocaleString('en-US');
  }

  function fmtMoneyK(n) {
    if (n >= 1e6) {
      return '$' + (n / 1e6).toFixed(2) + 'M';
    }
    if (n >= 1e3) {
      return '$' + (n / 1e3).toFixed(1) + 'K';
    }
    return '$' + n.toFixed(2);
  }

  function createEl(tag, className, text) {
    var el = document.createElement(tag);
    if (className) {
      el.className = className;
    }
    if (typeof text === 'string' || typeof text === 'number') {
      el.textContent = String(text);
    }
    return el;
  }

  // Core Physics & Empirical Sizing Engine
  function computePlatformSizing(hw, cfg, scaleEmpiricalAcrossPlatforms) {
    var weightGB = cfg.totalParamsB * cfg.precisionBytes;
    var activeWeightGB = cfg.activeParamsB * cfg.precisionBytes;

    var usableMemPerDev = hw.memPerDeviceGB * 0.85;
    var validTp = [1, 2, 4, 8];
    var minTp = 8;
    for (var i = 0; i < validTp.length; i++) {
      if (validTp[i] * usableMemPerDev >= weightGB + 10) {
        minTp = validTp[i];
        break;
      }
    }

    // v1.5.0: when cfg.memAware is set (open-weight model presets), a replica that does not fit in one
    // 8-GPU node spans whole nodes instead of being silently capped at TP=8.
    var memFit = computeMemoryFit(cfg.totalParamsB, cfg.precisionBytes, hw);
    var memNodesPerReplica = 1;
    if (cfg.memAware && memFit.nodesPerReplica > 1) {
      memNodesPerReplica = memFit.nodesPerReplica;
      minTp = memNodesPerReplica * hw.devicesPerNode;
    }

    var replicaHbmTotal = minTp * hw.memPerDeviceGB;
    var reserveGB = replicaHbmTotal * 0.12;
    var freeKvGB = Math.max(4.0, replicaHbmTotal - weightGB - reserveGB);

    // Roofline Per-Device Throughput
    var mbu = cfg.mbuPct / 100.0;
    var kvBytesPerTokenMB = 0.16 * (cfg.activeParamsB / 70.0) * cfg.precisionBytes;
    var avgSeqLen = cfg.ctxLen + (cfg.outLen * 0.5);
    var kvReadTotalGB = (cfg.batchSize * avgSeqLen * kvBytesPerTokenMB) / 1024.0;
    var bytesReadPerStepGB = activeWeightGB + kvReadTotalGB;
    var replicaBwGBps = minTp * hw.bwTBps * 1000.0 * mbu;
    var stepTimeSec = bytesReadPerStepGB / Math.max(1, replicaBwGBps);
    var replicaDecodeTokSec = cfg.batchSize / stepTimeSec;
    var rooflinePerDevTps = replicaDecodeTokSec / minTp;

    var rawTpsPerDevice = rooflinePerDevTps;
    if (cfg.sizingMethod === 'empirical') {
      if (scaleEmpiricalAcrossPlatforms && hw.id !== cfg.sku) {
        var baseHw = HARDWARE_CATALOG[cfg.sku];
        var ratio = (hw.bwTBps * 0.72 + (hw.fp8Tflops / 1000.0) * 0.28) /
                    (baseHw.bwTBps * 0.72 + (baseHw.fp8Tflops / 1000.0) * 0.28);
        rawTpsPerDevice = Math.max(120, Math.round(cfg.empiricalTps * ratio));
      } else {
        rawTpsPerDevice = cfg.empiricalTps;
      }
    }

    var effTpsPerDevice = rawTpsPerDevice * (cfg.utilPct / 100.0);
    var rawDevices = cfg.targetTokSec / Math.max(1, effTpsPerDevice);
    var nodesNeeded = Math.max(1, Math.ceil(rawDevices / hw.devicesPerNode));
    if (memNodesPerReplica > 1) {
      // whole replicas only
      nodesNeeded = Math.ceil(nodesNeeded / memNodesPerReplica) * memNodesPerReplica;
    }
    var alignedDevices = nodesNeeded * hw.devicesPerNode;

    // Prefill / Decode Node Split
    var prefillShare = Math.min(0.45, Math.max(0.25, cfg.ctxLen / (cfg.ctxLen + cfg.outLen * 3.0)));
    var prefillNodes = Math.max(1, Math.round(nodesNeeded * prefillShare));
    if (nodesNeeded === 1) {
      prefillNodes = 0;
    }
    var decodeNodes = Math.max(1, nodesNeeded - prefillNodes);

    var hourlyRate = hw.pricing[state.pricingBasis] || hw.pricing.cud3y;
    if (hw.id === cfg.sku && cfg.customRate > 0) {
      hourlyRate = cfg.customRate;
    }

    var monthlyCost = alignedDevices * hourlyRate * HOURS_PER_MONTH;
    var monthlyTokens = cfg.targetTokSec * SECONDS_PER_MONTH;
    var costPer1M = monthlyCost / (monthlyTokens / 1e6);

    return {
      hw: hw,
      weightGB: weightGB,
      activeWeightGB: activeWeightGB,
      minTp: minTp,
      replicaHbmTotal: replicaHbmTotal,
      freeKvGB: freeKvGB,
      rawTpsPerDevice: rawTpsPerDevice,
      effTpsPerDevice: effTpsPerDevice,
      nodesNeeded: nodesNeeded,
      alignedDevices: alignedDevices,
      prefillNodes: prefillNodes,
      decodeNodes: decodeNodes,
      hourlyRate: hourlyRate,
      monthlyCost: monthlyCost,
      monthlyTokens: monthlyTokens,
      costPer1M: costPer1M,
      memFit: memFit,
      memNodesPerReplica: memNodesPerReplica
    };
  }

  // ---------------------------------------------------------------------------------------------
  // Memory fit (v1.5.0)
  // Uses the same headroom rule the sizing engine above has always used to pick the tensor-parallel
  // degree: only 85% of device memory is counted as usable for weights (the remaining 15% is the
  // reserve for KV cache, activations and the runtime), plus a fixed 10 GB.
  //   GPUs needed       = ceil((weights + 10 GB) / (0.85 x memory per GPU))
  //   nodes per replica = ceil(GPUs needed / GPUs per node)
  // More than one node per replica means tensor parallelism has to cross the node boundary.
  // ---------------------------------------------------------------------------------------------
  var MEMFIT_USABLE_FRACTION = 0.85;
  var MEMFIT_FIXED_OVERHEAD_GB = 10;
  var MEMFIT_NODE_KEYS = ['g4', 'h100', 'h200', 'b200'];
  var MEMFIT_PRECISIONS = [
    { key: 'fp8', label: 'FP8', bytes: 1 },
    { key: 'q4', label: '4-bit', bytes: 0.5 }
  ];

  function computeMemoryFit(totalParamsB, bytesPerParam, hw) {
    var weightGB = totalParamsB * bytesPerParam;
    var usablePerDevGB = hw.memPerDeviceGB * MEMFIT_USABLE_FRACTION;
    var needGB = weightGB + MEMFIT_FIXED_OVERHEAD_GB;
    var minGpus = Math.max(1, Math.ceil(needGB / usablePerDevGB - 1e-9));
    var nodesPerReplica = Math.max(1, Math.ceil(minGpus / hw.devicesPerNode));
    return {
      weightGB: weightGB,
      needGB: needGB,
      usablePerDevGB: usablePerDevGB,
      usablePerNodeGB: usablePerDevGB * hw.devicesPerNode,
      minGpus: minGpus,
      fitsOneGpu: minGpus === 1,
      fitsOneNode: minGpus <= hw.devicesPerNode,
      nodesPerReplica: nodesPerReplica,
      crossNodeTp: nodesPerReplica > 1,
      freeOnReplicaGB: nodesPerReplica * hw.memPerNodeGB - weightGB
    };
  }

  function precisionLabel(bytesPerParam) {
    if (bytesPerParam === 0.5) return '4-bit';
    if (bytesPerParam === 1) return 'FP8';
    return 'BF16';
  }

  function bareMachineType(hw) {
    return String(hw.machineType).split(' (')[0];
  }

  // One sentence describing how a model fits one platform, computed from computeMemoryFit().
  function describeModelFit(model, hw, fit) {
    var primaryIsQ4 = model.servingBytesPerParam === 0.5;
    var p = fit.primary;
    var other = primaryIsQ4 ? fit.fp8 : fit.q4;
    var pLabel = primaryIsQ4 ? '4-bit' : 'FP8';
    var oLabel = primaryIsQ4 ? 'FP8' : '4-bit';
    var machine = bareMachineType(hw);
    var text = 'Memory fit — ' + model.name + ' at ' + pLabel + ': ' + fmtInt(p.weightGB) + ' GB of weights plus KV-cache headroom needs ' +
      p.minGpus + ' GPU' + (p.minGpus > 1 ? 's' : '') + '. ';
    if (p.fitsOneNode) {
      text += 'It fits one ' + machine + ' node (' + fmtInt(hw.memPerNodeGB) + ' GB)' +
        (p.minGpus > 1 ? ', so tensor parallelism stays inside one node. ' : ' on a single GPU. ');
    } else {
      text += 'It does not fit one ' + machine + ' node (' + fmtInt(hw.memPerNodeGB) + ' GB, ' + fmtInt(p.usablePerNodeGB) +
        ' GB usable): ' + p.nodesPerReplica + ' nodes per replica with tensor parallelism across nodes. ';
    }
    text += 'At ' + oLabel + ' (' + fmtInt(other.weightGB) + ' GB): ' +
      (other.fitsOneNode
        ? (other.minGpus + ' GPU' + (other.minGpus > 1 ? 's' : '') + ', one node.')
        : (other.nodesPerReplica + ' nodes per replica.'));
    return text;
  }

  // Adjusts recommender scores for a specific model and returns the per-platform fit.
  // Every extra node a replica needs costs 18 points (capped at 54): cross-node tensor parallelism is
  // the first thing to avoid. The base scores of the "200B+" tier are applied by the caller.
  function applyModelFitToScores(model, scores, reasons) {
    var fitByKey = {};
    ['b200', 'h200', 'h100', 'g4', 'l4'].forEach(function (k) {
      var hw = HARDWARE_CATALOG[k];
      var fp8 = computeMemoryFit(model.memParamsB, 1, hw);
      var q4 = computeMemoryFit(model.memParamsB, 0.5, hw);
      var fit = { fp8: fp8, q4: q4, primary: model.servingBytesPerParam === 0.5 ? q4 : fp8 };
      fitByKey[k] = fit;
      scores[k] -= Math.min(54, 18 * (fit.primary.nodesPerReplica - 1));
      reasons[k].push(describeModelFit(model, hw, fit));
    });

    // Evidence for tensor parallelism on G4 (internal builds only; the score itself is the
    // pre-existing -30 the "200B+" tier already gives G4).
    var tp8 = getInternalRatioRange('vllm_qwen3_32b_2025', 'tp8');
    var tp2 = getInternalRatioRange('vllm_qwen3_32b_2025', 'tp2dp4');
    if (tp8 && tp2 && fitByKey.g4.primary.minGpus > 1) {
      var item = getInternalItem('vllm_qwen3_32b_2025');
      reasons.g4.push(
        'Internal measurement (' + item.date + ', ' + item.setup + '): with tensor parallelism G4 delivered ' +
        tp8.min.toFixed(2) + '–' + tp8.max.toFixed(2) + '× of H100 at TP=8 and ' +
        tp2.min.toFixed(2) + '–' + tp2.max.toFixed(2) + '× at TP=2 × DP=4. ' + model.name + ' needs at least ' +
        fitByKey.g4.primary.minGpus + ' G4 GPUs per replica, so it has to run in that mode. ' +
        'G4 has no NVLink and no GPUDirect networking. A newer vLLM 0.29.0 benchmark is in progress.'
      );
    }
    return fitByKey;
  }

  // First reason shown for the winning platform when a specific model is selected. Uses only the
  // tool's existing catalog values (memory bandwidth, FP8 TFLOPs, reference price).
  function describeModelWinner(prio, key, model, fitByKey, score) {
    var hw = HARDWARE_CATALOG[key];
    var prioText = {
      cost: 'Lowest Cost',
      latency: 'Strict Low Latency',
      throughput: 'Maximum Throughput & HBM',
      availability: 'Immediate Regional Capacity'
    }[prio] || 'Lowest Cost';
    var n = fitByKey[key].primary.nodesPerReplica;
    return 'Optimization Priority — ' + prioText + ': ' + hw.shortName + ' ranks first for ' + model.name + ' (' + score + ' pts). ' +
      n + ' node' + (n > 1 ? 's' : '') + ' per replica at ' + precisionLabel(model.servingBytesPerParam) + '; ' +
      hw.bwTBps.toFixed(2) + ' TB/s memory bandwidth and ' + fmtInt(hw.fp8Tflops) + ' TFLOPs FP8 per GPU; $' +
      hw.pricing.cud3y.toFixed(2) + '/GPU-hr (3Y CUD reference rate).';
  }

  function yesNo(flag) {
    return flag ? 'Yes' : 'No';
  }

  // Memory-fit table: 4 node types x 2 precisions. Used by the cockpit and by the recommender.
  function renderMemFitTable(tbody, totalParamsB, highlightKey, primaryBytes) {
    if (!tbody) return;
    tbody.replaceChildren();
    MEMFIT_NODE_KEYS.forEach(function (k) {
      var hw = HARDWARE_CATALOG[k];
      MEMFIT_PRECISIONS.forEach(function (pr) {
        var f = computeMemoryFit(totalParamsB, pr.bytes, hw);
        var isPrimaryRow = k === highlightKey && pr.bytes === primaryBytes;
        var tr = createEl('tr', isPrimaryRow ? 'bg-[#e8f0fe]' : '');
        tr.setAttribute('data-memfit', k + ':' + pr.key);
        var tdName = createEl('td', 'py-2 px-3 font-sans');
        tdName.appendChild(createEl('div', 'font-bold text-[#202124]', bareMachineType(hw)));
        tdName.appendChild(createEl('div', 'text-xs font-mono text-[#5f6368]',
          '8 × ' + hw.memPerDeviceGB + ' GB = ' + fmtInt(hw.memPerNodeGB) + ' GB'));
        tr.appendChild(tdName);
        tr.appendChild(createEl('td', 'py-2 px-2 text-right', pr.label));
        tr.appendChild(createEl('td', 'py-2 px-2 text-right', fmtInt(f.weightGB) + ' GB'));
        tr.appendChild(createEl('td', 'py-2 px-2 text-right ' + (f.fitsOneGpu ? 'text-[#137333] font-bold' : 'text-[#5f6368]'), yesNo(f.fitsOneGpu)));
        tr.appendChild(createEl('td', 'py-2 px-2 text-right ' + (f.fitsOneNode ? 'text-[#137333] font-bold' : 'text-[#c5221f] font-bold'), yesNo(f.fitsOneNode)));
        tr.appendChild(createEl('td', 'py-2 px-2 text-right', String(f.minGpus)));
        tr.appendChild(createEl('td', 'py-2 px-2 text-right font-bold text-[#1a73e8]', String(f.nodesPerReplica)));
        tr.appendChild(createEl('td', 'py-2 px-3 text-right ' + (f.crossNodeTp ? 'text-[#c5221f] font-bold' : 'text-[#137333]'), yesNo(f.crossNodeTp)));
        tbody.appendChild(tr);
      });
    });
  }

  function buildMemFitTableElement(totalParamsB, highlightKey, primaryBytes, bodyId) {
    var wrap = createEl('div', 'overflow-x-auto');
    var table = createEl('table', 'w-full text-[13px] text-left font-mono');
    var thead = createEl('thead', 'text-xs text-[#5f6368] uppercase bg-[#f8f9fa] border-b border-[#dadce0]');
    var hr = createEl('tr', '');
    [['Node type (8 GPUs)', 'py-2 px-3 font-sans'], ['Precision', 'py-2 px-2 text-right'], ['Weights', 'py-2 px-2 text-right'],
      ['Fits 1 GPU', 'py-2 px-2 text-right'], ['Fits 1 node', 'py-2 px-2 text-right'], ['GPUs needed', 'py-2 px-2 text-right'],
      ['Nodes / replica', 'py-2 px-2 text-right'], ['Cross-node TP', 'py-2 px-3 text-right']].forEach(function (h) {
      hr.appendChild(createEl('th', h[1], h[0]));
    });
    thead.appendChild(hr);
    table.appendChild(thead);
    var tbody = createEl('tbody', 'divide-y divide-[#dadce0] text-[#202124]');
    if (bodyId) tbody.id = bodyId;
    table.appendChild(tbody);
    wrap.appendChild(table);
    renderMemFitTable(tbody, totalParamsB, highlightKey, primaryBytes);
    return wrap;
  }

  var MEMFIT_RULE_TEXT =
    'Weights: FP8 = 1 byte per parameter, 4-bit = 0.5 byte per parameter. KV-cache headroom: 15% of GPU memory is kept free ' +
    '(KV cache, activations, runtime) plus 10 GB, the same rule the sizing engine uses. ' +
    'GPUs needed = ceil((weights + 10 GB) / (0.85 × GB per GPU)). More than 8 GPUs means tensor parallelism across nodes.';

  // Model fact sheet with source links. Anything not confirmed from a vendor source is flagged "Unverified".
  function renderModelSpecBox(box, model) {
    if (!box) return;
    box.replaceChildren();
    if (!model) {
      box.classList.add('hidden');
      return;
    }
    box.classList.remove('hidden');
    var head = createEl('div', 'flex flex-wrap items-center justify-between gap-2');
    head.appendChild(createEl('div', 'text-sm font-bold text-[#202124]', model.name + ' — open-weight model facts'));
    head.appendChild(createEl('span', 'text-xs font-mono text-[#5f6368]', model.hfRepo));
    box.appendChild(head);
    var grid = createEl('div', 'grid grid-cols-1 sm:grid-cols-2 gap-2 text-[13px]');
    [
      ['Total parameters', model.totalText],
      ['Active parameters per token', model.activeText],
      ['Maximum context', model.contextText],
      ['Architecture', model.archText],
      ['Released weight format', model.releasedFormat],
      ['License', model.license],
      ['Measured throughput (tok/s)', 'Not measured on any GPU. Sizing for this model uses the roofline method only. The roofline is an upper bound that leaves out tensor-parallel communication loss, so its tok/s and $/1M figures are optimistic, most of all where a replica spans many GPUs or more than one node.']
    ].forEach(function (pair) {
      var d = createEl('div', 'p-2 rounded bg-[#f8f9fa] border border-[#dadce0]');
      d.appendChild(createEl('div', 'text-[11px] text-[#5f6368] font-sans', pair[0]));
      d.appendChild(createEl('div', 'text-[#202124] mt-0.5', pair[1]));
      grid.appendChild(d);
    });
    box.appendChild(grid);
    (model.unverified || []).forEach(function (u) {
      var warn = createEl('div', 'p-2 rounded bg-[#fef7e0] border border-[#fde293] text-[13px] text-[#b06000]');
      warn.setAttribute('data-unverified', model.key);
      warn.appendChild(createEl('strong', '', 'Unverified: '));
      warn.appendChild(createEl('span', '', u));
      box.appendChild(warn);
    });
    var src = createEl('div', 'flex flex-wrap items-center gap-x-3 gap-y-1 text-xs');
    src.appendChild(createEl('span', 'text-[#5f6368] font-bold', 'Sources (read 2026-12-07):'));
    model.sources.forEach(function (s) {
      var a = createEl('a', 'text-[#1a73e8] hover:underline', s.label + ' ↗');
      a.href = s.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      src.appendChild(a);
    });
    box.appendChild(src);
  }

  // Internal benchmark evidence. Renders nothing in a public build (INTERNAL_MEASUREMENTS removed).
  function renderInternalEvidence(box) {
    if (!box) return;
    box.replaceChildren();
    var im = getInternalMeasurements();
    if (!im) {
      box.classList.add('hidden');
      return;
    }
    box.classList.remove('hidden');
    var head = createEl('div', 'flex flex-wrap items-center gap-2');
    head.appendChild(createEl('span', 'px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider bg-[#fce8e6] text-[#a50e0e] border border-[#f3b8b3]', 'Google internal'));
    head.appendChild(createEl('span', 'text-sm font-bold text-[#202124]', 'Why tensor parallelism matters here: G4 vs H100 internal measurements'));
    box.appendChild(head);
    box.appendChild(createEl('p', 'text-[13px] text-[#3c4043]', im.implication));

    im.items.forEach(function (item) {
      var card = createEl('div', 'p-3 rounded-lg bg-white border border-[#dadce0] space-y-2');
      card.setAttribute('data-internal-item', item.id);
      card.setAttribute('data-internal-status', item.status);
      var title = createEl('div', 'flex flex-wrap items-center gap-2');
      if (item.status === 'pending') {
        title.appendChild(createEl('span', 'px-2 py-0.5 rounded text-[11px] font-bold bg-[#fef7e0] text-[#b06000] border border-[#fde293]', 'Measurement in progress'));
      } else {
        title.appendChild(createEl('span', 'px-2 py-0.5 rounded text-[11px] font-bold bg-[#e8f0fe] text-[#174ea6] border border-[#d2e3fc]', im.uiLabel + ' • ' + item.date));
      }
      title.appendChild(createEl('span', 'text-[13px] font-bold text-[#202124]', item.title));
      card.appendChild(title);

      if (item.status === 'pending') {
        card.appendChild(createEl('p', 'text-[13px] text-[#3c4043]',
          'This benchmark is running. No results yet, so no number is shown. Results will be added here when the run finishes.'));
        box.appendChild(card);
        return;
      }

      card.appendChild(createEl('div', 'text-xs font-mono text-[#5f6368]', item.setup));

      if (item.rows && item.rows.length > 0) {
        var wrap = createEl('div', 'overflow-x-auto');
        var table = createEl('table', 'w-full text-[13px] text-left font-mono');
        var thead = createEl('thead', 'text-xs text-[#5f6368] bg-[#f8f9fa] border-b border-[#dadce0]');
        var hr = createEl('tr', '');
        hr.appendChild(createEl('th', 'py-1.5 px-2 font-sans', 'Configuration (G4 ÷ H100, requests/s)'));
        item.profiles.forEach(function (p) {
          hr.appendChild(createEl('th', 'py-1.5 px-2 text-right font-sans', p));
        });
        thead.appendChild(hr);
        table.appendChild(thead);
        var tbody = createEl('tbody', 'divide-y divide-[#dadce0] text-[#202124]');
        item.rows.forEach(function (r) {
          var tr = createEl('tr', '');
          tr.setAttribute('data-internal-row', item.id + ':' + r.key);
          tr.appendChild(createEl('td', 'py-1.5 px-2 font-sans', r.label));
          r.g4ReqPerSec.forEach(function (g, idx) {
            var ratio = g / r.h100ReqPerSec[idx];
            var td = createEl('td', 'py-1.5 px-2 text-right ' + (ratio < 0.8 ? 'text-[#c5221f] font-bold' : ''), ratio.toFixed(2) + '×');
            td.title = 'G4 ' + g + ' req/s ÷ H100 ' + r.h100ReqPerSec[idx] + ' req/s';
            tr.appendChild(td);
          });
          tbody.appendChild(tr);
        });
        table.appendChild(tbody);
        wrap.appendChild(table);
        card.appendChild(wrap);
      }

      if (item.facts && item.facts.length > 0) {
        var ul = createEl('ul', 'list-disc pl-5 text-[13px] text-[#202124] space-y-0.5');
        item.facts.forEach(function (f) {
          ul.appendChild(createEl('li', '', f));
        });
        card.appendChild(ul);
      }

      if (item.caveats && item.caveats.length > 0) {
        var cav = createEl('details', 'text-xs text-[#5f6368]');
        cav.open = true;
        cav.appendChild(createEl('summary', 'cursor-pointer font-bold', 'Caveats'));
        var cul = createEl('ul', 'list-disc pl-5 mt-1 space-y-0.5');
        item.caveats.forEach(function (c) {
          cul.appendChild(createEl('li', '', c));
        });
        cav.appendChild(cul);
        card.appendChild(cav);
      }
      if (item.source) {
        card.appendChild(createEl('div', 'text-[11px] text-[#5f6368]', 'Source: ' + item.source));
      }
      box.appendChild(card);
    });
  }

  function alignCvDevices(skuKey, rawDevs) {
    if (rawDevs <= 0) return 0;
    if (skuKey === 'g4' || skuKey === 'l4' || skuKey === 'tpuv6e') {
      return Math.ceil(rawDevs);
    }
    if (skuKey === 'h100') {
      var n = Math.ceil(rawDevs);
      if (n <= 1) return 1;
      if (n <= 2) return 2;
      if (n <= 4) return 4;
      return Math.ceil(n / 8) * 8;
    }
    return Math.ceil(rawDevs / 8) * 8;
  }

  function getCvGranularSliceLabel(skuKey) {
    if (skuKey === 'tpuv6e') return 'ct6e-standard-1t (1 Chip = 1 Dev)';
    if (skuKey === 'g4') return 'g4-standard-48 (1× G4 96GB • 48 vCPU)';
    if (skuKey === 'l4') return 'g2-standard-12 (1× L4 24GB)';
    if (skuKey === 'h100') return 'a3-highgpu-1g/2g/4g/8g (H100 80GB)';
    return HARDWARE_CATALOG[skuKey] ? HARDWARE_CATALOG[skuKey].machineType : skuKey;
  }

  // Vision / CV & Legacy Migration Hybrid Physics Engine
  function computeVisionSizing(overrides) {
    var cfg = overrides || {};
    var dailyM = Math.max(0.01, typeof cfg.dailyMillions === 'number' ? cfg.dailyMillions : state.cvDailyMillions);
    var rerunM = Math.max(0, typeof cfg.rerunMillions === 'number' ? cfg.rerunMillions : state.cvRerunMillions);
    var imgMB = Math.max(0.1, typeof cfg.imgSizeMB === 'number' ? cfg.imgSizeMB : state.cvImgSizeMB);
    var peakFactor = Math.max(1.0, typeof cfg.peakFactor === 'number' ? cfg.peakFactor : state.cvPeakFactor);
    var archetype = cfg.archetype || state.cvArchetype || 'hybrid_pipeline';
    var portablePct = typeof cfg.portablePct === 'number' ? cfg.portablePct : state.cvPortablePct;
    var portableSku = cfg.portableSku || state.cvPortableSku || 'tpuv6e';
    var cudaSku = cfg.cudaSku || state.cvCudaSku || 'g4';
    var deployments = Math.max(1, typeof cfg.deployments === 'number' ? cfg.deployments : state.cvDeployments);
    var retrainHrs = Math.max(0, typeof cfg.retrainHrs === 'number' ? cfg.retrainHrs : state.cvRetrainHrs);
    var packModels = typeof cfg.packModels === 'boolean' ? cfg.packModels : !!state.cvPackModels;

    if (archetype === 'custom_cuda_det' && portableSku === 'tpuv6e') {
      portablePct = 0;
    }

    var monthlyImagesMillions = (dailyM * 30.0) + rerunM;
    var monthlyImages = monthlyImagesMillions * 1e6;
    var sustainedImgSec = monthlyImages / SECONDS_PER_MONTH;
    var peakImgSec = sustainedImgSec * peakFactor;
    var dailyReadTB = (dailyM + (rerunM / 30.0)) * imgMB;

    var pShare = Math.min(1.0, Math.max(0.0, portablePct / 100.0));
    var cShare = 1.0 - pShare;
    var packFactor = packModels ? 3 : 1;

    var portableDeps = Math.round(deployments * pShare);
    var cudaDeps = Math.max(0, deployments - portableDeps);
    var portableFloor = pShare > 0 ? Math.max(1, Math.ceil(portableDeps / packFactor)) : 0;
    var cudaFloor = cShare > 0 ? Math.max(1, Math.ceil(cudaDeps / packFactor)) : 0;

    var archObj = CV_EMPIRICAL_IMGS_PER_SEC[archetype] || CV_EMPIRICAL_IMGS_PER_SEC.hybrid_pipeline;
    var pRawRate = (archObj.portableRates[portableSku] || 180);
    var cRawRate = (archObj.cudaRates[cudaSku] || 8.5);
    var pEffRate = pRawRate * 0.85;
    var cEffRate = cRawRate * 0.85;

    var pThruDevs = pShare > 0 && pEffRate > 0 ? Math.ceil((peakImgSec * pShare) / pEffRate) : 0;
    var cThruDevs = cShare > 0 && cEffRate > 0 ? Math.ceil((peakImgSec * cShare) / cEffRate) : 0;

    var pRawDevs = Math.max(pThruDevs, portableFloor);
    var cRawDevs = Math.max(cThruDevs, cudaFloor);

    var pAligned = alignCvDevices(portableSku, pRawDevs);
    var cAligned = alignCvDevices(cudaSku, cRawDevs);

    var pHw = HARDWARE_CATALOG[portableSku] || HARDWARE_CATALOG.tpuv6e;
    var cHw = HARDWARE_CATALOG[cudaSku] || HARDWARE_CATALOG.g4;
    var pHr = pHw.pricing[state.pricingBasis] || pHw.pricing.cud3y;
    var cHr = cHw.pricing[state.pricingBasis] || cHw.pricing.cud3y;

    var infMonthlyCost = ((pAligned * pHr) + (cAligned * cHr)) * HOURS_PER_MONTH;
    var retrainHw = HARDWARE_CATALOG[cudaSku === 'h100' ? 'h100' : 'g4'];
    var retrainHr = retrainHw.pricing[state.pricingBasis] || retrainHw.pricing.cud3y;
    var retrainMonthlyCost = retrainHrs * retrainHr;
    var totalMonthlyCost = infMonthlyCost + retrainMonthlyCost;

    var infCostPer1MImg = infMonthlyCost / Math.max(0.01, monthlyImagesMillions);
    var totalCostPer1MImg = totalMonthlyCost / Math.max(0.01, monthlyImagesMillions);

    var estHostVcpu = Math.max(16, Math.round(deployments * (packModels ? 3 : 4) + peakImgSec * (imgMB / 12.0)));
    var estHostRamGB = Math.max(64, Math.round(deployments * (packModels ? 16 : 28)));

    return {
      dailyM: dailyM,
      rerunM: rerunM,
      imgMB: imgMB,
      peakFactor: peakFactor,
      archetype: archetype,
      archLabel: archObj.label,
      portablePct: Math.round(pShare * 100),
      portableSku: portableSku,
      cudaSku: cudaSku,
      pHw: pHw,
      cHw: cHw,
      pRawRate: pRawRate,
      cRawRate: cRawRate,
      pThruDevs: pThruDevs,
      cThruDevs: cThruDevs,
      portableFloor: portableFloor,
      cudaFloor: cudaFloor,
      pAligned: pAligned,
      cAligned: cAligned,
      totalInfDevs: pAligned + cAligned,
      retrainHrs: retrainHrs,
      retrainAvgDevs: retrainHrs > 0 ? Math.max(1, Math.ceil(retrainHrs / HOURS_PER_MONTH)) : 0,
      retrainHw: retrainHw,
      monthlyImagesMillions: monthlyImagesMillions,
      sustainedImgSec: sustainedImgSec,
      peakImgSec: peakImgSec,
      dailyReadTB: dailyReadTB,
      infMonthlyCost: infMonthlyCost,
      retrainMonthlyCost: retrainMonthlyCost,
      totalMonthlyCost: totalMonthlyCost,
      infCostPer1MImg: infCostPer1MImg,
      totalCostPer1MImg: totalCostPer1MImg,
      estHostVcpu: estHostVcpu,
      estHostRamGB: estHostRamGB,
      packModels: packModels
    };
  }

  // Render View 1: Overview
  function renderOverview() {
    var tierObj = OVERVIEW_TIERS[state.overviewTier] || OVERVIEW_TIERS.medium;
    var primaryHw = HARDWARE_CATALOG[state.sku];
    var res = computePlatformSizing(primaryHw, state, false);
    var cvOverviewRes = computeVisionSizing();

    var cvCardPrice = document.getElementById('tierPrice-vision_cv');
    if (cvCardPrice) {
      cvCardPrice.textContent = 'Hybrid ≈ ' + fmtMoneyK(cvOverviewRes.totalMonthlyCost) + '/mo';
    }

    document.getElementById('execAdvVerdictName').textContent = tierObj.name;
    document.getElementById('execAdvVerdictScore').textContent = tierObj.isVisionCv
      ? ('Preferred Hybrid: ' + cvOverviewRes.pHw.shortName + ' + ' + cvOverviewRes.cHw.shortName)
      : ('Preferred Accelerator: ' + primaryHw.name);
    document.getElementById('execAdvVerdictContext').textContent = tierObj.contextDesc;

    if (tierObj.isVisionCv && state.overviewLens === 'serving') {
      var fleetParts = [];
      if (cvOverviewRes.pAligned > 0) fleetParts.push(cvOverviewRes.pAligned + '× ' + cvOverviewRes.portableSku.toUpperCase());
      if (cvOverviewRes.cAligned > 0) fleetParts.push(cvOverviewRes.cAligned + '× ' + cvOverviewRes.cudaSku.toUpperCase());
      document.getElementById('ovKpi1Label').textContent = 'Hybrid CV Serving Fleet';
      document.getElementById('ovKpi1Value').textContent = fleetParts.join(' + ');
      document.getElementById('ovKpi1Sub').textContent =
        '1-Chip ct6e-standard-1t (PyTorch) + 1-GPU G4 96GB (CUDA) • ' + cvOverviewRes.peakImgSec.toFixed(1) + ' peak img/s';

      document.getElementById('ovKpi2Label').textContent = 'Monthly Spend (Inf + Retrain)';
      document.getElementById('ovKpi2Value').textContent = fmtMoneyK(cvOverviewRes.totalMonthlyCost) + ' / mo';
      document.getElementById('ovKpi2Sub').textContent =
        fmtMoneyK(cvOverviewRes.infMonthlyCost) + ' inf + ' + fmtMoneyK(cvOverviewRes.retrainMonthlyCost) + ' retrain (' + state.pricingBasis.toUpperCase() + ')';

      document.getElementById('ovKpi3Label').textContent = 'Batch CV Unit Economics';
      document.getElementById('ovKpi3Value').textContent = '$' + cvOverviewRes.infCostPer1MImg.toFixed(0) + ' / 1M img';
      document.getElementById('ovKpi3Sub').textContent =
        cvOverviewRes.monthlyImagesMillions.toFixed(1) + 'M images/mo • ' + cvOverviewRes.dailyReadTB.toFixed(1) + ' TB/day read';
    } else if (state.overviewLens === 'serving') {
      var devWord = (primaryHw.id === 'tpu7x' || primaryHw.id === 'tpuv6e') ? 'Devices' : 'GPUs';
      document.getElementById('ovKpi1Label').textContent = 'Serving Pool';
      document.getElementById('ovKpi1Value').textContent = fmtInt(res.alignedDevices) + ' ' + devWord + ' (' + res.nodesNeeded + ' Nodes)';
      document.getElementById('ovKpi1Sub').textContent =
        res.nodesNeeded + '× ' + primaryHw.machineType + ' (' + (res.prefillNodes * 8) + ' prefill + ' + (res.decodeNodes * 8) + ' decode) • ' +
        fmtInt(res.effTpsPerDevice) + ' eff. tok/s/dev';

      document.getElementById('ovKpi2Label').textContent = 'Monthly Cost';
      document.getElementById('ovKpi2Value').textContent = fmtMoneyK(res.monthlyCost) + ' / mo';
      document.getElementById('ovKpi2Sub').textContent =
        state.pricingBasis.toUpperCase() + ' ($' + res.hourlyRate.toFixed(2) + '/dev-hr • ' + fmtMoneyK(res.monthlyCost * 12) + '/yr)';

      document.getElementById('ovKpi3Label').textContent = 'Unit Economics';
      document.getElementById('ovKpi3Value').textContent = '$' + res.costPer1M.toFixed(2) + ' / 1M tok';
      document.getElementById('ovKpi3Sub').textContent =
        'Per 1M tokens • ' + (res.monthlyTokens / 1e9).toFixed(1) + 'B tokens/month at target load';
    } else if (state.overviewLens === 'posttrain') {
      document.getElementById('ovKpi1Label').textContent = 'Fine-Tuning Footprint';
      document.getElementById('ovKpi1Value').textContent = tierObj.postTrain.gpus;
      document.getElementById('ovKpi1Sub').textContent = tierObj.postTrain.sub;

      document.getElementById('ovKpi2Label').textContent = 'Campaign Duration';
      document.getElementById('ovKpi2Value').textContent = tierObj.postTrain.duration;
      document.getElementById('ovKpi2Sub').textContent = 'Includes checkpointing & eval passes';

      document.getElementById('ovKpi3Label').textContent = 'Campaign Cost';
      document.getElementById('ovKpi3Value').textContent = tierObj.postTrain.cost;
      document.getElementById('ovKpi3Sub').textContent = 'At 3-yr CUD reference rate';
    } else {
      document.getElementById('ovKpi1Label').textContent = 'Pre-Training Cluster';
      document.getElementById('ovKpi1Value').textContent = tierObj.preTrain.gpus;
      document.getElementById('ovKpi1Sub').textContent = tierObj.preTrain.sub;

      document.getElementById('ovKpi2Label').textContent = 'Training Duration';
      document.getElementById('ovKpi2Value').textContent = tierObj.preTrain.duration;
      document.getElementById('ovKpi2Sub').textContent = 'Sustained 45% MFU over RoCEv2 fabric';

      document.getElementById('ovKpi3Label').textContent = 'Monthly Cluster Spend';
      document.getElementById('ovKpi3Value').textContent = tierObj.preTrain.cost;
      document.getElementById('ovKpi3Sub').textContent = '3-yr CUD reference rate';
    }

    // Update Regional Advisory & Live SKU Matrix in View 1
    var regInfo = getRegionInfo(state.region);
    var regTitle = document.getElementById('ovRegionAdvisoryTitle');
    var regBody = document.getElementById('ovRegionAdvisoryBody');
    var skuCountBadge = document.getElementById('ovRegionSkuCountBadge');
    var zonePillsBox = document.getElementById('ovRegionZonePills');
    var mismatchBox = document.getElementById('ovRegionMismatchBox');
    var mismatchText = document.getElementById('ovRegionMismatchText');
    var switchBtn = document.getElementById('btnOvSwitchAvailableGpu');

    if (regTitle) {
      regTitle.textContent = regInfo.label + ' — Verified Accelerator Availability';
    }
    if (regBody) {
      regBody.textContent = regInfo.advisory + (regInfo.otherAccels && regInfo.otherAccels !== 'None' ? ' (Other accelerators in region: ' + regInfo.otherAccels + '.)' : '');
    }

    var allCatalogOrder = ['b200', 'h200', 'h100', 'g4', 'l4', 'tpu7x', 'tpuv6e'];
    var pillDisplayNames = { b200: 'B200', h200: 'H200', h100: 'H100', g4: 'G4', l4: 'L4', tpu7x: 'TPU7x', tpuv6e: 'TPU v6e' };
    var availCount = 0;
    if (zonePillsBox) {
      zonePillsBox.replaceChildren();
      allCatalogOrder.forEach(function (k) {
        var hwObj = HARDWARE_CATALOG[k];
        var zones = getRegionSkuZones(state.region, k);
        var isAvail = zones.length > 0;
        if (isAvail) availCount++;
        var zText = state.region === 'global'
          ? 'Global'
          : (isAvail ? ('zone' + (zones.length > 1 ? 's ' : ' ') + zones.join(',')) : 'Not deployed');
        var pill = createEl(
          'button',
          isAvail
            ? 'px-2.5 py-1 rounded-md text-[11px] font-mono font-bold border transition cursor-pointer ' +
              (k === state.sku ? 'bg-[#1a73e8] text-white border-[#1a73e8] shadow-xs' : 'bg-[#e6f4ea] text-[#137333] border-[#ceead6] hover:border-[#137333]')
            : 'px-2.5 py-1 rounded-md text-[11px] font-mono bg-white text-[#5f6368] border border-[#dadce0] opacity-75',
          (isAvail ? '✓ ' : '✗ ') + (pillDisplayNames[k] || hwObj.id.toUpperCase()) + ' (' + zText + ')'
        );
        pill.type = 'button';
        pill.title = isAvail ? ('Click to size with ' + hwObj.name + ' in ' + state.region) : (hwObj.name + ' is not deployed in ' + state.region);
        if (isAvail) {
          pill.addEventListener('click', function () {
            state.sku = k;
            state.customRate = HARDWARE_CATALOG[k].pricing[state.pricingBasis];
            syncControlsFromState();
            renderOverview();
            renderCockpit();
          });
        }
        zonePillsBox.appendChild(pill);
      });
    }

    if (skuCountBadge) {
      if (state.region === 'global') {
        skuCountBadge.textContent = 'All 7 Catalog SKUs (Global)';
        skuCountBadge.className = 'px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-[#e6f4ea] text-[#137333] border border-[#ceead6]';
      } else if (availCount > 0) {
        skuCountBadge.textContent = availCount + ' / 7 Catalog SKUs in ' + state.region;
        skuCountBadge.className = 'px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-[#e8f0fe] text-[#174ea6] border border-[#d2e3fc]';
      } else {
        skuCountBadge.textContent = '0 / 7 Catalog SKUs in ' + state.region;
        skuCountBadge.className = 'px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-[#fce8e6] text-[#c5221f] border border-[#fad2cf]';
      }
    }

    var primaryZones = getRegionSkuZones(state.region, state.sku);
    if (mismatchBox && mismatchText && switchBtn) {
      if (state.region !== 'global' && primaryZones.length === 0) {
        mismatchBox.classList.remove('hidden');
        var bestFallback = getBestAvailableSkuInRegion(state.region, ['h200', 'b200', 'g4', 'h100', 'l4', 'tpu7x', 'tpuv6e']);
        if (bestFallback) {
          var fbHw = HARDWARE_CATALOG[bestFallback];
          var fbZones = getRegionSkuZones(state.region, bestFallback);
          mismatchText.textContent =
            primaryHw.name + ' is NOT deployed in ' + state.region + '. Verified available in ' + state.region + ': ' +
            fbHw.name + ' (zone' + (fbZones.length > 1 ? 's ' : ' ') + fbZones.join(', ') + ').';
          switchBtn.textContent = 'Switch to ' + fbHw.shortName + ' (' + state.region + ')';
          switchBtn.onclick = function () {
            state.sku = bestFallback;
            state.customRate = fbHw.pricing[state.pricingBasis];
            syncControlsFromState();
            renderOverview();
            renderCockpit();
          };
        } else {
          mismatchText.textContent =
            'None of the 7 primary catalog SKUs are deployed in ' + state.region + ' (' + regInfo.otherAccels + '). Please select a nearby regional AI hub.';
          switchBtn.textContent = 'Switch Region to us-central1 (All 7 SKUs)';
          switchBtn.onclick = function () {
            state.region = 'us-central1';
            syncControlsFromState();
            renderOverview();
            renderCockpit();
            renderTrainingCockpit();
            renderVisionCockpit();
          };
        }
      } else {
        mismatchBox.classList.add('hidden');
      }
    }

    // Render Multi-Platform Visual Comparison Bars
    var barsContainer = document.getElementById('ovPlatformBarsContainer');
    barsContainer.replaceChildren();
    var order = tierObj.isVisionCv ? ['tpuv6e', 'g4', 'l4', 'h100', 'tpu7x'] : ['b200', 'h200', 'h100', 'g4', 'tpu7x', 'tpuv6e'];
    var results = order.map(function (k) {
      return computePlatformSizing(HARDWARE_CATALOG[k], state, true);
    });
    var maxCost = 1;
    results.forEach(function (r) {
      if (r.monthlyCost > maxCost) maxCost = r.monthlyCost;
    });

    results.forEach(function (r) {
      var rZones = getRegionSkuZones(state.region, r.hw.id);
      var rAvail = rZones.length > 0;
      var row = createEl('div', 'p-3.5 rounded-lg bg-[#f8f9fa] border border-[#dadce0] space-y-1.5');
      if (r.hw.id === state.sku) {
        row.className = 'p-3.5 rounded-lg bg-[#e8f0fe] border border-[#1a73e8] space-y-1.5';
      }
      var top = createEl('div', 'flex flex-wrap items-center justify-between gap-2 text-xs');
      var left = createEl('div', 'flex flex-wrap items-center gap-2');
      left.appendChild(createEl('span', 'font-bold text-[#202124] text-sm', r.hw.shortName));
      left.appendChild(createEl('span', 'font-mono text-[#5f6368]', r.hw.machineType + ' • TP=' + r.minTp));
      var regBadgeText = state.region === 'global'
        ? '✓ Global'
        : (rAvail ? ('✓ ' + state.region + ' (' + rZones.join(',') + ')') : ('✗ Not in ' + state.region));
      left.appendChild(
        createEl(
          'span',
          rAvail
            ? 'px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-[#e6f4ea] text-[#137333] border border-[#ceead6]'
            : 'px-1.5 py-0.5 rounded text-[10px] font-mono bg-white text-[#c5221f] border border-[#fad2cf]',
          regBadgeText
        )
      );
      if (r.hw.pitchDecks && r.hw.pitchDecks.length > 0) {
        var deckLink = createEl('a', 'px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-white text-[#1a73e8] border border-[#dadce0] hover:bg-[#e8f0fe]', '📊 ' + r.hw.pitchDecks[0].label + ' ↗');
        deckLink.href = r.hw.pitchDecks[0].url;
        deckLink.target = '_blank';
        deckLink.rel = 'noopener noreferrer';
        left.appendChild(deckLink);
      }

      var right = createEl('div', 'font-mono flex items-center gap-3');
      right.appendChild(createEl('span', 'text-[#3c4043]', fmtInt(r.alignedDevices) + ' devs (' + r.nodesNeeded + ' nodes)'));
      right.appendChild(createEl('span', 'font-bold text-[#202124]', fmtMoneyK(r.monthlyCost) + '/mo'));
      right.appendChild(createEl('span', 'px-2 py-0.5 rounded bg-white border border-[#dadce0] font-bold text-[#1a73e8]', '$' + r.costPer1M.toFixed(2) + ' / 1M tok'));

      top.appendChild(left);
      top.appendChild(right);

      var barTrack = createEl('div', 'w-full h-2 bg-white rounded-full overflow-hidden border border-[#dadce0]');
      var barFill = createEl('div', (r.hw.id === 'tpu7x' || r.hw.id === 'tpuv6e') ? 'h-full bg-[#188038]' : 'h-full bg-[#1a73e8]');
      var pct = Math.max(8, Math.round((r.monthlyCost / maxCost) * 100));
      barFill.style.width = pct + '%';
      barTrack.appendChild(barFill);

      row.appendChild(top);
      row.appendChild(barTrack);
      barsContainer.appendChild(row);
    });
  }

  // Multi-Factor Scoring & Decision Engine for View 2: GPU Recommender
  function evaluateGpuRecommendation(opts) {
    var o = opts || state;
    var prio = o.recPriority || 'cost';
    var scale = o.recModelScale || '32b-120b';
    var longCtx = !!o.recLongCtx;
    var wk = o.recWorkload || 'inference_online';
    var reg = o.recRegion || 'global';
    var rt = o.recRuntime || 'vllm';
    // v1.5.0: optional specific open-weight model. It always uses the 200B+ tier, replaces that tier's
    // generic reason texts with memory-fit math for the model, and penalises every extra node a replica needs.
    var recModel = (o.recModelKey && OPEN_WEIGHT_MODELS[o.recModelKey]) || null;
    var modelFit = null;
    if (recModel) {
      scale = '>200b';
    }

    var scores = { b200: 50, h200: 50, h100: 50, g4: 50, l4: 35 };
    var reasons = { b200: [], h200: [], h100: [], g4: [], l4: [] };

    // 1. Model Scale baseline fit & HBM capacity
    if (scale === '<14b') {
      scores.l4 += 26;
      scores.g4 += 24;
      scores.h100 += 18;
      scores.h200 += 8;
      scores.b200 += 4;
      reasons.l4.push('Right-Sized 24 GB VRAM for <14B Models: Holds 8B FP8 weights (~8 GB) plus 14 GB KV cache on a single GPU (TP=1) with zero multi-GPU communication overhead.');
      reasons.g4.push('High-Concurrency <14B Density: 96 GB GDDR7 per GPU holds 8B weights plus >80 GB KV cache for 4x higher batch concurrency than L4.');
      reasons.h100.push('Sub-5ms Decode Latency on <14B: 3.35 TB/s HBM3 bandwidth delivers 11x faster memory-bound token generation than L4.');
    } else if (scale === '14b-32b') {
      scores.g4 += 26;
      scores.h100 += 22;
      scores.h200 += 22;
      scores.b200 += 16;
      scores.l4 -= 15;
      reasons.g4.push('Single-GPU 32B Fit (96 GB GDDR7): Fits 27B–32B models in FP8 or BF16 on TP=1 with 32–64 GB free VRAM for KV cache at $1.33/GPU-hr.');
      reasons.h200.push('141 GB HBM3e for 32B Serving: Runs 27B–32B models on TP=1 with >105 GB KV cache capacity and 4.8 TB/s bandwidth.');
      reasons.h100.push('80 GB HBM3 Sweet Spot for 14B–32B: Runs 27B–32B FP8 on TP=1 with 3.35 TB/s HBM3 bandwidth and broad regional availability.');
      reasons.b200.push('Maximum 32B Throughput Density: 4,500 TFLOPs FP8 and 8.0 TB/s HBM3e maximize tokens/sec per node for high-QPS 32B deployments.');
    } else if (scale === '32b-120b') {
      scores.b200 += 22;
      scores.h200 += 22;
      scores.g4 += 20;
      scores.h100 += 18;
      scores.l4 -= 45;
      reasons.g4.push('96 GB GDDR7 Fits 70B FP8 on TP=1 or TP=2: Unlike 80 GB GPUs that force TP>=2 on 70B FP8 (~70 GB weights), G4 holds 70B FP8 on 1 GPU (or 192 GB on TP=2) at $1.33/GPU-hr.');
      reasons.b200.push('180 GB HBM3e / GPU (1,440 GB/Node): Serves 70B–120B models at TP=1 or TP=2 with 110–290 GB free HBM3e for massive concurrent KV caches.');
      reasons.h200.push('141 GB HBM3e / GPU (1,128 GB/Node): Fits 70B FP8 on TP=1 (71 GB free KV cache) or 70B BF16 on TP=2 with 4.8 TB/s HBM3e bandwidth.');
      reasons.h100.push('640 GB HBM3 / Node (TP=2 or TP=4): Serves 70B FP8 across 4 replicas per 8-GPU node (160 GB/replica) over 900 GB/s NVLink.');
    } else {
      // >200b Frontier & MoE
      scores.b200 += 30;
      scores.h200 += 28;
      scores.h100 += 12;
      scores.g4 -= 30;
      scores.l4 -= 60;
      if (recModel) {
        modelFit = applyModelFitToScores(recModel, scores, reasons);
      } else {
        reasons.b200.push('Single-Node Frontier MoE Fit (1,440 GB HBM3e): Holds 397B–671B FP8 weights plus large KV cache inside a single 8-GPU NVLink 5 domain (1,800 GB/s).');
        reasons.h200.push('Cost-Efficient Frontier HBM3e Pool (1,128 GB/Node): Fits 397B–671B FP8 weights across 1–2 nodes over 3.2 Tbps RoCEv2 at 32% lower hourly node cost than B200.');
        reasons.h100.push('Multi-Node GPUDirect-TCPXO Scaling: Pairs 2x a3-megagpu-8g nodes (1,280 GB HBM3) when immediate regional deployment is required.');
      }
    }

    // 2. Optimization Priority (Primary differentiator — guarantees distinct winner per priority)
    if (prio === 'cost') {
      if (scale === '<14b') {
        if (!longCtx && wk !== 'pretrain') {
          scores.l4 += 32;
          scores.g4 += 18;
          reasons.l4.unshift('Optimization Priority — Lowest Cost Winner ($0.56/GPU-hr): G2 (L4) delivers the lowest entry cost and best $/1M token economics for <14B models at standard context lengths.');
        } else {
          scores.g4 += 32;
          scores.h100 += 15;
          reasons.g4.unshift('Optimization Priority — Long-Context Cost Winner ($1.33/GPU-hr): 96 GB GDDR7 holds 128K+ KV caches that overflow 24 GB L4 at a fraction of H100/B200 cost.');
        }
      } else if (scale === '14b-32b') {
        if (wk !== 'pretrain') {
          scores.g4 += 32;
          scores.l4 += 10;
          scores.h200 += 12;
          reasons.g4.unshift('Optimization Priority — Lowest Cost Winner ($1.33/GPU-hr 3Y CUD): Delivers the lowest $/GB of VRAM and best tokens-per-dollar for 14B–32B models on Google Cloud.');
        } else {
          scores.h100 += 28;
          scores.h200 += 24;
          reasons.h100.unshift('Optimization Priority — Training Cost Efficiency: Provides NVLink + GPUDirect multi-node scaling at a lower per-hour rate than B200.');
        }
      } else if (scale === '32b-120b') {
        if ((wk === 'inference_online' || wk === 'inference_batch') && !longCtx) {
          scores.g4 += 32;
          scores.h200 += 16;
          scores.b200 += 10;
          reasons.g4.unshift('Optimization Priority — Lowest Unit Cost (~$0.52 / 1M tok): At $1.33/GPU-hr (3Y CUD), G4 96GB cuts $/1M token serving cost by >50% compared to H100/B200 for 70B FP8 workloads.');
        } else {
          scores.h200 += 30;
          scores.b200 += 18;
          reasons.h200.unshift('Optimization Priority — High-HBM Cost Leader ($5.77/GPU-hr): A3 Ultra (H200) provides 141 GB HBM3e/GPU (1,128 GB/node) at a 32% lower hourly rate than A4 (B200).');
        }
      } else {
        // >200b + cost
        scores.h200 += 32;
        scores.b200 += 18;
        if (!recModel) reasons.h200.unshift('Optimization Priority — Frontier Model TCO Winner ($5.77/GPU-hr): 1,128 GB HBM3e per node serves 200B–671B models at 32% lower per-node cost than B200.');
      }
    } else if (prio === 'latency') {
      if (scale === '<14b') {
        if (!longCtx) {
          scores.h100 += 34;
          scores.g4 += 16;
          scores.l4 -= 15;
          reasons.h100.unshift('Optimization Priority — Strict Low-Latency Winner: 3.35 TB/s HBM3 and 1,979 TFLOPs FP8 achieve <80ms TTFT and <5ms TPOT on <14B models without over-provisioning 180 GB GPUs.');
        } else {
          scores.h200 += 34;
          scores.b200 += 28;
          reasons.h200.unshift('Optimization Priority — Long-Context Low-Latency Winner: 141 GB HBM3e and 4.8 TB/s bandwidth keep 128K prompts and KV caches in fast HBM3e.');
        }
      } else if (scale === '14b-32b') {
        if (!longCtx) {
          scores.h200 += 32;
          scores.b200 += 24;
          scores.g4 -= 10;
          reasons.h200.unshift('Optimization Priority — Single-GPU HBM3e Latency Winner: 4.8 TB/s HBM3e runs 27B–32B models on TP=1 with <8ms TPOT and zero cross-GPU all-reduce latency.');
        } else {
          scores.b200 += 34;
          scores.h200 += 24;
          reasons.b200.unshift('Optimization Priority — 128K+ TTFT & TPOT Winner: 4,500 TFLOPs FP8 cuts 128K prefill TTFT in half while 8.0 TB/s HBM3e sustains ultra-fast decode.');
        }
      } else {
        // 32b-120b and >200b + latency
        scores.b200 += 35;
        scores.h200 += 20;
        scores.g4 -= 12;
        if (!recModel) reasons.b200.unshift('Optimization Priority — Strict Low-Latency Winner (8.0 TB/s HBM3e): Decode TPOT is memory-bandwidth bound; B200 delivers 2.4x faster token generation than H100 and 2.3x faster prefill TTFT (4,500 TF FP8).');
      }
    } else if (prio === 'throughput') {
      if (scale === '<14b') {
        scores.g4 += 32;
        scores.h100 += 20;
        scores.l4 -= 8;
        reasons.g4.unshift('Optimization Priority — High-Batch Throughput Winner: 96 GB GDDR7 (4x L4) + 1,250 TFLOPs FP8 (5.1x L4) maximizes concurrent batch streams per dollar on <14B models.');
      } else if (scale === '14b-32b') {
        scores.b200 += 32;
        scores.h200 += 24;
        reasons.b200.unshift('Optimization Priority — Maximum Compute & Bandwidth Density: 4,500 TFLOPs FP8 and 8.0 TB/s HBM3e per GPU deliver the highest aggregate tokens/sec per 8-GPU node.');
      } else if (scale === '32b-120b') {
        if (wk === 'pretrain') {
          scores.b200 += 34;
          scores.h200 += 22;
          reasons.b200.unshift('Optimization Priority — Maximum Training Throughput: 2,250 TF BF16 / 4,500 TF FP8 per GPU cuts 70B training time by >2.2x vs Hopper.');
        } else {
          scores.h200 += 33;
          scores.b200 += 25;
          reasons.h200.unshift('Optimization Priority — High-Concurrency HBM3e Throughput Winner: 141 GB HBM3e/GPU (1,128 GB/node) at 4.8 TB/s maximizes continuous batch size (71–212 GB KV cache/replica) with superior throughput-per-dollar.');
        }
      } else {
        // >200b + throughput
        scores.b200 += 35;
        scores.h200 += 22;
        if (!recModel) reasons.b200.unshift('Optimization Priority — Frontier Throughput Flagship: 36 PFLOPs FP8 and 1,440 GB HBM3e per node deliver 2.3x prefill and 1.7x decode throughput over H200.');
      }
    } else if (prio === 'availability') {
      if (scale === '<14b') {
        scores.l4 += 35;
        scores.g4 += 22;
        reasons.l4.unshift('Optimization Priority — Immediate Global Availability Winner: G2 (L4) has the deepest on-demand and CUD stock across virtually every Google Cloud region worldwide.');
      } else if (scale === '14b-32b' || scale === '32b-120b') {
        if (reg === 'apac_flex' && wk !== 'pretrain') {
          scores.g4 += 34;
          scores.h100 += 26;
          reasons.g4.unshift('Optimization Priority — Immediate APAC Regional Stock: G4 (RTX PRO 6000 96GB) offers immediate multi-zone capacity in APAC hubs without frontier HBM allocation lead times.');
        } else {
          scores.h100 += 35;
          scores.g4 += 22;
          scores.h200 += 12;
          reasons.h100.unshift('Optimization Priority — Broadest Multi-Region HBM Stock: A3 Mega (H100 80GB) is Google Cloud\'s most widely deployed 8-GPU HBM platform across US, EU, and APAC for immediate production launch.');
        }
      } else {
        // >200b + availability
        scores.h100 += 36;
        scores.h200 += 24;
        scores.b200 += 14;
        if (!recModel) reasons.h100.unshift('Optimization Priority — Immediate Multi-Node Availability: 2x a3-megagpu-8g nodes (1,280 GB HBM3 over 1.6 Tbps GPUDirect-TCPXO) allow immediate >200B deployment without waiting for A4/A3-Ultra reservations.');
      }
    }

    // 3. Long-Context Tiebreaker (>= 128K tokens)
    if (longCtx) {
      scores.b200 += 14;
      scores.h200 += 16;
      scores.g4 += 4;
      scores.h100 -= 12;
      scores.l4 -= 35;
      reasons.b200.push('Long-Context Tiebreaker (128K+ tok): 180 GB HBM3e per GPU holds massive 128K+ KV caches alongside model weights without context-parallel network bottlenecks.');
      reasons.h200.push('Long-Context Tiebreaker (128K+ tok): 141 GB HBM3e per GPU (1.76x H100) prevents KV cache eviction on 128K-token RAG and agentic prompts.');
    }

    // 4. Workload Nature Modifiers
    if (wk === 'inference_batch') {
      scores.g4 += 10;
      scores.h200 += 6;
      reasons.g4.push('Offline Batch Throughput Leader: High VRAM-per-dollar ($1.33/GPU-hr for 96 GB) maximizes overnight extraction and batch token volume per dollar.');
    } else if (wk === 'posttrain') {
      scores.h200 += 10;
      scores.b200 += 10;
      scores.h100 += 6;
      scores.g4 -= 12;
      scores.l4 -= 25;
      reasons.h200.push('SFT & RLHF Post-Training Fit: 1,128 GB HBM3e/node holds full 70B BF16 weights + gradients + optimizer states on a single 8-GPU node.');
      reasons.b200.push('Accelerated Post-Training & GRPO RL: High FP8 rollout throughput + 2,250 TF BF16 gradient updates on NVLink 5.');
    } else if (wk === 'pretrain') {
      scores.b200 += 16;
      scores.h200 += 12;
      scores.h100 += 10;
      scores.g4 -= 45;
      scores.l4 -= 60;
      reasons.b200.push('Foundation Pre-Training Fabric: 3.2 Tbps RoCEv2 NICs + 1,800 GB/s NVLink 5 scale linearly across multi-node 3D-parallel training clusters.');
      reasons.h200.push('3.2 Tbps RoCEv2 RDMA Fabric: Matches A4 inter-node network bandwidth for large-scale FSDP and Megatron-LM pre-training.');
    } else if (wk === 'cv_batch') {
      scores.g4 += 38;
      scores.l4 += 32;
      scores.h100 += 4;
      scores.h200 -= 26;
      scores.b200 -= 34;
      reasons.g4.unshift('1-GPU Granularity for Custom-CUDA CV (g4-standard): Supports 1, 2, 4, or 8 GPUs/VM (96 GB GDDR7 @ $1.33/hr 3Y CUD) — replacement for single-GPU A10, L40S, and A100 K8s pods running MMDetection/MMCV or LiDAR ops without 8-GPU node waste. Model code is unchanged, but the runtime image must be rebuilt for G4 (prebuilt CUDA 12.9 torchvision ops fail on it).');
      reasons.l4.unshift('Ultra-Low-Cost Single-GPU Vision Tier ($0.36/hr 3Y CUD): Ideal 24 GB single-GPU replacement for T4 / A10 lightweight classifiers, OCR, and video decode microservices.');
      reasons.h100.unshift('Detector Retraining Tier: Best reserved for periodic heavy object-detector retraining (e.g. 4–8 GPUs) rather than fragmented 1-GPU inference deployments.');
    }

    // 5. Regional Availability Enforcement & Runtime Modifiers
    var regInfo = getRegionInfo(reg);
    var gpuCandOrder = ['b200', 'h200', 'h100', 'g4', 'l4'];
    var availInReg = [];
    if (reg !== 'global') {
      gpuCandOrder.forEach(function (k) {
        var z = getRegionSkuZones(reg, k);
        if (z.length > 0) availInReg.push(k);
      });
      if (availInReg.length > 0) {
        gpuCandOrder.forEach(function (k) {
          var z = getRegionSkuZones(reg, k);
          if (z.length > 0) {
            scores[k] += 24;
            reasons[k].unshift(
              'Verified Live in ' + reg + ' (zone' + (z.length > 1 ? 's ' : ' ') + z.join(', ') + '): Confirmed active GCE accelerator zones in ' + regInfo.label + '.'
            );
          } else {
            scores[k] -= 65;
            reasons[k].unshift(
              'NOT Deployed in ' + reg + ': ' + HARDWARE_CATALOG[k].shortName + ' has 0 zones in ' + reg + '; requires cross-region routing.'
            );
          }
        });
      }
    }

    if (rt === 'trtllm') {
      scores.b200 += 5;
      scores.g4 += 4;
      reasons.b200.push('TensorRT-LLM / NVIDIA Dynamo Optimized: Native Blackwell FP8/FP4 micro-tensor scaling kernels.');
    } else if (rt === 'sglang') {
      scores.h200 += 5;
      scores.b200 += 4;
      reasons.h200.push('SGLang RadixAttention KV Reuse: 141 GB HBM3e holds deep prefix trees in GPU memory for multi-turn agentic workflows.');
    }

    // Clamp scores to [15, 99] and sort descending
    var candidates = ['b200', 'h200', 'h100', 'g4', 'l4'];
    candidates.forEach(function (k) {
      scores[k] = Math.min(99, Math.max(15, Math.round(scores[k])));
    });
    candidates.sort(function (a, b) {
      return scores[b] - scores[a];
    });

    if (recModel && modelFit) {
      reasons[candidates[0]].unshift(describeModelWinner(prio, candidates[0], recModel, modelFit, scores[candidates[0]]));
    }

    return {
      primaryKey: candidates[0],
      altKey: candidates[1],
      recModel: recModel,
      modelFit: modelFit,
      ranked: candidates.map(function (k) {
        return { key: k, score: scores[k], hw: HARDWARE_CATALOG[k] };
      }),
      reasons: reasons,
      regInfo: regInfo,
      availInReg: availInReg
    };
  }

  // Render View 2: GPU Recommender
  function renderRecommender() {
    var recResult = evaluateGpuRecommendation();
    var primaryKey = recResult.primaryKey;
    var altKey = recResult.altKey;
    var pHw = HARDWARE_CATALOG[primaryKey];
    var aHw = HARDWARE_CATALOG[altKey];
    var regInfo = recResult.regInfo || getRegionInfo(state.recRegion);

    // Update Region Verification Badge & Hint in Question 2
    var regBadge = document.getElementById('recRegionVerifyBadge');
    var regHint = document.getElementById('recRegionGpuListHint');
    if (regBadge) {
      var tpuInReg = [];
      if (state.recRegion !== 'global') {
        if (getRegionSkuZones(state.recRegion, 'tpu7x').length > 0) tpuInReg.push('TPU7x');
        if (getRegionSkuZones(state.recRegion, 'tpuv6e').length > 0) tpuInReg.push('TPU v6e');
      }
      var gpuCount = (recResult.availInReg && recResult.availInReg.length) || 0;
      if (state.recRegion === 'global') {
        regBadge.textContent = 'All 7 SKUs Enabled';
        regBadge.className = 'px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#e6f4ea] text-[#137333] border border-[#ceead6]';
      } else if (gpuCount > 0 || tpuInReg.length > 0) {
        var parts = [];
        if (gpuCount > 0) parts.push(gpuCount + ' GPU');
        if (tpuInReg.length > 0) parts.push(tpuInReg.join(' + '));
        regBadge.textContent = parts.join(' + ') + ' Verified in ' + state.recRegion;
        regBadge.className = 'px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#e8f0fe] text-[#174ea6] border border-[#d2e3fc]';
      } else {
        regBadge.textContent = '0 Catalog SKUs in ' + state.recRegion;
        regBadge.className = 'px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#fce8e6] text-[#c5221f] border border-[#fad2cf]';
      }
    }
    if (regHint) {
      regHint.textContent = regInfo.advisory;
    }

    // Build a dynamic sizing scenario matching the user's Recommender selections
    var scaleProfile = {
      '<14b': { label: '8B Dense FP8', arch: 'dense', totalParamsB: 8, activeParamsB: 8, tpmMillions: 3.0, trTokensT: 0.5, trNodes: 4 },
      '14b-32b': { label: '27B Dense FP8', arch: 'dense', totalParamsB: 27, activeParamsB: 27, tpmMillions: 4.5, trTokensT: 1.0, trNodes: 8 },
      '32b-120b': { label: '70B Dense FP8', arch: 'dense', totalParamsB: 70, activeParamsB: 70, tpmMillions: 6.0, trTokensT: 2.0, trNodes: 32 },
      '>200b': { label: '397B MoE (17B active) FP8', arch: 'moe', totalParamsB: 397, activeParamsB: 17, tpmMillions: 7.2, trTokensT: 5.0, trNodes: 64 }
    }[state.recModelScale] || { label: '70B Dense FP8', arch: 'dense', totalParamsB: 70, activeParamsB: 70, tpmMillions: 6.0, trTokensT: 2.0, trNodes: 32 };

    // v1.5.0: a specific open-weight model replaces the generic 397B reference profile. The workload inputs
    // (tok/min, training tokens, nodes) stay those of the 200B+ tier.
    var recModel = recResult.recModel || null;
    if (recModel) {
      scaleProfile = {
        label: recModel.name + ' (' + fmtInt(recModel.memParamsB) + 'B, ' + recModel.activeParamsB + 'B active) ' + precisionLabel(recModel.servingBytesPerParam),
        arch: 'moe',
        totalParamsB: recModel.memParamsB,
        activeParamsB: recModel.activeParamsB,
        tpmMillions: scaleProfile.tpmMillions,
        trTokensT: scaleProfile.trTokensT,
        trNodes: scaleProfile.trNodes,
        precisionBytes: recModel.servingBytesPerParam,
        memAware: true,
        modelKey: recModel.key
      };
    }

    var prioLabels = {
      cost: 'Lowest Cost ($/1M tok)',
      latency: 'Strict Low Latency',
      throughput: 'Max Throughput & HBM',
      availability: 'Immediate Regional Stock'
    };
    var wkLabels = {
      inference_online: 'Real-Time Serving',
      inference_batch: 'Offline Batch',
      posttrain: 'Fine-Tuning (SFT/RL)',
      pretrain: 'Pre-Training',
      cv_batch: 'Vision / Batch CV'
    };

    var criteriaBadge = document.getElementById('recActiveCriteriaBadge');
    if (criteriaBadge) {
      criteriaBadge.textContent =
        (prioLabels[state.recPriority] || 'Cost') +
        ' • ' +
        scaleProfile.label +
        (state.recLongCtx ? ' • 128K Ctx' : ' • 8K Ctx') +
        ' • ' +
        (wkLabels[state.recWorkload] || 'Serving') +
        (state.recRegion !== 'global' ? ' • ' + state.recRegion : '');
    }

    var pZones = getRegionSkuZones(state.recRegion, primaryKey);
    var pZoneLabel = state.recRegion === 'global'
      ? 'Global'
      : (pZones.length > 0 ? (state.recRegion + '-' + pZones.join(', -')) : ('Not in ' + state.recRegion));

    document.getElementById('recPrimaryTitle').textContent = pHw.name;
    document.getElementById('recPrimaryAvailTag').textContent =
      pHw.memPerDeviceGB + ' GB / GPU • ' + pHw.bwTBps.toFixed(2) + ' TB/s • ' + pZoneLabel + ' • Match: ' + recResult.ranked[0].score + '/100';
    document.getElementById('recPrimaryPlainWords').textContent = 'In plain words: ' + pHw.plainWords;

    // Compute dynamic 3-KPI Reference Sizing for the selected scale + workload
    var kpi1Lbl = document.getElementById('recKpi1Label');
    var kpi2Lbl = document.getElementById('recKpi2Label');
    var kpi3Lbl = document.getElementById('recKpi3Label');
    var srcText = document.getElementById('recSizingSourceText');
    var unitSub = document.getElementById('recPrimaryUnitSub');

    if (state.recWorkload === 'cv_batch') {
      var recCv = computeVisionSizing({ cudaSku: primaryKey === 'l4' ? 'l4' : 'g4', portableSku: 'tpuv6e' });
      if (srcText) {
        srcText.textContent = 'Batch CV Hybrid Fleet • ' + recCv.dailyM.toFixed(1) + 'M new/day + ' + recCv.rerunM.toFixed(0) + 'M/mo re-runs (' + recCv.monthlyImagesMillions.toFixed(0) + 'M images/mo)';
      }
      if (kpi1Lbl) kpi1Lbl.textContent = 'Hybrid CV Serving Pool';
      document.getElementById('recPrimaryPool').textContent =
        recCv.pAligned + '× TPU v6e + ' + recCv.cAligned + '× ' + recCv.cudaSku.toUpperCase();
      document.getElementById('recPrimaryPoolSub').textContent =
        '1-Chip ct6e-standard-1t (PyTorch) + 1-GPU ' + recCv.cHw.shortName + ' (Custom CUDA)';

      if (kpi2Lbl) kpi2Lbl.textContent = 'Est. Monthly Spend';
      document.getElementById('recPrimaryMonthly').textContent = fmtMoneyK(recCv.totalMonthlyCost) + ' / mo';
      document.getElementById('recPrimaryMonthlySub').textContent =
        fmtMoneyK(recCv.infMonthlyCost) + ' inf + ' + fmtMoneyK(recCv.retrainMonthlyCost) + ' retrain (' + state.pricingBasis.toUpperCase() + ')';

      if (kpi3Lbl) kpi3Lbl.textContent = 'Cost per 1M Images';
      document.getElementById('recPrimaryUnit').textContent = '$' + recCv.infCostPer1MImg.toFixed(0) + ' / 1M img';
      if (unitSub) unitSub.textContent = 'Inference unit cost @ ' + recCv.dailyReadTB.toFixed(1) + ' TB/day read';
    } else if (state.recWorkload === 'pretrain' || state.recWorkload === 'posttrain') {
      var isPost = state.recWorkload === 'posttrain';
      var trainNodes = isPost ? Math.max(1, Math.round(scaleProfile.trNodes / 4)) : scaleProfile.trNodes;
      var trainGpus = trainNodes * pHw.devicesPerNode;
      var tokensT = isPost ? 0.15 : scaleProfile.trTokensT;
      var totalFlops = 6.0 * (scaleProfile.totalParamsB * 1e9) * (tokensT * 1e12);
      var mfu = 0.45;
      var sustainedFlops = trainGpus * (pHw.bf16Tflops * 1e12) * mfu;
      var hours = (totalFlops / sustainedFlops) / 3600.0;
      var days = hours / 24.0;
      var hrRate = pHw.pricing[state.pricingBasis] || pHw.pricing.cud3y;
      var campaignCost = hours * trainGpus * hrRate;

      if (srcText) {
        srcText.textContent =
          scaleProfile.totalParamsB + 'B ' + (isPost ? 'SFT / RL Post-Training (' + (tokensT * 1000) + 'B tok)' : 'Pre-Training (' + tokensT.toFixed(1) + 'T tok)');
      }
      if (kpi1Lbl) kpi1Lbl.textContent = isPost ? 'Fine-Tuning Cluster' : 'Pre-Training Cluster';
      document.getElementById('recPrimaryPool').textContent = fmtInt(trainGpus) + ' GPUs (' + trainNodes + ' Nodes)';
      document.getElementById('recPrimaryPoolSub').textContent = trainNodes + '× ' + pHw.machineType + ' @ 45% MFU';

      if (kpi2Lbl) kpi2Lbl.textContent = 'Est. Training Duration';
      document.getElementById('recPrimaryMonthly').textContent = days < 2 ? Math.max(1, Math.round(hours)) + ' Hours' : days.toFixed(1) + ' Days';
      document.getElementById('recPrimaryMonthlySub').textContent = fmtInt(trainGpus * days) + ' GPU-days total';

      if (kpi3Lbl) kpi3Lbl.textContent = 'Est. Campaign Cost';
      document.getElementById('recPrimaryUnit').textContent = fmtMoneyK(campaignCost);
      if (unitSub) unitSub.textContent = state.pricingBasis.toUpperCase() + ' ($' + hrRate.toFixed(2) + '/GPU-hr)';
    } else {
      var isBatch = state.recWorkload === 'inference_batch';
      var recSimState = {
        sku: primaryKey,
        arch: scaleProfile.arch,
        totalParamsB: scaleProfile.totalParamsB,
        activeParamsB: scaleProfile.activeParamsB,
        precisionBytes: scaleProfile.precisionBytes || 1,
        memAware: !!scaleProfile.memAware,
        tpmMillions: scaleProfile.tpmMillions,
        targetTokSec: Math.round((scaleProfile.tpmMillions * 1e6) / 60.0),
        ctxLen: state.recLongCtx ? 32768 : 2048,
        outLen: state.recLongCtx ? 1024 : 512,
        sizingMethod: 'roofline',
        empiricalTps: 3000,
        utilPct: isBatch ? 92 : 80,
        batchSize: isBatch ? 160 : (state.recPriority === 'latency' ? 48 : 96),
        mfuPct: 50,
        mbuPct: state.recPriority === 'latency' ? 55 : 65,
        pricingBasis: state.pricingBasis,
        customRate: pHw.pricing[state.pricingBasis] || pHw.pricing.cud3y
      };
      var sized = computePlatformSizing(pHw, recSimState, true);

      if (srcText) {
        srcText.textContent =
          scaleProfile.label +
          (state.recLongCtx ? ' (128K Long-Ctx)' : '') +
          ' • ' +
          scaleProfile.tpmMillions.toFixed(1) +
          'M tok/min (' +
          fmtInt(recSimState.targetTokSec) +
          ' tok/s)';
      }
      if (kpi1Lbl) kpi1Lbl.textContent = 'Recommended Pool';
      document.getElementById('recPrimaryPool').textContent =
        fmtInt(sized.alignedDevices) + ' GPUs (' + sized.nodesNeeded + ' Nodes)';
      document.getElementById('recPrimaryPoolSub').textContent =
        'Min TP=' + sized.minTp + ' • ' + fmtInt(sized.effTpsPerDevice) + ' eff. tok/s/GPU';

      if (kpi2Lbl) kpi2Lbl.textContent = 'Est. Monthly Spend';
      document.getElementById('recPrimaryMonthly').textContent = fmtMoneyK(sized.monthlyCost) + ' / mo';
      document.getElementById('recPrimaryMonthlySub').textContent =
        state.pricingBasis.toUpperCase() + ' ($' + sized.hourlyRate.toFixed(2) + '/GPU-hr)';

      if (kpi3Lbl) kpi3Lbl.textContent = 'Cost per 1M Tokens';
      document.getElementById('recPrimaryUnit').textContent = '$' + sized.costPer1M.toFixed(2) + ' / 1M';
      if (unitSub) unitSub.textContent = 'At ' + (sized.monthlyTokens / 1e9).toFixed(1) + 'B tokens/month';
    }

    // Render Live Multi-Candidate Match Scoreboard
    var sbBox = document.getElementById('recScoreboardBox');
    if (sbBox) {
      sbBox.replaceChildren();
      recResult.ranked.slice(0, 4).forEach(function (item, idx) {
        var row = createEl('div', 'flex items-center gap-2.5 text-xs');
        var rankBadge = createEl(
          'span',
          idx === 0
            ? 'w-16 shrink-0 font-bold text-[#1a73e8] font-mono'
            : 'w-16 shrink-0 font-medium text-[#5f6368] font-mono',
          '#' + (idx + 1) + ' ' + item.hw.id.toUpperCase()
        );
        var track = createEl('div', 'flex-1 h-2 bg-white rounded-full overflow-hidden border border-[#dadce0]');
        var fill = createEl('div', idx === 0 ? 'h-full bg-[#1a73e8]' : idx === 1 ? 'h-full bg-[#188038]' : 'h-full bg-[#5f6368]/60');
        fill.style.width = item.score + '%';
        track.appendChild(fill);
        var scoreLbl = createEl(
          'span',
          idx === 0 ? 'w-28 text-right font-mono font-bold text-[#202124]' : 'w-28 text-right font-mono text-[#5f6368]',
          item.score + ' pts ($' + item.hw.pricing.cud3y.toFixed(2) + '/h)'
        );
        row.appendChild(rankBadge);
        row.appendChild(track);
        row.appendChild(scoreLbl);
        sbBox.appendChild(row);
      });
    }

    // Model-specific memory fit and evidence (hidden unless a model is selected)
    renderRecModelPanel(recResult, primaryKey);

    // Populate Specs Grid
    var specsBox = document.getElementById('recPrimarySpecs');
    specsBox.replaceChildren();
    var specItems = [
      ['Machine Series', pHw.machineType],
      ['Memory / GPU', pHw.memPerDeviceGB + ' GB'],
      ['Memory / Node', fmtInt(pHw.memPerNodeGB) + ' GB (8 GPUs)'],
      ['HBM Bandwidth', pHw.bwTBps.toFixed(2) + ' TB/s / GPU'],
      ['FP8 Compute', fmtInt(pHw.fp8Tflops) + ' TFLOPs / GPU'],
      ['Interconnect', pHw.fabric]
    ];
    specItems.forEach(function (pair) {
      var d = createEl('div', 'p-2 rounded bg-[#f8f9fa] border border-[#dadce0]');
      d.appendChild(createEl('div', 'text-[11px] text-[#5f6368] font-sans', pair[0]));
      d.appendChild(createEl('div', 'font-bold text-[#202124] mt-0.5', pair[1]));
      specsBox.appendChild(d);
    });

    // Populate Official Pitch Decks Box in Recommender Primary Card
    var decksBox = document.getElementById('recPrimaryDecksBox');
    if (decksBox) {
      decksBox.replaceChildren();
      var deckList = (pHw.pitchDecks || []).concat([
        { label: 'go/ai-infra-pitch', title: 'AI Infra Portfolio Deck', url: 'https://goto.google.com/ai-infra-pitch' },
        { label: 'go/which-gpu', title: 'GPU Selection Guide', url: 'https://goto.google.com/which-gpu' }
      ]);
      deckList.forEach(function (dk) {
        var a = createEl(
          'a',
          'px-2.5 py-1 rounded-md bg-white border border-[#1a73e8]/40 text-xs font-mono font-bold text-[#1a73e8] hover:bg-[#1a73e8] hover:text-white transition shadow-2xs',
          '📊 ' + dk.label + ' (' + dk.title + ') ↗'
        );
        a.href = dk.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        decksBox.appendChild(a);
      });
    }

    // Populate Dynamic Context-Specific Rationales
    var ratList = document.getElementById('recPrimaryRationales');
    ratList.replaceChildren();
    var dynamicReasons = (recResult.reasons[primaryKey] || []).concat(pHw.rationales).slice(0, 4);
    dynamicReasons.forEach(function (text) {
      var li = createEl('li', 'flex items-start gap-2 bg-[#f8f9fa] p-3 rounded-lg border border-[#dadce0]');
      li.appendChild(createEl('span', 'text-[#188038] font-bold', '✓'));
      li.appendChild(createEl('span', '', text));
      ratList.appendChild(li);
    });

    // Alternative Card
    var altReason = (recResult.reasons[altKey] && recResult.reasons[altKey][0]) || aHw.plainWords;
    document.getElementById('recAltTitle').textContent = aHw.name + ' (Score: ' + recResult.ranked[1].score + '/100)';
    document.getElementById('recAltDesc').textContent =
      'Runner-up choice (' +
      aHw.memPerDeviceGB +
      ' GB/GPU, ' +
      aHw.bwTBps.toFixed(2) +
      ' TB/s, $' +
      aHw.pricing.cud3y.toFixed(2) +
      '/GPU-hr 3Y CUD): ' +
      altReason;

    // Dynamic TPU Parity Card (TPU v6e for Vision/CV & <32B, TPU7x for >=32B LLM)
    var tpuBadgeEl = document.getElementById('recTpuBadge');
    var tpuTitleEl = document.getElementById('recTpuTitle');
    var tpuDescEl = document.getElementById('recTpuDesc');
    if (tpuBadgeEl && tpuTitleEl && tpuDescEl) {
      if (state.recWorkload === 'cv_batch' || state.recModelScale === '<14b') {
        tpuBadgeEl.textContent = 'Cloud TPU v6e (Trillium) Vision & PyTorch Option';
        tpuTitleEl.textContent = 'Cloud TPU v6e (ct6e-standard-1t • 1 Chip = 1 Device, 32 GB HBM)';
        tpuDescEl.textContent =
          'Standard PyTorch CV win: 1 TPU v6e chip = 1 TensorCore = 1 device (918 TF BF16, $1.22/hr 3Y CUD). Verified torch.compile(dynamic=False) benchmarks deliver ~195 img/s on SigLIP2-Giant 384px (FP32 locked for retrieval recall) and ~2,080 img/s on ConvNeXt/EfficientNet 224px (BF16).';
      } else {
        tpuBadgeEl.textContent = 'Cloud TPU7x Device-Parity Option';
        tpuTitleEl.textContent = 'Cloud TPU7x (96 GB HBM3e / Device • 2 Devices / Chip)';
        tpuDescEl.textContent =
          'Device-for-device parity: Each TPU7x chip has 2 dies (2 devices), each with 1 TensorCore + 96 GB HBM3e (7.37 TB/s BW, 2,307 TF FP8 / 1,153.5 TF BF16 per device). A 4-chip TPU7x VM = 8 devices (768 GB HBM), matching an 8-GPU VM 1:1 by device count.';
      }
    }

    // Save current recommendation for "Load into Engineering Cockpit"
    state.lastRecPrimaryKey = primaryKey;
    state.lastRecScaleProfile = scaleProfile;

    // Populate Cheat Card Matrix with Region Zones & Pitch Deck links
    var catBody = document.getElementById('recCatalogTableBody');
    catBody.replaceChildren();
    ['b200', 'h200', 'h100', 'g4', 'l4', 'tpu7x', 'tpuv6e'].forEach(function (k) {
      var h = HARDWARE_CATALOG[k];
      var zList = getRegionSkuZones(state.recRegion, k);
      var isAv = zList.length > 0;
      var tr = createEl('tr', k === primaryKey ? 'bg-[#e8f0fe]' : '');
      var tdName = createEl('td', 'py-2 pr-2 font-sans font-bold text-[#202124]');
      tdName.textContent = h.shortName + ' (' + h.machineType + ')';
      tr.appendChild(tdName);
      tr.appendChild(createEl('td', 'py-2 px-2 text-right', h.memPerDeviceGB + ' GB'));
      tr.appendChild(createEl('td', 'py-2 px-2 text-right', fmtInt(h.memPerNodeGB) + ' GB'));
      tr.appendChild(createEl('td', 'py-2 px-2 text-right', h.bwTBps.toFixed(2) + ' TB/s'));
      tr.appendChild(createEl('td', 'py-2 px-2 text-right', fmtInt(h.fp8Tflops) + ' TF'));
      tr.appendChild(createEl('td', 'py-2 px-2 text-right font-bold text-[#1a73e8]', '$' + h.pricing.cud3y.toFixed(2)));

      var tdZone = createEl(
        'td',
        'py-2 px-2 text-right font-mono ' + (isAv ? 'text-[#137333] font-bold' : 'text-[#c5221f]'),
        state.recRegion === 'global' ? 'Global' : (isAv ? ('✓ ' + zList.join(',')) : '✗ None')
      );
      tr.appendChild(tdZone);

      var tdDeck = createEl('td', 'py-2 pl-2 text-right');
      if (h.pitchDecks && h.pitchDecks.length > 0) {
        var dLink = createEl('a', 'text-[#1a73e8] font-bold hover:underline', h.pitchDecks[0].label + ' ↗');
        dLink.href = h.pitchDecks[0].url;
        dLink.target = '_blank';
        dLink.rel = 'noopener noreferrer';
        tdDeck.appendChild(dLink);
      }
      tr.appendChild(tdDeck);
      catBody.appendChild(tr);
    });
  }

  // Render View 3: Engineering Cockpit (Inference & Training)
  function renderCockpit() {
    var primaryHw = HARDWARE_CATALOG[state.sku];
    var res = computePlatformSizing(primaryHw, state, false);

    // Update Region Status Badge & Pitch Deck Link in Card 1
    var infRegBadge = document.getElementById('infGpuRegionStatusBadge');
    var infDeckLink = document.getElementById('infGpuPitchDeckLink');
    var infZones = getRegionSkuZones(state.region, state.sku);
    if (infRegBadge) {
      if (state.region === 'global') {
        infRegBadge.textContent = '✓ Global (All Regions)';
        infRegBadge.className = 'px-2 py-0.5 rounded font-mono font-bold bg-[#e6f4ea] text-[#137333] border border-[#ceead6]';
      } else if (infZones.length > 0) {
        infRegBadge.textContent = '✓ Verified in ' + state.region + ' (zone' + (infZones.length > 1 ? 's ' : ' ') + infZones.join(', ') + ')';
        infRegBadge.className = 'px-2 py-0.5 rounded font-mono font-bold bg-[#e6f4ea] text-[#137333] border border-[#ceead6]';
      } else {
        var altSku = getBestAvailableSkuInRegion(state.region);
        var altText = altSku ? ('Available: ' + HARDWARE_CATALOG[altSku].shortName) : 'No LLM GPUs in region';
        infRegBadge.textContent = '⚠ Not in ' + state.region + ' (' + altText + ')';
        infRegBadge.className = 'px-2 py-0.5 rounded font-mono font-bold bg-[#fef7e0] text-[#b06000] border border-[#fde293]';
      }
    }
    if (infDeckLink && primaryHw.pitchDecks && primaryHw.pitchDecks.length > 0) {
      infDeckLink.textContent = '📊 ' + primaryHw.pitchDecks[0].label + ' ↗';
      infDeckLink.href = primaryHw.pitchDecks[0].url;
    }

    // Update QPS & Traffic Converter Summary
    var qpsInput = document.getElementById('inpPeakQps');
    if (qpsInput && document.activeElement !== qpsInput) {
      qpsInput.value = state.peakQps >= 100 ? Math.round(state.peakQps) : Number(state.peakQps.toFixed(2));
    }
    var qpsSum = document.getElementById('qpsConversionSummary');
    if (qpsSum) {
      var prefillTokSec = Math.round(state.peakQps * state.ctxLen);
      var decodeTokSec = Math.round(state.peakQps * state.outLen);
      var totalTokSec = prefillTokSec + decodeTokSec;
      if (state.qpsBasis === 'decode') {
        qpsSum.textContent =
          'Formula: ' + Number(state.peakQps.toFixed(2)) + ' QPS × ' + fmtInt(state.outLen) + ' output tok/req = ' +
          fmtInt(state.targetTokSec) + ' decode tok/s (' + state.tpmMillions.toFixed(2) + 'M tok/min) • ' +
          'Prefill ingress: ' + fmtInt(prefillTokSec) + ' input tok/s (@ ' + fmtInt(state.ctxLen) + ' ctx)';
      } else {
        qpsSum.textContent =
          'Formula: ' + Number(state.peakQps.toFixed(2)) + ' QPS × (' + fmtInt(state.ctxLen) + ' in + ' + fmtInt(state.outLen) + ' out = ' +
          fmtInt(state.ctxLen + state.outLen) + ' tok/req) = ' + fmtInt(totalTokSec) + ' total tok/s (' + state.tpmMillions.toFixed(2) + 'M tok/min)';
      }
    }

    // Update Input Labels
    document.getElementById('infTotalParamsDisplay').textContent = state.totalParamsB + ' Billion';
    document.getElementById('infActiveParamsDisplay').textContent = state.activeParamsB + ' Billion';
    document.getElementById('infSlaSummaryBadge').textContent =
      Number(state.peakQps.toFixed(1)) + ' QPS • ' + fmtInt(state.targetTokSec) + ' tok/s (' + state.tpmMillions.toFixed(1) + 'M/min)';
    document.getElementById('lblEmpiricalTps').textContent =
      state.empiricalLocked ? 'not measured' : fmtInt(state.empiricalTps) + ' tok/s/GPU';
    document.getElementById('lblUtilPct').textContent = state.utilPct + '%';
    document.getElementById('lblBatchSize').textContent = 'B = ' + state.batchSize;
    document.getElementById('infPrefillMfuDisplay').textContent = state.mfuPct + '%';
    document.getElementById('infDecodeMbuDisplay').textContent = state.mbuPct + '%';

    // Update 4 Top Inference KPIs
    document.getElementById('infKpiTotalGpus').textContent = fmtInt(res.alignedDevices) + ' GPUs';
    document.getElementById('infKpiTotalNodes').textContent = res.nodesNeeded + ' Nodes (8 GPUs/node)';
    document.getElementById('infKpiTotalCost').textContent = fmtMoneyK(res.monthlyCost) + ' / mo';

    document.getElementById('infKpiPrefillGpus').textContent = (res.prefillNodes * 8) + ' GPUs';
    document.getElementById('infKpiPrefillNodes').textContent = res.prefillNodes + ' Nodes • Compute Bound';
    document.getElementById('infKpiPrefillSub').textContent = 'Prompt: ' + fmtInt(state.ctxLen) + ' tok';

    document.getElementById('infKpiDecodeGpus').textContent = (res.decodeNodes * 8) + ' GPUs';
    document.getElementById('infKpiDecodeNodes').textContent = res.decodeNodes + ' Nodes • HBM BW Bound';
    document.getElementById('infKpiDecodeSub').textContent = fmtInt(res.effTpsPerDevice) + ' eff. tok/s/GPU';

    document.getElementById('infKpiUnitCost').textContent = '$' + res.costPer1M.toFixed(2);
    document.getElementById('infKpiThroughputRate').textContent = (res.monthlyTokens / 1e9).toFixed(1) + 'B tok/mo';

    // Update Disaggregated & Memory Bar
    document.getElementById('infReplicaTpBadge').textContent =
      'TP=' + res.minTp + ' • ' + fmtInt(res.replicaHbmTotal) + ' GB HBM / Replica';
    document.getElementById('infHbmSummaryText').textContent =
      res.weightGB.toFixed(1) + ' GB Weights / ' + res.replicaHbmTotal.toFixed(0) + ' GB Total';

    var wPct = Math.min(82, Math.max(8, Math.round((res.weightGB / res.replicaHbmTotal) * 100)));
    var kvPct = Math.max(6, 88 - wPct);
    document.getElementById('infBarWeights').style.width = wPct + '%';
    document.getElementById('infBarKv').style.width = kvPct + '%';
    document.getElementById('infBarReserve').style.width = (100 - wPct - kvPct) + '%';

    var estKvTokensK = Math.round((res.freeKvGB * 1024) / (0.16 * (state.activeParamsB / 70.0) * state.precisionBytes) / 1000);
    document.getElementById('infLegendWeights').textContent = 'Model Weights: ' + res.weightGB.toFixed(1) + ' GB';
    document.getElementById('infLegendKv').textContent =
      'Available KV Cache: ' + res.freeKvGB.toFixed(1) + ' GB (~' + fmtInt(estKvTokensK) + 'K tokens)';

    document.getElementById('infArchFlopsPerTok').textContent = (2 * state.activeParamsB) + ' GFLOPs/tok';
    document.getElementById('infArchPeakFlops').textContent =
      fmtInt(state.precisionBytes <= 1 ? primaryHw.fp8Tflops : primaryHw.bf16Tflops) + ' TFLOPs/GPU';
    document.getElementById('infArchPrefillPool').textContent =
      (res.prefillNodes * 8) + ' GPUs (' + res.prefillNodes + ' Nodes)';

    document.getElementById('infArchHbmBw').textContent =
      primaryHw.bwTBps.toFixed(2) + ' TB/s @ ' + state.mbuPct + '% MBU';
    document.getElementById('infArchEffTps').textContent =
      fmtInt(res.effTpsPerDevice) + ' tok/s/GPU (' + fmtInt(res.rawTpsPerDevice) + ' raw)';
    document.getElementById('infArchDecodePool').textContent =
      (res.decodeNodes * 8) + ' GPUs (' + res.decodeNodes + ' Nodes)';

    // Render Cross-Platform Table
    var compBody = document.getElementById('cockpitCompTableBody');
    compBody.replaceChildren();
    ['b200', 'h200', 'h100', 'g4', 'tpu7x', 'tpuv6e', 'l4'].forEach(function (k) {
      var hw = HARDWARE_CATALOG[k];
      var r = computePlatformSizing(hw, state, true);
      var kZones = getRegionSkuZones(state.region, k);
      var kAvail = kZones.length > 0;
      var tr = createEl('tr', k === state.sku ? 'bg-[#e8f0fe]' : '');
      var tdPlat = createEl('td', 'py-2.5 px-3 font-sans');
      tdPlat.appendChild(createEl('div', 'font-bold text-[#202124]', hw.shortName));
      var subRow = createEl('div', 'flex flex-wrap items-center gap-1.5 mt-0.5');
      subRow.appendChild(createEl('span', 'text-xs font-mono text-[#5f6368]', hw.machineType));
      subRow.appendChild(
        createEl(
          'span',
          'px-1.5 py-0.2 rounded text-[10px] font-mono ' + (kAvail ? 'bg-[#e6f4ea] text-[#137333]' : 'bg-[#fce8e6] text-[#c5221f]'),
          state.region === 'global' ? 'Global' : (kAvail ? ('✓ ' + kZones.join(',')) : '✗ None')
        )
      );
      if (hw.pitchDecks && hw.pitchDecks.length > 0) {
        var dl = createEl('a', 'text-[10px] font-mono font-bold text-[#1a73e8] hover:underline', hw.pitchDecks[0].label + ' ↗');
        dl.href = hw.pitchDecks[0].url;
        dl.target = '_blank';
        dl.rel = 'noopener noreferrer';
        subRow.appendChild(dl);
      }
      tdPlat.appendChild(subRow);
      tr.appendChild(tdPlat);

      tr.appendChild(createEl('td', 'py-2.5 px-2 text-right',
        'TP=' + r.minTp + (r.memNodesPerReplica > 1 ? ' (' + r.memNodesPerReplica + ' nodes/replica)' : '')));
      tr.appendChild(createEl('td', 'py-2.5 px-2 text-right', fmtInt(r.effTpsPerDevice) + ' (' + fmtInt(r.rawTpsPerDevice) + ')'));
      tr.appendChild(createEl('td', 'py-2.5 px-2 text-right font-bold text-[#1a73e8]', fmtInt(r.alignedDevices) + ' (' + r.nodesNeeded + 'n)'));
      tr.appendChild(createEl('td', 'py-2.5 px-2 text-right', hw.memPerDeviceGB + 'G (' + fmtInt(hw.memPerNodeGB) + 'G)'));
      tr.appendChild(createEl('td', 'py-2.5 px-2 text-right', fmtMoneyK(r.monthlyCost)));
      tr.appendChild(createEl('td', 'py-2.5 px-3 text-right font-bold text-[#188038]', '$' + r.costPer1M.toFixed(2)));
      compBody.appendChild(tr);
    });

    // Memory fit, model facts and internal evidence (v1.5.0)
    renderCockpitModelPanels();

    // Update Executive Pitch Deck Modal values
    document.getElementById('deckSlide1Title').textContent =
      primaryHw.name + ' — ' + state.totalParamsB + 'B ' + (state.arch === 'moe' ? 'MoE' : 'Dense') + ' Sizing';
    document.getElementById('deckSlide1Fleet').textContent =
      fmtInt(res.alignedDevices) + ' GPUs (' + res.nodesNeeded + ' Nodes)';
    document.getElementById('deckSlide1Cost').textContent = fmtMoneyK(res.monthlyCost) + ' / mo';
    document.getElementById('deckSlide1Unit').textContent = '$' + res.costPer1M.toFixed(2) + ' / 1M tok';
  }

  // Recommender panel shown when a specific open-weight model is selected (v1.5.0).
  function renderRecModelPanel(recResult, primaryKey) {
    var box = document.getElementById('recModelFitBox');
    var hint = document.getElementById('recModelHint');
    var model = recResult.recModel || null;
    if (hint) {
      hint.textContent = model
        ? (model.name + ': ' + fmtInt(model.memParamsB) + 'B parameters, ' + model.activeParamsB + 'B active per token, primary precision ' +
           precisionLabel(model.servingBytesPerParam) + '. Scale is set to 200B+.')
        : 'Optional. Picking a model sets the scale to 200B+ and ranks GPUs with that model\'s memory fit.';
    }
    if (!box) return;
    box.replaceChildren();
    if (!model || !recResult.modelFit) {
      box.classList.add('hidden');
      return;
    }
    box.classList.remove('hidden');
    var hw = HARDWARE_CATALOG[primaryKey];
    var fit = recResult.modelFit[primaryKey].primary;
    var headline = createEl('div', 'text-sm font-bold text-[#202124]',
      'Recommended for ' + model.name + ': ' + bareMachineType(hw) + ' — ' + fit.nodesPerReplica + ' node' +
      (fit.nodesPerReplica > 1 ? 's' : '') + ' per replica (' + fit.minGpus + ' GPUs needed at ' +
      precisionLabel(model.servingBytesPerParam) + (fit.crossNodeTp ? ', tensor parallelism across nodes' : ', tensor parallelism inside one node') + ')');
    headline.id = 'recModelHeadline';
    box.appendChild(headline);
    box.appendChild(createEl('p', 'text-[13px] text-[#3c4043]',
      'No throughput has been measured for this model on any GPU. The pool size and $/1M tokens above are roofline estimates: ' +
      'an upper bound that does not include the cost of tensor-parallel communication.'));
    // Why each platform ranks where it does: the memory-fit sentence (and, for G4, the internal
    // tensor-parallel measurement) for every 8-GPU node type, best first.
    var whyList = createEl('ul', 'space-y-1.5 text-[13px] text-[#3c4043]');
    whyList.id = 'recModelWhyList';
    recResult.ranked.forEach(function (item) {
      if (MEMFIT_NODE_KEYS.indexOf(item.key) < 0) return;
      (recResult.reasons[item.key] || []).forEach(function (text) {
        if (text.indexOf('Memory fit') !== 0 && text.indexOf('Internal measurement') !== 0) return;
        var li = createEl('li', 'p-2 rounded bg-white border border-[#dadce0]');
        li.setAttribute('data-why', item.key);
        li.appendChild(createEl('strong', 'text-[#202124]', item.hw.shortName + ' (' + item.score + ' pts): '));
        li.appendChild(createEl('span', '', text));
        whyList.appendChild(li);
      });
    });
    box.appendChild(whyList);
    var specBox = createEl('div', 'space-y-2.5');
    specBox.id = 'recModelSpecBox';
    box.appendChild(specBox);
    renderModelSpecBox(specBox, model);
    box.appendChild(buildMemFitTableElement(model.memParamsB, primaryKey, model.servingBytesPerParam, 'recMemFitTableBody'));
    box.appendChild(createEl('p', 'text-xs text-[#5f6368]', MEMFIT_RULE_TEXT));
    var ev = createEl('div', 'space-y-3');
    ev.id = 'recInternalEvidenceBox';
    box.appendChild(ev);
    renderInternalEvidence(ev);
  }

  // Cockpit panels: memory fit for the current parameter count, plus model facts and internal
  // evidence when one of the open-weight model presets is active (v1.5.0).
  function renderCockpitModelPanels() {
    var model = state.activeModelKey ? OPEN_WEIGHT_MODELS[state.activeModelKey] : null;
    if (model && state.totalParamsB !== model.memParamsB) {
      model = null; // the user changed the parameter count: no longer this model
    }
    var sub = document.getElementById('infMemFitSubtitle');
    if (sub) {
      sub.textContent = (model ? model.name + ' • ' : '') + fmtInt(state.totalParamsB) + 'B parameters';
    }
    renderMemFitTable(document.getElementById('infMemFitTableBody'), state.totalParamsB, state.sku, state.precisionBytes);
    var rule = document.getElementById('infMemFitRule');
    if (rule) rule.textContent = MEMFIT_RULE_TEXT;
    renderModelSpecBox(document.getElementById('infModelSpecBox'), model);
    var ev = document.getElementById('infInternalEvidenceBox');
    if (ev) {
      if (model) {
        renderInternalEvidence(ev);
      } else {
        ev.replaceChildren();
        ev.classList.add('hidden');
      }
    }
  }

  // Render Training Cockpit
  function renderTrainingCockpit() {
    var hw = HARDWARE_CATALOG[state.trGpu] || HARDWARE_CATALOG.b200;
    var gpus = state.trNodes * hw.devicesPerNode;
    var totalFlops = 6.0 * (state.trParamsB * 1e9) * (state.trTokensT * 1e12);
    var sustainedFlopsSec = gpus * (hw.bf16Tflops * 1e12) * (state.trMfu / 100.0);
    var totalHours = (totalFlops / sustainedFlopsSec) / 3600.0;
    var totalDays = totalHours / 24.0;
    var totalCost = totalHours * gpus * hw.pricing.cud3y;

    document.getElementById('trSpecCompute').textContent = fmtInt(hw.bf16Tflops) + ' TF';
    document.getElementById('trSpecComputeSub').textContent = 'BF16 (' + fmtInt(hw.fp8Tflops) + ' FP8)';
    document.getElementById('trSpecHbm').textContent = hw.memPerDeviceGB + ' GB';
    document.getElementById('trSpecHbmSub').textContent = fmtInt(hw.memPerNodeGB) + ' GB / Node';

    document.getElementById('trNodesBadge').textContent = state.trNodes + ' Nodes (' + fmtInt(gpus) + ' GPUs)';
    document.getElementById('trMfuBadge').textContent = state.trMfu + '%';

    document.getElementById('trKpiGpus').textContent = fmtInt(gpus) + ' GPUs';
    document.getElementById('trKpiNodes').textContent = state.trNodes + ' Nodes (8 GPUs/node)';
    document.getElementById('trKpiDays').textContent = totalDays.toFixed(1) + ' Days';
    document.getElementById('trKpiHours').textContent = Math.round(totalHours) + ' Hours @ ' + state.trMfu + '% MFU';
    document.getElementById('trKpiFlops').textContent = (totalFlops / 1e21).toFixed(2) + ' ZFLOPs';
    document.getElementById('trKpiGpuDays').textContent = fmtInt(gpus * totalDays) + ' GPU-Days';
    document.getElementById('trKpiCost').textContent = fmtMoneyK(totalCost);
    document.getElementById('trKpiRateSub').textContent = 'At $' + hw.pricing.cud3y.toFixed(2) + '/GPU-hr (3Y CUD)';

    var clusterHbmGB = gpus * hw.memPerDeviceGB;
    var zeroStateGB = state.trParamsB * 16; // 16 bytes/param for BF16 weights + grads + FP32 AdamW
    var allocPct = Math.min(85, Math.max(3, (zeroStateGB / clusterHbmGB) * 100));
    var freePerGpu = Math.max(8, hw.memPerDeviceGB - (zeroStateGB / gpus) - 12);

    document.getElementById('trMemPercentBadge').textContent = allocPct.toFixed(1) + '% Cluster HBM Allocated';
    document.getElementById('trClusterHbmTotal').textContent = (clusterHbmGB / 1024).toFixed(2) + ' TB';
    document.getElementById('trZeroStateTotal').textContent = fmtInt(zeroStateGB) + ' GB';
    document.getElementById('trFreeHbmPerGpu').textContent = freePerGpu.toFixed(1) + ' GB / GPU';

    var tfCode = [
      'resource "google_container_node_pool" "gpu_training_pool" {',
      '  name       = "' + hw.id + '-training-pool"',
      '  location   = "' + state.region + '"',
      '  cluster    = google_container_cluster.ai_cluster.name',
      '  node_count = ' + state.trNodes,
      '',
      '  node_config {',
      '    machine_type = "' + hw.machineType.split(' ')[0] + '"',
      '    gvnic { enabled = true }',
      '    reservation_affinity {',
      '      consume_reservation_type = "SPECIFIC_RESERVATION"',
      '    }',
      '  }',
      '}'
    ].join('\n');
    document.getElementById('trTerraformPre').textContent = tfCode;
  }

  // Render Vision / CV & Legacy Fleet Migration Cockpit
  function renderVisionCockpit() {
    var cv = computeVisionSizing();
    var pZones = getRegionSkuZones(state.region, cv.portableSku);
    var cZones = getRegionSkuZones(state.region, cv.cudaSku);
    var cvRegBadge = document.getElementById('cvRegionStatusBadge');
    if (cvRegBadge) {
      if (state.region === 'global') {
        cvRegBadge.textContent = '✓ Global (All SKUs)';
        cvRegBadge.className = 'text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-[#e6f4ea] text-[#137333] border border-[#ceead6]';
      } else if (pZones.length > 0 && cZones.length > 0) {
        cvRegBadge.textContent =
          '✓ ' + cv.portableSku.toUpperCase() + ' (' + pZones.join(',') + ') + ' + cv.cudaSku.toUpperCase() + ' (' + cZones.join(',') + ')';
        cvRegBadge.className = 'text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-[#e6f4ea] text-[#137333] border border-[#ceead6]';
      } else if (cZones.length > 0 || pZones.length > 0) {
        var missing = pZones.length === 0 ? cv.portableSku.toUpperCase() : cv.cudaSku.toUpperCase();
        cvRegBadge.textContent = '⚠ ' + missing + ' not in ' + state.region;
        cvRegBadge.className = 'text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-[#fef7e0] text-[#b06000] border border-[#fde293]';
      } else {
        cvRegBadge.textContent = '✗ Neither SKU in ' + state.region;
        cvRegBadge.className = 'text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-[#fce8e6] text-[#c5221f] border border-[#fad2cf]';
      }
    }

    var sumBox = document.getElementById('cvTrafficSummaryBox');
    if (sumBox) {
      sumBox.textContent =
        'Sustained: ' + cv.sustainedImgSec.toFixed(1) + ' img/s • Peak Sized: ' + cv.peakImgSec.toFixed(1) + ' img/s (' +
        cv.monthlyImagesMillions.toFixed(1) + 'M img/mo) • Daily Read: ' + cv.dailyReadTB.toFixed(1) + ' TB/day';
    }

    var pctBadge = document.getElementById('cvPortablePctBadge');
    if (pctBadge) {
      pctBadge.textContent = cv.portablePct + '% Portable / ' + (100 - cv.portablePct) + '% CUDA-Locked';
    }

    // 4 Top KPIs
    var fleetArr = [];
    if (cv.pAligned > 0) fleetArr.push(cv.pAligned + '× ' + cv.portableSku.toUpperCase());
    if (cv.cAligned > 0) fleetArr.push(cv.cAligned + '× ' + cv.cudaSku.toUpperCase());
    document.getElementById('cvKpiTotalFleet').textContent = fleetArr.join(' + ') || '0 Devs';
    document.getElementById('cvKpiFleetSub').textContent =
      'Thruput need: ' + (cv.pThruDevs + cv.cThruDevs) + ' • Pod floor: ' + (cv.portableFloor + cv.cudaFloor) +
      (cv.retrainAvgDevs > 0 ? ' (+~' + cv.retrainAvgDevs + ' retrain)' : '');

    document.getElementById('cvKpiMonthlyCost').textContent = fmtMoneyK(cv.totalMonthlyCost) + ' / mo';
    document.getElementById('cvKpiCostSub').textContent =
      fmtMoneyK(cv.infMonthlyCost) + ' inf + ' + fmtMoneyK(cv.retrainMonthlyCost) + ' retrain (' + state.pricingBasis.toUpperCase() + ')';

    document.getElementById('cvKpiCostPer1MImg').textContent = '$' + cv.infCostPer1MImg.toFixed(1) + ' / 1M';
    document.getElementById('cvKpiVolumeSub').textContent =
      cv.monthlyImagesMillions.toFixed(1) + 'M images/mo ($' + cv.totalCostPer1MImg.toFixed(1) + ' w/ retrain)';

    document.getElementById('cvKpiDataGravity').textContent = cv.dailyReadTB.toFixed(1) + ' TB/day';
    document.getElementById('cvKpiHostSub').textContent =
      'Est. Host Pool: ~' + fmtInt(cv.estHostVcpu) + ' vCPU / ' + fmtInt(cv.estHostRamGB) + ' GB RAM';

    // Empirical Production Triage & Gotchas Box
    var gotchasBox = document.getElementById('cvGotchasBox');
    if (gotchasBox) {
      gotchasBox.replaceChildren();
      var items = [];
      if (cv.archetype === 'siglip2_giant' || cv.archetype === 'hybrid_pipeline') {
        items.push({
          tone: 'amber',
          title: 'Heavy ViT Retrieval (SigLIP2-Giant 384px) — TPU v6e Leads (~195 vs 133 H100 / 87 G4 / 58 A100 img/s):',
          body: 'On 64 real COCO images, BF16 degrades nearest-neighbor recall across BOTH GPU and TPU (55–56/64, min cos ~0.945) and must NOT be used for retrieval. On GPU, PyTorch defaults cuda.matmul.allow_tf32=False (13–33 img/s in strict FP32); enabling TF32 restores 64/64 recall at 13 img/s (L4), 58 img/s (A100), 87 img/s (G4), and 133 img/s (H100) — while 1 TPU v6e chip (FP32, 63/64 recall) hits ~195 img/s (1.46x H100, 2.24x G4). XProf confirms 84.7% pure device compute (86% duty cycle, 4.61 GiB HBM; 56% Attention / 37% MLP).'
        });
      }
      if (cv.archetype === 'convnext_effnet' || cv.archetype === 'hybrid_pipeline') {
        items.push({
          tone: 'blue',
          title: 'Light CNN Classifiers (224px BF16) — Single-GPU G4 Leads (~4,850–5,520 img/s) & Host Decode Matters:',
          body: 'With torch.compile(dynamic=False) at batch=8 (62–63/64 COCO top-1), 1× G4 96GB leads at 5,334–5,520 img/s (ConvNeXt-Tiny) & 4,854–4,882 img/s (EfficientNet-B0), ahead of H100 (2,371–3,782), TPU v6e (1,829–2,285), and A100 80GB (1,203–1,911). On fast CNNs ~2/3 of step time is Host↔Device PCIe copy + CPU decode — provision ~' + fmtInt(cv.estHostVcpu) + ' vCPUs / ' + fmtInt(cv.estHostRamGB) + ' GB RAM for ' + cv.imgMB + ' MB/img payloads.'
        });
      }
      if (cv.portableSku === 'tpuv6e' && cv.pAligned > 0) {
        items.push({
          tone: 'green',
          title: 'Single-Chip Pod Isolation — Use ct6e-standard-1t Over Shared 8t Slices:',
          body: 'On multi-chip ct6e-standard-8t hosts, a single Python process initializes the PJRT client across all 8 chips, which blocks a 2nd independent process. In our tests three ways of using the other chips failed (a second process, a single-host wrapper environment, and addressing tpu:1 to tpu:7 inside one process), so only 1 of 8 chips was usable per host for independent models. Use ct6e-standard-1t (1 chip = 1 device) node pools for 1-pod-per-model K8s isolation (1t node pools were not part of these tests).'
        });
      }
      if (cv.portablePct < 100 || cv.archetype === 'custom_cuda_det') {
        items.push({
          tone: 'red',
          title: 'Custom-CUDA Detectors on G4 — Rebuild the Runtime Image & Watch Host CPU Parity:',
          body: 'MMDetection/MMCV detectors run on g4-standard-48 (1× RTX PRO 6000 96GB, 48 vCPU = 24 physical Turin cores, 180 GB RAM) with model code unchanged, but the runtime image must match the GPU: prebuilt CUDA 12.9 torchvision ops fail on G4 with "no kernel image is available for execution on the device". CUDA 12.8 / 13.0 wheels or a source build work, and MMCV (2.1.0 and mmcv-full 1.7.2) builds from source on G4. Verified with public detectors only (ops and detections match CPU on G4, A100 and L4); 3D point-cloud ops were not tested. Watch host CPU parity: a2-ultragpu-1g has only 12 vCPUs (6 physical cores). Throughput that includes CPU preprocessing follows the host as much as the GPU (public MMDetection Faster R-CNN incl. preprocessing: 88 img/s on g4-standard-48 vs 33 on a2-ultragpu-1g), so do not derive GPU-count ratios from such numbers.'
        });
        items.push({
          tone: 'red',
          title: 'Detectors Do Not Run on TPU v6e Today — NMS, RoIAlign & Deformable Conv Are Not Implemented:',
          body: 'torchvision nms, roi_align and deform_conv2d are not implemented in TorchTPU on the Aug 4 and Nov 3, 2026 nightly images, so Faster R-CNN, RetinaNet and MMDetection-style detectors cannot run on TPU v6e; keep them on GPU. Public detectors at 640px, batch 8, default mode (img/s): Faster R-CNN H100 139 / G4 116 / A100 72 / L4 24; RetinaNet 136 / 119 / 70 / 24. One or two runs each.'
        });
      }
      if (cv.archetype === 'hybrid_pipeline') {
        items.push({
          tone: 'amber',
          title: 'MoGe-2 ViT-L Depth — G4 11.4 / TPU v6e 10.8 / H100 9.8 / A100 4.8 img/s (FP32, With Post-Processing):',
          body: 'On TPU v6e MoGe-2 runs only on the Nov 3, 2026 TorchTPU image (the Aug 4 image lacks anti-aliased bilinear upsampling), and its depth output differs from CPU by ~0.2% (median) vs ~0.006% on GPU. That newer image is slower under torch.compile on SigLIP2-Giant (~159 vs ~195 img/s), so the best SigLIP2 and MoGe-2 TPU numbers come from different images. MoGe-2 was not measured on L4.'
        });
      }
      items.push({
        tone: 'blue',
        title: 'CPU-Only Tier (48 vCPU, FP32, Plain PyTorch) — Fine for Light Classifiers, 10–25x Slower on Detectors & Large Models:',
        body: 'c4a-standard-48 (Axion) / c4-standard-48 (Intel), img/s at batch 8: ConvNeXt-Tiny 215 / 138, EfficientNet-B0 281 / 183, SigLIP2-Giant 2.5 / 2.0, Faster R-CNN 4.9 / 2.3, RetinaNet 7.3 / 3.3, MoGe-2 0.43 (C4 only). No CPU-specific optimisation, one run each.'
      });
      items.forEach(function (it) {
        var palette = {
          amber: 'p-3 rounded-lg bg-[#fef7e0] border border-[#feefc3] text-[#3c4043]',
          blue: 'p-3 rounded-lg bg-[#e8f0fe] border border-[#d2e3fc] text-[#3c4043]',
          green: 'p-3 rounded-lg bg-[#e6f4ea] border border-[#ceead6] text-[#3c4043]',
          red: 'p-3 rounded-lg bg-[#fce8e6] border border-[#fad2cf] text-[#3c4043]'
        }[it.tone];
        var titleColor = {
          amber: 'font-bold text-[#b06000] mb-0.5',
          blue: 'font-bold text-[#174ea6] mb-0.5',
          green: 'font-bold text-[#137333] mb-0.5',
          red: 'font-bold text-[#c5221f] mb-0.5'
        }[it.tone];
        var box = createEl('div', palette);
        box.appendChild(createEl('div', titleColor, it.title));
        box.appendChild(createEl('div', 'leading-relaxed', it.body));
        gotchasBox.appendChild(box);
      });
    }

    // Cloud-to-Cloud Legacy GPU -> GCP Replacement Matrix
    var leg = state.legacyFleet;
    var totalLegacy = (leg.a10 || 0) + (leg.l40s || 0) + (leg.t4 || 0) + (leg.a100 || 0) + (leg.h100 || 0);
    var legBadge = document.getElementById('cvLegacyTotalBadge');
    if (legBadge) {
      legBadge.textContent = totalLegacy + ' Source GPUs';
    }
    var legBody = document.getElementById('cvLegacyMapperTableBody');
    if (legBody) {
      legBody.replaceChildren();
      var rows = [
        {
          sku: 'A10 / A10G (24 GB, 1 die)',
          cnt: leg.a10 || 0,
          gpuMap: (leg.a10 || 0) + '× g4-standard-48 (1× G4 96GB) or g2-standard (1× L4 24GB; check RAM if >180G)',
          tpuMap: 'ct6e-standard-1t (1 Chip = 1 Dev, 32GB) if pure PyTorch',
          path: 'G4/L4 (CUDA; rebuild image for G4) or v6e-1t'
        },
        {
          sku: 'L40S (48 GB, 1 die)',
          cnt: leg.l40s || 0,
          gpuMap: (leg.l40s || 0) + '× G4 96GB (g4-standard-48 • 2x VRAM/GPU)',
          tpuMap: 'ct6e-standard-1t (918 TF BF16) for ViT / Diffusion',
          path: '1:1 G4 96GB (2x Memory Headroom)'
        },
        {
          sku: 'T4 (16 GB, 1 die)',
          cnt: leg.t4 || 0,
          gpuMap: Math.ceil((leg.t4 || 0) * 0.5) + '–' + (leg.t4 || 0) + '× L4 24GB ($0.36/hr 3Y CUD)',
          tpuMap: 'Consolidate onto 1–2× ct6e-standard-1t',
          path: 'High-ROI L4 Consolidation'
        },
        {
          sku: 'A100 40G/80G (1 die)',
          cnt: leg.a100 || 0,
          gpuMap: (leg.a100 || 0) + '× g4-standard-48 (24 phys cores, 96GB; 1.5x-4x faster) or a2-ultragpu-1g (6 phys cores, 80GB)',
          tpuMap: Math.max(1, Math.round((leg.a100 || 0) * (cv.portablePct / 100.0))) + '× TPU v6e-1t for heavy ViTs (~195 vs 58 img/s)',
          path: 'G4 (24-core + CUDA) + v6e (ViT)'
        },
        {
          sku: 'H100 80GB (1 die)',
          cnt: leg.h100 || 0,
          gpuMap: (leg.h100 > 0 ? alignCvDevices('h100', leg.h100) + '× H100 (a3-highgpu-1g/2g/4g/8g + DWS) or ' + (leg.h100 * 2) + '× G4 96GB' : '0'),
          tpuMap: 'ct6e-standard-4t/8t for pure PyTorch ViT training',
          path: 'a3-highgpu-4g (DWS) or G4 Pool'
        }
      ];
      var shown = 0;
      rows.forEach(function (r) {
        if (r.cnt <= 0 && totalLegacy > 0) return;
        shown++;
        var tr = createEl('tr', '');
        tr.appendChild(createEl('td', 'py-2 pr-2 font-sans font-bold text-[#202124]', r.sku));
        tr.appendChild(createEl('td', 'py-2 px-2 text-right font-bold text-[#1a73e8]', String(r.cnt)));
        tr.appendChild(createEl('td', 'py-2 px-2 font-sans', r.gpuMap));
        tr.appendChild(createEl('td', 'py-2 px-2 font-sans text-[#137333]', r.tpuMap));
        tr.appendChild(createEl('td', 'py-2 pl-2 text-right font-sans font-semibold', r.path));
        legBody.appendChild(tr);
      });
      if (shown === 0) {
        var emptyTr = createEl('tr', '');
        var emptyTd = createEl('td', 'py-3 text-center font-sans text-[#5f6368]', 'Enter source AWS / Azure GPU counts on the left to generate a 1:1 migration plan.');
        emptyTd.colSpan = 5;
        emptyTr.appendChild(emptyTd);
        legBody.appendChild(emptyTr);
      }
    }

    // Cross-Platform CV Benchmark & $/1M Images Table
    var cvCompBody = document.getElementById('cvPlatformCompTableBody');
    if (cvCompBody) {
      cvCompBody.replaceChildren();
      var archObj = CV_EMPIRICAL_IMGS_PER_SEC[cv.archetype] || CV_EMPIRICAL_IMGS_PER_SEC.hybrid_pipeline;
      ['tpuv6e', 'g4', 'l4', 'h100', 'tpu7x'].forEach(function (k) {
        var hw = HARDWARE_CATALOG[k];
        var isTpu = (k === 'tpuv6e' || k === 'tpu7x');
        var rawImgSec = isTpu ? (archObj.portableRates[k] || 0) : (cv.archetype === 'custom_cuda_det' ? archObj.cudaRates[k] : archObj.portableRates[k]);
        var zones = getRegionSkuZones(state.region, k);
        var isAv = zones.length > 0;
        var tr = createEl('tr', (k === cv.portableSku || k === cv.cudaSku) ? 'bg-[#e8f0fe]' : '');

        var tdName = createEl('td', 'py-2 pr-2 font-sans');
        tdName.appendChild(createEl('div', 'font-bold text-[#202124]', hw.shortName));
        var zSub = createEl(
          'div',
          'text-[11px] font-mono ' + (isAv ? 'text-[#137333]' : 'text-[#c5221f]'),
          getCvGranularSliceLabel(k) + ' • ' + (state.region === 'global' ? 'Global' : (isAv ? ('✓ ' + zones.join(',')) : '✗ Not in region'))
        );
        tdName.appendChild(zSub);
        tr.appendChild(tdName);

        if (rawImgSec <= 0) {
          tr.appendChild(createEl('td', 'py-2 px-2 text-right text-[#c5221f]', 'CUDA-Locked'));
          tr.appendChild(createEl('td', 'py-2 px-2 text-right text-[#5f6368]', 'N/A (Custom Ops)'));
          tr.appendChild(createEl('td', 'py-2 px-2 text-right text-[#5f6368]', '—'));
          tr.appendChild(createEl('td', 'py-2 pl-2 text-right text-[#5f6368]', 'Use G4 / L4'));
        } else {
          var effRate = rawImgSec * 0.85;
          var packFactor = state.cvPackModels ? 3 : 1;
          var depFloor = Math.max(1, Math.ceil(state.cvDeployments / packFactor));
          var neededDevs = alignCvDevices(k, Math.max(Math.ceil(cv.peakImgSec / effRate), depFloor));
          var hr = hw.pricing[state.pricingBasis] || hw.pricing.cud3y;
          var moCost = neededDevs * hr * HOURS_PER_MONTH;
          var per1M = moCost / Math.max(0.01, cv.monthlyImagesMillions);

          tr.appendChild(createEl('td', 'py-2 px-2 text-right', (rawImgSec >= 20 ? fmtInt(rawImgSec) : rawImgSec.toFixed(1)) + ' img/s'));
          tr.appendChild(createEl('td', 'py-2 px-2 text-right font-bold text-[#1a73e8]', neededDevs + (isTpu ? ' devs' : ' GPUs')));
          tr.appendChild(createEl('td', 'py-2 px-2 text-right', fmtMoneyK(moCost) + '/mo'));
          tr.appendChild(createEl('td', 'py-2 pl-2 text-right font-bold text-[#188038]', '$' + per1M.toFixed(1)));
        }
        cvCompBody.appendChild(tr);
      });
    }

    // Generate CCA Capacity Request Summary OR GKE Hybrid Terraform
    var preEl = document.getElementById('cvTerraformPre');
    if (preEl) {
      var pZoneHint = pZones.length > 0 && pZones[0] !== 'all' ? (state.region + '-' + pZones[0]) : (state.region === 'global' ? 'asia-southeast1-b' : state.region + '-b');
      var cZoneHint = cZones.length > 0 && cZones[0] !== 'all' ? (state.region + '-' + cZones[0]) : (state.region === 'global' ? 'asia-southeast1-a' : state.region + '-a');
      if (state.cvExportMode === 'cca') {
        var ccaLines = [
          '# Regional Accelerator Capacity & Architecture Brief (CCA Ready)',
          'Target Region:        ' + state.region + ' (Data Residency Enforced; Daily Read ~' + cv.dailyReadTB.toFixed(1) + ' TB/day)',
          'Workload Profile:     Queue-driven Batch CV (' + cv.dailyM.toFixed(1) + 'M new/day + ' + cv.rerunM.toFixed(1) + 'M re-runs/mo = ' + cv.monthlyImagesMillions.toFixed(1) + 'M images/mo)',
          'Source Cloud Fleet:   ' + totalLegacy + ' GPUs (' + (leg.a10 || 0) + '× A10/A10G, ' + (leg.l40s || 0) + '× L40S, ' + (leg.t4 || 0) + '× T4, ' + (leg.a100 || 0) + '× A100, ' + (leg.h100 || 0) + '× H100)',
          '',
          'Recommended Google Cloud Hybrid Target (' + state.pricingBasis.toUpperCase() + '):',
          (cv.pAligned > 0
            ? '  1. Portable PyTorch CV Pool: ' + cv.pAligned + '× ' + cv.pHw.shortName + ' [' + getCvGranularSliceLabel(cv.portableSku) + ' in ' + pZoneHint + ']'
            : '  1. Portable PyTorch CV Pool: 0 (100% routed to CUDA GPU pool)'),
          (cv.cAligned > 0
            ? '  2. CUDA-Locked Detector Pool: ' + cv.cAligned + '× ' + cv.cHw.shortName + ' [' + getCvGranularSliceLabel(cv.cudaSku) + ' in ' + cZoneHint + ']'
            : '  2. CUDA-Locked Detector Pool: 0 (100% portable PyTorch on TPU v6e)'),
          (cv.retrainHrs > 0
            ? '  3. Retraining Pool:          ' + fmtInt(cv.retrainHrs) + ' GPU-hrs/mo (~' + cv.retrainAvgDevs + ' continuous ' + cv.retrainHw.shortName + ' via DWS / CUD)'
            : '  3. Retraining Pool:          None requested'),
          '  4. Companion Host Workers:   ~' + fmtInt(cv.estHostVcpu) + ' vCPUs / ' + fmtInt(cv.estHostRamGB) + ' GB RAM for image decode & message-queue workers',
          '',
          'Estimated Spend:      ' + fmtMoneyK(cv.totalMonthlyCost) + '/mo total (' + fmtMoneyK(cv.infMonthlyCost) + '/mo inf = $' + cv.infCostPer1MImg.toFixed(1) + ' / 1M images)'
        ];
        preEl.textContent = ccaLines.join('\n');
      } else {
        var tfBlocks = [];
        if (cv.pAligned > 0 && cv.portableSku === 'tpuv6e') {
          tfBlocks.push([
            '# 1. Single-Chip Cloud TPU v6e NodePool (1 Chip = 1 Device = 32GB HBM for isolated PyTorch CV pods)',
            'resource "google_container_node_pool" "cv_tpuv6e_1t_pool" {',
            '  name       = "cv-tpuv6e-1t-pool"',
            '  location   = "' + pZoneHint + '"',
            '  cluster    = google_container_cluster.cv_cluster.name',
            '  node_count = ' + cv.pAligned,
            '',
            '  node_config {',
            '    machine_type = "ct6e-standard-1t"',
            '    gvnic { enabled = true }',
            '  }',
            '}'
          ].join('\n'));
        }
        if (cv.cAligned > 0) {
          var cMach = cv.cudaSku === 'g4' ? 'g4-standard-48' : (cv.cudaSku === 'l4' ? 'g2-standard-12' : 'a3-megagpu-8g');
          var cNodes = (cv.cudaSku === 'g4' || cv.cudaSku === 'l4') ? cv.cAligned : Math.ceil(cv.cAligned / 8);
          tfBlocks.push([
            '# 2. Single-GPU CUDA NodePool (MMDetection / MMCV & Custom Point-Cloud Ops)',
            'resource "google_container_node_pool" "cv_cuda_gpu_pool" {',
            '  name       = "cv-' + cv.cudaSku + '-cuda-pool"',
            '  location   = "' + cZoneHint + '"',
            '  cluster    = google_container_cluster.cv_cluster.name',
            '  node_count = ' + cNodes,
            '',
            '  node_config {',
            '    machine_type = "' + cMach + '"',
            '    gvnic { enabled = true }',
            '  }',
            '}'
          ].join('\n'));
        }
        preEl.textContent = tfBlocks.join('\n\n') || '# Increase Portable or CUDA share above 0 to generate GKE NodePool HCL.';
      }
    }
  }

  function applyCvPreset(presetKey) {
    var p = CV_PRESETS[presetKey];
    if (!p) return;
    state.activeCvPreset = presetKey;
    state.cvDailyMillions = p.dailyMillions;
    state.cvRerunMillions = p.rerunMillions;
    state.cvImgSizeMB = p.imgSizeMB;
    state.cvPeakFactor = p.peakFactor;
    state.cvArchetype = p.archetype;
    state.cvPortablePct = p.portablePct;
    state.cvPortableSku = p.portableSku;
    state.cvCudaSku = p.cudaSku;
    state.cvDeployments = p.deployments;
    state.cvRetrainHrs = p.retrainHrs;
    state.cvPackModels = !!p.packModels;
    state.legacyFleet = {
      a10: p.legacy.a10,
      l40s: p.legacy.l40s,
      t4: p.legacy.t4,
      a100: p.legacy.a100,
      h100: p.legacy.h100
    };
    syncControlsFromState();
    renderOverview();
    renderVisionCockpit();
  }

  function applyPreset(presetKey, skuOverride) {
    var p = WORKLOAD_PRESETS[presetKey];
    if (!p) return;
    var presetSku = skuOverride || p.sku;
    if (!presetSku && p.modelKey) {
      // Open-weight model presets take their default platform from the memory-fit aware recommender.
      presetSku = evaluateGpuRecommendation({
        recPriority: 'cost',
        recModelScale: '>200b',
        recLongCtx: false,
        recWorkload: 'inference_online',
        recRegion: 'global',
        recRuntime: 'vllm',
        recModelKey: p.modelKey
      }).primaryKey;
    }
    state.activePreset = presetKey;
    state.activeModelKey = p.modelKey || null;
    state.memAware = !!p.modelKey;
    state.empiricalLocked = p.empiricalTps === null; // no measured tok/s: roofline only
    state.sku = presetSku;
    state.arch = p.arch;
    state.totalParamsB = p.totalParamsB;
    state.activeParamsB = p.activeParamsB;
    state.precisionBytes = p.precisionBytes;
    state.tpmMillions = p.tpmMillions;
    state.targetTokSec = Math.round((p.tpmMillions * 1e6) / 60.0);
    state.ctxLen = p.ctxLen;
    state.outLen = p.outLen;
    state.trafficDriver = 'tpm';
    syncQpsFromTargetTokSec();
    state.sizingMethod = p.sizingMethod;
    if (p.empiricalTps !== null) {
      state.empiricalTps = p.empiricalTps;
    }
    state.utilPct = p.utilPct;
    state.batchSize = p.batchSize;
    state.mfuPct = p.mfuPct;
    state.mbuPct = p.mbuPct;
    state.customRate = HARDWARE_CATALOG[presetSku].pricing[state.pricingBasis] || HARDWARE_CATALOG[presetSku].pricing.cud3y;

    syncControlsFromState();
    renderOverview();
    renderRecommender();
    renderCockpit();
  }

  function syncControlsFromState() {
    document.getElementById('infGpuSelect').value = state.sku;
    var ovRegSel = document.getElementById('ovRegionSelect');
    if (ovRegSel) ovRegSel.value = state.region;
    var infRegSel = document.getElementById('infRegionSelect');
    if (infRegSel) infRegSel.value = state.region;
    var cvRegSel = document.getElementById('cvRegionSelect');
    if (cvRegSel) cvRegSel.value = state.region;
    var recRegSel = document.getElementById('recSelectRegion');
    if (recRegSel) recRegSel.value = state.recRegion;

    document.getElementById('infSliderTotalParams').value = state.totalParamsB;
    document.getElementById('infSliderActiveParams').value = state.activeParamsB;
    var qpsEl = document.getElementById('inpPeakQps');
    if (qpsEl && document.activeElement !== qpsEl) {
      qpsEl.value = state.peakQps >= 100 ? Math.round(state.peakQps) : Number(state.peakQps.toFixed(2));
    }
    var btnQpsDec = document.getElementById('btnQpsBasisDecode');
    var btnQpsTot = document.getElementById('btnQpsBasisTotal');
    if (btnQpsDec && btnQpsTot) {
      if (state.qpsBasis === 'decode') {
        btnQpsDec.className = 'px-2 py-0.5 rounded bg-[#e8f0fe] text-[#174ea6] border border-[#1a73e8] font-bold transition';
        btnQpsTot.className = 'px-2 py-0.5 rounded bg-white text-[#5f6368] border border-[#dadce0] hover:border-[#1a73e8] transition';
      } else {
        btnQpsTot.className = 'px-2 py-0.5 rounded bg-[#e8f0fe] text-[#174ea6] border border-[#1a73e8] font-bold transition';
        btnQpsDec.className = 'px-2 py-0.5 rounded bg-white text-[#5f6368] border border-[#dadce0] hover:border-[#1a73e8] transition';
      }
    }
    document.getElementById('inpTpmMillions').value = Number(state.tpmMillions.toFixed(2));
    document.getElementById('inpTargetTokSec').value = state.targetTokSec;
    document.getElementById('infInputContextLen').value = state.ctxLen;
    document.getElementById('infInputOutputLen').value = state.outLen;
    document.getElementById('inpEmpiricalTps').value = state.empiricalTps;
    document.getElementById('inpUtilPct').value = state.utilPct;
    document.getElementById('infSliderPrefillMfu').value = state.mfuPct;
    document.getElementById('infSliderDecodeMbu').value = state.mbuPct;
    document.getElementById('inpCustomRate').value = state.customRate;

    // Dense vs MoE buttons
    var btnDense = document.getElementById('btnInfDense');
    var btnMoe = document.getElementById('btnInfMoe');
    if (state.arch === 'dense') {
      btnDense.className = 'py-2 px-3 rounded-lg text-sm font-bold transition flex flex-col items-center justify-center bg-[#e8f0fe] text-[#202124] border border-[#1a73e8] shadow-xs';
      btnMoe.className = 'py-2 px-3 rounded-lg text-sm font-bold transition flex flex-col items-center justify-center bg-white text-[#5f6368] border border-[#dadce0] hover:text-[#202124] hover:border-[#1a73e8]';
    } else {
      btnMoe.className = 'py-2 px-3 rounded-lg text-sm font-bold transition flex flex-col items-center justify-center bg-[#e8f0fe] text-[#202124] border border-[#1a73e8] shadow-xs';
      btnDense.className = 'py-2 px-3 rounded-lg text-sm font-bold transition flex flex-col items-center justify-center bg-white text-[#5f6368] border border-[#dadce0] hover:text-[#202124] hover:border-[#1a73e8]';
    }

    // Precision buttons
    var btnFp8 = document.getElementById('btnInfPrecFp8');
    var btnBf16 = document.getElementById('btnInfPrecBf16');
    if (state.precisionBytes === 1) {
      btnFp8.className = 'py-2 rounded-lg text-sm font-bold transition flex flex-col items-center justify-center bg-[#e8f0fe] text-[#202124] border border-[#1a73e8] shadow-xs';
      btnBf16.className = 'py-2 rounded-lg text-sm font-bold transition flex flex-col items-center justify-center bg-white text-[#5f6368] border border-[#dadce0] hover:text-[#202124] hover:border-[#1a73e8]';
    } else {
      btnBf16.className = 'py-2 rounded-lg text-sm font-bold transition flex flex-col items-center justify-center bg-[#e8f0fe] text-[#202124] border border-[#1a73e8] shadow-xs';
      btnFp8.className = 'py-2 rounded-lg text-sm font-bold transition flex flex-col items-center justify-center bg-white text-[#5f6368] border border-[#dadce0] hover:text-[#202124] hover:border-[#1a73e8]';
    }
    // 4-bit precision (0.5 byte/param), v1.5.0
    var btn4bit = document.getElementById('btnInfPrec4bit');
    if (btn4bit) {
      if (state.precisionBytes === 0.5) {
        btn4bit.className = 'py-2 rounded-lg text-sm font-bold transition flex flex-col items-center justify-center bg-[#e8f0fe] text-[#202124] border border-[#1a73e8] shadow-xs';
        btnBf16.className = 'py-2 rounded-lg text-sm font-bold transition flex flex-col items-center justify-center bg-white text-[#5f6368] border border-[#dadce0] hover:text-[#202124] hover:border-[#1a73e8]';
      } else {
        btn4bit.className = 'py-2 rounded-lg text-sm font-bold transition flex flex-col items-center justify-center bg-white text-[#5f6368] border border-[#dadce0] hover:text-[#202124] hover:border-[#1a73e8]';
      }
    }

    // Sizing Method toggle
    var btnEmp = document.getElementById('btnMethodEmpirical');
    var btnRoof = document.getElementById('btnMethodRoofline');
    var empBox = document.getElementById('empControlsBox');
    var roofBox = document.getElementById('rooflineControlsBox');
    if (state.sizingMethod === 'empirical') {
      btnEmp.className = 'py-2 px-2.5 rounded-lg text-xs font-bold transition bg-[#e8f0fe] text-[#202124] border border-[#1a73e8] shadow-xs';
      btnRoof.className = 'py-2 px-2.5 rounded-lg text-xs font-bold transition bg-white text-[#5f6368] border border-[#dadce0] hover:text-[#202124] hover:border-[#1a73e8]';
      empBox.classList.remove('hidden');
      roofBox.classList.add('hidden');
    } else {
      btnRoof.className = 'py-2 px-2.5 rounded-lg text-xs font-bold transition bg-[#e8f0fe] text-[#202124] border border-[#1a73e8] shadow-xs';
      btnEmp.className = 'py-2 px-2.5 rounded-lg text-xs font-bold transition bg-white text-[#5f6368] border border-[#dadce0] hover:text-[#202124] hover:border-[#1a73e8]';
      empBox.classList.add('hidden');
      roofBox.classList.remove('hidden');
    }
    // Empirical mode is disabled for presets that have no measured tok/s value (v1.5.0).
    btnEmp.disabled = !!state.empiricalLocked;
    btnEmp.textContent = state.empiricalLocked ? 'Empirical Benchmark: not measured' : 'Empirical Benchmark (tok/s/GPU)';
    btnEmp.title = state.empiricalLocked ? 'No throughput has been measured for this model. Roofline sizing only.' : '';
    if (state.empiricalLocked) {
      btnEmp.className += ' opacity-50 cursor-not-allowed';
    }

    // Preset pill highlights
    document.querySelectorAll('.preset-btn').forEach(function (btn) {
      if (btn.getAttribute('data-preset') === state.activePreset) {
        btn.className = 'preset-btn px-3 py-1 rounded-md text-xs font-bold border border-[#1a73e8] bg-[#e8f0fe] text-[#202124] transition';
      } else {
        btn.className = 'preset-btn px-3 py-1 rounded-md text-xs font-medium border border-[#dadce0] bg-white text-[#3c4043] hover:border-[#1a73e8] transition';
      }
    });

    // Vision / CV Controls Sync
    var cvDailyEl = document.getElementById('cvInpDailyMillions');
    if (cvDailyEl && document.activeElement !== cvDailyEl) cvDailyEl.value = state.cvDailyMillions;
    var cvRerunEl = document.getElementById('cvInpRerunMillions');
    if (cvRerunEl && document.activeElement !== cvRerunEl) cvRerunEl.value = state.cvRerunMillions;
    var cvImgEl = document.getElementById('cvInpImgSizeMB');
    if (cvImgEl && document.activeElement !== cvImgEl) cvImgEl.value = state.cvImgSizeMB;
    var cvPeakEl = document.getElementById('cvInpPeakFactor');
    if (cvPeakEl && document.activeElement !== cvPeakEl) cvPeakEl.value = state.cvPeakFactor;
    var cvArchEl = document.getElementById('cvModelArchetypeSelect');
    if (cvArchEl) cvArchEl.value = state.cvArchetype;
    var cvPortSlider = document.getElementById('cvSliderPortablePct');
    if (cvPortSlider) cvPortSlider.value = state.cvPortablePct;
    var cvPortSkuEl = document.getElementById('cvSelectPortableSku');
    if (cvPortSkuEl) cvPortSkuEl.value = state.cvPortableSku;
    var cvCudaSkuEl = document.getElementById('cvSelectCudaSku');
    if (cvCudaSkuEl) cvCudaSkuEl.value = state.cvCudaSku;
    var cvDepEl = document.getElementById('cvInpDeployments');
    if (cvDepEl && document.activeElement !== cvDepEl) cvDepEl.value = state.cvDeployments;
    var cvRetEl = document.getElementById('cvInpRetrainHrs');
    if (cvRetEl && document.activeElement !== cvRetEl) cvRetEl.value = state.cvRetrainHrs;

    var packBtn = document.getElementById('cvBtnPackToggle');
    if (packBtn) {
      packBtn.setAttribute('aria-pressed', state.cvPackModels ? 'true' : 'false');
      packBtn.textContent = state.cvPackModels ? 'On (~3 Models/Dev)' : 'Off (1 Pod=1 Dev)';
      packBtn.className = state.cvPackModels
        ? 'px-2.5 py-1 rounded font-mono font-bold bg-[#e6f4ea] text-[#137333] border border-[#188038] cursor-pointer transition'
        : 'px-2.5 py-1 rounded font-mono font-bold bg-white text-[#5f6368] border border-[#dadce0] cursor-pointer transition';
    }

    var legMap = { legInpA10: 'a10', legInpL40s: 'l40s', legInpT4: 't4', legInpA100: 'a100', legInpH100: 'h100' };
    Object.keys(legMap).forEach(function (elId) {
      var inp = document.getElementById(elId);
      if (inp && document.activeElement !== inp) {
        inp.value = state.legacyFleet[legMap[elId]] || 0;
      }
    });

    document.querySelectorAll('.cv-preset-btn').forEach(function (btn) {
      if (btn.getAttribute('data-cv-preset') === state.activeCvPreset) {
        btn.className = 'cv-preset-btn px-3 py-1 rounded-md text-xs font-bold border border-[#1a73e8] bg-[#e8f0fe] text-[#202124] transition';
      } else {
        btn.className = 'cv-preset-btn px-3 py-1 rounded-md text-xs font-medium border border-[#dadce0] bg-white text-[#3c4043] hover:border-[#1a73e8] transition';
      }
    });
  }

  function switchCockpitDomain(domain) {
    state.cockpitDomain = domain;
    var infC = document.getElementById('inferenceViewContainer');
    var trC = document.getElementById('trainingViewContainer');
    var cvC = document.getElementById('visionViewContainer');
    var bInf = document.getElementById('modeBtnInference');
    var bTr = document.getElementById('modeBtnTraining');
    var bCv = document.getElementById('modeBtnVision');
    var llmPresets = document.getElementById('cockpitPresetButtons');
    var cvPresets = document.getElementById('cvPresetButtons');
    var subLbl = document.getElementById('cockpitDomainSubtitle');
    var pLbl = document.getElementById('cockpitPresetsLabel');

    var actCls = 'flex items-center space-x-2 px-4 py-1.5 rounded-lg text-sm font-bold transition bg-[#e8f0fe] text-[#202124] shadow-xs border border-[#1a73e8]';
    var inactCls = 'flex items-center space-x-2 px-4 py-1.5 rounded-lg text-sm font-bold transition bg-white text-[#5f6368] hover:text-[#202124] border border-[#dadce0] hover:border-[#1a73e8]';

    if (infC) infC.classList.toggle('hidden', domain !== 'inference');
    if (trC) trC.classList.toggle('hidden', domain !== 'training');
    if (cvC) cvC.classList.toggle('hidden', domain !== 'vision');

    if (bInf) bInf.className = domain === 'inference' ? actCls : inactCls;
    if (bTr) bTr.className = domain === 'training' ? actCls : inactCls;
    if (bCv) bCv.className = domain === 'vision' ? actCls : inactCls;

    if (llmPresets && cvPresets) {
      llmPresets.classList.toggle('hidden', domain === 'vision');
      cvPresets.classList.toggle('hidden', domain !== 'vision');
    }
    if (pLbl) {
      pLbl.textContent = domain === 'vision' ? 'Vision & Migration Presets:' : 'Workload Presets:';
    }
    if (subLbl) {
      subLbl.textContent = domain === 'vision'
        ? '1-GPU / 1-Chip Granular Slices • TPU v6e torch.compile + Legacy Cloud Mapper'
        : '8-GPU VM Node Alignment • Disaggregated llm-d & Continuous Batching';
    }
  }

  function switchPersonaView(view) {
    state.activeView = view;
    var views = {
      overview: document.getElementById('overviewViewContainer'),
      recommender: document.getElementById('recommenderViewContainer'),
      cockpit: document.getElementById('cockpitViewContainer')
    };
    var btns = {
      overview: document.getElementById('personaBtnOverview'),
      recommender: document.getElementById('personaBtnRecommender'),
      cockpit: document.getElementById('personaBtnCockpit')
    };
    Object.keys(views).forEach(function (k) {
      if (k === view) {
        views[k].classList.remove('hidden');
        btns[k].className = 'flex items-center space-x-1.5 px-3 sm:px-3.5 py-1.5 rounded-md text-xs font-medium transition bg-[#1a73e8] text-white shadow-xs';
      } else {
        views[k].classList.add('hidden');
        btns[k].className = 'flex items-center space-x-1.5 px-3 sm:px-3.5 py-1.5 rounded-md text-xs font-medium transition text-[#5f6368] hover:text-[#202124]';
      }
    });
  }

  function syncThemeButtonLabel() {
    var isDark = document.documentElement.classList.contains('dark');
    var sun = document.getElementById('themeIconSun');
    var moon = document.getElementById('themeIconMoon');
    var lbl = document.getElementById('themeToggleLabel');
    if (isDark) {
      sun.classList.remove('hidden');
      moon.classList.add('hidden');
      lbl.textContent = 'Light';
    } else {
      sun.classList.add('hidden');
      moon.classList.remove('hidden');
      lbl.textContent = 'Dark';
    }
  }

  function initEvents() {
    // Persona View Switcher
    ['personaBtnOverview', 'personaBtnRecommender', 'personaBtnCockpit'].forEach(function (id) {
      var btn = document.getElementById(id);
      btn.addEventListener('click', function () {
        switchPersonaView(btn.getAttribute('data-view'));
      });
    });

    document.getElementById('btnOverviewToCockpit').addEventListener('click', function () {
      switchPersonaView('cockpit');
      if (state.overviewTier === 'vision_cv') {
        switchCockpitDomain('vision');
      }
    });

    // Dark / Light Theme Toggle
    document.getElementById('themeToggleBtn').addEventListener('click', function () {
      var html = document.documentElement;
      if (html.classList.contains('dark')) {
        html.classList.remove('dark');
        html.classList.add('light');
        try { localStorage.setItem('gpu_sizing_theme', 'light'); } catch (e) {}
      } else {
        html.classList.remove('light');
        html.classList.add('dark');
        try { localStorage.setItem('gpu_sizing_theme', 'dark'); } catch (e) {}
      }
      syncThemeButtonLabel();
    });

    // Modals
    var deckModal = document.getElementById('executivePitchDeckModal');
    document.getElementById('btnOpenDeckModal').addEventListener('click', function () {
      deckModal.classList.remove('hidden');
    });
    document.getElementById('btnCloseDeckModal').addEventListener('click', function () {
      deckModal.classList.add('hidden');
    });
    deckModal.addEventListener('click', function (e) {
      if (e.target === deckModal) deckModal.classList.add('hidden');
    });

    var cheatModal = document.getElementById('infDiscoveryModal');
    document.getElementById('btnOpenCheatSheet').addEventListener('click', function () {
      cheatModal.classList.remove('hidden');
    });
    document.getElementById('btnCloseCheatSheet').addEventListener('click', function () {
      cheatModal.classList.add('hidden');
    });
    cheatModal.addEventListener('click', function (e) {
      if (e.target === cheatModal) cheatModal.classList.add('hidden');
    });

    // Overview Use-Case Tier Cards
    document.querySelectorAll('.tier-card').forEach(function (card) {
      card.addEventListener('click', function () {
        var tier = card.getAttribute('data-tier');
        state.overviewTier = tier;
        document.querySelectorAll('.tier-card').forEach(function (c) {
          var isAct = c.getAttribute('data-tier') === tier;
          c.className = isAct
            ? 'tier-card group relative hover:z-30 p-5 rounded-lg border-2 text-left transition flex flex-col justify-between bg-[#e8f0fe] border-[#1a73e8] shadow-xs cursor-pointer'
            : 'tier-card group relative hover:z-30 p-5 rounded-lg border text-left transition flex flex-col justify-between bg-white border-[#dadce0] hover:border-[#1a73e8] shadow-xs cursor-pointer';
          var dot = c.querySelector('.tier-active-dot');
          if (dot) dot.classList.toggle('hidden', !isAct);
        });
        if (tier === 'frontier') {
          state.overviewLens = 'pretrain';
        } else {
          state.overviewLens = 'serving';
        }
        if (OVERVIEW_TIERS[tier].isVisionCv) {
          applyCvPreset(OVERVIEW_TIERS[tier].cvPresetKey);
        } else {
          applyPreset(OVERVIEW_TIERS[tier].presetKey);
        }
      });
    });

    // Overview Workload Lens Switcher
    document.querySelectorAll('[data-lens]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.overviewLens = btn.getAttribute('data-lens');
        document.querySelectorAll('[data-lens]').forEach(function (b) {
          var act = b.getAttribute('data-lens') === state.overviewLens;
          b.setAttribute('aria-pressed', act ? 'true' : 'false');
          b.className = act
            ? 'gcp-segmented-btn px-4 py-1.5 font-bold rounded-md bg-[#e8f0fe] text-[#174ea6] border border-[#1a73e8] shadow-xs transition cursor-pointer'
            : 'gcp-segmented-btn px-4 py-1.5 font-medium rounded-md bg-white text-[#3c4043] border border-[#dadce0] hover:bg-[#f8f9fa] hover:border-[#1a73e8] transition cursor-pointer';
        });
        renderOverview();
      });
    });

    // Overview Pricing Basis Switcher
    document.querySelectorAll('[data-pricing]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.pricingBasis = btn.getAttribute('data-pricing');
        state.customRate = HARDWARE_CATALOG[state.sku].pricing[state.pricingBasis];
        document.getElementById('inpCustomRate').value = state.customRate;
        document.querySelectorAll('[data-pricing]').forEach(function (b) {
          var act = b.getAttribute('data-pricing') === state.pricingBasis;
          b.setAttribute('aria-pressed', act ? 'true' : 'false');
          b.className = act
            ? 'gcp-segmented-btn px-3 py-1 rounded-md font-bold bg-[#e8f0fe] text-[#174ea6] border border-[#1a73e8] shadow-xs transition cursor-pointer'
            : 'gcp-segmented-btn px-3 py-1 rounded-md font-medium bg-white text-[#3c4043] border border-[#dadce0] hover:border-[#1a73e8] transition cursor-pointer';
        });
        renderOverview();
        renderRecommender();
        renderCockpit();
        renderVisionCockpit();
      });
    });

    document.getElementById('ovRegionSelect').addEventListener('change', function (e) {
      state.region = e.target.value;
      var infReg = document.getElementById('infRegionSelect');
      if (infReg) infReg.value = state.region;
      var cvReg = document.getElementById('cvRegionSelect');
      if (cvReg) cvReg.value = state.region;
      renderOverview();
      renderCockpit();
      renderTrainingCockpit();
      renderVisionCockpit();
    });

    var infRegSelect = document.getElementById('infRegionSelect');
    if (infRegSelect) {
      infRegSelect.addEventListener('change', function (e) {
        state.region = e.target.value;
        var ovReg = document.getElementById('ovRegionSelect');
        if (ovReg) ovReg.value = state.region;
        var cvReg = document.getElementById('cvRegionSelect');
        if (cvReg) cvReg.value = state.region;
        renderOverview();
        renderCockpit();
        renderTrainingCockpit();
        renderVisionCockpit();
      });
    }

    var cvRegSelect = document.getElementById('cvRegionSelect');
    if (cvRegSelect) {
      cvRegSelect.addEventListener('change', function (e) {
        state.region = e.target.value;
        var ovReg = document.getElementById('ovRegionSelect');
        if (ovReg) ovReg.value = state.region;
        var infReg = document.getElementById('infRegionSelect');
        if (infReg) infReg.value = state.region;
        renderOverview();
        renderCockpit();
        renderTrainingCockpit();
        renderVisionCockpit();
      });
    }

    // Recommender Controls
    document.getElementById('recModeBtnBusiness').addEventListener('click', function () {
      state.recSubMode = 'business';
      document.getElementById('recTechOnlyBox').classList.add('hidden');
      document.getElementById('recQuestionCountBadge').textContent = '3';
      document.getElementById('recModeBtnBusiness').className = 'px-3.5 py-1.5 rounded-md font-bold transition bg-white text-[#1a73e8] shadow-xs border border-[#dadce0]';
      document.getElementById('recModeBtnTech').className = 'px-3.5 py-1.5 rounded-md font-semibold transition text-[#5f6368] hover:text-[#202124]';
    });

    document.getElementById('recModeBtnTech').addEventListener('click', function () {
      state.recSubMode = 'tech';
      document.getElementById('recTechOnlyBox').classList.remove('hidden');
      document.getElementById('recQuestionCountBadge').textContent = '5';
      document.getElementById('recModeBtnTech').className = 'px-3.5 py-1.5 rounded-md font-bold transition bg-white text-[#1a73e8] shadow-xs border border-[#dadce0]';
      document.getElementById('recModeBtnBusiness').className = 'px-3.5 py-1.5 rounded-md font-semibold transition text-[#5f6368] hover:text-[#202124]';
    });

    function syncRecommenderUI() {
      document.querySelectorAll('.rec-prio-btn').forEach(function (b) {
        var act = b.getAttribute('data-rec-prio') === state.recPriority;
        b.className = act
          ? 'rec-prio-btn p-2.5 rounded-lg border text-left transition flex items-center justify-between bg-[#e8f0fe] border-[#1a73e8] text-[#202124] font-semibold text-sm'
          : 'rec-prio-btn p-2.5 rounded-lg border text-left transition flex items-center justify-between bg-white border-[#dadce0] text-[#3c4043] hover:border-[#1a73e8] text-sm';
        var chk = b.querySelector('span:last-child');
        if (chk) chk.classList.toggle('hidden', !act);
      });

      document.querySelectorAll('.rec-scale-btn').forEach(function (b) {
        var act = b.getAttribute('data-rec-scale') === state.recModelScale;
        b.className = act
          ? 'rec-scale-btn p-2.5 rounded-lg border text-left transition bg-[#e8f0fe] border-[#1a73e8] text-[#202124] font-semibold text-sm'
          : 'rec-scale-btn p-2.5 rounded-lg border text-left transition bg-white border-[#dadce0] text-[#3c4043] hover:border-[#1a73e8] text-sm';
      });

      var badge = document.getElementById('recBadgeCtxTiebreaker');
      if (badge) {
        badge.textContent = state.recLongCtx ? 'On (128K+)' : 'Off (8K)';
        badge.className = state.recLongCtx
          ? 'px-2.5 py-0.5 rounded text-xs font-mono font-bold bg-[#e8f0fe] text-[#1a73e8] border border-[#1a73e8]'
          : 'px-2.5 py-0.5 rounded text-xs font-mono font-bold bg-white text-[#5f6368] border border-[#dadce0]';
      }

      document.querySelectorAll('.rec-wk-btn').forEach(function (b) {
        var act = b.getAttribute('data-rec-wk') === state.recWorkload;
        b.className = act
          ? 'rec-wk-btn p-3 rounded-lg border text-left transition flex items-center justify-between bg-[#e8f0fe] border-[#1a73e8] text-[#202124] font-semibold'
          : 'rec-wk-btn p-3 rounded-lg border text-left transition flex items-center justify-between bg-white border-[#dadce0] text-[#3c4043] hover:border-[#1a73e8]';
        var chk = b.querySelector('span:last-child');
        if (chk) chk.classList.toggle('hidden', !act);
      });

      var recRegSel = document.getElementById('recSelectRegion');
      if (recRegSel) recRegSel.value = state.recRegion;
      var recModelSel = document.getElementById('recSelectModel');
      if (recModelSel) recModelSel.value = state.recModelKey || '';
    }

    // Specific open-weight model selector (v1.5.0)
    var recModelSelect = document.getElementById('recSelectModel');
    if (recModelSelect) {
      OPEN_WEIGHT_MODEL_ORDER.forEach(function (k) {
        var m = OPEN_WEIGHT_MODELS[k];
        var opt = document.createElement('option');
        opt.value = k;
        opt.textContent = m.name + ' (' + fmtInt(m.memParamsB) + 'B, ' + m.activeParamsB + 'B active)';
        recModelSelect.appendChild(opt);
      });
      recModelSelect.addEventListener('change', function (e) {
        state.recModelKey = e.target.value || '';
        if (state.recModelKey) {
          state.recModelScale = '>200b';
        }
        syncRecommenderUI();
        renderRecommender();
      });
    }

    document.getElementById('btnResetRecommender').addEventListener('click', function () {
      state.recPriority = 'cost';
      state.recModelScale = '32b-120b';
      state.recLongCtx = false;
      state.recWorkload = 'inference_online';
      state.recRegion = 'global';
      state.recRuntime = 'vllm';
      state.recModelKey = '';
      syncRecommenderUI();
      renderRecommender();
    });

    document.querySelectorAll('.rec-prio-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.recPriority = btn.getAttribute('data-rec-prio');
        syncRecommenderUI();
        renderRecommender();
      });
    });

    document.querySelectorAll('.rec-scale-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.recModelScale = btn.getAttribute('data-rec-scale');
        state.recModelKey = ''; // choosing a scale tier clears the specific model
        syncRecommenderUI();
        renderRecommender();
      });
    });

    document.getElementById('recBtnCtxTiebreaker').addEventListener('click', function () {
      state.recLongCtx = !state.recLongCtx;
      syncRecommenderUI();
      renderRecommender();
    });

    document.querySelectorAll('.rec-wk-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.recWorkload = btn.getAttribute('data-rec-wk');
        syncRecommenderUI();
        renderRecommender();
      });
    });

    document.getElementById('recSelectRegion').addEventListener('change', function (e) {
      state.recRegion = e.target.value;
      renderRecommender();
    });

    var rtSel = document.getElementById('recSelectRuntime');
    if (rtSel) {
      rtSel.addEventListener('change', function (e) {
        state.recRuntime = e.target.value;
        renderRecommender();
      });
    }

    var btnRecToCockpit = document.getElementById('btnRecToCockpit');
    if (btnRecToCockpit) {
      btnRecToCockpit.addEventListener('click', function () {
        var targetKey = state.lastRecPrimaryKey || 'b200';
        var prof = state.lastRecScaleProfile || { arch: 'dense', totalParamsB: 70, activeParamsB: 70, tpmMillions: 6.0, trTokensT: 2.0, trNodes: 32 };
        if (state.recRegion && state.recRegion !== 'global') {
          state.region = state.recRegion;
        }
        if (state.recWorkload === 'cv_batch') {
          state.cvCudaSku = targetKey === 'l4' ? 'l4' : (targetKey === 'h100' ? 'h100' : 'g4');
          state.cvPortableSku = 'tpuv6e';
          syncControlsFromState();
          renderOverview();
          renderVisionCockpit();
          switchPersonaView('cockpit');
          switchCockpitDomain('vision');
        } else if (state.recWorkload === 'pretrain' || state.recWorkload === 'posttrain') {
          state.trGpu = HARDWARE_CATALOG[targetKey] && targetKey !== 'l4' ? targetKey : 'b200';
          state.trParamsB = prof.totalParamsB;
          state.trTokensT = state.recWorkload === 'posttrain' ? 0.15 : prof.trTokensT;
          state.trNodes = state.recWorkload === 'posttrain' ? Math.max(1, Math.round(prof.trNodes / 4)) : prof.trNodes;
          document.getElementById('trInputParamsB').value = state.trParamsB;
          document.getElementById('trInputTokensT').value = state.trTokensT;
          document.getElementById('trSliderNodes').value = state.trNodes;
          syncControlsFromState();
          renderOverview();
          renderTrainingCockpit();
          switchPersonaView('cockpit');
          switchCockpitDomain('training');
        } else {
          if (prof.modelKey && WORKLOAD_PRESETS[prof.modelKey]) {
            // A specific open-weight model: load its preset on the recommended platform.
            applyPreset(prof.modelKey, targetKey);
            switchPersonaView('cockpit');
            switchCockpitDomain('inference');
            return;
          }
          state.activeModelKey = null;
          state.memAware = false;
          state.empiricalLocked = false;
          state.sku = targetKey;
          state.arch = prof.arch;
          state.totalParamsB = prof.totalParamsB;
          state.activeParamsB = prof.activeParamsB;
          state.tpmMillions = prof.tpmMillions;
          state.targetTokSec = Math.round((prof.tpmMillions * 1e6) / 60.0);
          state.ctxLen = state.recLongCtx ? 32768 : 2048;
          state.trafficDriver = 'tpm';
          syncQpsFromTargetTokSec();
          state.sizingMethod = 'roofline';
          state.customRate = HARDWARE_CATALOG[targetKey].pricing[state.pricingBasis] || HARDWARE_CATALOG[targetKey].pricing.cud3y;
          syncControlsFromState();
          renderOverview();
          renderCockpit();
          switchPersonaView('cockpit');
          switchCockpitDomain('inference');
        }
      });
    }

    // Cockpit Domain Switcher (Inference vs Training vs Vision/CV)
    document.getElementById('modeBtnInference').addEventListener('click', function () {
      switchCockpitDomain('inference');
    });

    document.getElementById('modeBtnTraining').addEventListener('click', function () {
      switchCockpitDomain('training');
    });

    var modeBtnVision = document.getElementById('modeBtnVision');
    if (modeBtnVision) {
      modeBtnVision.addEventListener('click', function () {
        switchCockpitDomain('vision');
        renderVisionCockpit();
      });
    }

    // Cockpit Preset Buttons
    document.querySelectorAll('.preset-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyPreset(btn.getAttribute('data-preset'));
      });
    });

    document.querySelectorAll('.cv-preset-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyCvPreset(btn.getAttribute('data-cv-preset'));
      });
    });

    // Cockpit Inference Controls
    document.getElementById('infGpuSelect').addEventListener('change', function (e) {
      state.sku = e.target.value;
      state.customRate = HARDWARE_CATALOG[state.sku].pricing[state.pricingBasis];
      syncControlsFromState();
      renderOverview();
      renderCockpit();
    });

    document.getElementById('btnInfDense').addEventListener('click', function () {
      state.arch = 'dense';
      state.activeParamsB = state.totalParamsB;
      syncControlsFromState();
      renderCockpit();
    });

    document.getElementById('btnInfMoe').addEventListener('click', function () {
      state.arch = 'moe';
      state.activeParamsB = Math.max(8, Math.round(state.totalParamsB * 0.1));
      syncControlsFromState();
      renderCockpit();
    });

    document.getElementById('infSliderTotalParams').addEventListener('input', function (e) {
      state.totalParamsB = parseInt(e.target.value, 10) || 70;
      if (state.arch === 'dense') {
        state.activeParamsB = state.totalParamsB;
        document.getElementById('infSliderActiveParams').value = state.activeParamsB;
      }
      renderCockpit();
    });

    document.getElementById('infSliderActiveParams').addEventListener('input', function (e) {
      state.activeParamsB = parseInt(e.target.value, 10) || 70;
      renderCockpit();
    });

    document.getElementById('btnInfPrecFp8').addEventListener('click', function () {
      state.precisionBytes = 1;
      syncControlsFromState();
      renderCockpit();
    });

    document.getElementById('btnInfPrecBf16').addEventListener('click', function () {
      state.precisionBytes = 2;
      syncControlsFromState();
      renderCockpit();
    });

    var btnPrec4bit = document.getElementById('btnInfPrec4bit');
    if (btnPrec4bit) {
      btnPrec4bit.addEventListener('click', function () {
        state.precisionBytes = 0.5;
        syncControlsFromState();
        renderCockpit();
      });
    }

    // Bi-Directional Peak QPS <-> Tokens/Min <-> Aggregate Tok/s Listeners
    var qpsInputEl = document.getElementById('inpPeakQps');
    if (qpsInputEl) {
      qpsInputEl.addEventListener('input', function (e) {
        state.peakQps = Math.max(0.1, parseFloat(e.target.value) || 10);
        state.trafficDriver = 'qps';
        syncTrafficFromQps();
        document.getElementById('inpTpmMillions').value = state.tpmMillions.toFixed(2);
        document.getElementById('inpTargetTokSec').value = state.targetTokSec;
        renderOverview();
        renderCockpit();
      });
    }

    var btnQpsDecode = document.getElementById('btnQpsBasisDecode');
    var btnQpsTotal = document.getElementById('btnQpsBasisTotal');
    if (btnQpsDecode && btnQpsTotal) {
      btnQpsDecode.addEventListener('click', function () {
        state.qpsBasis = 'decode';
        state.trafficDriver = 'qps';
        syncTrafficFromQps();
        syncControlsFromState();
        renderOverview();
        renderCockpit();
      });
      btnQpsTotal.addEventListener('click', function () {
        state.qpsBasis = 'total';
        state.trafficDriver = 'qps';
        syncTrafficFromQps();
        syncControlsFromState();
        renderOverview();
        renderCockpit();
      });
    }

    document.getElementById('inpTpmMillions').addEventListener('input', function (e) {
      state.tpmMillions = Math.max(0.05, parseFloat(e.target.value) || 6.0);
      state.targetTokSec = Math.round((state.tpmMillions * 1e6) / 60.0);
      state.trafficDriver = 'tpm';
      syncQpsFromTargetTokSec();
      document.getElementById('inpTargetTokSec').value = state.targetTokSec;
      var qpsEl = document.getElementById('inpPeakQps');
      if (qpsEl) qpsEl.value = state.peakQps >= 100 ? Math.round(state.peakQps) : Number(state.peakQps.toFixed(2));
      renderOverview();
      renderCockpit();
    });

    document.getElementById('inpTargetTokSec').addEventListener('input', function (e) {
      state.targetTokSec = Math.max(50, parseInt(e.target.value, 10) || 100000);
      state.tpmMillions = (state.targetTokSec * 60.0) / 1e6;
      state.trafficDriver = 'toksec';
      syncQpsFromTargetTokSec();
      document.getElementById('inpTpmMillions').value = state.tpmMillions.toFixed(2);
      var qpsEl = document.getElementById('inpPeakQps');
      if (qpsEl) qpsEl.value = state.peakQps >= 100 ? Math.round(state.peakQps) : Number(state.peakQps.toFixed(2));
      renderOverview();
      renderCockpit();
    });

    document.getElementById('infInputContextLen').addEventListener('input', function (e) {
      state.ctxLen = Math.max(128, parseInt(e.target.value, 10) || 2048);
      if (state.trafficDriver === 'qps') {
        syncTrafficFromQps();
        document.getElementById('inpTpmMillions').value = state.tpmMillions.toFixed(2);
        document.getElementById('inpTargetTokSec').value = state.targetTokSec;
      } else {
        syncQpsFromTargetTokSec();
      }
      renderOverview();
      renderCockpit();
    });

    document.getElementById('infInputOutputLen').addEventListener('input', function (e) {
      state.outLen = Math.max(32, parseInt(e.target.value, 10) || 512);
      if (state.trafficDriver === 'qps') {
        syncTrafficFromQps();
        document.getElementById('inpTpmMillions').value = state.tpmMillions.toFixed(2);
        document.getElementById('inpTargetTokSec').value = state.targetTokSec;
      } else {
        syncQpsFromTargetTokSec();
      }
      renderOverview();
      renderCockpit();
    });

    document.getElementById('btnMethodEmpirical').addEventListener('click', function () {
      if (state.empiricalLocked) return; // not measured for this model
      state.sizingMethod = 'empirical';
      syncControlsFromState();
      renderOverview();
      renderCockpit();
    });

    document.getElementById('btnMethodRoofline').addEventListener('click', function () {
      state.sizingMethod = 'roofline';
      syncControlsFromState();
      renderOverview();
      renderCockpit();
    });

    document.getElementById('inpEmpiricalTps').addEventListener('input', function (e) {
      state.empiricalTps = parseInt(e.target.value, 10) || 3000;
      renderOverview();
      renderCockpit();
    });

    document.querySelectorAll('.emp-tps-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.empiricalTps = parseInt(btn.getAttribute('data-emp-tps'), 10) || 3000;
        document.getElementById('inpEmpiricalTps').value = state.empiricalTps;
        document.querySelectorAll('.emp-tps-btn').forEach(function (b) {
          var act = parseInt(b.getAttribute('data-emp-tps'), 10) === state.empiricalTps;
          b.className = act
            ? 'emp-tps-btn py-1.5 rounded border border-[#1a73e8] bg-[#e8f0fe] text-[#202124] font-bold'
            : 'emp-tps-btn py-1.5 rounded border border-[#dadce0] bg-white text-[#3c4043] hover:border-[#1a73e8]';
        });
        renderOverview();
        renderCockpit();
      });
    });

    document.getElementById('inpUtilPct').addEventListener('input', function (e) {
      state.utilPct = parseInt(e.target.value, 10) || 80;
      renderOverview();
      renderCockpit();
    });

    document.querySelectorAll('.batch-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.batchSize = parseInt(btn.getAttribute('data-batch'), 10) || 96;
        document.querySelectorAll('.batch-btn').forEach(function (b) {
          var act = parseInt(b.getAttribute('data-batch'), 10) === state.batchSize;
          b.className = act
            ? 'batch-btn py-1.5 rounded-lg border border-[#1a73e8] bg-[#e8f0fe] text-[#202124] font-bold'
            : 'batch-btn py-1.5 rounded-lg border border-[#dadce0] bg-white text-[#5f6368] hover:border-[#1a73e8]';
        });
        renderOverview();
        renderCockpit();
      });
    });

    document.getElementById('infSliderPrefillMfu').addEventListener('input', function (e) {
      state.mfuPct = parseInt(e.target.value, 10) || 50;
      renderCockpit();
    });

    document.getElementById('infSliderDecodeMbu').addEventListener('input', function (e) {
      state.mbuPct = parseInt(e.target.value, 10) || 65;
      renderOverview();
      renderCockpit();
    });

    document.getElementById('inpCustomRate').addEventListener('input', function (e) {
      var val = parseFloat(e.target.value);
      if (!isNaN(val) && val > 0) {
        state.customRate = val;
        renderOverview();
        renderCockpit();
      }
    });

    document.querySelectorAll('.rate-pill-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var r = parseFloat(btn.getAttribute('data-rate'));
        if (!isNaN(r)) {
          state.customRate = r;
          document.getElementById('inpCustomRate').value = r;
          renderOverview();
          renderCockpit();
        }
      });
    });

    // Training Cockpit Events
    document.querySelectorAll('.tr-gpu-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.trGpu = btn.getAttribute('data-tr-gpu');
        document.querySelectorAll('.tr-gpu-btn').forEach(function (b) {
          var act = b.getAttribute('data-tr-gpu') === state.trGpu;
          b.className = act
            ? 'tr-gpu-btn py-2 px-2 rounded-lg text-xs font-bold transition flex flex-col items-center justify-center bg-[#e8f0fe] text-[#202124] border border-[#1a73e8] shadow-xs'
            : 'tr-gpu-btn py-2 px-2 rounded-lg text-xs font-bold transition flex flex-col items-center justify-center bg-white text-[#5f6368] border border-[#dadce0] hover:border-[#1a73e8]';
        });
        renderTrainingCockpit();
      });
    });

    document.getElementById('trInputParamsB').addEventListener('input', function (e) {
      state.trParamsB = Math.max(1, parseFloat(e.target.value) || 70);
      renderTrainingCockpit();
    });

    document.getElementById('trInputTokensT').addEventListener('input', function (e) {
      state.trTokensT = Math.max(0.01, parseFloat(e.target.value) || 2.0);
      renderTrainingCockpit();
    });

    document.getElementById('trSliderNodes').addEventListener('input', function (e) {
      state.trNodes = Math.max(1, parseInt(e.target.value, 10) || 32);
      renderTrainingCockpit();
    });

    document.getElementById('trSliderMfu').addEventListener('input', function (e) {
      state.trMfu = Math.max(15, parseInt(e.target.value, 10) || 45);
      renderTrainingCockpit();
    });

    document.getElementById('btnCopyTerraform').addEventListener('click', function () {
      var code = document.getElementById('trTerraformPre').textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code);
        var btn = document.getElementById('btnCopyTerraform');
        btn.textContent = 'Copied!';
        setTimeout(function () { btn.textContent = 'Copy Terraform'; }, 1500);
      }
    });

    // Vision / CV & Legacy Fleet Migration Cockpit Events
    function bindCvNumber(id, prop, minVal, maxVal, fallback) {
      var el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('input', function (e) {
        var v = parseFloat(e.target.value);
        if (isNaN(v)) v = fallback;
        v = Math.max(minVal, Math.min(maxVal, v));
        state[prop] = v;
        renderOverview();
        renderVisionCockpit();
      });
    }
    bindCvNumber('cvInpDailyMillions', 'cvDailyMillions', 0.01, 5000, 2.0);
    bindCvNumber('cvInpRerunMillions', 'cvRerunMillions', 0, 10000, 30);
    bindCvNumber('cvInpImgSizeMB', 'cvImgSizeMB', 0.1, 500, 12);
    bindCvNumber('cvInpPeakFactor', 'cvPeakFactor', 1.0, 10.0, 1.6);
    bindCvNumber('cvInpDeployments', 'cvDeployments', 1, 500, 20);
    bindCvNumber('cvInpRetrainHrs', 'cvRetrainHrs', 0, 200000, 3650);

    var cvArchSel = document.getElementById('cvModelArchetypeSelect');
    if (cvArchSel) {
      cvArchSel.addEventListener('change', function (e) {
        state.cvArchetype = e.target.value;
        if (state.cvArchetype === 'custom_cuda_det') {
          state.cvPortablePct = 0;
        } else if (state.cvArchetype === 'siglip2_giant' || state.cvArchetype === 'convnext_effnet') {
          state.cvPortablePct = 100;
        } else if (state.cvPortablePct === 0 || state.cvPortablePct === 100) {
          state.cvPortablePct = 40;
        }
        syncControlsFromState();
        renderOverview();
        renderVisionCockpit();
      });
    }

    var cvPortSliderEl = document.getElementById('cvSliderPortablePct');
    if (cvPortSliderEl) {
      cvPortSliderEl.addEventListener('input', function (e) {
        state.cvPortablePct = Math.max(0, Math.min(100, parseInt(e.target.value, 10) || 0));
        renderOverview();
        renderVisionCockpit();
      });
    }

    var cvPortSkuSel = document.getElementById('cvSelectPortableSku');
    if (cvPortSkuSel) {
      cvPortSkuSel.addEventListener('change', function (e) {
        state.cvPortableSku = e.target.value;
        renderOverview();
        renderVisionCockpit();
      });
    }

    var cvCudaSkuSel = document.getElementById('cvSelectCudaSku');
    if (cvCudaSkuSel) {
      cvCudaSkuSel.addEventListener('change', function (e) {
        state.cvCudaSku = e.target.value;
        renderOverview();
        renderVisionCockpit();
      });
    }

    var cvPackBtn = document.getElementById('cvBtnPackToggle');
    if (cvPackBtn) {
      cvPackBtn.addEventListener('click', function () {
        state.cvPackModels = !state.cvPackModels;
        syncControlsFromState();
        renderOverview();
        renderVisionCockpit();
      });
    }

    var legBindings = [
      ['legInpA10', 'a10'],
      ['legInpL40s', 'l40s'],
      ['legInpT4', 't4'],
      ['legInpA100', 'a100'],
      ['legInpH100', 'h100']
    ];
    legBindings.forEach(function (pair) {
      var el = document.getElementById(pair[0]);
      if (!el) return;
      el.addEventListener('input', function (e) {
        var val = Math.max(0, Math.min(10000, parseInt(e.target.value, 10) || 0));
        state.legacyFleet[pair[1]] = val;
        renderVisionCockpit();
      });
    });

    var btnSyncLeg = document.getElementById('cvBtnSyncLegacyFloor');
    if (btnSyncLeg) {
      btnSyncLeg.addEventListener('click', function () {
        var lf = state.legacyFleet;
        var infSourceGpus = Math.max(1, (lf.a10 || 0) + (lf.l40s || 0) + (lf.t4 || 0) + (lf.a100 || 0));
        state.cvDeployments = infSourceGpus;
        state.cvRetrainHrs = Math.round((lf.h100 || 0) * HOURS_PER_MONTH);
        syncControlsFromState();
        renderOverview();
        renderVisionCockpit();
      });
    }

    var btnExpCca = document.getElementById('cvExportModeCca');
    var btnExpTf = document.getElementById('cvExportModeTf');
    if (btnExpCca && btnExpTf) {
      btnExpCca.addEventListener('click', function () {
        state.cvExportMode = 'cca';
        btnExpCca.className = 'px-2.5 py-1 rounded bg-[#e8f0fe] text-[#174ea6] border border-[#1a73e8] text-xs font-mono font-bold transition cursor-pointer';
        btnExpTf.className = 'px-2.5 py-1 rounded bg-white text-[#5f6368] border border-[#dadce0] hover:border-[#1a73e8] text-xs font-mono font-bold transition cursor-pointer';
        renderVisionCockpit();
      });
      btnExpTf.addEventListener('click', function () {
        state.cvExportMode = 'tf';
        btnExpTf.className = 'px-2.5 py-1 rounded bg-[#e8f0fe] text-[#174ea6] border border-[#1a73e8] text-xs font-mono font-bold transition cursor-pointer';
        btnExpCca.className = 'px-2.5 py-1 rounded bg-white text-[#5f6368] border border-[#dadce0] hover:border-[#1a73e8] text-xs font-mono font-bold transition cursor-pointer';
        renderVisionCockpit();
      });
    }

    var btnCopyCv = document.getElementById('btnCopyCvExport');
    if (btnCopyCv) {
      btnCopyCv.addEventListener('click', function () {
        var code = document.getElementById('cvTerraformPre').textContent;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code);
          btnCopyCv.textContent = 'Copied!';
          setTimeout(function () { btnCopyCv.textContent = 'Copy'; }, 1500);
        }
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    populateRegionSelects();
    syncQpsFromTargetTokSec();
    syncThemeButtonLabel();
    initEvents();
    syncControlsFromState();
    renderOverview();
    renderRecommender();
    renderCockpit();
    renderTrainingCockpit();
    renderVisionCockpit();
  });
})();
