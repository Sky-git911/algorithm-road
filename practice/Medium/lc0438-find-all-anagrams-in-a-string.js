// 题目：438 找到字符串中所有字母异位词 https://leetcode.cn/problems/find-all-anagrams-in-a-string/
// 模型（下笔前一句话声明）：______
// 定长滑动窗口 + 计数（课程 0018）：窗口长度固定为 p 的长度；每滑一格「进一个、出一个」；242 的判定搬进窗口
// 口述 gate（动笔前）：为什么是定长窗口？窗口凑满之前要不要判？
// 注意：harness 把结果排序后比对，返回顺序不限；s、p 只含小写字母（26 格计数数组够用）

var findAnagrams = function (s, p) {
  // TODO 从这里开始
};

// ---------- 本地测试（提交力扣时只复制上面的 findAnagrams 函数）----------
const CASES = [
  { in: ['cbaebabacd', 'abc'], want: [0, 6] }, // 力扣示例 1："cba" 和 "bac"
  { in: ['abab', 'ab'], want: [0, 1, 2] }, // 力扣示例 2
  { in: ['baa', 'ab'], want: [0] }, // "ba" 也是异位词；窗口滑到 "aa" 就不是了
  { in: ['abc', 'abcd'], want: [] }, // p 比 s 长
  { in: ['a', 'a'], want: [0] }, // 最小规模
  { in: ['af', 'be'], want: [] }, // 字母对不上
  { in: ['abacbabc', 'abc'], want: [1, 2, 3, 5] }, // 连续命中、中间断开
  { in: ['abbaab', 'aab'], want: [2, 3] }, // p 里有重复字母：baa、aab 命中。照妖镜：只看「字母种类相同」不看次数，会把 abb、bba 也算进来
  { in: ['ababababab', 'ab'], want: [0, 1, 2, 3, 4, 5, 6, 7, 8] }, // 每个窗口都命中
  { in: ['a'.repeat(30000), 'a'.repeat(10)], want: Array.from({ length: 29991 }, (_, i) => i) }, // 大输入：全部命中
];

const sorted = (arr) => JSON.stringify([...arr].sort((a, b) => a - b));
let pass = 0;
CASES.forEach((c, i) => {
  process.stdout.write(`用例 ${i + 1} … `); // 若这一行之后卡住：多半是循环变量在循环体里没有前进
  let got,
    err = null;
  const t0 = Date.now();
  try {
    got = findAnagrams(c.in[0], c.in[1]);
  } catch (e) {
    err = e; // 多半是把 p 当成了 s（参数顺序反了），或者装结果的不是数组
  }
  const ms = Date.now() - t0;
  const ok = err === null && Array.isArray(got) && sorted(got) === sorted(c.want);
  if (ok) pass++;
  const brief = (arr) => (Array.isArray(arr) ? (arr.length > 12 ? `[${arr[0]} … ${arr[arr.length - 1]}]，共 ${arr.length} 个` : JSON.stringify(arr)) : String(arr));
  console.log(
    ok ? 'PASS' : 'FAIL',
    c.in[0].length > 20 ? `(s 长度 ${c.in[0].length}，p 长度 ${c.in[1].length})` : JSON.stringify(c.in),
    '->',
    err ? '抛错：' + err.message : brief(got),
    ms >= 20 ? `(${ms}ms)` : '',
    ok ? '' : `(want ${brief(c.want)})`,
  );
});
console.log(
  pass +
    '/' +
    CASES.length +
    (pass === CASES.length ? ' 全过，去力扣提交' : '，改到全过为止'),
);
