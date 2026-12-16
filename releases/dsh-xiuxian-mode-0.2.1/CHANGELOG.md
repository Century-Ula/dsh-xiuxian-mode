# Changelog / 更新记录

All notable changes to `dsh-xiuxian-mode` are documented here, with Chinese and English notes for every release.
本项目的重要变更均记录于此；每个版本都同时提供中文与英文说明。

## [0.2.1] - 2026-12-16

- 发布维护：升级版本并重建发布包、校验文件及文档副本；提示词与功能不变。 / Release maintenance: version bump and rebuilt verified package; no functional changes.

## [0.2.0] - 2026-12-16

### 中文

- 新增完整的中文介绍 `README.md` 与独立英文介绍 `README.en.md`，两份文档按相同顺序覆盖简介、功能、环境依赖、安装、用途、发布包与校验、自检开发、版本许可八项内容，并移除本机安装路径。
- 新增标准 MIT `LICENSE`（Copyright (c) 2026 Century-Ula），补齐 `package.json` 的许可证与发布元数据，版本号由 0.1.0 更新为 0.2.0。
- 新增确定性发布包 `dsh-xiuxian-mode-0.2.0.tar.gz`（含运行与阅读所需的全部 14 个文件）、SHA-256 校验文件与不含本机路径的 `release-manifest.json`；发布目录另附双语文档与许可证副本，共 7 个文件。
- 插件功能逻辑、提示词内容与技术选型保持不变；无新增第三方依赖，无敏感信息。

### English

- Added a complete Chinese introduction in `README.md` and a standalone English introduction in `README.en.md`. Both cover the same eight items in the same order — overview, features, requirements and dependencies, installation, purpose and usage, release package and verification, self-check and development, version and license — and remove the machine-specific installation path.
- Added the standard MIT `LICENSE` (Copyright (c) 2026 Century-Ula), completed the license and release metadata in `package.json`, and bumped the version from 0.1.0 to 0.2.0.
- Added the deterministic release archive `dsh-xiuxian-mode-0.2.0.tar.gz` containing all 14 files needed to run and read the plugin, its SHA-256 checksum file, and a `release-manifest.json` free of local machine paths. The release directory also includes copies of the bilingual docs and license for 7 files in total.
- Plugin behavior, prompt content, and technology choices are unchanged; no third-party dependencies or sensitive information were added.

## [0.1.0] - 2026-12-14

### 中文

- 初始版本：提供「辨界修士」纯提示词插件，注册主提示段（order 56）与参考段（order 57），附带 6 项自动测试和仅含中文的简要说明。
- 当时以本地源目录方式分发，尚未提供面向公众的标准发布包与许可证。

### English

- Initial version: a prompt-only "Domain-Distinguishing Cultivator" plugin registering a main prompt section (order 56) and a reference section (order 57), with six automated tests and a brief Chinese-only readme.
- Distributed as a local source directory at the time; no standard public release archive or license was yet provided.
