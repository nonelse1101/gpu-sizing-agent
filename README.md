# Google Cloud GPU Recommender & Sizing Agent (`gpu-sizing-agent`)

**Version: v1.5.0** (see [Changelog](#changelog))

An interactive **AI Infrastructure Sizing, Silicon Recommender & Unit Economics Calculator** for Google Cloud GPU platforms (**NVIDIA B200 `a4-highgpu-8g`**, **NVIDIA H200 `a3-ultragpu-8g`**, **NVIDIA H100 `a3-megagpu-8g`**, **NVIDIA RTX PRO 6000 Blackwell `g4-standard`**, **NVIDIA L4 `g2-standard`**) with device-for-device parity against **Cloud TPU7x (Ironwood)** and **Cloud TPU v6e (Trillium)** across both **LLM** (`$/1M tokens`) and **Computer Vision / Geo-Perception** (`$/1M images`) workloads.

- **Live Demo (Cloud Run)**: [https://gpu-sizing-agent-1098179634941.us-central1.run.app/](https://gpu-sizing-agent-1098179634941.us-central1.run.app/)
- **Companion Tool — TPU Sizing Agent**: [https://tpu-sizing-agent-q2fm2rxu6a-uc.a.run.app/](https://tpu-sizing-agent-q2fm2rxu6a-uc.a.run.app/)
- **License**: Apache 2.0

---

## Key Features

### 1. Executive Overview (`1. Overview`)
- **5 Enterprise Use-Case Presets**:
  - **Conversational AI & Assistants** (`Llama-3.1-8B` / `Gemma-3-27B`)
  - **Agentic AI & High-Rate 70B Serving** (`Llama-3.3-70B` / `Qwen-2.5-72B`)
  - **Long-Context & Frontier MoE RAG** (`Qwen3.5-397B-A17B` / `DeepSeek-V3 671B`)
  - **Frontier Model Training & RL** (`70B–671B Pre-Training, SFT & GRPO`)
  - **Vision, Geo-Perception & Batch CV** (`SigLIP2-Giant`, `ConvNeXt`, `EfficientNet`, `MMDetection` / Point-Cloud hybrid fleets)
- **Workload Lens & Pricing Basis Switchers**: Instantly toggle between **Real-Time Serving**, **Fine-Tuning (SFT/RL)**, and **Pre-Training** across **On-Demand**, **1-Year CUD**, and **3-Year CUD** reference rates.
- **Visual Multi-Platform TCO & Fleet Comparison Bars**: Side-by-side fleet size, monthly spend, and unit economics (`$/1M tokens` or `$/1M images`) with live GCE zone verification across 43 Google Cloud regions.

### 2. Guided Silicon Picker (`2. GPU Recommender`)
- **Multi-Factor Scoring Engine**: Dynamically evaluates and ranks Google Cloud GPU families (`B200`, `H200`, `H100`, `G4 96GB`, `L4 24GB`) alongside **Cloud TPU7x** and **Cloud TPU v6e** parity options across:
  1. **Optimization Priority**: `Lowest Cost`, `Strict Low Latency (TTFT/TPOT)`, `Maximum Compute Throughput & HBM`, or `Immediate Regional Capacity`.
  2. **Model Parameter Scale**: `< 14B`, `14B to 32B`, `32B to 120B`, `200B+ Frontier & MoE`, plus a **Long-Context (`>= 128K tokens`) Tiebreaker**.
     - **Specific open-weight model (v1.5.0)**: optionally pick `DeepSeek-V4.1-Flash`, `GLM-5.3`, `GLM-5.3-Flash`, `Hy4 flash` or `Kimi K3.1 Pro`. The recommender then uses that model's memory fit (FP8 and 4-bit weights vs. memory per 8-GPU node) to rank GPUs, shows how many nodes a replica needs on each node type and whether tensor parallelism has to cross nodes, and lists the evidence behind the ranking.
  3. **Workload Nature**: `Real-Time Serving`, `Overnight Batch & Extraction`, `Fine-Tuning (SFT/RLHF)`, `Foundation Pre-Training`, or **`Computer Vision, Geo-Perception & Batch Media`**.
  4. **Technical Deep-Dive**: Serving runtime (`vLLM / llm-d`, `TensorRT-LLM / Dynamo`, `SGLang`) and target regional scope.

### 3. Engineering Cockpit (`3. Engineering Cockpit`)
- **Domain A — LLM Inference Serving Sizing (Empirical + Roofline Physics)**:
  - **Empirical Benchmark Mode** (`tok/s/GPU` + utilization headroom) & **Roofline Physics (`llm-d`) Mode** (disaggregated Prefill & Decode pools + KV Cache HBM bar).
  - **Open-weight frontier MoE presets (v1.5.0)**: `DeepSeek-V4.1-Flash`, `GLM-5.3`, `GLM-5.3-Flash`, `Hy4 flash`, `Kimi K3.1 Pro`. None of them has a measured throughput, so these presets are **roofline only**: Empirical mode is disabled and labelled "not measured".
  - **Memory Fit by 8-GPU Node Type (v1.5.0)**: for the current parameter count, at FP8 and at 4-bit, on `g4-standard-384`, `a3-megagpu-8g`, `a3-ultragpu-8g` and `a4-highgpu-8g`: fits one GPU? fits one node? GPUs needed, nodes per replica, cross-node tensor parallelism. A `4-bit (0.5 byte/param)` precision option was added next to FP8 and BF16.
- **Domain B — Model Training Sizing (`6 * N * D` Physics & ZeRO-3 Sharding)**:
  - Computes total training FLOPs, cluster duration, GPU-days, ZeRO-3 / FSDP HBM footprint, and **GKE NodePool Terraform**.
- **Domain C — Vision / CV & Legacy Cloud Fleet Migration Sizing (`Img/s` + Legacy GPU Mapper)**:
  - **Batch CV & Data Gravity Physics**: Sizes queue-driven visual pipelines from `Daily New Images + Monthly Re-runs`, `Raw Payload (MB/img -> TB/day read)`, K8s microservice deployment count (1-GPU / 1-Chip granular slices vs. multi-model MPS packing), and monthly retraining GPU-hours, outputting **`$/1M Images`** unit economics.
  - **Empirical `TPU v6e` vs. Single-GPU (`G4` / `H100` / `A100`) Benchmark Anchors + Production Triage** (`torch.compile(dynamic=False)`, `batch=8`, host-fed, verified on 64 real COCO images; 1 `TPU v6e` chip = 1 device vs. 1 single-die GPU):
    - **Heavy Vision Transformer (`SigLIP2-Giant 384px`, 1.16B)**: `TPU v6e` leads at **`~195 img/s` (`FP32`, `63/64` recall)** vs. **`~133 img/s` (`H100`)**, **`~87 img/s` (`G4`)**, and **`~58 img/s` (`A100 80GB`)** with `FP32 + TF32` (`64/64` recall). `BF16` degrades real-image retrieval recall (`55–56/64`) on **both** GPU and TPU; PyTorch also defaults `cuda.matmul.allow_tf32=False` (`13–33 img/s` trap until `TF32` is enabled). XProf on `TPU v6e` confirms **`84.7%` pure device compute** (`86%` duty cycle, `4.61 GiB` peak HBM).
    - **Light CNN Classifiers (`ConvNeXt-Tiny` & `EfficientNet-B0 224px`, `BF16`, `62–63/64` top-1)**: Single-GPU **`G4` (`g4-standard-48`) leads at `4,854–5,520 img/s`**, ahead of **`H100` (`2,371–3,782`)**, **`TPU v6e` (`1,829–2,285`)**, and **`A100 80GB` (`1,203–1,911`)**, with ~2/3 of step time governed by Host↔Device PCIe transfer & CPU image decode.
    - **Custom-CUDA Detectors & Host Physical-Core Parity**: Isolates `MMDetection / MMCV` detectors onto single-GPU `g4-standard-48` (`96 GB`, `48 vCPU = 24 physical Turin cores`, whereas `a2-ultragpu-1g` has only `12 vCPU = 6 physical cores`), while standard PyTorch ViT pods target `ct6e-standard-1t` single-chip slices. Model code is unchanged on `G4`, but the runtime image must be rebuilt: prebuilt `CUDA 12.9` `torchvision` ops fail on `G4` (`no kernel image is available for execution on the device`); `CUDA 12.8 / 13.0` wheels or a source build work, and `MMCV` builds from source. Detectors do **not** run on `TPU v6e` today (`nms`, `roi_align`, `deform_conv2d` are not implemented in TorchTPU).
  - **Cloud-to-Cloud Legacy GPU Migration Mapper**: Maps source AWS / Azure fleets (`A10/A10G`, `L40S`, `T4`, `A100`, `H100`) to die-aligned GCP GPU & TPU replacements (including `a3-highgpu-1g/2g/4g/8g` + DWS for retraining), exporting ready-to-paste **CCA Capacity Briefs** and **GKE Hybrid NodePool Terraform**.

---

## Open-Weight Frontier LLM Presets (v1.5.0)

All specifications below were read from the primary sources on 2026-12-07. The same sources are recorded next to each number in `OPEN_WEIGHT_MODELS` in `app.js` and linked from the UI.

| Model (Hugging Face repo) | Total parameters | Active per token | Max context | Released weight format | License | Sources |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **DeepSeek-V4.1-Flash** (`deepseek-ai/DeepSeek-V4.1-Flash`) | 552B backbone + 196B Engram memory (card). 763.2B tensor elements in the checkpoint (HF metadata); **763B used for memory fit** | 8B prefill / 16B decode (card); 16B used | 1M (card); 1,048,576 (`config.json`) | FP8 with FP4 experts (`config.json`) | MIT | [card](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash), [config](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash/blob/main/config.json), [HF API](https://huggingface.co/api/models/deepseek-ai/DeepSeek-V4.1-Flash) |
| **GLM-5.3** (`zai-org/GLM-5.3`) | **753.3B** (HF metadata). Not stated on the Z.ai card; AWS Bedrock card: 753B (744B excluding the multi-token-prediction layer) | **~40B — unverified against a vendor source** (AWS Bedrock card; vLLM recipe lists 743B / 39B) | 1M, 128K max output (Z.ai docs); 1,048,576 (`config.json`) | FP8 e4m3 (`config.json`) | custom `glm-5.3` | [card](https://huggingface.co/zai-org/GLM-5.3), [HF API](https://huggingface.co/api/models/zai-org/GLM-5.3), [Z.ai docs](https://docs.z.ai/guides/llm/glm-5.3), [AWS Bedrock card](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-zai-glm-5-3.html) |
| **GLM-5.3-Flash** (`zai-org/GLM-5.3-Flash`) | **320B** (card); 321.3B (HF metadata) | **18B** (card) | 1M (Z.ai docs); 1,048,576 (`config.json`) | FP8 e4m3 (`config.json`) | MIT | [card](https://huggingface.co/zai-org/GLM-5.3-Flash), [config](https://huggingface.co/zai-org/GLM-5.3-Flash/blob/main/config.json), [Z.ai docs](https://docs.z.ai/guides/llm/glm-5.3-flash) |
| **Hy4 flash** (`tencent/Hy4-flash`) | **220B** including 64B Engram (n-gram embedding) parameters (card); 220.3B (HF metadata) | **12B** (card; table: text 11.3B + vision 0.43B) | 1M = 1,048,576 (card) | BF16; FP8 variant `tencent/Hy4-flash-FP8` (card) | Tencent Hy License (custom) | [card](https://huggingface.co/tencent/Hy4-flash), [HF API](https://huggingface.co/api/models/tencent/Hy4-flash) |
| **Kimi K3.1 Pro** (`moonshotai/Kimi-K3.1-Pro`) | **2.8T** (card); 2,780.1B (HF metadata); **2,780B used for memory fit** | **104B** (card) | 1,048,576 (card) | MXFP4 weights / MXFP8 activations, quantization-aware trained (card) | Kimi K3.1 Pro License (custom) | [card](https://huggingface.co/moonshotai/Kimi-K3.1-Pro), [license](https://huggingface.co/moonshotai/Kimi-K3.1-Pro/blob/main/LICENSE), [HF API](https://huggingface.co/api/models/moonshotai/Kimi-K3.1-Pro) |

Notes:

- **Unverified**: the GLM-5.3 active-parameter count. The Z.ai model card and docs do not state it. The UI flags it as "Unverified".
- **Kimi**: Kimi K3.1 Pro (Hugging Face repo created 2026-11-02) is the newest Moonshot model whose weights are published; its card calls it "open-weight" and the repository is not gated. Its 4-bit (MXFP4) format is native, so 4-bit is the primary precision for this model and the FP8 row is hypothetical.
- **No measured throughput**: none of these models has a tok/s measurement on any Google Cloud GPU. The presets use the roofline method only. The roofline is an upper bound that leaves out tensor-parallel communication loss.
- **Example workload**: the presets reuse the workload inputs of the existing `Qwen3.5-397B-A17B` preset (7.2M tok/min, 8,192-token prompts, 1,024-token outputs). These are inputs, not model data. The 1M-token figure is each model's maximum context.

### Memory fit rule and results

Weights: FP8 = 1 byte per parameter, 4-bit = 0.5 byte per parameter. KV-cache headroom: 15% of GPU memory is kept free (KV cache, activations, runtime) plus 10 GB — the same rule the sizing engine already used to pick the tensor-parallel degree.

`GPUs needed = ceil((weights + 10 GB) / (0.85 × GB per GPU))`, `nodes per replica = ceil(GPUs needed / 8)`. More than one node per replica means tensor parallelism across nodes.

GPUs needed (nodes per replica) per 8-GPU node type:

| Model | Precision | Weights | G4 `g4-standard-384` (768 GB) | H100 `a3-megagpu-8g` (640 GB) | H200 `a3-ultragpu-8g` (1,128 GB) | B200 `a4-highgpu-8g` (1,440 GB) |
| :--- | :--- | ---: | :---: | :---: | :---: | :---: |
| DeepSeek-V4.1-Flash | FP8 | 763 GB | 10 (2 nodes) | 12 (2 nodes) | 7 (1 node) | 6 (1 node) |
| | 4-bit | 382 GB | 5 (1) | 6 (1) | 4 (1) | 3 (1) |
| GLM-5.3 | FP8 | 753 GB | 10 (2 nodes) | 12 (2 nodes) | 7 (1 node) | 5 (1 node) |
| | 4-bit | 377 GB | 5 (1) | 6 (1) | 4 (1) | 3 (1) |
| GLM-5.3-Flash | FP8 | 320 GB | 5 (1) | 5 (1) | 3 (1) | 3 (1) |
| | 4-bit | 160 GB | 3 (1) | 3 (1) | 2 (1) | 2 (1) |
| Hy4 flash | FP8 | 220 GB | 3 (1) | 4 (1) | 2 (1) | 2 (1) |
| | 4-bit | 110 GB | 2 (1) | 2 (1) | 2 (1) | 1 (1, single GPU) |
| Kimi K3.1 Pro | 4-bit (native) | 1,390 GB | 18 (3 nodes) | 21 (3 nodes) | 12 (2 nodes) | 10 (2 nodes) |
| | FP8 (hypothetical) | 2,780 GB | 35 (5 nodes) | 42 (6 nodes) | 24 (3 nodes) | 19 (3 nodes) |

Recommendation (Guided Silicon Picker with the model selected, real-time serving, global region):

| Model | Lowest Cost | Strict Low Latency | Max Throughput | Immediate Capacity |
| :--- | :--- | :--- | :--- | :--- |
| DeepSeek-V4.1-Flash | `a3-ultragpu-8g`, 1 node per replica | `a4-highgpu-8g`, 1 node | `a4-highgpu-8g`, 1 node | `a3-ultragpu-8g`, 1 node |
| GLM-5.3 | `a3-ultragpu-8g`, 1 node | `a4-highgpu-8g`, 1 node | `a4-highgpu-8g`, 1 node | `a3-ultragpu-8g`, 1 node |
| GLM-5.3-Flash | `a3-ultragpu-8g`, 1 node | `a4-highgpu-8g`, 1 node | `a4-highgpu-8g`, 1 node | `a3-ultragpu-8g`, 1 node |
| Hy4 flash | `a3-ultragpu-8g`, 1 node | `a4-highgpu-8g`, 1 node | `a4-highgpu-8g`, 1 node | `a3-ultragpu-8g`, 1 node |
| Kimi K3.1 Pro | `a3-ultragpu-8g`, 2 nodes | `a4-highgpu-8g`, 2 nodes | `a4-highgpu-8g`, 2 nodes | `a3-ultragpu-8g`, 2 nodes |

How the model-aware ranking works: the scores of the existing `200B+` tier are kept, every extra node a replica needs costs 18 points, and the generic reason texts are replaced by memory-fit sentences computed for the model.

---

## Verified Single-Device CV Benchmark Reference (`batch=8`, `torch.compile`, Host-Fed)

All four accelerators below are single-die (`1 TPU v6e chip = 1 TensorCore = 1 device` vs. `1 GPU`), measured at `batch=8` with host-to-device input transfer and device-to-host output copy per step, and validated against a CPU `FP32` reference on 64 real COCO images:

| Model (`image_size`) | Recall-Admissible Precision | Cloud TPU v6e (`1t`) | RTX PRO 6000 G4 (`1g`) | NVIDIA H100 80GB (`1g`) | NVIDIA A100 80GB (`1g`) |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **`SigLIP2-Giant` (`384px`)** | TPU `FP32` / GPU `FP32+TF32` (`63–64/64` NN) | **193–197 img/s** | 87 img/s | 133 img/s | 58 img/s |
| **`ConvNeXt-Tiny` (`224px`)** | `BF16` (`63/64` top-1) | 2,004–2,285 img/s | **5,334–5,520 img/s** | 3,726–3,782 img/s | 1,872–1,911 img/s |
| **`EfficientNet-B0` (`224px`)** | `BF16` (`62–63/64` top-1) | 1,829–2,201 img/s | **4,854–4,882 img/s** | 2,371–2,463 img/s | 1,203–1,232 img/s |

### Detectors, MoGe-2, L4 and CPU-only (public models, `batch=8`, images/s)

Default mode (no `torch.compile`) on 640x640 COCO images unless noted; one or two runs each. Public weights only.

| Model | TPU v6e (`1t`) | G4 (`1g`) | H100 (`1g`) | A100 80GB (`1g`) | L4 (`1g`) | C4A / C4 (48 vCPU, CPU only) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Faster R-CNN** (`torchvision`) | Cannot run | 116 | **139** | 72 | 24 | 4.9 / 2.3 |
| **RetinaNet** (`torchvision`) | Cannot run | 119 | **136** | 70 | 24 | 7.3 / 3.3 |
| **MMDetection Faster R-CNN + DCN** (incl. CPU preprocessing) | Cannot run | 88 | Not run | 33 | 23 | Not measured |
| **MoGe-2 ViT-L depth** (`FP32`, with post-processing) | 10.8 (Nov 3 image only) | **11.4** | 9.8 | 4.8 | Not measured | n/a / 0.43 |
| **`SigLIP2-Giant`** (`FP32+TF32`, compiled) | 193–197 | 87 | 133 | 58 | 12.9 | 2.5 / 2.0 |
| **`ConvNeXt-Tiny`** (`BF16`, compiled; CPU `FP32`) | 2,004–2,285 | 5,334–5,520 | 3,726–3,782 | 1,872–1,911 | 1,821–1,863 | 215 / 138 |
| **`EfficientNet-B0`** (`BF16`, compiled; CPU `FP32`) | 1,829–2,201 | 4,854–4,882 | 2,371–2,463 | 1,203–1,232 | 1,143–1,153 | 281 / 183 |

How these feed the calculator:

- **Detector archetype**: the `G4` rate is a planning placeholder for heavy high-resolution detectors, not a measurement. Only the ratios between GPUs come from the public detectors above (`H100` about 1.2x `G4`, `L4` about 0.2x `G4`). `H200`, `B200` and `TPU7x` values are extrapolations.
- **The MMDetection row includes CPU preprocessing** on hosts with 48 (`G4`), 12 (`A100`) and 16 (`L4`) vCPUs, so its ratios reflect the host as much as the GPU. Do not use it to derive GPU counts.
- **TPU v6e**: MoGe-2 runs only on the Nov 3, 2026 TorchTPU image, which is slower than the Aug 4 image on `SigLIP2` under `torch.compile` (about 159 vs 195 img/s). Only 1 of the 8 chips on a `ct6e-standard-8t` host was usable for independent models in these tests.
- **CPU only** is workable for the light classifiers and 10–25x slower than one `A100` or `G4` on detectors and large models.

---

## Hardware Catalog & TPU Device-Parity Reference

> **TPU Device-Parity Rules**:
> - **Cloud TPU7x (Ironwood)**: 1 chip = **2 dies (2 software devices)**, each with 1 TensorCore + **96 GB HBM3e** (`7.37 TB/s`, `2,307 TFLOPs FP8` / `1,153.5 TFLOPs BF16` per device; `4,614 FP8` / `2,307 BF16` per chip). A 4-chip TPU7x VM exposes **8 devices (768 GB HBM3e/VM)**, aligning **1:1 by device count** with an 8-GPU VM ([TPU7x Documentation](https://docs.cloud.google.com/tpu/docs/tpu7x)).
> - **Cloud TPU v6e (Trillium)**: 1 chip = **1 TensorCore + 2 SparseCores = 1 software device** with **32 GB HBM** (`1.60 TB/s`, `918 TFLOPs BF16` / `1,836 TOPs INT8` per chip). Supports single-chip `ct6e-standard-1t` (`1 chip = 1 device`), `4t`, and `8t` slices ([TPU v6e Documentation](https://docs.cloud.google.com/tpu/docs/v6e)).

| Platform | GCP Machine Series | Devices / VM | Memory / Device | Memory / VM | Bandwidth / Device | Peak Compute / Device |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **NVIDIA B200** | `a4-highgpu-8g` | 8 GPUs | 180 GB HBM3e | 1,440 GB | 8.00 TB/s | 4,500 TF FP8 / 2,250 BF16 |
| **NVIDIA H200** | `a3-ultragpu-8g` | 8 GPUs | 141 GB HBM3e | 1,128 GB | 4.80 TB/s | 1,979 TF FP8 / 989 BF16 |
| **NVIDIA H100** | `a3-megagpu-8g` | 8 GPUs | 80 GB HBM3 | 640 GB | 3.35 TB/s | 1,979 TF FP8 / 989 BF16 |
| **NVIDIA RTX PRO 6000** | `g4-standard` | 1–8 GPUs | 96 GB GDDR7 | 768 GB (8g) | 1.50 TB/s | 1,000 TF FP8 / 500 BF16 |
| **NVIDIA L4** | `g2-standard` | 1–8 GPUs | 24 GB GDDR6 | 192 GB (8g) | 0.30 TB/s | 242 TF FP8 / 121 BF16 |
| **Cloud TPU7x** | `tpu7x-standard-8t` | 8 Devices (4 Chips) | 96 GB HBM3e | 768 GB | 7.37 TB/s | 2,307 TF FP8 / 1,153.5 BF16 |
| **Cloud TPU v6e** | `ct6e-standard-1t/4t/8t` | 1 / 4 / 8 Devices | 32 GB HBM | 32–256 GB | 1.60 TB/s | 918 TF BF16 / 1,836 TOPs INT8 |

---

## Quick Start

### Run Locally
```bash
git clone https://github.com/nonelse1101/gpu-sizing-agent.git
cd gpu-sizing-agent
python3 server.py
# Open http://127.0.0.1:8765
```

### Deploy to Google Cloud Run

```bash
gcloud run deploy gpu-sizing-agent \
  --source=. \
  --region=us-central1 \
  --allow-unauthenticated
```

---

## Changelog

### v1.5.0 (2026-12-07)

- Added five open-weight frontier MoE serving presets and buttons: DeepSeek-V4.1-Flash, GLM-5.3, GLM-5.3-Flash, Hy4 flash, Kimi K3.1 Pro. Specifications and source URLs are in `OPEN_WEIGHT_MODELS`. Roofline sizing only; Empirical mode is disabled ("not measured").
- Added memory-fit math (`computeMemoryFit`) and a "Memory Fit by 8-GPU Node Type" panel in the Engineering Cockpit.
- Guided Silicon Picker: optional specific-model selector. Ranking uses the model's memory fit; the result shows nodes per replica and cross-node tensor parallelism.
- For these presets a replica that does not fit one 8-GPU node now spans whole nodes (`memAware`) instead of being capped at `TP=8`. Existing presets are unchanged.
- Added a `4-bit (0.5 byte/param)` precision option; total-parameter slider range raised to 3,000B.
- No pricing changes.

### v1.4.2

- Recalibrated detector and L4 anchors from measurements; corrected G4 and TPU v6e claims.

---

## Author & Contributions

- **Author**: **Felix Li** ([@nonelse1101](https://github.com/nonelse1101))

Contributions, issue reports, benchmark calibrations, and pull requests are welcome!
