'use strict';
// KMP 过程追踪（配 0017 / 力扣 28）
// 把「前缀表长什么样」和「失配之后模式串往右挪几格」打印到终端里，可以换成你自己的模式串和文本。
// 这个文件是用来运行的，不需要读它的代码。
//
// 用法（在仓库根目录的终端里）：
//   node tools/kmp-trace.js <模式串>              打印前缀表
//   node tools/kmp-trace.js <模式串> <文本串>     再打印暴力法和 KMP 的完整匹配过程，并数一数各比了多少次
// 例：
//   node tools/kmp-trace.js aabaaf aabaabaafa
//
// 如果中文显示成乱码（Windows 的旧终端常见）：先在终端里执行  chcp 65001  再运行。
//
// 说明：这里的前缀表是按「定义」算出来的（对每一段，从长到短试着比开头和结尾），
//      不是 KMP 的建表算法——建表代码是 0017 的选做，留给你自己写。
//      匹配过程只用两条规矩：对上就「已对上个数」加 1；失配就查「前几个」那一行，把「已对上个数」改成重合个数，文本下标不动。

const args = process.argv.slice(2);
const VERBOSE_LIMIT = 40; // 模式串或文本超过这个长度时，只打印汇总，不逐行打印过程

// 上排文本、下排模式串的对齐图。off = 模式串的第 1 个字符对齐在文本的第几个下标。
function picture(text, pattern, off, note) {
  const row = (s) => s.split('').join(' ');
  return '        文本  ' + row(text) + '\n        模式  ' + '  '.repeat(off) + row(pattern) + '    ' + note;
}

// 前缀表：第 k 行（k 从 1 开始）= 模式串「前 k 个字符」这一段，它的结尾和开头最多重合几个（不能是整段）。按定义算。
function prefixTableByDefinition(p) {
  const next = [];
  for (let i = 0; i < p.length; i++) {
    let len = 0;
    for (let L = i; L >= 1; L--) {
      if (p.slice(0, L) === p.slice(i - L + 1, i + 1)) {
        len = L;
        break;
      }
    }
    next.push(len);
  }
  return next;
}

// 带着前缀表去匹配：返回命中下标（找不到 -1）、字符比较次数、要打印的每一行
function kmpTrace(p, t, next) {
  const lines = [];
  const spread = (s) => s.split('').join(' ');
  let j = 0; // 已对上几个
  let comps = 0;
  for (let i = 0; i < t.length; i++) {
    if (t[i] !== p[j] && j > 0) {
      lines.push(`文本下标 ${i}（${t[i]}）：第 ${j + 1} 个 文本 ${t[i]} ≠ 模式 ${p[j]} → 失配，此时已对上 ${j} 个（${spread(p.slice(0, j))}）`);
      while (j > 0 && t[i] !== p[j]) {
        const to = next[j - 1];
        comps++;
        lines.push(`    查「前 ${j} 个」那一行：结尾和开头最多重合 ${to} 个${to ? `（${spread(p.slice(0, to))}）` : ''} → 模式串往右挪 ${j - to} 格，已对上改成 ${to} 个`);
        j = to;
      }
      const same = t[i] === p[j];
      comps++;
      lines.push(
        picture(t, p, i - j, same ? `接着比第 ${j + 1} 个：文本 ${t[i]} = 模式 ${p[j]} → 对上，已对上 ${j + 1} 个` : `第 1 个 文本 ${t[i]} ≠ 模式 ${p[j]} → 文本下标前进`),
      );
    } else {
      comps++;
      if (t[i] === p[j]) lines.push(`文本下标 ${i}（${t[i]}）：第 ${j + 1} 个 文本 ${t[i]} = 模式 ${p[j]} → 对上，已对上 ${j + 1} 个`);
      else lines.push(`文本下标 ${i}（${t[i]}）：第 1 个 文本 ${t[i]} ≠ 模式 ${p[0]}，已对上 0 个 → 文本下标前进`);
    }
    if (t[i] === p[j]) j++;
    if (j === p.length) {
      lines.push(picture(t, p, i - p.length + 1, `${p.length} 个全对上 → 命中，起点 = ${i} − ${p.length} + 1 = ${i - p.length + 1}`));
      return { idx: i - p.length + 1, comps, lines };
    }
  }
  return { idx: -1, comps, lines };
}

// 暴力法：每个起点从头逐个比。返回命中下标、字符比较次数、换了多少次起点、每个起点一行说明
function bruteTrace(p, t) {
  const lines = [];
  let comps = 0;
  let backtracks = 0;
  for (let s = 0; s + p.length <= t.length; s++) {
    let k = 0;
    while (k < p.length && t[s + k] === p[k]) {
      comps++;
      k++;
    }
    if (k === p.length) {
      lines.push(`起点 ${s}：${p.length} 个全对上 → 命中，答案就是 ${s}`);
      return { idx: s, comps, backtracks, lines };
    }
    comps++;
    if (s > 0) backtracks++;
    lines.push(`起点 ${s}：对上 ${k} 个，第 ${k + 1} 个 文本 ${t[s + k]} ≠ 模式 ${p[k]} → 换下一个起点，从第 1 个重新比`);
  }
  return { idx: -1, comps, backtracks, lines };
}

function main() {
  const pattern = args[0];
  const text = args[1];
  if (!pattern) {
    console.log('用法：node tools/kmp-trace.js <模式串> [文本串]     例：node tools/kmp-trace.js aabaaf aabaabaafa');
    return;
  }
  const next = prefixTableByDefinition(pattern);
  console.log(`前缀表 · 模式串「${pattern}」`);
  console.log('每一行回答一个问题：如果模式串已经对上了「前 k 个」，失配之后它往右挪，开头最多还能有几个留在这段里对得上。');
  if (pattern.length <= VERBOSE_LIMIT) {
    for (let k = 1; k <= pattern.length; k++) {
      const len = next[k - 1];
      const seg = pattern.slice(0, k);
      const how = len ? `结尾 ${pattern.slice(k - len, k)}  = 开头 ${pattern.slice(0, len)}` : '没有重合（开头那个字符就对不上）';
      console.log(`  前 ${String(k).padStart(pattern.length.toString().length)} 个  ${seg.padEnd(pattern.length)}   重合 ${len} 个    ${how}`);
    }
  }
  console.log(`  写成一行（下标从 0 开始，第 k 个就是 next[k − 1]）：next = [ ${next.join(', ')} ]`);
  if (!text) return;

  console.log(`\n匹配过程 · 文本「${text}」，模式串「${pattern}」`);
  const verbose = pattern.length <= VERBOSE_LIMIT && text.length <= VERBOSE_LIMIT;
  const b = bruteTrace(pattern, text);
  const k = kmpTrace(pattern, text, next);
  if (verbose) {
    console.log('  ── 暴力法：每换一个起点，都从模式串的第 1 个重新比 ──');
    b.lines.forEach((l) => console.log('    ' + l));
    console.log('  ── KMP：文本下标不回头；失配时把模式串往右挪，挪到「开头对住已对上的结尾」 ──');
    k.lines.forEach((l) => console.log(l.split('\n').map((x) => (x === '' ? '' : '    ' + x)).join('\n')));
  }
  const where = (idx) => (idx === -1 ? '没找到（-1）' : `命中下标 ${idx}`);
  console.log(`  ── 汇总 ──`);
  console.log(`    暴力法：${where(b.idx)}，字符比较 ${b.comps} 次，换了 ${b.backtracks} 次起点`);
  console.log(`    KMP   ：${where(k.idx)}，字符比较 ${k.comps} 次，文本下标没有回头`);
}

if (require.main === module) main();
else module.exports = { prefixTableByDefinition, kmpTrace, bruteTrace };
