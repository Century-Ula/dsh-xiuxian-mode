/**
 * dsh-xiuxian-mode — the Host half.
 *
 * 《DS修仙模式》只做一件事：往系统提示词里注入「辨界修士」的行为规范与
 * 配套训练材料（题库 / 渡劫题 / 评估表）。它不注册工具、不开 HTTP 路由、
 * 不向 profile 写入任何状态，因此与任务板类插件完全解耦。
 *
 * 数据流：prompt/*.md（磁盘上的唯一真源）
 *   → 模块加载时读一次并缓存
 *   → systemPrompt.section / context 两段注入
 *   → 下一次组装提示词时生效（函数形态 text，改文件后重启即刷新）
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const name = 'dsh-xiuxian-mode';

const here = path.dirname(fileURLToPath(import.meta.url));
const PROMPT_DIR = path.resolve(here, '..', 'prompt');

const SECTION_NAME = 'dsh-xiuxian-mode:prompt';
const LIBRARY_NAME = 'dsh-xiuxian-mode:library';

function readMarkdown(file) {
  try {
    return fs.readFileSync(path.join(PROMPT_DIR, file), 'utf8').trim();
  } catch (error) {
    console.warn(`[dsh-xiuxian-mode] 读取 ${file} 失败：${error?.message || error}`);
    return '';
  }
}

/**
 * 从 01-system-prompt.md 里取出可直接注入的提示词正文。
 * 该文件把正文包在 ```markdown 围栏里（便于人工整段复制），注入时要剥掉围栏，
 * 否则围栏会原样进入系统提示词。
 */
export function extractFence(markdown, lang = 'markdown') {
  const body = String(markdown ?? '');
  const pattern = new RegExp('```' + lang + '\\r?\\n([\\s\\S]*?)\\r?\\n```');
  const matched = body.match(pattern);
  return matched ? matched[1].trim() : '';
}

/** 主提示段：角色设定 + 核心心法 + 境界路由 + 辨界九维 + 输出要求。 */
export const SYSTEM_PROMPT = extractFence(readMarkdown('01-system-prompt.md'));

/** 参考段：辨界题库 + 渡劫对抗题 + 进阶评估表。 */
export const LIBRARY = [
  readMarkdown('02-domain-library.md'),
  readMarkdown('03-tribulation.md'),
  readMarkdown('04-evaluation.md'),
]
  .filter(Boolean)
  .join('\n\n---\n\n');

export const SECTIONS = [
  {
    name: SECTION_NAME,
    order: 56,
    interpolate: false,
    text: () => SYSTEM_PROMPT,
  },
  {
    name: LIBRARY_NAME,
    order: 57,
    interpolate: false,
    text: () => LIBRARY,
  },
];

export function apply(ctx) {
  const install = (scope) => {
    try {
      for (const section of SECTIONS) {
        scope.effect(() =>
          scope.systemPrompt.section({
            name: section.name,
            order: section.order,
            interpolate: section.interpolate,
            text: section.text,
          }),
        );
      }
    } catch (error) {
      console.warn(`[dsh-xiuxian-mode] 提示段注册失败：${error?.message || error}`);
    }
    return () => {};
  };

  try {
    if (typeof ctx.inject === 'function') {
      ctx.inject(['systemPrompt'], install);
    } else if (ctx.systemPrompt) {
      ctx.effect(() => install(ctx));
    }
  } catch (error) {
    console.warn(`[dsh-xiuxian-mode] systemPrompt 注入失败：${error?.message || error}`);
  }
}

export default { name, apply };
