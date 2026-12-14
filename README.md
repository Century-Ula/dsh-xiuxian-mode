# dsh-xiuxian-mode（《DS修仙模式》独立插件）

把「辨界修士」行为规范注入 DSH 系统提示词的**纯提示词插件**：不注册工具、不开 HTTP 路由、不写任何持久状态，也不依赖 `dsh-agent-butler` 等任务板插件。

## 用途

- 主提示段 `dsh-xiuxian-mode:prompt`（order 56）：角色设定、四条心法、境界路由、辨界九维、输出要求。
- 参考段 `dsh-xiuxian-mode:library`（order 57）：辨界题库 12 组、渡劫对抗题 5 劫、进阶评估表 6 级。
- 两段都是函数形态 `text`：改完 `prompt/*.md` 重启 DSH 即生效，不必改代码。

## 安装

1. 在 profile 的 `package.json` 增加依赖（值指向本目录）：

   ```json
   "dsh-xiuxian-mode": "link:C:/SSP/E/dsh-xiuxian-mode"
   ```

2. 把 `dsh-xiuxian-mode` 追加进 `dsh.profile.bundles`。
3. 重启 DSH；系统提示词里应出现「辨界修士」段。

## 目录

| 路径 | 作用 |
|---|---|
| `lib/index.js` | Host 半：读 `prompt/*.md` 并注册两个提示段 |
| `prompt/01-system-prompt.md` | 主提示词正文（```markdown 围栏内即注入内容） |
| `prompt/02-domain-library.md` | 辨界题库 12 组 |
| `prompt/03-tribulation.md` | 渡劫对抗题 5 劫 |
| `prompt/04-evaluation.md` | 进阶评估表 6 级 |
| `prompt/00-draft-source.md`、`prompt/dsh-xiuxian-mode.prompt.md` | 溯源底稿与合并版，仅供人读，不参与注入 |
| `tests/prompt.test.mjs` | 段注册、围栏剥离、材料齐全性断言 |

## 自检

```bash
node -e "import('./lib/index.js').then(m=>console.log(m.name))"
node --test tests/*.test.mjs
```
