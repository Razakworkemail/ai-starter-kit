# AI Starter Kit

**Browse it online:** [razakworkemail.github.io/ai-starter-kit](https://razakworkemail.github.io/ai-starter-kit/)

A public, tool-agnostic kit of **instruction files**, **prompts**, and **reusable skills** for business analysis, Power BI, SQL, Excel, job applications, and front-end practice — plus a practical guide to running a model on your own computer.

You can use this with ChatGPT, Claude, Gemini, Grok, Cursor, a local model in LM Studio or Ollama, or any other assistant that accepts a system / project prompt. Nothing here is locked to one vendor.

The kit is maintained by [Razak Saleh](https://github.com/Razakworkemail), a Business Operations Analyst in Singapore. The examples lean toward operations, reporting, and UAT because that is the work these files were written to support. They are written so other people can use them too.

## What's in the kit

```text
ai-starter-kit/
  instructions/   Standing instructions you give an assistant once
  prompts/        Paste-ready prompts for a single task
  skills/         Multi-step workflows in SKILL.md format
  local-ai/       How to run a model offline (Ollama, LM Studio, Open WebUI)
```

| Folder | Start here | What you get |
| --- | --- | --- |
| [instructions/](instructions/) | [instructions/README.md](instructions/README.md) | Six instruction files: BA / requirements, Power BI and DAX, SQL tutor, Excel automation, job-hunt / CV tailoring, HTML / JS coding buddy |
| [prompts/](prompts/) | [prompts/README.md](prompts/README.md) | Six prompts: UAT test cases, BRD / user stories, meeting notes to actions, a data-cleaning plan, a dashboard critique, a weekly time-block plan |
| [skills/](skills/) | [skills/README.md](skills/README.md) | Four workflows: requirements to UAT, dashboard from a business question, a SQL practice session, a job-application pack |
| [local-ai/](local-ai/) | [local-ai/README.md](local-ai/README.md) | How to install a runner, pick a quant such as Q4_K_M, and choose a model size that fits your memory |

## A five-minute first use

1. Open the file that matches the job, for example [instructions/sql-learning-tutor.md](instructions/sql-learning-tutor.md) or [prompts/uat-test-case-writer.md](prompts/uat-test-case-writer.md).
2. Copy the whole file (or the block under **Paste this**) into your assistant:
   - **ChatGPT, Claude, Gemini, Grok:** paste into custom instructions, a project, a Gem, or the first message of a new chat.
   - **Cursor or similar coding agents:** save the instruction file as `AGENTS.md` or `CLAUDE.md` in the project, or add it to the agent's rules.
   - **LM Studio or Open WebUI:** paste it into the system prompt / default prompt for that chat.
3. Underneath, paste *your* material: a job description, a draft measure, a meeting transcript, or a short brief. Never paste confidential work data into a tool you do not trust with it. For sensitive files, use a [local model](local-ai/README.md).
4. Read the answer with the same care you would give a junior colleague. Assistants invent details when they are unsure. The instruction files tell the model not to do that — you still have to check.

## How the three types of file differ

- **Instruction files** set the role, the quality bar, and the rules for a whole conversation. Use one when you will stay on the same kind of work for a while.
- **Prompts** are for one task. Paste, fill in the placeholders, and get a structured deliverable.
- **Skills** are step-by-step workflows. If your tool supports skills (a `SKILL.md` the assistant can load when the task matches), point it at the `skills/` folder. If it does not, open the `SKILL.md` and follow the steps, or paste the file at the start of the chat.

You do not need all three at once. Most people start with one instruction file and one or two prompts.

## Principles baked into every file

- **No invented facts.** Missing numbers, owners, or system behaviour are flagged, not filled in.
- **No private data in this repo.** There are no employer internals, phone numbers, or email addresses here. Keep yours out of public forks too.
- **Show the working.** Drafts come with assumptions, open questions, and a way to test the result.
- **Tool-agnostic.** Where a step is product-specific (Power BI Desktop, Excel for Microsoft 365, SQL Server vs PostgreSQL), the file says so and asks you which one you have.

## Local models

Cloud assistants are usually stronger than what a laptop can run. A local model is still useful when you want privacy, offline access, or a free way to practise. The [local AI guide](local-ai/README.md) covers Ollama, LM Studio, and Open WebUI, and how to pick a quantization (Q4_K_M is the usual starting point) from the memory you actually have.

The models named in that guide were checked against the public catalogue at [ollama.com/library](https://ollama.com/library) in December 2026. The catalogue changes, so confirm a name there before you download it.

## Licence

[MIT](LICENSE). Use, copy, and adapt freely. If you publish a changed version, keep the copyright notice.

## Links

- Portfolio: [razakworkemail.github.io](https://razakworkemail.github.io/)
- GitHub: [github.com/Razakworkemail](https://github.com/Razakworkemail)
