# dsh-xiuxian-mode · Domain-Identification Prompt Plugin — English Introduction

## 1. What it is
This is an independent DeepSeek Harness prompt plugin built around the “Boundary-Discernment Cultivator” persona. It first identifies the domain, method and evidence type, then answers with stated confidence and boundary conditions, without depending on any task-board plugin.

## 2. Key features
1. Identifies domain and method ownership before forming conclusions.
2. Distinguishes evidence type, conclusion strength, boundaries and alternative explanations.
3. Uses a complexity ladder to choose the response approach and avoid out-of-scope assertions.
4. Flags medical, legal and financial topics as general information requiring professional confirmation.

## 3. Requirements and dependencies
Requires DeepSeek Harness and Node.js ≥ 20; no third-party npm runtime packages. The deterministic tar.gz contains lib/, prompt/, tests/, locale/, icon, cordis, documentation and manifests; the release directory also has document copies and release-manifest.json.

## 4. Installation
Extract dsh-xiuxian-mode-0.2.1.tar.gz and load/enable it as a local DSH plugin. The release directory also supplies README.md, README.en.md, CHANGELOG.md, LICENSE and the checksum manifest for inspection.

## 5. Usage
After enabling, choose the prompt mode described in README for questions that require domain classification, evidence scrutiny or uncertainty assessment. It can coexist with other tools as an independent prompt plugin. Version 0.2.1 does not change prompt content.

## 6. Package and verification
The current release version is **0.2.1**. Release files include `dsh-xiuxian-mode-0.2.1.tar.gz`, a SHA-256 checksum sidecar and build metadata. They are available in the repository’s `releases/` directory and as assets of this version’s GitHub Release. Verify checksums after download.

## 7. Compatibility and limitations
The plugin provides a reasoning and communication framework and does not replace domain-expert verification. Medical, legal and financial output is general information requiring professional confirmation; it does not promise infallible judgments.
