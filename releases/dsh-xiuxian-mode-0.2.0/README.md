# dsh-xiuxian-mode（《DS修仙模式》独立插件）

[English](README.en.md) | 简体中文

[下载最新发布包](https://github.com/Century-Ula/dsh-xiuxian-mode/releases/tag/v0.2.0) · [更新记录](https://github.com/Century-Ula/dsh-xiuxian-mode/blob/main/CHANGELOG.md) · [许可证](https://github.com/Century-Ula/dsh-xiuxian-mode/blob/main/LICENSE)

<!-- info:overview -->
## 简介

`dsh-xiuxian-mode` 是一个面向 DeepSeek Harness（DSH）用户的**纯提示词插件**。它把「辨界修士」行为规范注入系统提示词：先判断问题属于哪个领域、使用什么方法，再给出带证据强度、边界条件与不确定性说明的结论。它面向希望获得更克制、更可核查回答的中英文用户，不注册工具、不开放 HTTP 路由、不写入任何持久状态，也不依赖任务板或其他插件。

<!-- info:features -->
## 功能

- **主提示段 `dsh-xiuxian-mode:prompt`（order 56）**：包含角色设定、核心心法、按问题复杂度选择的境界路由、后台推演的辨界九维，以及“结论 → 依据 → 边界”的输出要求。
- **参考段 `dsh-xiuxian-mode:library`（order 57）**：按顺序注入三份训练材料——辨界题库（12 组主领域与相邻领域对照）、渡劫对抗题（5 劫压力测试）、进阶评估表（6 级跃迁与评估纪律）。
- 两段都以函数形态 `text` 注册并关闭插值；修改 `prompt/*.md` 后重启 DSH 即可生效，不必改动代码。
- 医疗、法律、金融等高风险话题会提示“仅作一般信息，需专业确认”；这些都只是提示词行为规范，不是单独的审核服务，也不能替代模型自身判断。

<!-- info:requirements -->
## 环境与依赖

- 支持 `dsh.profile.bundles` 的 DeepSeek Harness（DSH）。
- Node.js **>= 20**，使用 ESM（`"type": "module"`）。
- **无第三方运行依赖、无构建步骤**；`package.json` 中只声明 Node 版本、导出入口、测试脚本和 DSH bundle patch。
- 插件完全在本机运行，不需要 API 密钥；请勿把个人 profile 配置带入发布包。

<!-- info:installation -->
## 安装

以下示例使用中性的安装目录 `C:/plugins/dsh-xiuxian-mode`，Windows 下其他盘符或 Unix 路径同理替换即可。

1. 从 [v0.2.0 发布页](https://github.com/Century-Ula/dsh-xiuxian-mode/releases/tag/v0.2.0) 下载 `dsh-xiuxian-mode-0.2.0.tar.gz`（或从仓库 `releases/dsh-xiuxian-mode-0.2.0/` 取得）。
2. 解压到专用目录，例如 `C:/plugins/dsh-xiuxian-mode`；归档内是根级路径，解压后该目录应能直接看到 `package.json`、`lib/`、`prompt/` 等 14 个文件。
3. 在 DSH profile 的 `package.json` 中把本目录加入 `dependencies`：

   ```json
   {
     "dependencies": {
       "dsh-xiuxian-mode": "link:C:/plugins/dsh-xiuxian-mode"
     }
   }
   ```

4. 在同一个 `package.json` 的 `dsh.profile.bundles` 数组里追加 `"dsh-xiuxian-mode"`（只追加一次）。
5. 按所用 profile 的安装方式刷新依赖（例如在该 profile 目录执行 `pnpm install`），然后**重启 DSH**。系统提示词中出现「辨界修士」主提示段即表示已加载。

<!-- info:usage -->
## 用途与使用方式

启用后无需调用任何命令或工具：每次组装系统提示词时，插件把主提示段与参考段注入模型上下文。用户正常提问即可，模型会先辨领域、再报方法，给出结论、依据与适用边界；跨领域或证据不足时会说明拿不准的地方。维护者可以编辑 `prompt/*.md` 中对应的源文件来调整行为或训练材料，例如编辑 `prompt/01-system-prompt.md` 调整行为规范，或编辑 `prompt/02-domain-library.md`、`prompt/03-tribulation.md`、`prompt/04-evaluation.md` 调整训练材料，保存后重启 DSH 生效；修改后请重新运行自检。`prompt/00-draft-source.md` 与 `prompt/dsh-xiuxian-mode.prompt.md` 是溯源底稿和合并版，只供人读，不参与注入。本插件仅提供一般信息与表达规范，不替代医生、律师、金融顾问等专业意见。

<!-- info:package -->
## 发布包内容与校验

GitHub Release 提供三个附件：`dsh-xiuxian-mode-0.2.0.tar.gz`（可直接解压使用的发布包）、`dsh-xiuxian-mode-0.2.0.tar.gz.sha256`（校验和）和 `release-manifest.json`（版本、归档哈希与逐文件清单）。仓库中的 `releases/dsh-xiuxian-mode-0.2.0/` 还包含本页中英文介绍、更新记录与许可证的副本，共 7 个文件。

归档与插件源目录逐文件对应，**共 14 个文件**：

| 路径 | 是否随归档分发 | 说明 |
|---|---|---|
| `package.json` | 是 | 包元数据、导出入口、测试脚本与 bundle 声明 |
| `cordis.patch.yml` | 是 | DSH 插件插入声明 |
| `lib/index.js` | 是 | 唯一运行时代码：读取 `prompt/*.md` 并注册两个提示段 |
| `prompt/01-system-prompt.md` | 是 | 注入的主提示词正文 |
| `prompt/02-domain-library.md` | 是 | 辨界题库 12 组 |
| `prompt/03-tribulation.md` | 是 | 渡劫对抗题 5 劫 |
| `prompt/04-evaluation.md` | 是 | 进阶评估表 6 级 |
| `prompt/00-draft-source.md` | 是 | 溯源底稿，仅供人读 |
| `prompt/dsh-xiuxian-mode.prompt.md` | 是 | 合并版提示词，仅供人读 |
| `tests/prompt.test.mjs` | 是 | 6 项提示段与内容断言 |
| `README.md` | 是 | 中文介绍（本文件） |
| `README.en.md` | 是 | 英文介绍 |
| `CHANGELOG.md` | 是 | 双语更新记录 |
| `LICENSE` | 是 | MIT 许可证全文 |

校验下载文件（在与归档同一目录执行，Linux/macOS 可使用 `sha256sum`）：

```powershell
Get-FileHash .\dsh-xiuxian-mode-0.2.0.tar.gz -Algorithm SHA256
Get-Content .\dsh-xiuxian-mode-0.2.0.tar.gz.sha256
tar -xzf .\dsh-xiuxian-mode-0.2.0.tar.gz -C C:\plugins\dsh-xiuxian-mode
```

两个 SHA-256 值应一致，且应与 `release-manifest.json` 的 `archive.sha256` 一致。

<!-- info:development -->
## 自检与开发

在插件目录内运行（无需先 `npm install`）：

```bash
node -e "import('./lib/index.js').then(m=>console.log(m.name))"
node tests/prompt.test.mjs
```

`node tests/prompt.test.mjs` 直接执行 6 个 `node:test` 用例，预期 6 项通过。`npm test` / `node --test tests/*.test.mjs` 使用同一测试文件，但会为每个文件启动子进程；在禁止子进程的受限沙箱中可能报 `EPERM`，此时请使用上面的进程内命令。修改代码或提示词后应重新运行自检，并重新生成归档与清单。

| 文件 | 职责 |
|---|---|
| `lib/index.js` | Host 半：模块加载时读取 4 份注入提示并注册两段 |
| `tests/prompt.test.mjs` | 检查导出名、段名与 order、围栏剥离、材料完备、与任务板零耦合、无围栏输入 |
| `packaging/pack-xiuxian-release.mjs`（维护者本地工具，不在归档内） | 生成确定性 `tar.gz`、校验和与无本机路径清单 |
| `packaging/verify-xiuxian-release.mjs`（维护者本地工具，不在归档内） | 独立核对归档、源目录、发布目录、双语对应与敏感信息 |

源码与问题反馈：[Century-Ula/dsh-xiuxian-mode](https://github.com/Century-Ula/dsh-xiuxian-mode)。

<!-- info:release -->
## 版本、许可与更新记录

- 当前版本：**0.2.0**，发布日期 **2026-12-16**。
- 许可证：**MIT License**，Copyright (c) 2026 Century-Ula，全文见 [LICENSE](https://github.com/Century-Ula/dsh-xiuxian-mode/blob/main/LICENSE)。
- 0.2.0 更新：新增中英文双语完整介绍、MIT 许可证、双语更新记录，以及带 SHA-256 校验和清单的确定性发布包；不改变插件功能逻辑与技术选型。
- 历史版本：0.1.0（2026-12-14）为仅含中文说明的初始版本。
- 完整中英文版本说明见 [CHANGELOG.md](https://github.com/Century-Ula/dsh-xiuxian-mode/blob/main/CHANGELOG.md)，可下载产物见 [v0.2.0 Release](https://github.com/Century-Ula/dsh-xiuxian-mode/releases/tag/v0.2.0)。
