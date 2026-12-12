// 题目：49 字母异位词分组 https://leetcode.cn/problems/group-anagrams/
// 模型（下笔前一句话声明）：______
// 分组映射 → Map<签名字符串, 原词数组>：同一组异位词算出同一个签名（排序字符串，或带分隔符的 26 格计数串），归入同一个桶
// 口述 gate（动笔前）：如果用 26 格计数数组做签名，为什么不能直接把数组对象当 Map 的 key？为什么拼字符串必须加分隔符？
// 注意：组内与组间顺序都不限——本地 harness 对结果做规范化后比对

var groupAnagrams = function (strs) {
  // TODO 从这里开始
};

// ---------- 本地测试（提交力扣时只复制上面的 groupAnagrams 函数）----------
const CASES = [
  {
    in: ['eat', 'tea', 'tan', 'ate', 'nat', 'bat'],
    want: [['bat'], ['nat', 'tan'], ['ate', 'eat', 'tea']],
  }, // 力扣示例 1
  { in: [''], want: [['']] }, // 力扣示例 2：单个空串
  { in: ['a'], want: [['a']] }, // 力扣示例 3：单字符
  { in: ['', ''], want: [['', '']] }, // 多个空串应归为同一组
  { in: ['ab', 'ba', 'abc', 'cab', 'a'], want: [['a'], ['ab', 'ba'], ['abc', 'cab']] }, // 不同长度混排
  { in: ['bdddddddddd', 'bbbbbbbbbbc'], want: [['bdddddddddd'], ['bbbbbbbbbbc']] }, // 无分隔符 join('') 撞 key 照妖镜：计数都是 "01010..."
];

const norm = (groups) =>
  JSON.stringify(
    groups
      .map((g) => [...g].sort())
      .sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b))),
  );

let pass = 0;
for (const c of CASES) {
  const got = groupAnagrams([...c.in]);
  const ok = Array.isArray(got) && got.every(Array.isArray) && norm(got) === norm(c.want);
  if (ok) pass++;
  console.log(
    ok ? 'PASS' : 'FAIL',
    JSON.stringify(c.in),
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
