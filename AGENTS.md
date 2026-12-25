# micael-pires-brand-web-library: agent guide

The guide for any agent (or person) working in this repository. It is vendor-neutral: an agent product that looks for
another file name gets a local, uncommitted file pointing here (for Claude Code, a git-ignored `CLAUDE.md` containing
`@AGENTS.md`).

## What it is for

The Micael Pires brand, whole: its hand-drawn inputs and configuration (`source/generator/input/`) and every asset
generated from them by brand-generator-web-library (`source/<item>/…`: SVG, PNG, favicon, PDF, text and a React
component per SVG). It replaces the `micael-pires-brand` repository (archived by the owner): its generated files were
proven byte-identical, and `source/generator/checksum.txt` started as their exact SHA-256 list.

## Layout

- `source/generator/input/`: the hand-drawn inputs (`icon/`, `name/`, `email/`; never changed but by the owner's
  drawing) and `index.json`, the brand's whole configuration (brand-generator-web-library's AGENTS.md documents every
  key); `source/generator/checksum.txt`: the SHA-256 of every generated file
- **generated** (never edit by hand; `pnpm brand-generate`): `icon/`, `logotype/`, `account-logotype/`,
  `application-logotype/`, `account/name/`, `application/name/`, `background/`, `name/`, `email/`,
  `website/`, `text/separator/` and the character folders, each folder with its files and `index.tsx`
- `source/brand-asset-check/`: the test that every generated file matches the checksum list and every component draws
  its SVG
- `source/license/`: the license texts, `portuguese.md` (binding) and `english.md` (translation)
- `.github/`: continuous integration, publishing and Dependabot, written by the tool's `workflow-sync` (do not edit by
  hand)
- `CHANGELOG.md`, `LICENSE.md` (the license hub), `README.md`, `SECURITY.md`, `llms.txt`, and the shared
  configurations

## How it differs from Sharadox

Its configuration is Sharadox's (`sharadox-brand-web-library`'s `source/generator/input/index.json`) with:

- no description and no product name phrases (no inputs);
- the logotype adds nothing beside the name (`logotype.add` empty);
- the applications' lockups (owner's decision, 2026-12-25): `logotype` is a list whose entries `account-logotype` and
  `application-logotype` draw "[icon] Micael Pires / Account" and "[icon] Micael Pires / Application" (with a slash,
  unlike a client's "[icon] Account"; Portuguese "Conta", "Aplicação") from the phrases `account/name` and
  `application/name` (`input/<product>/name/english|portuguese/index.txt`), drawn exactly like the main logotype
  (name style, gap 8, full scale), `left-to-right`, `square`, black and white, `parts: true` (the icon and the words as
  two drawings, for two links);
- business cards (`email` on `business-card`) in both color styles, left to right only.

`print.producer` is `sharadox-brand-generator`, which keeps the PDFs as the Rust generator wrote them.

## Commands

- **Install:** `pnpm install`.
- **Generate:** `pnpm brand-generate` (Inkscape, ImageMagick and the Geist fonts in `/usr/share/fonts/OTF`; the server
  has them); `pnpm brand-generate --no-image` skips the PNGs while iterating. Commit only after a full run. The skill
  `brand-library` in `sharadox-tool/agent/skill/` is the step-by-step. Continuous integration never regenerates.
- **Test:** `pnpm test:unit` (the checksum list and every component). **Build:** `pnpm build`. **Lint:** `pnpm lint`,
  `pnpm type-check`, `pnpm format:check`. **All:** `pnpm verify`.

## Rules

Read the workspace guide (`../sharadox-tool/AGENTS.md`) first. Here:

- **The inputs are the source:** never edit a generated file; change the inputs, the configuration, or the generator
  (brand-generator-web-library), then `pnpm brand-generate`.
- Worktrees and the branch flow (`worktree-create`, `ship`, `check`, `merge`); never push to `index` or `development`.
- American English, no abbreviations; every version has its `CHANGELOG.md` entry (`sharadox bump`).
- **npm:** a public package published through npm Trusted Publishing from `publish.yml`.
- **License:** Sharadox Verifiable Source License; the brand grants no rights.

## Specialist agent

An agent opened here is its specialist: it takes work from the orchestrator, ships it with the tool, and reports back.
It changes only this repository; the generator's changes go to brand-generator-web-library.
