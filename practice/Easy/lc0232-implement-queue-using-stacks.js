// 题目：232 用栈实现队列 https://leetcode.cn/problems/implement-queue-using-stacks/
// 模型（下笔前一句话声明）：______
// 两个栈倒手（课程 0019）：进栈只管收，出栈只管发；出栈空了，才把进栈的全部倒进出栈
// 口述 gate（动笔前）：为什么一个栈不够？什么时候倒手？每个元素最多被搬几次？
// 注意：力扣的类名是 MyQueue；只能用栈操作——数组的 push / pop / length。
//      别用 shift：那是队列操作，力扣判不出来，但用了这题就白做了

var MyQueue = function () {
  // TODO 从这里开始：两个空数组，一个只管进，一个只管出
};

MyQueue.prototype.push = function (x) {
  // TODO
};

MyQueue.prototype.pop = function () {
  // TODO
};

MyQueue.prototype.peek = function () {
  // TODO
};

MyQueue.prototype.empty = function () {
  // TODO
};

// ---------- 本地测试（提交力扣时只复制 MyQueue 定义到 empty 为止）----------
// op 为 [方法名, ...参数]，want 为每次调用的返回值（无返回记 null）；最后一组是规模测试，会显示耗时
const scale232 = [['MyQueue']];
for (let i = 1; i <= 2000; i++) scale232.push(['push', i]);
for (let i = 1; i <= 2000; i++) scale232.push(['pop']);
const CASES = [
  { ops: [['MyQueue'], ['push', 1], ['push', 2], ['peek'], ['pop'], ['empty']], want: [null, null, null, 1, 1, false] }, // 力扣示例（以页面为准）：peek / pop 都拿到先 push 的 1
  { ops: [['MyQueue'], ['push', 1], ['push', 2], ['push', 3], ['pop'], ['push', 4], ['pop'], ['pop'], ['pop'], ['empty']], want: [null, null, null, null, 1, null, 2, 3, 4, true] }, // 照妖镜：倒完一次（出栈里是 3、2）之后再 push(4)，下一次 pop 必须仍是 2——出栈没空就倒手会得到 4
  { ops: [['MyQueue'], ['push', 1], ['push', 2], ['pop'], ['empty'], ['pop'], ['empty']], want: [null, null, null, 1, false, 2, true] }, // 照妖镜：倒手之后进栈是空的、出栈里还有 2——empty 只看进栈会在这里返回 true
  { ops: [['MyQueue'], ['push', 1], ['push', 2], ['peek'], ['peek'], ['pop'], ['peek'], ['pop'], ['empty']], want: [null, null, null, 1, 1, 1, 2, 2, true] }, // peek 不删：连看两次都是 1
  { ops: [['MyQueue'], ['push', 1], ['pop'], ['push', 2], ['push', 3], ['pop'], ['push', 4], ['peek'], ['pop'], ['pop'], ['empty']], want: [null, null, 1, null, null, 2, null, 3, 3, 4, true] }, // 边弹边进：每次 pop 各倒一次手
  { ops: scale232, want: [null, ...Array(2000).fill(null), ...Array.from({ length: 2000 }, (_, i) => i + 1)] }, // 规模：2000 进 2000 出，先 push 的先出
];

function run(ops) {
  let inst = null;
  let err = null;
  const outs = ops.map(([op, ...args]) => {
    if (op === 'MyQueue') {
      inst = new MyQueue();
      return null;
    }
    if (err) return undefined;
    try {
      const v = inst[op](...args);
      return v === undefined ? null : v;
    } catch (e) {
      err = e; // 多半是构造函数里没初始化，或者倒手时从空栈取值
      return undefined;
    }
  });
  return { outs, err };
}

const brief = (arr) => (arr.length > 12 ? `[${arr[0]}, ${arr[1]}, … 共 ${arr.length} 项]` : JSON.stringify(arr));
let pass = 0;
CASES.forEach((c, i) => {
  process.stdout.write(`用例 ${i + 1} … `); // 若这一行之后卡住：多半是倒手的 while 没让栈变短
  const t0 = Date.now();
  const { outs, err } = run(c.ops);
  const ms = Date.now() - t0;
  const ok = !err && JSON.stringify(outs) === JSON.stringify(c.want);
  if (ok) pass++;
  console.log(
    ok ? 'PASS' : 'FAIL',
    ok ? '' : `-> ${err ? '抛错：' + err.message : brief(outs)} (want ${brief(c.want)})`,
    ms >= 20 ? `(${ms}ms)` : '',
  );
});

// 随机对拍：参照用的是标准队列（数组 push / shift），你只能用栈操作去追它
// 随机数用 Park–Miller（乘积不超 2⁵³，低位不丢），约一半 push、各四分之一 pop / peek
let seed = 20261230;
const rnd = (n) => ((seed = (seed * 48271) % 2147483647), seed % n);
let bad = 0;
for (let g = 0; g < 2000; g++) {
  const ref = [];
  const q = new MyQueue();
  const m = 1 + rnd(30);
  for (let k = 0; k < m; k++) {
    const r = rnd(4);
    if (r < 2 || ref.length === 0) {
      const x = 1 + rnd(9);
      ref.push(x);
      q.push(x);
    } else if (r === 2) {
      if (q.pop() !== ref.shift()) bad++;
    } else if (q.peek() !== ref[0] || q.peek() !== ref[0]) bad++; // 连看两次：peek 不许删
    if (q.empty() !== (ref.length === 0)) bad++;
  }
}
console.log(`随机对拍 2000 组：${bad === 0 ? '0 处不一致' : bad + ' 处不一致（先把上面的用例修绿）'}`);
console.log(`${pass}/${CASES.length}${pass === CASES.length && bad === 0 ? ' 全过，去力扣提交' : '，改到全过为止'}`);
