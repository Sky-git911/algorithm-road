// 题目：344 反转字符串 https://leetcode.cn/problems/reverse-string/
// 模型（下笔前一句话声明）：______
// 对撞指针（课程 0015）：两端各一个下标，交换之后同时向中间走一步；两个下标相遇或交错就停
// 口述 gate（动笔前）：长度是奇数时，正中间那个字符要不要动？循环条件为什么是 l < r？
// 注意：力扣给的是字符数组、要求原地修改——本地 harness 比对的是「调用之后的数组本身」，不看返回值；
//      只返回一个新数组（如 s.slice().reverse()）却不改原数组的写法，这里会全部挂掉

var reverseString = function (s) {
  // TODO 从这里开始
};

// ---------- 本地测试（提交力扣时只复制上面的 reverseString 函数）----------
const CASES = [
  { in: [['h', 'e', 'l', 'l', 'o']], want: ['o', 'l', 'l', 'e', 'h'] }, // 力扣示例 1：奇数长度，正中间的 l 自始至终没动
  { in: [['H', 'a', 'n', 'n', 'a', 'h']], want: ['h', 'a', 'n', 'n', 'a', 'H'] }, // 力扣示例 2：偶数长度，两个下标最后交错
  { in: [['a', 'b', 'c', 'd']], want: ['d', 'c', 'b', 'a'] }, // 偶数：只交换一对就结束
  { in: [['x', 'y']], want: ['y', 'x'] }, // 最小的有效交换：一轮之后 l = 1 越过 r = 0
  { in: [['a']], want: ['a'] }, // 单个字符：循环一次都不执行
  { in: [[]], want: [] }, // 空数组（力扣数据范围之外，顺手稳一手）
  {
    in: [['a', 'b', 'c', 'd', 'e', 'f', 'g']],
    want: ['g', 'f', 'e', 'd', 'c', 'b', 'a'],
  }, // 照妖镜：交换写成两行直接赋值（不用临时变量）会挂——两格都变成原来的右端
];

let pass = 0;
CASES.forEach((c, i) => {
  const arr = [...c.in[0]];
  process.stdout.write(`用例 ${i + 1} … `); // 若这一行之后卡住：多半是循环体里忘了让下标往前走
  let err = null;
  try {
    reverseString(arr);
  } catch (e) {
    err = e;
  }
  const ok = err === null && JSON.stringify(arr) === JSON.stringify(c.want);
  if (ok) pass++;
  console.log(
    ok ? 'PASS' : 'FAIL',
    JSON.stringify(c.in[0]),
    '->',
    JSON.stringify(arr),
    ok ? '' : `(want ${JSON.stringify(c.want)})`,
  );
});
console.log(
  pass +
    '/' +
    CASES.length +
    (pass === CASES.length ? ' 全过，去力扣提交' : '，改到全过为止'),
);
