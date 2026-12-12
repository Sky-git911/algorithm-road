// 题目：202 快乐数 https://leetcode.cn/problems/happy-number/
// 模型（下笔前一句话声明）：______
// 出现判断 → Set 判环：每次把 n 替换成各位数字平方和；n 变 1 即快乐数，n 再次出现过即陷入无限循环
// 口述 gate（动笔前）：为什么某一步算出的平方和重复出现就能立刻判定 false？JS 里去掉末位为什么不能只写 n / 10？
// 提示：把拆位求平方和写成独立小函数 nextSum；主循环退出后直接 return n === 1（不用多余布尔标记）

var isHappy = function (n) {
  // TODO 从这里开始
};

// ---------- 本地测试（提交力扣时只复制上面的 isHappy 函数）----------
const CASES = [
  { in: 19, want: true }, // 力扣示例 1：19 -> 82 -> 68 -> 100 -> 1
  { in: 2, want: false }, // 力扣示例 2：入环 4 -> 16 -> 37 -> 58 -> 89 -> 145 -> 42 -> 20 -> 4
  { in: 1, want: true }, // 最小输入，起点即 1
  { in: 7, want: true }, // 单位数快乐数：7 -> 49 -> 97 -> 130 -> 10 -> 1
  { in: 4, want: false }, // 直接站在循环环上
  { in: 100, want: true }, // 含多个 0
  { in: 116, want: false }, // 先走一段再入环
  { in: 2147483647, want: false }, // 2^31 - 1 上界边界
];

let pass = 0;
for (const c of CASES) {
  const got = isHappy(c.in);
  const ok = got === c.want;
  if (ok) pass++;
  console.log(
    ok ? 'PASS' : 'FAIL',
    'n=' + c.in,
    '->',
    JSON.stringify(got),
    ok ? '' : '(want ' + c.want + ')',
  );
}
console.log(
  pass +
    '/' +
    CASES.length +
    (pass === CASES.length ? ' 全过，去力扣提交' : '，改到全过为止'),
);
