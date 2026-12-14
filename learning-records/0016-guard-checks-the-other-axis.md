# 守卫条件检查的是「循环自己看不到的那一根轴」（59 / 54）

12-12 到 12-14 连续三次命中同一处直觉反转：写 59 时给下段（`for (let i = right; i >= left; i--)`）配了 `if (right > left)`、给左段（`for (let i = bottom; i >= top; i--)`）配了 `if (bottom > top)`（正方形 1..40 全过，长方形 1..14×1..14 挂 90/196）；同日周复盘 #4 quiz Q5 错选「恰好剩一列时，挡住下段」；12-14 周复盘 #5 quiz Q1（回防题）再次错选「下段前查 `left <= right`，确认列还没用光」。

根因不是记不住，而是一个非常自然的视觉诱饵：**人看到下段 `for` 里跑的是 `right..left`，本能就去给 `left / right` 加 guard**——恰好反了。`for (let i = right; i >= left; i--)` 的循环条件 `i >= left` 自己已经在查 `left <= right`，列用光时这个循环天然执行 0 次，根本不用外面再包一层 `if`。这个循环真正「看不到、查不到」的，是它定死不动的那个行号 `bottom`（上段刚做完 `top++`，如果 `top > bottom`，这一行已经画过报废，可 `for` 压根不看 `top / bottom`）。左段同理：`for` 自己已经查了 `bottom >= top`，它看不到的是已经报废的列号 `left`，必须靠外面的 `if (left <= right)` 拦截。

**Evidence:** 2026-12-12 用户提交的 59 代码（`if (right > left)` / `if (bottom > top)`，穷举长方形 90/196 全画重，首例 `1×3` 得 `[[5,4,3]]`、`3×1` 得 `[[1],[5],[4]]`）；2026-12-12 周复盘 #4 Q5 误选「恰好剩一列时挡住下段」；2026-12-14 周复盘 #5 Q1 误选「查 `left <= right`，确认列还没用光」。

**Implications:** 教循环外的 guard（二维矩阵、双维度收缩、嵌套边界判断）时，不要只说「画行查行、画列查列」——那句太容易和「循环变量在行内横着跑（变化的是列）」混在一起。必须直接点破分工：**`for` 循环条件自己已经在查的那根轴不用再查，外面的 `if` 只查循环看不到的「另一根定死的轴」**（下段 `for` 自查 `left/right` → `if` 查 `top <= bottom`；左段 `for` 自查 `top/bottom` → `if` 查 `left <= right`）。与 [[0012-pass-is-not-certainty]]、[[0015-assess-in-users-form-and-wider-domain]] 互补。
