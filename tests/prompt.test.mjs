import test from 'node:test';
import assert from 'node:assert/strict';

import { apply, extractFence, LIBRARY, name, SECTIONS, SYSTEM_PROMPT } from '../lib/index.js';

/** 用最小假宿主收集注册调用，验证 apply 的副作用形状。 */
function fakeCtx() {
  const registered = [];
  const ctx = {
    inject(deps, install) {
      assert.deepEqual(deps, ['systemPrompt']);
      install({
        effect(fn) {
          fn();
        },
        systemPrompt: {
          section(spec) {
            registered.push(spec);
            return () => {};
          },
        },
      });
    },
  };
  return { ctx, registered };
}

test('插件导出名与包名一致', () => {
  assert.equal(name, 'dsh-xiuxian-mode');
});

test('apply 注册两个提示段，且段名与顺序固定', () => {
  const { ctx, registered } = fakeCtx();
  apply(ctx);
  assert.equal(registered.length, 2);
  assert.deepEqual(
    registered.map((item) => [item.name, item.order]),
    [
      ['dsh-xiuxian-mode:prompt', 56],
      ['dsh-xiuxian-mode:library', 57],
    ],
  );
  for (const item of registered) assert.equal(item.interpolate, false);
});

test('主提示段：剥掉围栏并含角色与输出要求', () => {
  assert.ok(SYSTEM_PROMPT.length > 200, '提示词正文过短，可能没读到 01-system-prompt.md');
  assert.ok(!SYSTEM_PROMPT.startsWith('```'), '围栏未被剥离');
  assert.match(SYSTEM_PROMPT, /辨界修士/);
  assert.match(SYSTEM_PROMPT, /仅作一般信息，需专业确认/);
  assert.match(SYSTEM_PROMPT, /炼气|筑基|金丹/);
});

test('参考段：含 12 组题库、5 劫渡劫题与 6 级评估表', () => {
  assert.ok(LIBRARY.length > 3000, '参考段过短，可能没读到 02/03/04');
  assert.match(LIBRARY, /辨界题库/);
  assert.match(LIBRARY, /渡劫对抗题/);
  assert.match(LIBRARY, /进阶评估表/);
  const tribulations = LIBRARY.match(/第[一二三四五]劫/g) ?? [];
  assert.ok(new Set(tribulations).size === 5, `渡劫题应为 5 劫，实际 ${new Set(tribulations).size}`);
  const rows = (LIBRARY.match(/^\| 炼气→筑基|^\| 筑基→金丹|^\| 金丹→元婴|^\| 元婴→化神|^\| 化神→渡劫|^\| 渡劫→大乘/gm) ?? []);
  assert.equal(rows.length, 6, '评估表应为 6 级跃迁');
});

test('与任务板插件零耦合：不 import butler、不注册工具与路由', () => {
  const spec = SECTIONS.map((item) => item.name).join(',');
  assert.ok(!/butler/i.test(spec));
  const source = LIBRARY + SYSTEM_PROMPT;
  assert.ok(!/butler_add_task|butler_dispatch_task/.test(source));
});

test('extractFence 对无围栏文本返回空串而不是抛错', () => {
  assert.equal(extractFence('纯文本，没有代码围栏'), '');
  assert.equal(extractFence(''), '');
});
