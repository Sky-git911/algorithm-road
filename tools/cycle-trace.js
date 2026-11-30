// tools/cycle-trace.js —— 142 的「步数表」：把链表看成按步数编号的序列
// 用法：node tools/cycle-trace.js            打印总表 + 全量校验（头到入口 0..12 步 × 环长 1..12）
//       node tools/cycle-trace.js 1 3        单例详解：头到入口 1 步、环长 3
// 观点：从 head 走 i 步到的节点，记作「步数 i」。进环之后序列开始重复，
//       两个步数相差环长的整数倍 ⇒ 同一个节点。slow 第 k 轮在步数 k，fast 第 k 轮在步数 2k。
// 本脚本只用「走 i 步」这一件事（nodeAt），按定义逐项数出来，不含双指针解法代码。
const path = require('path');
const { toCycle, nodeAt } = require(path.join(__dirname, '..', 'practice', '_utils', 'list.js'));

const build = (a, L) => toCycle(Array.from({ length: a + L }, (_, i) => i + 1), a).head;
const at = (head, i) => nodeAt(head, i).val; // i 落在环内时永不为 null

// 追及：第 k 轮 slow 在步数 k、fast 在步数 2k；第一个「同一个节点」的 k
function meetRound(head) {
  for (let k = 1; k < 10000; k++) {
    if (nodeAt(head, k) === nodeAt(head, 2 * k)) return k;
  }
  return -1;
}

// 阶段二：p 在步数 j、相遇点上的指针在步数 k + j；第一个「同一个节点」的 j
function entrySteps(head, k) {
  for (let j = 0; j < 10000; j++) {
    if (nodeAt(head, j) === nodeAt(head, k + j)) return j;
  }
  return -1;
}

function detail(a, L) {
  const head = build(a, L);
  const k = meetRound(head);
  const steps2 = entrySteps(head, k);
  console.log(`=== 头到入口 ${a} 步，环长 ${L}（节点值 1..${a + L}，尾节点接回下标 ${a}）===`);
  const rows = [[], [], []];
  for (let i = 0; i < a + 3 * L + 1; i++) {
    rows[0].push(String(i).padStart(4));
    rows[1].push(String(at(head, i)).padStart(4));
    rows[2].push(i < a ? '    ' : i === a ? '   ^' : '----');
  }
  console.log('下面三行逐列对齐：步数 / 该步数上的节点 / 重复段');
  rows.forEach((r) => console.log(r.join('')));
  console.log(`从步数 ${a} 开始，每 ${L} 个重复一次：两个步数相差 ${L} 的倍数 = 同一个节点\n`);

  console.log('追及：第 k 轮，slow 在步数 k，fast 在步数 2k');
  for (let r = 1; r <= k; r++) {
    console.log(
      `  k=${r}  slow 步数 ${r}（节点 ${at(head, r)}）   fast 步数 ${2 * r}（节点 ${at(head, 2 * r)}）` +
        (r === k ? '   <- 同一个节点，相遇' : ''),
    );
  }
  console.log(`slow 走的步数 k = ${k}；2k - k = ${k}，是环长 ${L} 的 ${k / L} 倍\n`);

  console.log(`阶段二：p 从头走 j 步 -> 步数 j；相遇点上的指针走 j 步 -> 步数 k + j = ${k} + j`);
  for (let j = 0; j <= steps2; j++) {
    console.log(
      `  j=${j}  p 在步数 ${j}（节点 ${at(head, j)}）   另一个在步数 ${k + j}（节点 ${at(head, k + j)}）` +
        (j === steps2 ? '   <- 同一个节点，正是入口' : ''),
    );
  }
}

function table() {
  console.log('总表：每格 = 相遇时 slow 走的步数 k（= 环长的几倍）/ 阶段二走的步数 j');
  console.log('                 环长 1      环长 2      环长 3      环长 4      环长 5      环长 6');
  for (let a = 0; a <= 6; a++) {
    const cells = [];
    for (let L = 1; L <= 6; L++) {
      const head = build(a, L);
      const k = meetRound(head);
      cells.push(`${String(k).padStart(2)}(${k / L}圈)/j=${entrySteps(head, k)}`.padEnd(12));
    }
    console.log(`头到入口 ${a} 步:  ` + cells.join(''));
  }

  let bad = 0;
  let total = 0;
  for (let a = 0; a <= 12; a++) {
    for (let L = 1; L <= 12; L++) {
      const head = build(a, L);
      const k = meetRound(head);
      const j = entrySteps(head, k);
      total++;
      if (k % L !== 0 || j !== a || nodeAt(head, j) !== nodeAt(head, a)) bad++;
    }
  }
  console.log(`\n全量校验（头到入口 0..12 步 × 环长 1..12，共 ${total} 种形状）：`);
  console.log('  slow 的步数 k 是环长整数倍；阶段二恰好走「头到入口」那么多步，并且停在入口。');
  console.log(`  不满足的形状数：${bad}`);
}

if (process.argv.length >= 4) {
  detail(parseInt(process.argv[2], 10), parseInt(process.argv[3], 10));
} else {
  table();
}
