// 题目：541 反转字符串 II https://leetcode.cn/problems/reverse-string-ii/
// 模型（下笔前一句话声明）：______
// 分段处理（课程 0015）：for 的步长 i += 2 * k 负责「跳到下一段的起点」；每一段只决定一件事——反转的右端点
// 口述 gate（动笔前）：右端点写 Math.min(i + k - 1, n - 1)，为什么这一句就盖住了题面的三种情况？
// 注意：力扣给的是字符串、要求返回新字符串——JS 字符串不可变（按下标赋值改不动），
//      固定三步：split('') 拆成数组 → 在数组上改 → join('') 拼回去
// 分工（LR-0016）：循环条件 i < n 管「还有没有下一段」，步长管「下一段从哪开始」，min 管「这一段反转到哪」；
//      循环外面不用再包一层「字符串用没用完」的判断

var reverseStr = function (s, k) {
  // TODO 从这里开始
};

// ---------- 本地测试（提交力扣时只复制上面的 reverseStr 函数）----------
const CASES = [
  { in: ['abcdefg', 2], want: 'bacdfeg' }, // 力扣示例：一段完整，尾部剩 3 个（k ≤ 剩余 < 2k：只翻前 k 个）。照妖镜：整段 2k 全翻会输出 dcbagfe
  { in: ['abcdefgh', 3], want: 'cbadefhg' }, // 尾部只剩 2 个（< k）：剩下的全部反转。照妖镜：漏掉这一情况会输出 cbadefgh
  { in: ['abcdefgh', 2], want: 'bacdfegh' }, // 两段正好用完。照妖镜：步长误写成 i += k 会输出 badcfehg
  { in: ['abcdefghij', 3], want: 'cbadefihgj' }, // 一段完整 + 尾部剩 4 个
  { in: ['abcdef', 3], want: 'cbadef' }, // n 恰好等于 2k：只有一段
  { in: ['abcde', 10], want: 'edcba' }, // k 比整个字符串还长：整串反转
  { in: ['abcdefg', 1], want: 'abcdefg' }, // k = 1：每次只反转一个字符，等于原样
  { in: ['abab', 2], want: 'baab' }, // 重复字母：整段全翻或步长写成 k 都会输出 baba
  { in: ['a', 1], want: 'a' }, // 单个字符
];

let pass = 0;
CASES.forEach((c, i) => {
  process.stdout.write(`用例 ${i + 1} … `); // 若这一行之后卡住：多半是循环变量 i 没有往前走
  let got,
    err = null;
  try {
    got = reverseStr(c.in[0], c.in[1]);
  } catch (e) {
    err = e; // 多半是对字符串按下标赋值（严格模式下抛错）
  }
  const ok = err === null && got === c.want;
  if (ok) pass++;
  console.log(
    ok ? 'PASS' : 'FAIL',
    JSON.stringify(c.in[0]),
    'k=' + c.in[1],
    '->',
    err ? '抛错：' + err.message : JSON.stringify(got),
    ok ? '' : `(want ${JSON.stringify(c.want)})`,
  );
});
console.log(
  pass +
    '/' +
    CASES.length +
    (pass === CASES.length ? ' 全过，去力扣提交' : '，改到全过为止'),
);
