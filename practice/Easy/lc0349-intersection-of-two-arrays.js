// 题目：349 两个数组的交集 https://leetcode.cn/problems/intersection-of-two-arrays/
// 模型（下笔前一句话声明）：______
// 出现判断 → Set：nums1 全部放进集合；扫 nums2，命中 → 进结果，并从集合里删掉它（删除即去重，不需要额外的「已输出」标记）
// 口述 gate（动笔前）：命中后为什么要从集合里删掉它？不删会怎样？
// 注意：输出顺序不限——本地 harness 把两边都排序后再比对

var intersection = function (nums1, nums2) {
  // TODO 从这里开始
};

// ---------- 本地测试（提交力扣时只复制上面的 intersection 函数）----------
const CASES = [
  { in: [[1, 2, 2, 1], [2, 2]], want: [2] }, // 力扣示例 1：两边都有重复
  { in: [[4, 9, 5], [9, 4, 9, 8, 4]], want: [4, 9] }, // 力扣示例 2
  { in: [[1, 2], [3, 4]], want: [] }, // 不相交
  { in: [[], [1, 2]], want: [] }, // 一边为空
  { in: [[1, 1, 1], [1, 1]], want: [1] }, // 命中后不删的照妖镜：会输出 [1, 1, 1]
  { in: [[7], [7]], want: [7] }, // 单元素
  { in: [[1, 2, 3, 4, 5], [5, 4, 3, 2, 1]], want: [1, 2, 3, 4, 5] }, // 完全重合、顺序相反
];

const sorted = (arr) => JSON.stringify([...arr].sort((a, b) => a - b));
let pass = 0;
for (const c of CASES) {
  const got = intersection([...c.in[0]], [...c.in[1]]);
  const ok = Array.isArray(got) && sorted(got) === sorted(c.want);
  if (ok) pass++;
  console.log(
    ok ? 'PASS' : 'FAIL',
    JSON.stringify(c.in[0]),
    JSON.stringify(c.in[1]),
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
