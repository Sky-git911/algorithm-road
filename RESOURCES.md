# 算法学习 Resources

## Knowledge

- [代码随想录 · 算法学习路线总览](https://programmercarl.com/algo/)
  13 个专题的官方定位与推荐顺序。Use for: 每个专题「核心解题模型」的权威表述、开新章前的导读。
- [代码随想录 · 算法基础篇](https://programmercarl.com/algo/fundamentals/)
  时间/空间复杂度、递归性能、内存与库函数。Use for: 复杂度口述训练；原话「算法小白可先跳过本章」是 L0 折叠的依据。**已抓取目录**（2026-11-09）：复杂度分析/超时/递归复杂度/空间复杂度/递归性能/内存消耗/库函数 7 节，无题号。
- [代码随想录 · 数组章](https://programmercarl.com/algo/array/)
  **已抓取目录**（2026-11-09）：数组理论基础 → 704 二分 → 27 移除元素 → 977 有序数组平方 → 209 长度最小子数组 → 59 螺旋矩阵II → 卡码58 区间和 → 卡码44 开发商购买土地 → 总结篇。
- [代码随想录 · 链表章](https://programmercarl.com/algo/linked-list/)
  **已抓取目录**（2026-11-24）：链表理论基础 → 203 移除链表元素 → 707 设计链表 → 206 翻转链表 → 19 删除链表的倒数第N个节点 → 链表相交（对应 LC 160）→ 142 环形链表II → 总结篇。子页 slug 形如 `0142-linked-list-cycle-ii.html`；**无 141 独立页**（142 一讲同时覆盖判定与入口）。与本仓库课程序的差异：随想录把 19、160 排在 142 之前，本仓库 0010 先讲环检测。
- [代码随想录 · 哈希表章](https://programmercarl.com/algo/hash-table/)
  **已抓取目录**（2026-11-30）：哈希表理论基础 → 242 有效的字母异位词 → 349 两个数组的交集 → 202 快乐数 → 1 两数之和 → 454 四数相加II → 383 赎金信 → 15 / 18 三数、四数之和（双指针复习）→ 总结篇。选结构口诀（原文大意）：先判断题目需要的是「是否出现」「出现次数」还是「键值映射」，再选 Set、Map 或数组，别一见到查找就上 Map。子页 slug 形如 `0242-valid-anagram.html`。
- [代码随想录 · 字符串章](https://programmercarl.com/algo/string/)
  **已抓取目录**（2026-12-14）：反转字符串（344）→ 反转字符串II（541）→ 替换数字（卡码 54）→ 翻转字符串里的单词（151）→ 右旋转字符串（卡码 55）→ 实现strStr()（28）→ 重复的子字符串（459）→ 总结篇。子页 slug 形如 `0344-reverse-string.html`。已核实的子页（2026-12-16）：344 / 541 / 151 为「题号-英文题名」；28 的新站地址是 `0028-find-the-index-of-the-first-occurrence-in-a-string.html`（旧地址 `https://programmercarl.com/0028.实现strStr.html` 会跳转过去，不要猜成 `0028-implement-strstr`）。两道卡码题是 ACM 输入输出模式（MISSION 里 out-of-scope）：本地只写函数，设为选做。
- [代码随想录 · 双指针章](https://programmercarl.com/algo/two-pointers/)
- [代码随想录 · 栈与队列章](https://programmercarl.com/algo/stack-queue/)
  **已抓取目录**（2026-12-30）：栈与队列理论基础 → 232 用栈实现队列 → 225 用队列实现栈 → 20 有效的括号 → 1047 删除字符串中的所有相邻重复项 → 150 逆波兰表达式求值 → 239 滑动窗口最大值 → 347 前K个高频元素 → 总结篇。子页 slug 形如 `0232-implement-queue-using-stacks.html`，理论基础页是 `stack-and-queue-basics.html`。章定位（原文大意）：从容器互相模拟开始，逐步进入表达式求值、单调队列和优先队列。与本仓库课程序的差异：无——按章序分 4 课：0019 理论基础 + 232 / 225 → 0020 栈的应用 20 / 1047 / 150（155 最小栈补充）→ 0021 单调队列 239 → 0022 优先队列 347 / 215（JS 手写堆）。Use for: 开 0020–0022 时按此顺序取子页。
  **已抓取目录**（2026-12-14）：跨章回顾页，没有新题——数组中的双指针（27）、字符串中的双指针（344、卡码 54、151）、链表中的双指针（206、19、160、142）、哈希表中的双指针（15、18）→ 双指针总结。其中 160 的页面 slug 以 `interview-` 开头、不是题号形式。Use for: 字符串周收尾做方法论总结时的 primary source。
- [代码随想录 · LeetCode Hot100](https://programmercarl.com/hot100/)
  按力扣官方热题 100 分组（17 组 101 题 + 延伸）。**已抓取全部分组及哈希/双指针/滑窗/子串/普通数组/矩阵/链表/二分/栈/堆各组完整题号**（2026-11-09，清单在 SYLLABUS.md 与课程页引用）。Use for: 补充题唯一来源；冲刺期查漏清单。页面提醒：大厂笔试多为 ACM 模式（对冲结论见 MISSION out-of-scope）。字符串 + 双指针两周涉及的未做题（2026-12-14 复核三组）：双指针组 42 接雨水；滑窗组 3 无重复字符的最长子串、438 找到字符串中所有字母异位词；子串组 560 和为 K 的子数组、239 滑动窗口最大值、76 最小覆盖子串。
- [力扣官方 · 热题 100 学习计划](https://leetcode.cn/studyplan/top-100-liked/)
  官方分组原源（动态渲染，抓取受限）。Use for: 随想录未标题号的 9 道题（待核验清单见 SYLLABUS.md §四）首次做题时核对。
- 本仓库 [`algo-tracker/专题笔记/00-算法基础.md`](algo-tracker/专题笔记/00-算法基础.md)
  「数据规模 → 目标复杂度」速查表，L0 的教材。

## Wisdom (Communities)

（待补：用户尚未表态是否加入社区。倾向候选：力扣讨论区题解评论、代码随想录公众号/知识星球。首次用户提出实战困惑时再提议。）

## Gaps

- **JS/TS 版算法讲解缺失**：随想录示例以 C++/Java 为主 → 已由课程层（lessons/）承担 JS 化与 JS 专属坑位说明；
- 各章 URL 已全部核验（2026-11-30）：章总览为 `/algo/<slug>/`，slug 依次是 fundamentals / array / linked-list / hash-table / string / two-pointers / stack-queue / binary-tree / backtracking / greedy / dynamic-programming / monotonic-stack / graph；另有个别补充题目录 `/algo/other/`。开新章时只需抓对应章的总览页拿子页链接。
