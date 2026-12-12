// 题目：128 最长连续序列 https://leetcode.cn/problems/longest-consecutive-sequence/
// 模型（下笔前一句话声明）：______
// Set + 只从起点开数：全部放进 Set 去重；遍历 Set，只有 !set.has(x - 1) 时才从 x 向右数 cur + 1，整体摊还 O(n)
// 口述 gate（动笔前）：外层 for 套内层 while，为什么整体仍是 O(n)？为什么外层必须遍历 set 而不是原数组 nums？

var longestConsecutive = function (nums) {
  // TODO 从这里开始
};

// ---------- 本地测试（提交力扣时只复制上面的 longestConsecutive 函数）----------
const CASES = [
  { in: [100, 4, 200, 1, 3, 2], want: 4 }, // 力扣示例 1：[1,2,3,4]
  { in: [0, 3, 7, 2, 5, 8, 4, 6, 0, 1], want: 9 }, // 力扣示例 2：[0..8]（含重复 0）
  { in: [1, 0, 1, 2], want: 3 }, // 力扣示例 3：重复元素不计入长度
  { in: [], want: 0 }, // 空数组边界
  { in: [42], want: 1 }, // 单元素
  { in: [-3, -2, -1, 0, 1, 10], want: 5 }, // 跨负正整数连续段
  { in: [9, 9, 9, 9], want: 1 }, // 全重复
  {
    in: [...Array(2000).fill(1), ...Array.from({ length: 2000 }, (_, i) => i + 1)],
    want: 2000,
    label: '2000 个重复起点 1 + [1..2000]（遍历 nums 会退化）',
  },
];

let pass = 0;
for (const c of CASES) {
  const t0 = Date.now();
  const got = longestConsecutive([...c.in]);
  const ms = Date.now() - t0;
  const ok = got === c.want;
  if (ok) pass++;
  console.log(
    ok ? 'PASS' : 'FAIL',
    c.label || JSON.stringify(c.in),
    '->',
    JSON.stringify(got),
    `(${ms}ms)`,
    ok ? '' : '(want ' + c.want + ')',
  );
}
console.log(
  pass +
    '/' +
    CASES.length +
    (pass === CASES.length ? ' 全过，去力扣提交' : '，改到全过为止'),
);
