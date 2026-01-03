# GHCP CALM Testbed

A small testbed demonstrating GitHub Copilot integration with FINOS CALM workflows and documentation generation.

## Project Summary

- This repository is a demonstration of using the FINOS Common Architecture Language Model (CALM) together with GitHub Copilot chat-mode to generate architecture artifacts and documentation.
- It includes example CALM patterns and a generated payment-system architecture (`docs/payment-system.architecture.json`).
- A Docusaurus-built documentation site is present under `docs/calm/html/build` (static site output).

## What's in this repo

- `docs/ghcp_chat_log.md` — A chat log and walkthrough showing how GitHub Copilot + CALM were used to generate the sample architecture and run `calm-cli` commands. The chat log documents:
  - The requirement that the example CALM prompts reference `Claude Sonnet 4.5` in the CALM frontmatter.
  - Installation and use of the CALM CLI (`@finos/calm-cli`).
  - Example `calm` help output and commands (`generate`, `validate`, `server`, `template`, `docify`, `copilot-chatmode`, etc.).
  - Activating `calm copilot-chatmode` to enable a Copilot chat-mode augmented by CALM prompts.
  - The creation of `docs/payment-system.architecture.json` (a sample Payment Processing System) including:
    - Nodes: `customer`, `payment-gateway`, `payment-processor`, `transaction-db`, `fraud-detection`, `notification-service`.
    - Relationships connecting gateway → fraud detection, gateway → processor, processor → DB, fraud → DB, gateway → notification, and the customer → gateway actor interaction.
    - Flows: `successful-payment-flow` and `fraud-rejection-flow` with sequence steps and metadata (SLA, throughput, fraud rates, etc.).
  - Example commands used (creating the JSON, validating with `calm validate`, and hinting at running `calm docify` / `calm server`).

## Quick Start

- View the static documentation site (already built) by opening the built `index.html` in a browser:

  ```bash
  $ cd docs/calm/html
  
  $ npm install
  
  $ npm run build
  
  $ npm run serve

  #  Open browser at `http://localhost:3000`

  ```




- Install `calm-cli` (if you want to reproduce flows):

  ```bash
  npm install -g @finos/calm-cli
  ```

- Typical `calm` commands referenced in the chat log:

  - Help: `calm --help`
  - Enable VSCode/Copilot chat-mode integration: `calm copilot-chatmode`
  - Validate an architecture: `calm validate -a docs/payment-system.architecture.json -f pretty`
  - Generate docs/site: `calm docify -a docs/payment-system.architecture.json -o docs/calm` (example — consult your `calm-cli` version for exact flags)

## Files of interest

- `docs/ghcp_chat_log.md` — The full chat log and step-by-step terminal commands used in the demonstration.
- `docs/payment-system.architecture.json` — The sample CALM architecture generated during the demo.
- `docs/calm/html/build/` — Built documentation site (static).
- `.github/chatmodes/calm-prompts/` — CALM prompt files used by Copilot chat-mode (referenced by the chat log).

## Notes & Next Steps

- The chat log documents using Copilot + CALM prompts for architecture generation; if you want to reproduce the demo, ensure you have the required CALM CLI and any model frontmatter requirements mentioned in the prompts (the log references `Claude Sonnet 4.5`).

---

Generated on 2026-01-03 — summary created from `docs/ghcp_chat_log.md`.
