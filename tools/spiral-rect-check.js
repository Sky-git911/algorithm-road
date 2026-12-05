'use strict';
// 螺旋循环体的「长方形体检」（2026-12-05 新增，配 54 / 59）
//
// 为什么要有它：LR-0012——方阵用例对 guard 没有区分度（59 怎么写都过）。
// 一种写法是不是真的对，要换到题目之外的形状上去试：长方形。
//
// 用法：
//   node tools/spiral-rect-check.js            跑下面 MY_LOOP 里的循环体，打印 rows × cols = 1..14 的体检网格
//   node tools/spiral-rect-check.js 3 5        另外打印「3 行 5 列」这个形状的逐段写入过程
//
// 怎么改：只改 MY_LOOP 一个函数——把你自己的四段循环原样贴进去。
//   形状是 rows 行 cols 列（不是方阵），按你的顺序写 matrix[r][c] = num++ 即可。
//   默认贴的是 2026-12-05 那版「循环体里没有 guard」的写法：先原样跑一遍亲眼看它挂在哪，再动手补。
//
// 判定不依赖任何参考解，只查三件事：
//   ① 每格恰好写一次（没有画重）   ② 所有格子都写到（没有漏）   ③ 从左上角出发先向右，之后只会直走或顺时针拐弯
// 三条同时成立，就恰好是「一圈一圈顺时针填满」。本文件不含带 guard 的写法，答案自己写。

const MAX = 14;
const ARG_R = Number(process.argv[2]);
const ARG_C = Number(process.argv[3]);

const DIRS = [
  [0, 1], // 向右
  [1, 0], // 向下
  [0, -1], // 向左
  [-1, 0], // 向上
];
const DIR_NAME = ['向右', '向下', '向左', '向上'];

// ===== 只改这一处：贴你自己的循环体 =====
function MY_LOOP(matrix, rows, cols) {
  let top = 0;
  let bottom = rows - 1;
  let left = 0;
  let right = cols - 1;
  let num = 1;
  while (top <= bottom && left <= right) {
    for (let i = left; i <= right; i++) matrix[top][i] = num++;
    top++;
    for (let i = top; i <= bottom; i++) matrix[i][right] = num++;
    right--;
    for (let i = right; i >= left; i--) matrix[bottom][i] = num++;
    bottom--;
    for (let i = bottom; i >= top; i--) matrix[i][left] = num++;
    left++;
  }
}
// =====================================

// 录下每一次写入：matrix[r][c] = v → log.push({ r, c, v })
function recording(rows, cols, log) {
  return Array.from({ length: rows }, (_, r) =>
    new Proxy(new Array(cols).fill(0), {
      set(target, c, v) {
        if (typeof c === 'string' && /^[0-9]+$/.test(c)) log.push({ r, c: Number(c), v });
        if (log.length > rows * cols * 4 + 50) throw new Error('写入次数远超格子数，疑似死循环，已中止');
        target[c] = v;
        return true;
      },
    }),
  );
}

function judge(log, rows, cols) {
  const p = [];
  const firstWrite = new Map();
  log.forEach((w, i) => {
    if (w.r < 0 || w.r >= rows || w.c < 0 || w.c >= cols) {
      p.push(`第 ${i + 1} 步写到了界外 (${w.r}, ${w.c})`);
      return;
    }
    const key = `${w.r},${w.c}`;
    if (firstWrite.has(key)) {
      p.push(`第 ${i + 1} 步把 (${w.r}, ${w.c}) 又写了一遍——它第 ${firstWrite.get(key) + 1} 步已经写过`);
    } else {
      firstWrite.set(key, i);
    }
  });
  if (log.length && (log[0].r !== 0 || log[0].c !== 0)) {
    p.push(`起点是 (${log[0].r}, ${log[0].c})，不是左上角 (0, 0)`);
  }
  let d = 0;
  for (let i = 1; i < log.length; i++) {
    const dr = log[i].r - log[i - 1].r;
    const dc = log[i].c - log[i - 1].c;
    const nd = DIRS.findIndex(([a, b]) => a === dr && b === dc);
    if (nd === -1) {
      p.push(`第 ${i + 1} 步跳格：(${log[i - 1].r}, ${log[i - 1].c}) → (${log[i].r}, ${log[i].c})`);
      break;
    }
    if (nd !== d && nd !== (d + 1) % 4) {
      p.push(`第 ${i + 1} 步逆时针拐弯：${DIR_NAME[d]} → ${DIR_NAME[nd]}`);
      break;
    }
    d = nd;
  }
  const missing = rows * cols - firstWrite.size;
  if (missing > 0) p.push(`有 ${missing} 格没写到`);
  return p;
}

function run(rows, cols) {
  const log = [];
  let error = null;
  try {
    MY_LOOP(recording(rows, cols, log), rows, cols);
  } catch (e) {
    error = e.message;
  }
  const problems = judge(log, rows, cols);
  if (error) problems.unshift('运行时抛错：' + error);
  return { log, problems };
}

function detail(rows, cols) {
  const { log, problems } = run(rows, cols);
  // 按方向把写入过程切成段
  const segs = [];
  let d = 0;
  let start = 0;
  for (let i = 1; i <= log.length; i++) {
    const nd =
      i < log.length
        ? DIRS.findIndex(([a, b]) => log[i].r - log[i - 1].r === a && log[i].c - log[i - 1].c === b)
        : -1;
    if (i === log.length || nd !== d) {
      segs.push({ d, from: start, to: i - 1 });
      start = i;
      if (nd !== -1) d = nd;
    }
  }
  const firstWrite = new Map();
  log.forEach((w, i) => {
    const key = `${w.r},${w.c}`;
    if (!firstWrite.has(key)) firstWrite.set(key, i);
  });
  segs.forEach((s, k) => {
    const cells = [];
    for (let i = s.from; i <= s.to; i++) {
      const w = log[i];
      const again = firstWrite.get(`${w.r},${w.c}`) < i ? '(重复)' : '';
      cells.push(`(${w.r},${w.c})=${w.v}${again}`);
    }
    console.log(`  第 ${k + 1} 段 ${DIR_NAME[s.d]}：${cells.join(' ')}`);
  });
  problems.slice(0, 4).forEach((x) => console.log('  ✗ ' + x));
  if (problems.length > 4) console.log(`  ……共 ${problems.length} 条`);
  const m = Array.from({ length: rows }, () => new Array(cols).fill(null));
  for (const w of log) {
    if (m[w.r] && w.c >= 0 && w.c < cols) m[w.r][w.c] = w.v;
  }
  console.log('  最终矩阵（每格显示最后一次写进去的数）：');
  m.forEach((row) => console.log('    ' + row.map((v) => String(v).padStart(4, ' ')).join('')));
}

console.log(`螺旋循环体 · 长方形体检（rows × cols = 1..${MAX}）`);
console.log('  . = 这种形状下恰好一圈一圈填满    X = 出问题（画重 / 漏格 / 拐错方向）\n');
let bad = 0;
let firstBad = null;
let grid = '         cols';
for (let c = 1; c <= MAX; c++) grid += String(c).padStart(3, ' ');
grid += '\n';
for (let rows = 1; rows <= MAX; rows++) {
  let line = `  rows ${String(rows).padStart(2, ' ')}  `;
  for (let cols = 1; cols <= MAX; cols++) {
    const ok = run(rows, cols).problems.length === 0;
    if (!ok) {
      bad++;
      if (!firstBad) firstBad = [rows, cols];
    }
    line += ok ? '  .' : '  X';
  }
  grid += line + '\n';
}
console.log(grid);
console.log(
  `  ${MAX * MAX} 种形状，${bad} 种出问题` + (bad === 0 ? '——全绿，这版在长方形上也成立。' : '（先看第一个出问题的形状）'),
);

if (firstBad) {
  console.log(`\n第一个出问题的形状：${firstBad[0]} 行 ${firstBad[1]} 列`);
  detail(firstBad[0], firstBad[1]);
}
if (Number.isInteger(ARG_R) && Number.isInteger(ARG_C) && ARG_R >= 1 && ARG_C >= 1) {
  console.log(`\n指定形状：${ARG_R} 行 ${ARG_C} 列`);
  detail(ARG_R, ARG_C);
}
