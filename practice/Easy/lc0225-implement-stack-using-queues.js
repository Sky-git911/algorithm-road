// 题目：225 用队列实现栈 https://leetcode.cn/problems/implement-stack-using-queues/
// 模型（下笔前一句话声明）：______
// 一个队列绕圈（课程 0019）：push 之后把前面原有的元素依次「出队、再入队」，让新元素排到队首；pop / top 直接取队首
// 口述 gate（动笔前）：push(x) 之后绕几次？top 要不要动队列？
// 注意：力扣的类名是 MyStack；只能用队列操作——入队用 push，出队用 shift（或者自己管一个队首下标）。
//      别用 pop() 从尾部拿：那是栈操作，力扣判不出来，但用了这题就白做了

var MyStack = function () {
  // TODO 从这里开始：一个空数组当队列，队首在 index 0
};

MyStack.prototype.push = function (x) {
  // TODO
};

MyStack.prototype.pop = function () {
  // TODO
};

MyStack.prototype.top = function () {
  // TODO
};

MyStack.prototype.empty = function () {
  // TODO
};

// ---------- 本地测试（提交力扣时只复制 MyStack 定义到 empty 为止）----------
// op 为 [方法名, ...参数]，want 为每次调用的返回值（无返回记 null）；题目保证 pop / top 时栈不为空；最后一组是规模测试，会显示耗时
const scale225 = [['MyStack']];
for (let i = 1; i <= 2000; i++) scale225.push(['push', i]);
for (let i = 2000; i >= 1; i--) scale225.push(['pop']);
const CASES = [
  { ops: [['MyStack'], ['push', 1], ['push', 2], ['top'], ['pop'], ['empty']], want: [null, null, null, 2, 2, false] }, // 力扣示例（以页面为准）：top / pop 都拿到后 push 的 2
  { ops: [['MyStack'], ['push', 1], ['push', 2], ['push', 3], ['top'], ['pop'], ['top'], ['pop'], ['pop'], ['empty']], want: [null, null, null, null, 3, 3, 2, 2, 1, true] }, // 照妖镜：push(3) 后要绕 2 圈——多绕一圈（绕 3 次）等于没绕，top 会拿到 1
  { ops: [['MyStack'], ['push', 1], ['push', 2], ['pop'], ['push', 3], ['top'], ['pop'], ['pop'], ['empty'], ['push', 4], ['top'], ['pop'], ['empty']], want: [null, null, null, 2, null, 3, 3, 1, true, null, 4, 4, true] }, // 边弹边压：弹空再压，绕圈次数跟着变
  { ops: [['MyStack'], ['push', 1], ['push', 2], ['top'], ['top'], ['pop'], ['top'], ['pop'], ['empty']], want: [null, null, null, 2, 2, 2, 1, 1, true] }, // top 不删：连看两次都是 2
  { ops: [['MyStack'], ['push', 1], ['top'], ['pop'], ['push', 2], ['top'], ['pop'], ['push', 3], ['top'], ['pop'], ['empty']], want: [null, null, 1, 1, null, 2, 2, null, 3, 3, true] }, // 一进一出：队列里只有一个元素时不用绕
  { ops: scale225, want: [null, ...Array(2000).fill(null), ...Array.from({ length: 2000 }, (_, i) => 2000 - i)] }, // 规模：2000 进 2000 出，后 push 的先出
];

function run(ops) {
  let inst = null;
  let err = null;
  const outs = ops.map(([op, ...args]) => {
    if (op === 'MyStack') {
      inst = new MyStack();
      return null;
    }
    if (err) return undefined;
    try {
      const v = inst[op](...args);
      return v === undefined ? null : v;
    } catch (e) {
      err = e; // 多半是构造函数里没初始化，或者 top / pop 时队列已经空了
      return undefined;
    }
  });
  return { outs, err };
}

const brief = (arr) => (arr.length > 12 ? `[${arr[0]}, ${arr[1]}, … 共 ${arr.length} 项]` : JSON.stringify(arr));
let pass = 0;
CASES.forEach((c, i) => {
  process.stdout.write(`用例 ${i + 1} … `); // 若这一行之后卡住：多半是绕圈的循环没有让「还要绕的次数」变少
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

// 随机对拍：参照用的是标准栈（数组 push / pop），你只能用队列操作去追它
// 随机数用 Park–Miller（乘积不超 2⁵³，低位不丢），约一半 push、各四分之一 pop / top
let seed = 20261230;
const rnd = (n) => ((seed = (seed * 48271) % 2147483647), seed % n);
let bad = 0;
for (let g = 0; g < 2000; g++) {
  const ref = [];
  const st = new MyStack();
  const m = 1 + rnd(30);
  for (let k = 0; k < m; k++) {
    const r = rnd(4);
    if (r < 2 || ref.length === 0) {
      const x = 1 + rnd(9);
      ref.push(x);
      st.push(x);
    } else if (r === 2) {
      if (st.pop() !== ref.pop()) bad++;
    } else if (st.top() !== ref[ref.length - 1] || st.top() !== ref[ref.length - 1]) bad++; // 连看两次：top 不许删
    if (st.empty() !== (ref.length === 0)) bad++;
  }
}
console.log(`随机对拍 2000 组：${bad === 0 ? '0 处不一致' : bad + ' 处不一致（先把上面的用例修绿）'}`);
console.log(`${pass}/${CASES.length}${pass === CASES.length && bad === 0 ? ' 全过，去力扣提交' : '，改到全过为止'}`);
