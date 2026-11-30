// 题目：160 相交链表 https://leetcode.cn/problems/intersection-of-two-linked-lists/
// 模型（下笔前一句话声明）：______
// 两把 O(1) 尺子二选一：① 走完自己的就换到对方（总路程同为 a + c + b）；② 先各走一遍量长度，长的先走 |a − b| 步再同步
// 口述 gate（动笔前）：同速的两个指针原样出发为什么不行、抹平长度差之后为什么就行？
// 铁律：null 是一站——指针走到 null 要先停一步（参与相等比较），下一轮才换道；
//      否则不相交用例死循环（本地某条用例打印后卡住不出结果，九成是这条）
const { toList } = require('../_utils/list');

var getIntersectionNode = function (headA, headB) {
  const setA = new Set();
  let pA = headA;
  while (pA) {
    setA.add(pA);
    pA = pA.next;
  }
  let pB = headB;
  while (pB) {
    if (setA.has(pB)) return pB;
    pB = pB.next;
  }
  return null;
};

// ---------- 本地测试（提交力扣时只复制上面的 getIntersectionNode 函数）----------
// 力扣用 (listA, listB, skipA, skipB) 描述相交；本地用「A 独有 / B 独有 / 公共尾巴」三段构造
// 比对按节点身份（got === 公共尾巴的头），不是比值
function toIntersect(a, b, shared) {
  const tail = toList(shared);
  const link = (prefix) => {
    const head = toList(prefix);
    if (!head) return tail;
    let cur = head;
    while (cur.next) cur = cur.next;
    cur.next = tail;
    return head;
  };
  return { headA: link(a), headB: link(b), expect: tail };
}

const CASES = [
  { a: [4, 1], b: [5, 6, 1], s: [8, 4, 5] }, // 力扣示例 1
  { a: [1, 9, 1], b: [3], s: [2, 4] }, // 力扣示例 2
  { a: [2, 6, 4], b: [1, 5], s: [] }, // 力扣示例 3：不相交 → null
  { a: [], b: [1, 2], s: [3, 4] }, // A 的头就是交点（skipA = 0）
  { a: [], b: [], s: [7] }, // 两条链完全重合：开局即相遇，循环零次
  { a: [1, 2], b: [3, 4], s: [] }, // 等长且不相交：两人同时走到 null
  { a: [1, 1], b: [1, 1], s: [] }, // 值全相等但不相交：比引用的照妖镜
  { a: Array.from({ length: 8 }, (_, i) => i), b: [9], s: [10] }, // 长度差 7
];

let pass = 0;
CASES.forEach((c, i) => {
  process.stdout.write(`用例 ${i + 1} … `); // 若这一行之后卡住：多半是不相交用例死循环（指针没在 null 上停一步）
  const { headA, headB, expect } = toIntersect(c.a, c.b, c.s);
  let got,
    err = null;
  try {
    got = getIntersectionNode(headA, headB);
  } catch (e) {
    err = e; // 多半是对 null 取了 next——null 是一站，先判空再走
  }
  const ok = err === null && got === expect;
  if (ok) pass++;
  console.log(
    ok ? 'PASS' : 'FAIL',
    `A=${c.a.length} B=${c.b.length} 公共=${c.s.length}`,
    '->',
    err
      ? '抛错：' + err.message
      : got == null
        ? String(got)
        : `节点(值 ${got.val})`,
    ok ? '' : `(want ${expect === null ? 'null' : `节点(值 ${expect.val})`})`,
  );
});
console.log(
  pass +
    '/' +
    CASES.length +
    (pass === CASES.length ? ' 全过，去力扣提交' : '，改到全过为止'),
);
