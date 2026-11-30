// 题目：242 有效的字母异位词 https://leetcode.cn/problems/valid-anagram/
// 模型（下笔前一句话声明）：______
// 两把尺子二选一：① 两个字符串各排序一遍再比较 O(n log n)；② 26 格计数数组——s 的字母 +1、t 的字母 −1，全 0 即异位词 O(n)
// 口述 gate（动笔前）：这道题问的是「出现过吗 / 出现几次 / 谁对应谁」里的哪一个？键是 26 个字母时为什么用数组而不是 Map？
// 铁律：不变量先写进注释——cnt[i] = 该字母在已扫的 s 中出现次数 − 在已扫的 t 中出现次数

var isAnagram = function (s, t) {
  // TODO 从这里开始
};

// ---------- 本地测试（提交力扣时只复制上面的 isAnagram 函数）----------
const CASES = [
  { in: ['anagram', 'nagaram'], want: true }, // 力扣示例 1
  { in: ['rat', 'car'], want: false }, // 力扣示例 2：t 有 s 没有的字母（计数出现负数）
  { in: ['aacc', 'ccac'], want: false }, // 字母相同但次数不同
  { in: ['aab', 'ab'], want: false }, // 没有负数、也不全为 0 的照妖镜（s 更长）
  { in: ['ab', 'a'], want: false }, // 长度不同
  { in: ['a', 'ab'], want: false }, // 长度不同（反过来）
  { in: ['aa', 'aa'], want: true }, // 重复字母
  { in: ['abc', 'cba'], want: true }, // 顺序完全颠倒
];

let pass = 0;
for (const c of CASES) {
  const got = isAnagram(c.in[0], c.in[1]);
  const ok = got === c.want;
  if (ok) pass++;
  console.log(
    ok ? 'PASS' : 'FAIL',
    JSON.stringify(c.in[0]),
    JSON.stringify(c.in[1]),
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
