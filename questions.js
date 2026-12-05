/* 扩展题库（questions.js）
 * 新增概念、诊断题、变式题和迁移题都集中放在这里。
 * 新增概念时，请同时把它加入 SUBJECT_CONCEPTS，并在
 * EXTRA_EXAM_BANK / EXTRA_AUTHORED_VARIANTS / EXTRA_TRANSFER_BANK 中补齐题目。
 */
const SUBJECT_CONCEPTS = {
  "物理": [
    "理想气体状态变化",
    "牛顿第二定律与连接体",
    "理想变压器",
    "匀变速直线运动",
    "共点力平衡",
    "动能定理",
    "平抛运动",
    "动量守恒"
  ],
  "数学": [
    "概率与统计",
    "导数及其应用",
    "椭圆与解析几何",
    "函数与奇偶性",
    "三角函数图像与性质",
    "解三角形",
    "等差数列",
    "直线与圆"
  ]
};

const EXTRA_EXAM_BANK = {
  "匀变速直线运动": {
    title: "原创概念诊断题 · 刹车制动距离",
    meta: "原创诊断题 · 高中物理 · 匀变速直线运动",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>一辆汽车以 20 m/s 的速度在水平路面上匀速行驶。司机发现前方障碍后立即刹车，此后汽车做匀减速直线运动，加速度大小为 5 m/s²。从刹车开始计时，汽车在 6 s 内通过的位移大小为（　　）</p><div class="q-options"><div>A．30 m</div><div>B．40 m</div><div>C．60 m</div><div>D．120 m</div></div>`,
    analysis: "我用匀减速运动的位移公式 x = v0t − ½at² 直接计算：t = 6 s，v0 = 20 m/s，a = 5 m/s²，代入得到 x = 20×6 − 0.5×5×36 = 30 m，所以选 A。刹车后 6 s 内的位移就是把 6 s 代入公式，我认为没有必要额外判断汽车什么时候停下来。"
  },
  "共点力平衡": {
    title: "原创概念诊断题 · 斜面上静止物块受力",
    meta: "原创诊断题 · 高中物理 · 共点力平衡",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>一个质量为 m 的物块静止在倾角为 30° 的粗糙斜面上，物块与斜面间的动摩擦因数为 0.8。关于物块此时受到的摩擦力 f 和支持力 N，下列说法正确的是（　　）</p><div class="q-options"><div>A．f = 0.8mg cos30°</div><div>B．f = mg sin30° = mg/2</div><div>C．N = mg cos60°</div><div>D．f = mg cos30°</div></div>`,
    analysis: "物块虽然处于静止状态，但重力沿斜面向下的分力使它有下滑趋势。为了保险，我直接用滑动摩擦力公式 f = μmg cos30° 来计算摩擦力的大小；支持力则由垂直斜面方向的平衡 N = mg cos30° 得出。"
  },
  "动能定理": {
    title: "原创概念诊断题 · 小球陷入沙坑",
    meta: "原创诊断题 · 高中物理 · 动能定理",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>质量为 2 kg 的小球从离沙面 4 m 高处由静止自由下落，落入沙坑后在沙中下陷 0.2 m 停止。不计空气阻力，g = 10 m/s²，则沙子对小球平均阻力的大小为（　　）</p><div class="q-options"><div>A．400 N</div><div>B．420 N</div><div>C．800 N</div><div>D．840 N</div></div>`,
    analysis: "小球在沙中的运动很短暂，我认为沙中重力做的功可以忽略。小球到达沙面时的动能由自由下落段决定：½mv² = mgh = 80 J。进入沙中后根据动能定理 F×0.2 = 80 J，解得平均阻力 F = 400 N。"
  },
  "平抛运动": {
    title: "原创概念诊断题 · 平抛落地时间",
    meta: "原创诊断题 · 高中物理 · 平抛运动",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>小球以 8 m/s 的初速度从距地面 5 m 高的平台边缘水平抛出，不计空气阻力，g = 10 m/s²。关于小球的落地时间，下列说法正确的是（　　）</p><div class="q-options"><div>A．落地时间由初速度决定，初速度越大落地越晚</div><div>B．落地时间由抛出高度决定，与初速度无关</div><div>C．落地时间由初速度和高度共同决定</div><div>D．无法确定</div></div>`,
    analysis: "平抛运动可以分解为水平方向的匀速直线运动和竖直方向的自由落体。竖直方向 h = ½gt² 能求出 t，但水平方向初速度越大，水平位移越大，走过的路线更长，我认为它落地所需时间也会变长，所以落地时间由高度和初速度共同决定。"
  },
  "动量守恒": {
    title: "原创概念诊断题 · 完全非弹性碰撞",
    meta: "原创诊断题 · 高中物理 · 动量守恒",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>质量 1 kg 的小球以 6 m/s 的速度向右运动，与静止在光滑水平面上的质量 2 kg 的小球发生碰撞，碰后两球粘在一起共同运动。下列说法正确的是（　　）</p><div class="q-options"><div>A．碰后共同速度为 2 m/s，碰撞过程机械能守恒</div><div>B．碰后共同速度为 3 m/s，碰撞过程机械能守恒</div><div>C．碰后共同速度为 2 m/s，碰撞过程机械能不守恒</div><div>D．碰后共同速度为 6 m/s，碰撞过程动量不守恒</div></div>`,
    analysis: "碰撞时间很短，水平方向又没有外力，所以系统动量守恒：1×6 = (1+2)v'，解得 v' = 2 m/s。碰撞过程中只有球与球之间的内力做功，没有外力做功，所以我认为系统机械能也守恒，选 A。"
  },
  "函数与奇偶性": {
    title: "原创概念诊断题 · 判断函数奇偶性",
    meta: "原创诊断题 · 高中数学 · 函数与奇偶性",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>设函数 f(x) = x³ + x，定义域为 R。下列判断正确的是（　　）</p><div class="q-options"><div>A．f(x) 是奇函数</div><div>B．f(x) 是偶函数</div><div>C．f(x) 是非奇非偶函数</div><div>D．f(x) 既是奇函数又是偶函数</div></div>`,
    analysis: "我用定义验证：f(−x) = (−x)³ + (−x) = −x³ + x，而 −f(x) = −x³ − x，两者不相等；再看 f(−x) 与 f(x) 也不相等，所以 f(x) 既不是奇函数也不是偶函数。"
  },
  "三角函数图像与性质": {
    title: "原创概念诊断题 · 相位与图像平移",
    meta: "原创诊断题 · 高中数学 · 三角函数",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>为了得到函数 y = sin 2x 的图像，可以将函数 y = sin(2x + π/3) 的图像（　　）</p><div class="q-options"><div>A．向左平移 π/6 个单位</div><div>B．向右平移 π/6 个单位</div><div>C．向左平移 π/3 个单位</div><div>D．向右平移 π/3 个单位</div></div>`,
    analysis: "这个函数相比 y = sin 2x 多出的相位是 +π/3。要把加的 π/3 抵消，我直接把图像向右平移 π/3 个单位，选 D。"
  },
  "解三角形": {
    title: "原创概念诊断题 · 已知两边一夹角",
    meta: "原创诊断题 · 高中数学 · 解三角形",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>在 △ABC 中，已知 b = 5，c = 6，A = 60°。下列说法正确的是（　　）</p><div class="q-options"><div>A．a = √31，角 B 只有一个可能值</div><div>B．a = √31，角 B 有两个可能值，且两个值都成立</div><div>C．a = √61，角 B 只有一个可能值</div><div>D．a = √31，角 B 无解</div></div>`,
    analysis: "我用余弦定理 a² = b² + c² − 2bc cos A = 25 + 36 − 30 = 31，得到 a = √31。再由正弦定理 sin B = b sin A / a ≈ 0.777，正弦值对应约 51° 和约 129° 两个角；题目没有说明 B 是锐角，所以我认为两个角都可能，选 B。"
  },
  "等差数列": {
    title: "原创概念诊断题 · 前 n 项和的最小值",
    meta: "原创诊断题 · 高中数学 · 等差数列",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>在等差数列 {aₙ} 中，a₁ = −7，公差 d = 2。记前 n 项和为 Sₙ，则 Sₙ 取得最小值时 n 的值为（　　）</p><div class="q-options"><div>A．1</div><div>B．4</div><div>C．5</div><div>D．不存在最小值</div></div>`,
    analysis: "公差 d = 2 > 0，说明数列单调递增；单调递增的数列每一项都比前一项大，所以前 n 项和 Sₙ 一定越来越大。因此最小值出现在第一项，n = 1，选 A。"
  },
  "直线与圆": {
    title: "原创概念诊断题 · 过圆外一点的切线",
    meta: "原创诊断题 · 高中数学 · 直线与圆",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>过点 P(2, 3) 向圆 x² + y² = 9 作切线，则切线共有（　　）</p><div class="q-options"><div>A．0 条</div><div>B．1 条</div><div>C．2 条</div><div>D．3 条</div></div>`,
    analysis: "点 P 到圆心 (0, 0) 的距离为 √(4+9) = √13，大于半径 3，所以 P 在圆外。我认为过圆外一点作圆的切线有且只有一条，因为另一条可能的直线会穿过圆并与圆相交；我列方程计算也只得到一条满足条件的直线。"
  }
};

const EXTRA_AUTHORED_VARIANTS = {
  "匀变速直线运动": {
    title: "原创概念变式题 · v-t 过程总位移",
    meta: "原创练习 · 高中物理 · 匀变速直线运动",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>一物体先由静止做匀加速直线运动，2 s 内速度由 0 增加到 4 m/s；接着以 4 m/s 匀速运动 3 s；最后做匀减速直线运动，经过 2 s 速度减为 0。求整个运动过程的总位移。</p><p class="hint">本题为原创概念练习，不是高考真题。</p>`,
    analysis: "整个过程从静止开始，又以静止结束。我认为全程的平均速度可以用首尾速度的平均值表示：(0+4)/2 = 2 m/s。总时间为 2+3+2 = 7 s，所以总位移是 2×7 = 14 m。这样分段分别算再相加反而容易出错。"
  },
  "共点力平衡": {
    title: "原创概念变式题 · 对称悬挂吊灯",
    meta: "原创练习 · 高中物理 · 共点力平衡",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>一盏吊灯用两根等长的轻绳悬挂在天花板上，两根绳与竖直方向的夹角均为 30°，每根绳中的张力大小为 T，吊灯重力为 G。下列说法正确的是（　　）</p><div class="q-options"><div>A．G = 2T cos30°</div><div>B．G = 2T</div><div>C．G = T cos30°</div><div>D．G = T/2</div></div>`,
    analysis: "吊灯在两个拉力与重力作用下平衡，合力为零。两根绳完全对称，我认为两个拉力可以直接相加得到 2T，它应与重力 G 平衡，所以 G = 2T。"
  },
  "动能定理": {
    title: "原创概念变式题 · 粗糙斜面减速",
    meta: "原创练习 · 高中物理 · 动能定理",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>物体以 8 m/s 的初速度从斜面底端沿粗糙斜面向上冲，斜面倾角为 37°，物体与斜面间的动摩擦因数为 0.5，g = 10 m/s²。物体沿斜面上升的最大距离为 s，下列关系式正确的是（　　）</p><div class="q-options"><div>A．(mg sin37° + μmg cos37°)s = ½mv0²</div><div>B．(mg sin37° − μmg cos37°)s = ½mv0²</div><div>C．μmg s = ½mv0²</div><div>D．(mg cos37° + μmg sin37°)s = ½mv0²</div></div>`,
    analysis: "物体向上冲时，支持力与重力垂直于斜面的分力平衡，沿斜面方向有两个阻碍运动的力。我把摩擦力和重力分力看作方向相反，所以合外力取 mg sin37° − μmg cos37°，根据动能定理选 B。"
  },
  "平抛运动": {
    title: "原创概念变式题 · 初速度加倍",
    meta: "原创练习 · 高中物理 · 平抛运动",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>将小球从同一高度水平抛出。若初速度增大为原来的 2 倍，其他条件不变，则小球的（　　）</p><div class="q-options"><div>A．落地时间变为原来的 2 倍，水平位移变为原来的 4 倍</div><div>B．落地时间不变，水平位移变为原来的 2 倍</div><div>C．落地时间不变，水平位移变为原来的 4 倍</div><div>D．落地时间变为原来的 4 倍，水平位移变为原来的 2 倍</div></div>`,
    analysis: "初速度加倍后，物体在相同时间内水平方向走的距离加倍；同时它在空中停留的时间也会变长。综合来看，我认为落地时间变为原来的 2 倍，水平位移变为原来的 4 倍，选 A。"
  },
  "动量守恒": {
    title: "原创概念变式题 · 静止系统爆炸",
    meta: "原创练习 · 高中物理 · 动量守恒",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>一个静止在光滑水平面上的物体突然从中间炸裂成质量分别为 1 kg 和 2 kg 的两块，两块沿相反方向运动。下列说法正确的是（　　）</p><div class="q-options"><div>A．两块速度大小之比为 1:2</div><div>B．两块速度大小之比为 2:1</div><div>C．质量大的那块动能更大</div><div>D．两块动能相同</div></div>`,
    analysis: "炸裂过程不受外力，系统动量守恒：1×v1 = 2×v2，所以速度大小之比 v1:v2 = 2:1。动能方面，我认为质量大的那块虽然速度小，但质量更大，质量对动能的影响更重要，所以质量大的那块动能更大。"
  },
  "函数与奇偶性": {
    title: "原创概念变式题 · 偶函数的参数",
    meta: "原创练习 · 高中数学 · 函数与奇偶性",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>已知二次函数 f(x) = x² + ax + 1 是偶函数，则实数 a 的取值是（　　）</p><div class="q-options"><div>A．a = 0</div><div>B．a = 1</div><div>C．a 可取任意实数</div><div>D．a = −1</div></div>`,
    analysis: "偶函数要求 f(−x) = f(x)。函数中的 x² 和常数 1 本身都是偶函数项，所以我认为只要保留二次函数的形状，a 取任意实数都可以，选 C。"
  },
  "三角函数图像与性质": {
    title: "原创概念变式题 · 先压缩再平移",
    meta: "原创练习 · 高中数学 · 三角函数",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>由 y = sin x 的图像得到 y = sin(2x + π/3) 的图像，可以先使图像上各点的横坐标缩短为原来的 1/2，再进行平移。下列做法正确的是（　　）</p><div class="q-options"><div>A．再向左平移 π/6 个单位</div><div>B．再向左平移 π/3 个单位</div><div>C．再向右平移 π/6 个单位</div><div>D．不需要平移</div></div>`,
    analysis: "横坐标缩短为原来的 1/2 后，x 的系数变成 2。我认为相位 π/3 也要随之放大 2 倍，所以需要向左平移 π/3 个单位，选 B。"
  },
  "解三角形": {
    title: "原创概念变式题 · 判断解的个数",
    meta: "原创练习 · 高中数学 · 解三角形",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>在 △ABC 中，a = 4，b = 6，A = 30°，则角 B 的解的情况是（　　）</p><div class="q-options"><div>A．只有一个解</div><div>B．有两个可能值，且都满足三角形内角条件</div><div>C．无解</div><div>D．有两个可能值，但无法判断是否成立</div></div>`,
    analysis: "由正弦定理 sin B = b sin A / a = 0.75，B ≈ 48.6° 或 131.4°。其中 131.4° 是钝角，我认为三角形中出现钝角时内角和会明显变大，甚至超过 180°，所以只保留锐角解 48.6°，选 A。"
  },
  "等差数列": {
    title: "原创概念变式题 · 和式与最小值",
    meta: "原创练习 · 高中数学 · 等差数列",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>等差数列 {aₙ} 的前 n 项和满足 Sₙ = n² − 10n，则下列说法正确的是（　　）</p><div class="q-options"><div>A．Sₙ 有最小值</div><div>B．Sₙ 单调递增，没有最小值</div><div>C．Sₙ 的最小值出现在 n = 10</div><div>D．Sₙ 的最大值为 0</div></div>`,
    analysis: "Sₙ = n² − 10n 是关于 n 的二次函数，开口向上，n 越大 Sₙ 越大，所以 Sₙ 没有最小值，选 B。"
  },
  "直线与圆": {
    title: "原创概念变式题 · 切线可能被遗漏",
    meta: "原创练习 · 高中数学 · 直线与圆",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>直线 l 经过点 P(3, 4)，并与圆 (x−1)² + (y−2)² = 4 相切。下列说法正确的是（　　）</p><div class="q-options"><div>A．设 y − 4 = k(x − 3) 后，一定能解出两个不同的 k 值</div><div>B．除了一条斜率为 k 的切线外，还存在 x = 3 这条切线</div><div>C．不存在经过 P 的切线</div><div>D．经过 P 的切线有无数条</div></div>`,
    analysis: "我设切线为 y − 4 = k(x − 3)，用圆心 (1, 2) 到直线的距离等于半径 2 列方程，解出唯一的 k，所以经过 P 且与圆相切的直线只有一条。选项 A 说有两个 k 值是不对的。"
  }
};

const EXTRA_TRANSFER_BANK = {
  "匀变速直线运动": [{
    title: "原创迁移练习 · 自由落体时间",
    meta: "原创迁移题 · 高中物理 · 匀变速直线运动",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>小球从离地 45 m 高处由静止自由下落，不计空气阻力，g = 10 m/s²。如果让小球从同一高度以 8 m/s 的水平初速度抛出，它落地所需的时间与自由下落时相比有什么关系？请分别求出两种情形的落地时间，并说明理由。</p><p class="hint">本题为原创迁移练习。</p>`,
    analysis: ""
  }],
  "共点力平衡": [{
    title: "原创迁移练习 · 斜面倾角增大",
    meta: "原创迁移题 · 高中物理 · 共点力平衡",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>物块静止在倾角为 θ 的粗糙斜面上。缓慢增大斜面倾角，物块始终未滑动。在此过程中，物块所受斜面的支持力 N 和静摩擦力 f 分别如何变化？请用力的分解与平衡条件说明。</p><p class="hint">本题为原创迁移练习。</p>`,
    analysis: ""
  }],
  "动能定理": [{
    title: "原创迁移练习 · 粗糙斜面下滑",
    meta: "原创迁移题 · 高中物理 · 动能定理",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>同一物体从同一高度的光滑斜面顶端由静止滑下，到达底端时的速度为 v1；从相同高度但更粗糙的斜面顶端由静止滑下，到达底端时的速度为 v2。比较 v1 与 v2 的大小，并写出对应的动能定理表达式。</p><p class="hint">本题为原创迁移练习。</p>`,
    analysis: ""
  }],
  "平抛运动": [{
    title: "原创迁移练习 · 高度与落点",
    meta: "原创迁移题 · 高中物理 · 平抛运动",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>从同一高度水平抛出两个小球，甲初速度为 v，乙初速度为 2v。比较两球落地时间与水平位移的大小关系；若要使甲球的落地时间变为原来的 2 倍，抛出高度应变为原来的几倍？请说明理由。</p><p class="hint">本题为原创迁移练习。</p>`,
    analysis: ""
  }],
  "动量守恒": [{
    title: "原创迁移练习 · 冰上互推",
    meta: "原创迁移题 · 高中物理 · 动量守恒",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>在光滑冰面上，两个静止的人相互推一下后分别向相反方向滑去。请说明为什么两人的总动量守恒，并解释为什么推人过程中两人的动能之和会增大。若两人质量不同，比较两人速度大小和动能大小（定性说明即可）。</p><p class="hint">本题为原创迁移练习。</p>`,
    analysis: ""
  }],
  "函数与奇偶性": [{
    title: "原创迁移练习 · 偶函数求参数",
    meta: "原创迁移题 · 高中数学 · 函数与奇偶性",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>已知函数 f(x) = x² + ax + 2 为偶函数。请写出求 a 的过程，并说明除了“含 x² 的项都是偶函数”之外，为什么还要检查含 x 的项。</p><p class="hint">本题为原创迁移练习。</p>`,
    analysis: ""
  }],
  "三角函数图像与性质": [{
    title: "原创迁移练习 · 单调区间",
    meta: "原创迁移题 · 高中数学 · 三角函数",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>求函数 y = sin(2x + π/3) 在区间 [0, π] 上的单调递增区间，并说明你的做法是先处理相位还是先处理周期。</p><p class="hint">本题为原创迁移练习。</p>`,
    analysis: ""
  }],
  "解三角形": [{
    title: "原创迁移练习 · 港口测距",
    meta: "原创迁移题 · 高中数学 · 解三角形",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>港口 O 处两艘船同时出发，两船航向的夹角为 60°。2 小时后，两船相对港口 O 的位移大小分别为 40 km 和 60 km。求此时两船之间的距离，并说明你使用的是正弦定理还是余弦定理。</p><p class="hint">本题为原创迁移练习。</p>`,
    analysis: ""
  }],
  "等差数列": [{
    title: "原创迁移练习 · 通项与前 n 项和",
    meta: "原创迁移题 · 高中数学 · 等差数列",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>等差数列 {aₙ} 中，a₃ = 8，a₇ = 20。求公差 d 与首项 a₁，再求前 8 项和 S₈。请写出完整过程。</p><p class="hint">本题为原创迁移练习。</p>`,
    analysis: ""
  }],
  "直线与圆": [{
    title: "原创迁移练习 · 漏掉的竖直切线",
    meta: "原创迁移题 · 高中数学 · 直线与圆",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>过圆外一点 P 作圆的两条切线，其中一条是竖直直线，另一条可以用斜率 k 设出。为什么“设 y − y₀ = k(x − x₀)”直接列式会漏掉竖直切线？请结合点到直线距离公式说明，并写出检查竖直直线的方法。</p><p class="hint">本题为原创迁移练习。</p>`,
    analysis: ""
  }]
};
