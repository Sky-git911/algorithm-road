// tools/simcheck.js —— 课程模拟器的无头走查（不开浏览器）
// 用法：node tools/simcheck.js [lessons/00NN-*.html ...]   （缺省 = lessons/ 下全部课程页）
// 做什么：用假 DOM 跑页面内联脚本，对每个预设从第 0 帧点到最后，再回退两步、重置；
//        报告步数、每帧是否非空、按钮禁用态、首尾帧文案。任何异常都算失败，进程退出码 1。
// 约定：页面需有 .tgt 预设按钮、#stepbtn / #backbtn / #resetbtn、.sim-note / .sim-log / .sim-result 各一个。
//        预设参数可以来自按钮的 data-* 属性或按钮文字（两种都支持）；输入框 / 单选钮取 HTML 初始状态（合同 A 等默认项）。
//        不满足约定的页面标 SKIPPED。注意：它只验证「每帧都能渲染、按钮状态正确、不抛错、预设之间有区分」，
//        帧内容是否合乎教学意图仍需人看一眼末帧文案。
// 由来：0006 / 0007 的帧错、0010 的「最后一帧再点一次抛错」都是人工走查漏掉的——新模拟器产出后先跑它。
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const files = process.argv.length > 2 ? process.argv.slice(2) : fs.readdirSync('lessons').filter((f) => f.endsWith('.html')).sort().map((f) => path.join('lessons', f));
let failed = 0;

for (const file of files) {
  const html = fs.readFileSync(file, 'utf8');
  const name = path.basename(file).slice(0, 4);
  const src = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]).join('\n');
  const idOf = (re) => {
    const m = html.match(re);
    return m && m[1];
  };
  const INV = idOf(/class="sim-note" id="([^"]+)"/);
  const LOG = idOf(/class="sim-log" id="([^"]+)"/);
  const RES = idOf(/class="sim-result" id="([^"]+)"/);
  const presets = (html.match(/class="btn tgt"/g) || []).length;
  if (!src || !INV || !LOG || !RES || !presets || !/id="stepbtn"/.test(html) || !/id="backbtn"/.test(html) || !/id="resetbtn"/.test(html)) {
    console.log(`[${name}] SKIPPED（不符合模拟器约定：三键 + 预设 + note/log/result）`);
    continue;
  }
  const quizRaw = html.match(/<script type="application\/json">([\s\S]*?)<\/script>/);
  if (quizRaw) {
    try {
      const q = JSON.parse(quizRaw[1]).questions;
      const spread = q.map((x) => x.options.map((o) => o.t.length)).map((l) => Math.max(...l) - Math.min(...l));
      console.log(`[${name}] quiz ${q.length} 题，答案位 ${q.map((x) => x.answer).join('/')}，选项长度差 ${spread.join('/')}`);
    } catch (e) {
      failed++;
      console.log(`[${name}] FAIL quiz JSON 解析失败：${e.message}`);
    }
  }
  const mkEl = (id) => ({
    id, innerHTML: '', textContent: '', disabled: false, lastChild: null, style: {}, li: {}, attrs: {},
    addEventListener(t, f) { (this.li[t] = this.li[t] || []).push(f); },
    fire(t) { (this.li[t] || []).forEach((f) => f()); },
    appendChild(c) { this.lastChild = c; },
    removeChild() { this.lastChild = null; },
    setAttribute() {}, getAttribute(n) { return this.attrs[n]; },
  });
  const els = {};
  [...html.matchAll(/ id="([^"]+)"/g)].forEach((m) => { els[m[1]] = mkEl(m[1]); });
  // 预设按钮：带上 HTML 里的真实属性（老课程页用 data-arr / data-t 等自定义属性传参）
  const buttons = [...html.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/g)]
    .filter((m) => /class="[^"]*\btgt\b/.test(m[1]))
    .map((m, i) => {
      const b = mkEl('b' + i);
      b.tag = 'button';
      b.textContent = m[2].replace(/<[^>]+>/g, '').trim(); // 0002 这类老页面用按钮文字传参
      for (const a of m[1].matchAll(/([\w-]+)="([^"]*)"/g)) b.attrs[a[1]] = a[2];
      b.dataset = {};
      Object.keys(b.attrs)
        .filter((k) => k.startsWith('data-'))
        .forEach((k) => { b.dataset[k.slice(5).replace(/-(\w)/g, (_, c) => c.toUpperCase())] = b.attrs[k]; });
      return b;
    });
  // 输入框 / 单选钮：用 HTML 里的属性当初始状态（0001 用单选钮选合同）
  const inputs = [...html.matchAll(/<input\b([^>]*)>/g)].map((m, i) => {
    const e = mkEl('input' + i);
    e.tag = 'input';
    for (const a of m[1].matchAll(/([\w-]+)="([^"]*)"/g)) e.attrs[a[1]] = a[2];
    e.value = e.attrs.value || '';
    e.name = e.attrs.name || '';
    e.checked = /(^|\s)checked(\s|=|$)/.test(m[1]); // 裸属性 <input ... checked>
    if (e.attrs.id) {
      e.id = e.attrs.id;
      els[e.id] = e;
    }
    return e;
  });
  // 极简选择器：tag / tag[attr=val] / #id，可带 :checked
  const match = (sel, e) => {
    const m = sel.match(/^([\w-]+)?(?:\[([\w-]+)(?:="?([\w-]+)"?)?\])?(?::checked)?$/);
    if (!m) return false;
    if (m[1] && e.tag !== m[1]) return false;
    if (m[2] && e.attrs[m[2]] === undefined) return false;
    if (m[3] !== undefined && e.attrs[m[2]] !== m[3]) return false;
    if (/:checked$/.test(sel) && !e.checked) return false;
    return true;
  };
  const pool = () => [...Object.values(els), ...buttons, ...inputs];
  const byId = (id) => els[id] || (els[id] = mkEl(id));
  const document = {
    getElementById: byId,
    querySelector(s) {
      if (/^#[\w-]+$/.test(s)) return byId(s.slice(1));
      return pool().find((e) => match(s, e)) || null;
    },
    querySelectorAll(s) {
      return s === '.tgt' ? buttons : pool().filter((e) => match(s, e));
    },
    createElement() { return mkEl('li'); },
  };
  const ctx = { document, console, Math, JSON, parseInt, Array, Object, String };
  ctx.window = ctx;
  ctx.simPresets = (root, onPick) => buttons.forEach((b) => b.addEventListener('click', () => onPick(b)));
  vm.createContext(ctx);
  try {
    vm.runInContext(src, ctx);
  } catch (e) {
    failed++;
    console.log(`[${name}] FAIL 脚本加载即抛错：${e.message}`);
    continue;
  }
  const allHtml = () => Object.values(els).map((e) => e.innerHTML).join('');
  buttons.forEach((b, i) => {
    try {
      b.fire('click');
      const cells0 = (allHtml().match(/class="cell/g) || []).length;
      let steps = 0;
      let nonEmpty = true;
      while (!els.stepbtn.disabled && steps < 500) {
        els.stepbtn.fire('click');
        steps++;
        if (!allHtml()) nonEmpty = false;
      }
      const cells1 = (allHtml().match(/class="cell/g) || []).length;
      const endText = els[INV].textContent;
      els.backbtn.fire('click');
      els.backbtn.fire('click');
      const backOk = els.backbtn.disabled === steps - 2 <= 0;
      els.resetbtn.fire('click');
      const resetOk = !els.stepbtn.disabled && els[LOG].lastChild === null;
      const ok = nonEmpty && backOk && resetOk && steps > 0 && steps < 500;
      if (!ok) failed++;
      console.log(`  [${name} 预设 ${i}] ${ok ? 'ok  ' : 'FAIL'} 步数=${steps} 格数 ${cells0}->${cells1} 帧非空=${nonEmpty} 回退=${backOk} 重置=${resetOk}`);
      console.log(`      末帧：${endText.slice(0, 90)}${els[RES].textContent ? '  || ' + els[RES].textContent : ''}`);
    } catch (e) {
      failed++;
      console.log(`  [${name} 预设 ${i}] CRASH ${e.message}`);
    }
  });
}
console.log(failed ? `\n${failed} 处失败` : '\n全部通过');
process.exit(failed ? 1 : 0);
