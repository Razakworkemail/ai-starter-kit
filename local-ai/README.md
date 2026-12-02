# Run a model on your own computer

This guide is for people who want a private or offline assistant, or a free way to practise, using the instruction files and prompts in this kit.

A local model runs on your machine. After the download, you do not need to send the chat to a company in the cloud. That is the main advantage. The main trade-off is quality and speed: a laptop model is usually weaker and slower than ChatGPT, Claude, Gemini, or Grok, unless you have a strong graphics card (GPU) and a larger model that fits on it.

The names and download sizes below were checked against the public catalogue at [ollama.com/library](https://ollama.com/library) in December 2026. The catalogue changes. Confirm a model name and its size on that page (or in LM Studio's catalogue) before you download it.

## Three pieces, and what each one is for

You only need one runner to start. The chat UI is optional.

| Piece | What it is | Start here |
| --- | --- | --- |
| **Ollama** | A free app and command-line tool that downloads official models and runs them. Good if you are happy typing a short command, or you want other apps to connect to a local server. | [ollama.com/download](https://ollama.com/download) |
| **LM Studio** | A free desktop app with a catalogue, a download button, and a chat window. The most comfortable starting point if you would rather not use a terminal. | [lmstudio.ai](https://lmstudio.ai) |
| **Open WebUI** | A ChatGPT-style window in your browser that talks to a runner you already have (usually Ollama, sometimes LM Studio). Useful if you want a richer chat UI, multiple conversations, or a documents feature later. It does not include a model of its own. | [Open WebUI quick start](https://docs.openwebui.com/getting-started/quick-start/) |

Typical setups:

- **Simplest:** install LM Studio, download a model, chat inside the app.
- **Simple and scriptable:** install Ollama, run `ollama run …`, chat in the terminal, or connect another app to `http://localhost:11434`.
- **Browser chat on top of Ollama:** install Ollama, then Open WebUI. Open WebUI's docs recommend Docker for most people. If Open WebUI is running in Docker on the same machine as Ollama, it usually looks for Ollama at `http://host.docker.internal:11434`.
- **Browser chat on top of LM Studio:** start LM Studio's local server (Developer tab, or `lms server start`). The default is `http://localhost:1234`. In Open WebUI, add an OpenAI-compatible connection to `http://localhost:1234/v1`. If Open WebUI is in Docker, use `http://host.docker.internal:1234/v1` instead of `localhost`.

You do not need all three tools.

## Memory, not marketing: can your computer run it?

Two resources matter:

- **VRAM** — memory on a dedicated GPU (NVIDIA or AMD), or the **unified memory** that Apple silicon Macs share between CPU and GPU. This is what you want a model to fit in if you care about speed.
- **System RAM** — ordinary computer memory. Ollama and LM Studio can spill part of a model into RAM (and even to disk) if VRAM is tight. It will still run, often much more slowly.

On Windows, look in Task Manager > Performance for your GPU and its dedicated memory, and for RAM. On an Apple silicon Mac, the memory figure in “About This Mac” is unified memory. On Linux, `nvidia-smi` reports NVIDIA VRAM if those drivers are installed.

Leave a few gigabytes free for the operating system, the chat app, and the **context window** (the amount of conversation plus any pasted documents the model keeps in memory). A long paste or a large system prompt uses more memory than a short chat.

## What a “quant” is, and why Q4_K_M is the usual start

Models are often distributed in a compressed form called a **quantization**, or **quant**. The original weights might be 16-bit. A 4-bit quant stores them in roughly a quarter of that space, with a small quality cost.

In GGUF files (the format LM Studio uses, and that Ollama uses under the hood) you will see names such as `Q4_K_M`, `Q5_K_M`, `Q8_0`, and `F16`.

- **Q4_K_M** is the usual starting point: a medium 4-bit quant that balances size and quality. [Ollama's default](https://github.com/ollama/ollama/issues/1543) for library models is Q4_K_M. Hugging Face's Ollama integration also defaults to Q4_K_M when that file is present.
- **Q5_K_M** or **Q6_K** use more memory and often look a little cleaner. Worth a try if you have headroom.
- **Q8_0** is close to the uncompressed model and needs roughly twice the memory of Q4.
- **Q2** / **Q3** and other very small quants save memory but can become noticeably worse (broken reasoning, shaky instruction following). Avoid these until you know you have no other option.
- **F16** / **FP16** is essentially uncompressed. It is the quality ceiling and the memory ceiling.

In LM Studio, pick the quant on the download screen. In Ollama, a plain tag such as `qwen3:8b` already points at the library default (typically a 4-bit build). Other quants, when published, appear as longer tags on the model's library page.

A rough planning figure for **Q4_K_M weights** is about **0.5–0.6 GB per billion parameters**, plus memory for the conversation and the app. Published GGUF files are often close to that: for example, a Qwen3 8B Q4_K_M file is about 5 GB, and a Qwen3 32B Q4_K_M file is about 20 GB. Plan a couple of extra gigabytes on top for a short chat, and more if you raise the context window.

## Choosing a size that fits

Parameter count (“8B”, “14B”, “32B”) is the main size knob. Bigger is generally more capable and more demanding.

The table below is a **planning guide for dense models at Q4_K_M with a short context**. It is not a guarantee. Mixture-of-experts models, vision models, and long context windows change the numbers. Always read the file size on the model page.

| Dedicated VRAM or unified memory you can spare | A realistic first target at Q4_K_M | Example tags that existed on [ollama.com/library](https://ollama.com/library) in December 2026 |
| --- | --- | --- |
| CPU only, or 8 GB of RAM with no useful GPU | Small models. Expect slowness. Start tiny and only go up if the response time is tolerable. | `llama3.2:1b`, `llama3.2:3b`, `qwen3:1.7b`, `qwen3:4b`, `gemma3:1b`, `gemma3:4b`, `phi4-mini` |
| About 8 GB VRAM, or 8–16 GB unified memory | Around 7B–8B, or a slightly larger official small variant. Official Ollama docs recommend about 8 GB available for `gemma4:e2b`. | `llama3.1:8b`, `qwen3:8b` (library size listed at 5.2 GB), `mistral`, `gemma4:e2b` |
| About 12–16 GB VRAM | Around 12B–14B | `qwen3:14b` (library size listed at 9.3 GB), `phi4`, `gemma3:12b` |
| About 24 GB VRAM | Around 27B–32B | `qwen3:32b` (library size listed at 20 GB), `gemma3:27b` |
| 48 GB and above | 70B-class models become possible at Q4, still tight once context grows | `llama3.3:70b`, `llama3.1:70b` |

If a model barely fits, lower the context length in the app rather than immediately jumping to a harsher quant.

For **coding practice**, a code-specialised model can help. `qwen2.5-coder` (sizes from 0.5B to 32B) was in the Ollama library when this was written. For **general chat and writing**, start with a general model such as `qwen3` or `llama3.1` at a size that fits.

Pull only what you will use. These files are large.

## Path A: LM Studio (no terminal required)

1. Download and install LM Studio from [lmstudio.ai](https://lmstudio.ai).
2. Open the catalogue or Discover view and search for a model family (for example Qwen or Llama).
3. Choose a file whose size fits the table above. Prefer a **Q4_K_M** build if it is listed.
4. When the download finishes, open a new chat, select that model, and send a short test: “Reply with one sentence that you are running locally.”
5. To use this kit, paste an [instruction file](../instructions/) into the system prompt, or paste a [prompt](../prompts/) as the first message.
6. Optional: in the Developer view, start the local server (default `http://localhost:1234`) if you want Open WebUI or another app to use the same model.

## Path B: Ollama

1. Install from [ollama.com/download](https://ollama.com/download).
   - macOS or Linux (official install script): `curl -fsSL https://ollama.com/install.sh | sh`
   - Windows (official install script, in PowerShell): `irm https://ollama.com/install.ps1 | iex`
   You can also use the installer on the download page. Read a script before you pipe it into a shell if you prefer to be cautious.
2. On Linux, start the server with `ollama serve` if it is not already running. On macOS and Windows, opening the app is usually enough.
3. Run a model, for example:

   ```bash
   ollama run llama3.2:3b
   ```

   Ollama downloads the model the first time, then opens a chat. Type `/bye` to leave.

4. Useful commands: `ollama list` (what you have), `ollama pull <name>` (download without chatting), `ollama ps` (what is loaded, and whether it is on GPU or CPU).
5. The local API, if another app needs it, is `http://localhost:11434`.

Official getting-started notes live at [docs.ollama.com/quickstart](https://docs.ollama.com/quickstart).

## Path C: Open WebUI on top

Follow the current [Open WebUI quick start](https://docs.openwebui.com/getting-started/quick-start/). The project recommends Docker for most installations. A typical published command maps the UI to port 3000 on your machine.

Open WebUI has no model of its own. Install and start Ollama or LM Studio first, then connect it as described at the top of this guide. Sign in to Open WebUI when asked — that account is local to your install, not a download from the model catalogue.

Once it is running, paste an instruction file into the system prompt or a model preset, and use the prompts in this kit as user messages.

## Good habits

- **Treat answers as drafts.** Local models, like cloud ones, invent facts. They can also be more confident and less capable at the same time. Check anything that matters.
- **Do not paste secrets** into a cloud tool. A local model is a better place for private notes, but the chat history still lives on your disk — protect the machine.
- **Read the model licence.** Llama, Gemma, and others have acceptable-use or attribution terms. The library page links to them.
- **One model at a time** if you are short on memory. Unload or quit the app before opening a second large model.
- **This kit stays tool-agnostic.** The same instruction file should work in LM Studio, Open WebUI, or a cloud assistant. You may need a slightly more capable model for long workflows (the [skills](../skills/)) than for a short prompt.

## What this guide does not cover

It does not recommend modified “uncensored” or refusal-stripped models. It does not cover training a model from scratch, which is expensive, or fine-tuning, which needs more tooling and usually a stronger GPU. It also does not walk through paid cloud-hosted “local-style” APIs. If you want to customise behaviour, start with the instruction files in this repository; that is the safe, cheap step.
