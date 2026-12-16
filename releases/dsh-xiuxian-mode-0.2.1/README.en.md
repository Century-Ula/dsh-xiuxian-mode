# dsh-xiuxian-mode (DS Cultivation Mode standalone plugin)

English | [简体中文](README.md)

[Download the latest release](https://github.com/Century-Ula/dsh-xiuxian-mode/releases/tag/v0.2.0) · [Changelog](https://github.com/Century-Ula/dsh-xiuxian-mode/blob/main/CHANGELOG.md) · [License](https://github.com/Century-Ula/dsh-xiuxian-mode/blob/main/LICENSE)

<!-- info:overview -->
## Overview

`dsh-xiuxian-mode` is a **prompt-only plugin** for DeepSeek Harness (DSH) users. It injects the "Domain-Distinguishing Cultivator" behavioral specification into the system prompt: first identify which domain a question belongs to and which method it uses, then give a conclusion with evidence strength, boundary conditions, and explicit uncertainty. It is intended for Chinese- and English-speaking users who want more restrained, checkable answers. It registers no tools, exposes no HTTP routes, writes no persistent state, and does not depend on a task-board plugin or any other plugin.

<!-- info:features -->
## Features

- **Main prompt section `dsh-xiuxian-mode:prompt` (order 56)**: role definition, core principles, a level router chosen by question complexity, the internal nine-dimension domain analysis, and the output rule "conclusion → evidence → boundaries".
- **Reference section `dsh-xiuxian-mode:library` (order 57)**: injects three training resources in order — the domain-boundary question bank (12 pairs of a main field and an adjacent misleading field), the tribulation stress tests (5 scenarios), and the progression rubric (6 stages plus assessment discipline).
- Both sections register a function-form `text` with interpolation disabled. Edit `prompt/*.md` and restart DSH to apply changes; no code change is required.
- For high-risk topics such as health, law, and finance, the prompt asks the model to say "general information only, confirm with a professional". This is a prompt-level behavioral convention, not a separate moderation service, and it cannot replace the model's own judgment.

<!-- info:requirements -->
## Requirements and dependencies

- DeepSeek Harness (DSH) with support for `dsh.profile.bundles`.
- Node.js **>= 20**, using ESM (`"type": "module"`).
- **No third-party runtime dependencies and no build step**; `package.json` declares only the Node version, export entry, test script, and DSH bundle patch.
- The plugin runs entirely locally and needs no API keys. Do not put personal profile configuration into the release package.

<!-- info:installation -->
## Installation

The example below uses the neutral installation directory `C:/plugins/dsh-xiuxian-mode`; on Windows use your preferred drive, and on Unix use the equivalent path.

1. Download `dsh-xiuxian-mode-0.2.0.tar.gz` from the [v0.2.0 release page](https://github.com/Century-Ula/dsh-xiuxian-mode/releases/tag/v0.2.0) (or take it from `releases/dsh-xiuxian-mode-0.2.0/` in the repository).
2. Extract it into a dedicated directory such as `C:/plugins/dsh-xiuxian-mode`. The archive uses root-level paths, so that directory should then directly contain `package.json`, `lib/`, `prompt/`, and the other files — 14 in total.
3. Add the directory to `dependencies` in your DSH profile's `package.json`:

   ```json
   {
     "dependencies": {
       "dsh-xiuxian-mode": "link:C:/plugins/dsh-xiuxian-mode"
     }
   }
   ```

4. Append `"dsh-xiuxian-mode"` to the `dsh.profile.bundles` array in that same `package.json` (once only).
5. Refresh dependencies the way your profile normally does (for example, run `pnpm install` in the profile directory), then **restart DSH**. The plugin is loaded when the "辨界修士" (Domain-Distinguishing Cultivator) main prompt section appears in the system prompt.

<!-- info:usage -->
## Purpose and usage

No command or tool call is needed after enabling it: each time the system prompt is assembled, the plugin injects the main and reference sections into the model context. Ask questions normally; the model first identifies the domain and method, then states its conclusion, evidence, and boundaries, and explains what it is unsure about when fields cross or evidence is thin. Maintainers can edit the matching source files under `prompt/*.md` to adjust behavior or training material: for example, edit `prompt/01-system-prompt.md` for the behavioral rules, or edit `prompt/02-domain-library.md`, `prompt/03-tribulation.md`, and `prompt/04-evaluation.md` for the training material; save and restart DSH to apply, and rerun the self-check after editing. `prompt/00-draft-source.md` and `prompt/dsh-xiuxian-mode.prompt.md` are a provenance draft and a combined copy for human reading only; they are not injected. This plugin provides general information and communication conventions only and is not a substitute for advice from doctors, lawyers, financial advisers, or other professionals.

<!-- info:package -->
## Release package contents and verification

The GitHub Release provides three assets: `dsh-xiuxian-mode-0.2.0.tar.gz` (an archive you can extract and use directly), `dsh-xiuxian-mode-0.2.0.tar.gz.sha256` (checksum), and `release-manifest.json` (version, archive hashes, and a per-file listing). In the repository, `releases/dsh-xiuxian-mode-0.2.0/` also holds copies of both READMEs, the changelog, and the license, for 7 files in total.

The archive maps one-to-one to the plugin source directory and contains **14 files**:

| Path | Included in archive | Description |
|---|---|---|
| `package.json` | Yes | Package metadata, export entry, test script, and bundle declaration |
| `cordis.patch.yml` | Yes | DSH plugin insertion declaration |
| `lib/index.js` | Yes | The only runtime code: reads `prompt/*.md` and registers two prompt sections |
| `prompt/01-system-prompt.md` | Yes | Main prompt text that gets injected |
| `prompt/02-domain-library.md` | Yes | 12 pairs in the domain-boundary question bank |
| `prompt/03-tribulation.md` | Yes | 5 tribulation stress-test scenarios |
| `prompt/04-evaluation.md` | Yes | 6-stage progression rubric |
| `prompt/00-draft-source.md` | Yes | Provenance draft, for human reading only |
| `prompt/dsh-xiuxian-mode.prompt.md` | Yes | Combined prompt copy, for human reading only |
| `tests/prompt.test.mjs` | Yes | 6 assertions on prompt sections and content |
| `README.md` | Yes | Chinese introduction (this file's counterpart) |
| `README.en.md` | Yes | English introduction (this file) |
| `CHANGELOG.md` | Yes | Bilingual changelog |
| `LICENSE` | Yes | Full MIT license text |

Verify the download from the directory containing the archive (on Linux/macOS use `sha256sum`):

```powershell
Get-FileHash .\dsh-xiuxian-mode-0.2.0.tar.gz -Algorithm SHA256
Get-Content .\dsh-xiuxian-mode-0.2.0.tar.gz.sha256
tar -xzf .\dsh-xiuxian-mode-0.2.0.tar.gz -C C:\plugins\dsh-xiuxian-mode
```

The two SHA-256 values should match each other and `archive.sha256` in `release-manifest.json`.

<!-- info:development -->
## Self-check and development

Run these inside the plugin directory (no `npm install` is needed first):

```bash
node -e "import('./lib/index.js').then(m=>console.log(m.name))"
node tests/prompt.test.mjs
```

`node tests/prompt.test.mjs` runs the six `node:test` cases in-process and should report 6 passing. `npm test` / `node --test tests/*.test.mjs` run the same test file but start a child process per file; in a restricted sandbox that forbids child processes this may fail with `EPERM`, in which case use the in-process command above. After changing code or prompts, rerun the self-check and regenerate the archive and manifest.

| File | Responsibility |
|---|---|
| `lib/index.js` | Host half: reads the four injected prompt files once at module load and registers both sections |
| `tests/prompt.test.mjs` | Checks export name, section names and order, fence stripping, complete material, zero coupling to the task-board plugin, and unfenced input |
| `packaging/pack-xiuxian-release.mjs` (maintainer's local tool, not in archive) | Builds the deterministic `tar.gz`, checksum, and path-free manifest |
| `packaging/verify-xiuxian-release.mjs` (maintainer's local tool, not in archive) | Independently checks the archive, source directory, release directory, bilingual parity, and sensitive data |

Source and issue tracker: [Century-Ula/dsh-xiuxian-mode](https://github.com/Century-Ula/dsh-xiuxian-mode).

<!-- info:release -->
## Version, license, and changelog

- Current version: **0.2.0**, released **2026-12-16**.
- License: **MIT License**, Copyright (c) 2026 Century-Ula; see [LICENSE](https://github.com/Century-Ula/dsh-xiuxian-mode/blob/main/LICENSE) for the full text.
- New in 0.2.0: complete Chinese and English introductions, the MIT license, a bilingual changelog, and a deterministic release package with SHA-256 checksums and a manifest; plugin behavior and technology choices are unchanged.
- Previous version: 0.1.0 (2026-12-14), the initial release with a Chinese-only readme.
- Full bilingual version notes are in [CHANGELOG.md](https://github.com/Century-Ula/dsh-xiuxian-mode/blob/main/CHANGELOG.md); downloadable assets are on the [v0.2.0 Release](https://github.com/Century-Ula/dsh-xiuxian-mode/releases/tag/v0.2.0) page.
