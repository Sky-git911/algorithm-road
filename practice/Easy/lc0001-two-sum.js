// 题目：1 两数之和 https://leetcode.cn/problems/two-sum/
// 模型（下笔前一句话声明）：______
// 映射（边查边存）→ Map：key = 数值、value = 下标；走到 i 时先查 target - nums[i] 在不在 Map 里，命中立刻返回，没命中再存 nums[i] -> i
// 口述 gate（动笔前）：为什么选 Map 不选 Set？为什么必须「先查再存」而不是「先存再查」？
// JS 坑提醒：查存在性一律用 seen.has(need)，别写 if (seen.get(need))（配对元素在下标 0 时 0 是 falsy）

var twoSum = function (nums, target) {
  // TODO 从这里开始
};

// ---------- 本地测试（提交力扣时只复制上面的 twoSum 函数）----------
const CASES = [
  { in: [[2, 7, 11, 15], 9], want: [0, 1] }, // 力扣示例 1
  { in: [[3, 2, 4], 6], want: [1, 2] }, // 力扣示例 2：先存再查自配对照妖镜（会错返 [0, 0]）
  { in: [[3, 3], 6], want: [0, 1] }, // 力扣示例 3：重复元素互配
  { in: [[-1, -2, -3, -4, -5], -8], want: [2, 4] }, // 全负数
  { in: [[0, 4, 3, 0], 0], want: [0, 3] }, // 下标 0 的 falsy 照妖镜：if (map.get(0)) 会漏掉下标 0
  { in: [[1, 5, 9, 2], 10], want: [0, 2] }, // 不相邻配对
  { in: [[1000000000, -1000000000, 3], 0], want: [0, 1] }, // 大值域：数组下标装不下
];

const norm = (arr) => JSON.stringify([...arr].sort((a, b) => a - b));
let pass = 0;
for (const c of CASES) {
  const got = twoSum([...c.in[0]], c.in[1]);
  const ok = Array.isArray(got) && got.length === 2 && norm(got) === norm(c.want);
  if (ok) pass++;
  console.log(
    ok ? 'PASS' : 'FAIL',
    JSON.stringify(c.in[0]),
    'target=' + c.in[1],
    '->',
    Array.isArray(got) ? JSON.stringify(got) : String(got),
    ok ? '' : '(want ' + JSON.stringify(c.want) + '，顺序不限)',
  );
}
console.log(
  pass +
    '/' +
    CASES.length +
    (pass === CASES.length ? ' 全过，去力扣提交' : '，改到全过为止'),
);
