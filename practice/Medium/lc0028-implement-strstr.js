// 题目：28 找出字符串中第一个匹配项的下标 https://leetcode.cn/problems/find-the-index-of-the-first-occurrence-in-a-string/
// 模型（下笔前一句话声明）：______
// 本课是「了解级」（课程 0017）：必做 = 自己写暴力法（每个起点逐个比，比不过就换下一个起点）
//                          选做 = KMP（不减一的前缀表；配 node tools/kmp-trace.js <模式串> <文本串> 看过程）
// 口述 gate（动笔前）：暴力法最坏要比多少次？KMP 省掉的是哪一部分？
// 注意：JS 里一行 haystack.indexOf(needle) 能过，但题目考的就是「查找」本身——别用它交差；
//      harness 只看返回的下标（找不到返回 -1），暴力法和 KMP 都能过

var strStr = function (haystack, needle) {
  // TODO 从这里开始
};

// ---------- 本地测试（提交力扣时只复制上面的 strStr 函数）----------
const CASES = [
  { in: ['sadbutsad', 'sad'], want: 0 }, // 力扣示例 1
  { in: ['leetcode', 'leeto'], want: -1 }, // 力扣示例 2
  { in: ['hello', 'll'], want: 2 }, // 随想录示例 1
  { in: ['aaaaa', 'bba'], want: -1 }, // 随想录示例 2
  { in: ['aabaabaafa', 'aabaaf'], want: 3 }, // 随想录讲 KMP 的例子：在下标 5 失配一次，答案在下标 3
  { in: ['mississippi', 'issip'], want: 4 },
  { in: ['abc', 'c'], want: 2 }, // 匹配项贴在末尾。照妖镜：起点范围少算一个（写成 start + needle.length < haystack.length）会挂
  { in: ['abc', 'abcd'], want: -1 }, // 模式串比文本长
  { in: ['a', 'a'], want: 0 }, // 最小规模
  { in: ['aaa', 'aaa'], want: 0 }, // 完全相同
  { in: ['a'.repeat(10000), 'a'.repeat(5000) + 'b'], want: -1 }, // 最坏形状：几乎每个起点都要比到第 5001 个字符才失败
  { in: ['a'.repeat(10000) + 'b', 'a'.repeat(5000) + 'b'], want: 5000 }, // 最坏形状下的命中
];

let pass = 0;
CASES.forEach((c, i) => {
  process.stdout.write(`用例 ${i + 1} … `); // 若这一行之后卡住：多半是循环变量在循环体里没有前进
  let got,
    err = null;
  const t0 = Date.now();
  try {
    got = strStr(c.in[0], c.in[1]);
  } catch (e) {
    err = e;
  }
  const ms = Date.now() - t0;
  const ok = err === null && got === c.want;
  if (ok) pass++;
  const label = c.in[0].length > 40 ? `(文本长 ${c.in[0].length}，模式长 ${c.in[1].length})` : JSON.stringify(c.in);
  console.log(
    ok ? 'PASS' : 'FAIL',
    label,
    '->',
    err ? '抛错：' + err.message : JSON.stringify(got),
    ms >= 5 ? `(${ms}ms)` : '',
    ok ? '' : `(want ${c.want})`,
  );
});
console.log(
  pass +
    '/' +
    CASES.length +
    (pass === CASES.length ? ' 全过，去力扣提交' : '，改到全过为止'),
);
