// 题目：3 无重复字符的最长子串 https://leetcode.cn/problems/longest-substring-without-repeating-characters/
// 模型（下笔前一句话声明）：______
// 滑动窗口（课程 0018；0006 的 209 是它的第一课）：r 每次进一步；s[r] 已经在窗口里出现过，l 才往右让
// 口述 gate（动笔前）：s[r] 上次出现在哪、在不在窗口里？l 为什么只能往右、不能倒退？
// 注意：求的是「子串」（连续），不是子序列——pwwkew 的答案是 wke，不是 pwke
//      两种收缩方式都行：逐格收缩（Set，209 的写法）或跳跃（Map 记每个字符最后出现的下标）

var lengthOfLongestSubstring = function (s) {
  // TODO 从这里开始
};

// ---------- 本地测试（提交力扣时只复制上面的 lengthOfLongestSubstring 函数）----------
const CASES = [
  { in: ['abcabcbb'], want: 3 }, // 力扣示例 1："abc"
  { in: ['bbbbb'], want: 1 }, // 力扣示例 2
  { in: ['pwwkew'], want: 3 }, // 力扣示例 3：答案是子串 wke，不是子序列 pwke
  { in: [''], want: 0 }, // 空串（力扣允许长度为 0）
  { in: [' '], want: 1 }, // 空格也是一个字符
  { in: ['abba'], want: 2 }, // 照妖镜：l 倒退会得 3——第二个 a 的上次出现在下标 0，但 l 已经在 2
  { in: ['tmmzuxt'], want: 5 }, // 照妖镜：上次出现的下标落在窗口左边时，l 不能动
  { in: ['dvdf'], want: 3 },
  { in: ['!@#$%^&*()'], want: 10 }, // 符号、数字、空格都算字符
  { in: ['a'.repeat(50000)], want: 1 }, // 大输入：全部相同
  {
    in: [Array.from({ length: 50000 }, (_, i) => String.fromCharCode(0x4e00 + i)).join('')],
    want: 50000,
  }, // 大输入：全不重复——逐个起点往右扫的暴力法在这里会是平方级
];

let pass = 0;
CASES.forEach((c, i) => {
  process.stdout.write(`用例 ${i + 1} … `); // 若这一行之后卡住：多半是遇到重复字符时 l 没有往右走
  let got,
    err = null;
  const t0 = Date.now();
  try {
    got = lengthOfLongestSubstring(c.in[0]);
  } catch (e) {
    err = e;
  }
  const ms = Date.now() - t0;
  const ok = err === null && got === c.want;
  if (ok) pass++;
  console.log(
    ok ? 'PASS' : 'FAIL',
    c.in[0].length > 20 ? `(长度 ${c.in[0].length})` : JSON.stringify(c.in[0]),
    '->',
    err ? '抛错：' + err.message : JSON.stringify(got),
    ms >= 20 ? `(${ms}ms)` : '',
    ok ? '' : `(want ${c.want})`,
  );
});
console.log(
  pass +
    '/' +
    CASES.length +
    (pass === CASES.length ? ' 全过，去力扣提交' : '，改到全过为止'),
);
