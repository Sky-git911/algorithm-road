'use strict';
// KMP 过程追踪（2026-12-16 新增，配 0017 / 力扣 28）——用来「看懂」，不含建表算法的参考代码。
//
// 用法：
//   node tools/kmp-trace.js <模式串>              打印前缀表：模式串从头到每个位置，开头和结尾最长能重合多少
//   node tools/kmp-trace.js <模式串> <文本串>     再打印匹配过程：每个文本位置比了什么、失配后模式串下标跳到哪；
//                                                最后对比暴力法和 KMP 各比了多少次
// 例：node tools/kmp-trace.js aabaaf aabaabaafa
//
// 说明：这里的前缀表是按「定义」算出来的（对每一段，从长到短试着比开头和结尾），
//      不是 KMP 里的建表算法——建表代码是 0017 的选做，留给你自己写。
//      匹配过程只用到一条规则：失配、且模式串已对上 j 个时，查表 next[j - 1]，让 j 跳过去；文本下标不动。

const args = process.argv.slice(2);
const VERBOSE_LIMIT = 40; // 模式串或文本超过这个长度时，只打印汇总，不逐行打印过程

// 前缀表（不减一）：next[i] = pattern[0..i] 这一段「开头与结尾最长重合」的长度（不能是整段）。按定义算。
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

// 带着前缀表去匹配：返回命中下标（找不到 -1）、字符比较次数、每个文本位置一行说明
function kmpTrace(p, t, next) {
  const lines = [];
  let j = 0;
  let comps = 0;
  for (let i = 0; i < t.length; i++) {
    const parts = [];
    const jStart = j;
    while (j > 0 && t[i] !== p[j]) {
      const to = next[j - 1];
      comps++;
      parts.push(`${t[i]} 对 ${p[j]} 不等 → 查表 next[${j - 1}] = ${to}，j 跳到 ${to}`);
      j = to;
    }
    comps++;
    if (t[i] === p[j]) {
      j++;
      parts.push(`${t[i]} 对 ${p[j - 1]} 相等 → j = ${j}`);
      if (j === p.length) {
        parts.push(`模式串全部对上 → 起点 = ${i} − ${p.length} + 1 = ${i - p.length + 1}`);
        lines.push(`文本下标 ${i}（${t[i]}）｜起始 j = ${jStart}｜` + parts.join('；'));
        return { idx: i - p.length + 1, comps, lines };
      }
    } else {
      parts.push(`${t[i]} 对 ${p[j]} 不等，j 已经是 0 → 留在 0，文本下标前进`);
    }
    lines.push(`文本下标 ${i}（${t[i]}）｜起始 j = ${jStart}｜` + parts.join('；'));
  }
  return { idx: -1, comps, lines };
}

// 暴力法：每个起点从头逐个比。返回命中下标、字符比较次数、文本下标回退的次数、每个起点一行说明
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
      lines.push(`起点 ${s}：比了 ${k} 次，全部相等 → 命中`);
      return { idx: s, comps, backtracks, lines };
    }
    comps++;
    if (s > 0) backtracks++;
    lines.push(`起点 ${s}：比了 ${k + 1} 次，到模式下标 ${k} 失败（文本 ${t[s + k]} 对模式 ${p[k]}）`);
  }
  return { idx: -1, comps, backtracks, lines };
}

function main() {
  const pattern = args[0];
  const text = args[1];
  if (!pattern) {
    console.log('用法：node tools/kmp-trace.js <模式串> [文本串]    例：node tools/kmp-trace.js aabaaf aabaabaafa');
    return;
  }
  const next = prefixTableByDefinition(pattern);
  console.log(`前缀表 · 模式串「${pattern}」`);
  if (pattern.length <= VERBOSE_LIMIT) {
    pattern.split('').forEach((_, i) => {
      const seg = pattern.slice(0, i + 1);
      const len = next[i];
      const how = len ? `开头 ${pattern.slice(0, len)} = 结尾 ${pattern.slice(i - len + 1, i + 1)}` : '无（开头和结尾不能是整段）';
      console.log(`  ${seg.padEnd(pattern.length)}  重合长度 ${len}   ${how}`);
    });
  }
  console.log(`  前缀表（不减一）：[ ${next.join(', ')} ]`);
  if (!text) return;

  console.log(`\n匹配过程 · 文本「${text}」`);
  const verbose = pattern.length <= VERBOSE_LIMIT && text.length <= VERBOSE_LIMIT;
  const b = bruteTrace(pattern, text);
  const k = kmpTrace(pattern, text, next);
  if (verbose) {
    console.log('  暴力法（每个起点从头比，失败就换下一个起点）：');
    b.lines.forEach((l) => console.log('    ' + l));
    console.log('  KMP（文本下标只往前走，失配时只跳模式串下标 j）：');
    k.lines.forEach((l) => console.log('    ' + l));
  }
  const where = (idx) => (idx === -1 ? '没找到（-1）' : `命中下标 ${idx}`);
  console.log(`  汇总：暴力法 ${where(b.idx)}，字符比较 ${b.comps} 次，换起点 ${b.backtracks} 次`);
  console.log(`        KMP    ${where(k.idx)}，字符比较 ${k.comps} 次，文本下标没有回头`);
}

if (require.main === module) main();
else module.exports = { prefixTableByDefinition, kmpTrace, bruteTrace };
