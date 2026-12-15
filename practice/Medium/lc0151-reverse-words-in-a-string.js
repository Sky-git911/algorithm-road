// 题目：151 反转字符串中的单词 https://leetcode.cn/problems/reverse-words-in-a-string/
// 模型（下笔前一句话声明）：______
// 三步法（课程 0016）：① 快慢指针去多余空格（27 的零件：slow = 下一个可写位置，词与词之间手动补一个空格）
//                      ② 整体反转（344 的零件） ③ 逐个单词再反转一次（同一个「反转 [l, r]」小函数）
// 口述 gate（动笔前）：为什么先整体后局部？空格什么时候补？最后一个单词后面没有空格，怎么收尾？
// 进阶（选做）：先花一分钟写「拆开 → 倒序 → 拼回」的一行写法，确认题意并当对拍基准，再写三步法
// 注意：JS 字符串不可变——split('') 成数组后在数组上原地写，最后 join('')；力扣数据范围保证至少有一个单词

var reverseWords = function (s) {
  // TODO 从这里开始
};

// ---------- 本地测试（提交力扣时只复制上面的 reverseWords 函数）----------
const CASES = [
  { in: ['the sky is blue'], want: 'blue is sky the' }, // 力扣示例 1：干净的输入，三步里的①只是原样抄写
  { in: ['  hello world  '], want: 'world hello' }, // 力扣示例 2：首尾各两个空格
  { in: ['a good   example'], want: 'example good a' }, // 力扣示例 3：词间三个空格。照妖镜：只倒序不去多余空格会输出 example   good a
  { in: ['EPY2giL'], want: 'EPY2giL' }, // 力扣示例 4：大小写与数字。照妖镜：漏掉第③步会输出 Lig2YPE
  { in: ['  single  '], want: 'single' }, // 只有一个词：首尾空格都要去掉
  { in: ['a'], want: 'a' }, // 单个字符
  { in: ['  a  b  '], want: 'b a' }, // 每个词都只有一个字母。照妖镜：单词终点的边界差一格会挂
  {
    in: ['  hello   world  again    foo bar  '],
    want: 'bar foo again world hello',
  }, // 混合：首尾空格、连续多个空格、长短词
  {
    in: [' '.repeat(5000) + 'w'.repeat(5000)],
    want: 'w'.repeat(5000),
  }, // 大输入：5000 个前导空格 + 一个 5000 字母的长单词——逐个删空格的写法在这种形状上最慢（平方级），力扣范围内也能过
];

let pass = 0;
CASES.forEach((c, i) => {
  process.stdout.write(`用例 ${i + 1} … `); // 若这一行之后卡住：多半是去空格时 fast 没有往前走，或者逐词反转时起点没有更新
  let got,
    err = null;
  try {
    got = reverseWords(c.in[0]);
  } catch (e) {
    err = e; // 多半是先读了 arr[i] 再判断 i 是否越界
  }
  const ok = err === null && got === c.want;
  if (ok) pass++;
  console.log(
    ok ? 'PASS' : 'FAIL',
    c.in[0].length > 40 ? `(长度 ${c.in[0].length})` : JSON.stringify(c.in[0]),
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
