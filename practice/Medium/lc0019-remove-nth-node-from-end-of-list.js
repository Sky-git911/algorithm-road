// 题目：19 删除链表的倒数第 N 个节点 https://leetcode.cn/problems/remove-nth-node-from-end-of-list/
// 模型（下笔前一句话声明）：______
// 一趟扫描 = dummy + 定长卡尺：fast 先走 n + 1 步 → 同速前进 → fast 到 null 时 slow 停在被删节点的前驱 → 摘链
// 口述 gate（动笔前）：为什么 fast 先走的是 n + 1 步，而不是 n 步？
// 铁律：删头（n 等于链长）不许特判——slow 停在 dummy，删头与删中间是同一段代码；返回 dummy.next 而不是 head
const { toList, toArray, ListNode } = require('../_utils/list');

var removeNthFromEnd = function (head, n) {
  const dummy = new ListNode(0, head);
  let fast = dummy;
  let slow = dummy;
  let preStep = n + 1;
  while (fast) {
    if (preStep-- <= 0) {
      slow = slow.next;
    }
    fast = fast.next;
  }
  slow.next = slow.next.next;
  return dummy.next;
};

// ---------- 本地测试（提交力扣时只复制上面的 removeNthFromEnd 函数）----------
const CASES = [
  { in: [[1, 2, 3, 4, 5], 2], want: [1, 2, 3, 5] }, // 力扣示例 1
  { in: [[1], 1], want: [] }, // 力扣示例 2：删唯一的节点
  { in: [[1, 2], 1], want: [1] }, // 力扣示例 3：删尾
  { in: [[1, 2], 2], want: [2] }, // 删头照妖镜
  { in: [[1, 2, 3], 3], want: [2, 3] }, // 删头
  { in: [[1, 2, 3, 4, 5], 1], want: [1, 2, 3, 4] }, // 删尾
  { in: [[1, 2, 3, 4, 5, 6], 4], want: [1, 2, 4, 5, 6] }, // 偶数长度删中间
];

let pass = 0;
for (const c of CASES) {
  let got,
    err = null;
  try {
    got = toArray(removeNthFromEnd(toList(c.in[0]), c.in[1]));
  } catch (e) {
    err = e; // 多半是 slow 没停在前驱上：fast 只先走了 n 步？或 slow 没从 dummy 出发？
  }
  const ok = err === null && JSON.stringify(got) === JSON.stringify(c.want);
  if (ok) pass++;
  console.log(
    ok ? 'PASS' : 'FAIL',
    JSON.stringify(c.in[0]),
    'n=' + c.in[1],
    '->',
    err ? '抛错：' + err.message : JSON.stringify(got),
    ok ? '' : '(want ' + JSON.stringify(c.want) + ')',
  );
}
console.log(
  pass +
    '/' +
    CASES.length +
    (pass === CASES.length ? ' 全过，去力扣提交' : '，改到全过为止'),
);
