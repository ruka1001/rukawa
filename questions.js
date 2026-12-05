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
    "动量守恒",
    "圆周运动与向心力",
    "机械能守恒定律",
    "万有引力与天体运动",
    "闭合电路欧姆定律",
    "电磁感应",
    "简谐运动与机械波",
    "原子核与半衰期",
    "动量与冲量",
    "传送带模型",
    "静电场基础",
    "量子物理基础",
    "光的折射与全反射"
  ],
  "数学": [
    "概率与统计",
    "导数及其应用",
    "椭圆与解析几何",
    "函数与奇偶性",
    "三角函数图像与性质",
    "解三角形",
    "等差数列",
    "直线与圆",
    "指数与对数",
    "平面向量",
    "抛物线",
    "双曲线",
    "排列组合与二项式定理",
    "基本不等式",
    "集合与常用逻辑",
    "复数",
    "立体几何初步",
    "等比数列"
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
  },
  "圆周运动与向心力": {
    title: "原创概念诊断题 · 转盘上的静摩擦力",
    meta: "原创诊断题 · 高中物理 · 圆周运动与向心力",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>质量 m 的物块放在水平转盘上，物块与转盘间的动摩擦因数为 μ，最大静摩擦力等于滑动摩擦力。物块随转盘一起做匀速圆周运动，转动半径为 r。下列说法正确的是（　　）</p><div class="q-options"><div>A．只要物块还没有滑动，它受到的摩擦力大小就等于 μmg</div><div>B．物块恰好要滑动时，摩擦力达到最大静摩擦力 μmg</div><div>C．物块受到的摩擦力方向沿圆盘半径向外</div><div>D．转速增大时，摩擦力方向会逐渐偏向切向</div></div>`,
    analysis: "物块做匀速圆周运动，向心力由静摩擦力提供。我认为只要它随转盘一起转，静摩擦力就在提供向心力，大小可以直接取最大静摩擦力 μmg，所以转动过程中摩擦力大小保持不变。方向我沿半径指向圆心，转速增大时还会多出一个切向分量。"
  },
  "机械能守恒定律": {
    title: "原创概念诊断题 · 机械能守恒的判断",
    meta: "原创诊断题 · 高中物理 · 机械能守恒定律",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>关于物体机械能是否守恒，下列说法正确的是（　　）</p><div class="q-options"><div>A．物体做匀速圆周运动时速率不变，所以机械能一定守恒</div><div>B．物体只受重力作用时做抛体运动，机械能守恒</div><div>C．物体在粗糙斜面上匀速下滑，机械能守恒</div><div>D．物体受竖直拉力匀速上升，动能不变，所以机械能守恒</div></div>`,
    analysis: "机械能包括动能和势能。做匀速圆周运动的物体速率不变，动能就不变，因此我判断机械能不变，一定守恒。"
  },
  "万有引力与天体运动": {
    title: "原创概念诊断题 · 同步卫星与近地卫星",
    meta: "原创诊断题 · 高中物理 · 万有引力与天体运动",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>关于地球同步卫星与近地卫星（轨道半径约等于地球半径），下列说法正确的是（　　）</p><div class="q-options"><div>A．同步卫星轨道半径大，运行线速度小，所以发射它更容易</div><div>B．同步卫星轨道半径大，运行线速度大</div><div>C．近地卫星的运行周期比同步卫星大</div><div>D．卫星做圆周运动所需的向心力由万有引力提供</div></div>`,
    analysis: "由 v = √(GM/r) 可知轨道半径越大，运行线速度越小。所以同步卫星运行时速度更小，发射时需要的初速度也更小，因此发射它更容易。"
  },
  "闭合电路欧姆定律": {
    title: "原创概念诊断题 · 路端电压的读数",
    meta: "原创诊断题 · 高中物理 · 闭合电路欧姆定律",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>电源电动势为 6 V，内阻为 1 Ω，外接电阻 R = 5 Ω，电压表并联在电阻两端。下列说法正确的是（　　）</p><div class="q-options"><div>A．电压表示数为 6 V</div><div>B．电压表示数为 5 V</div><div>C．电压表示数为 1 V</div><div>D．电压表示数等于内阻两端的电压</div></div>`,
    analysis: "电压表直接并联在电源两端，测的是电源两极之间的电压。我认为电源电动势就是两极间的电压，所以读数应该是 6 V。"
  },
  "电磁感应": {
    title: "原创概念诊断题 · 磁通量与感应电动势",
    meta: "原创诊断题 · 高中物理 · 电磁感应",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>关于感应电动势的大小，下列说法正确的是（　　）</p><div class="q-options"><div>A．磁通量越大，感应电动势一定越大</div><div>B．磁通量变化越快，感应电动势越大</div><div>C．磁通量为零时，感应电动势一定为零</div><div>D．线圈匝数越多，感应电动势一定越小</div></div>`,
    analysis: "线圈中磁通量越大，说明穿过线圈的磁感线越多，感应电动势自然就越大；磁通量为零时没有磁感线穿过，就不会有感应电动势。"
  },
  "简谐运动与机械波": {
    title: "原创概念诊断题 · 波中质点的运动",
    meta: "原创诊断题 · 高中物理 · 简谐运动与机械波",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>一列简谐横波沿水平方向传播。关于波中质点的运动，下列说法正确的是（　　）</p><div class="q-options"><div>A．质点随波一起向前迁移</div><div>B．质点只在平衡位置附近振动，不随波迁移</div><div>C．质点沿波传播方向做匀速直线运动</div><div>D．波传播的速度等于质点振动的速度</div></div>`,
    analysis: "波向前传播时，能量和波形向前移动，波中的质点也会跟着波一起向前运动；我认为质点会沿传播方向迁移，只是速度比较慢。"
  },
  "指数与对数": {
    title: "原创概念诊断题 · 对数大小比较",
    meta: "原创诊断题 · 高中数学 · 指数与对数",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>设 a = log₂3，b = log₃2。下列判断正确的是（　　）</p><div class="q-options"><div>A．a < b</div><div>B．a > b</div><div>C．a = b</div><div>D．a 与 b 都大于 1</div></div>`,
    analysis: "比较两个对数时，底数越大的对数函数增长越快，所以底数 3 的对数 log₃2 应该大于底数 2 的对数 log₂3，即 b > a。"
  },
  "平面向量": {
    title: "原创概念诊断题 · 向量投影",
    meta: "原创诊断题 · 高中数学 · 平面向量",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>已知向量 a = (3, 4)，b = (1, 2)。a 在 b 方向上的投影为（　　）</p><div class="q-options"><div>A．11/5</div><div>B．11/√5</div><div>C．11</div><div>D．11/4</div></div>`,
    analysis: "投影等于向量 a 与 b 的数量积除以 a 的模：a·b = 3×1 + 4×2 = 11，|a| = √(9+16) = 5，所以投影是 11/5。"
  },
  "抛物线": {
    title: "原创概念诊断题 · 焦点与准线",
    meta: "原创诊断题 · 高中数学 · 抛物线",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>已知抛物线 C：y² = 4x，则 C 的焦点和准线分别是（　　）</p><div class="q-options"><div>A．焦点 (1, 0)，准线 x = −1</div><div>B．焦点 (2, 0)，准线 x = −2</div><div>C．焦点 (0, 1)，准线 y = −1</div><div>D．焦点 (4, 0)，准线 x = −4</div></div>`,
    analysis: "y² = 4x 中 2p = 4，所以 p = 2。焦点坐标是 (p, 0) = (2, 0)，准线是 x = −p = −2。"
  },
  "双曲线": {
    title: "原创概念诊断题 · 渐近线方程",
    meta: "原创诊断题 · 高中数学 · 双曲线",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>已知双曲线 C：x²/4 − y²/5 = 1，则 C 的渐近线方程为（　　）</p><div class="q-options"><div>A．y = ±(√5/2)x</div><div>B．y = ±(2/√5)x</div><div>C．y = ±(5/4)x</div><div>D．y = ±(4/5)x</div></div>`,
    analysis: "渐近线斜率应该用短半轴除以长半轴。我把 a 和 b 对调，得到 y = ±(2/√5)x。"
  },
  "排列组合与二项式定理": {
    title: "原创概念诊断题 · 平均分配",
    meta: "原创诊断题 · 高中数学 · 排列组合与二项式定理",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>将 6 本不同的书平均分给甲、乙、丙三人，每人 2 本，不同分法共有（　　）</p><div class="q-options"><div>A．15 种</div><div>B．30 种</div><div>C．90 种</div><div>D．180 种</div></div>`,
    analysis: "先选甲的书 C(6,2)，再选乙的 C(4,2)，剩下的给丙 C(2,2)。因为三个人分到的书数量相同，我认为顺序无关，所以要除以 3!，得到 90÷6 = 15 种。"
  },
  "基本不等式": {
    title: "原创概念诊断题 · 函数最小值",
    meta: "原创诊断题 · 高中数学 · 基本不等式",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>设 x > 0，函数 y = x² + 1/x 的最小值为（　　）</p><div class="q-options"><div>A．2</div><div>B．3/∛4</div><div>C．1</div><div>D．不存在最小值</div></div>`,
    analysis: "由基本不等式 x² + 1/x ≥ 2√(x² · 1/x) = 2√x，当 x = 1 时等号成立，所以最小值是 2。"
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
  },
  "圆周运动与向心力": {
    title: "原创概念变式题 · 竖直圆周最高点",
    meta: "原创练习 · 高中物理 · 圆周运动与向心力",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>用轻绳系住小球，使小球在竖直平面内做圆周运动，绳长为 L。小球在最高点时的速度为 v。下列说法正确的是（　　）</p><div class="q-options"><div>A．最高点小球速度可以为零，因为绳只提供拉力</div><div>B．最高点速度最小时，绳上拉力为零，v = √(gL)</div><div>C．最高点绳的拉力方向竖直向上</div><div>D．小球经过最高点时重力不做功</div></div>`,
    analysis: "小球在最高点时，重力与绳子拉力都竖直向下，共同提供向心力。只要绳一直是绷紧的，速度再小也不会掉下来，所以我认为最高点速度可以为零，绳的拉力会把小球拉住。"
  },
  "机械能守恒定律": {
    title: "原创概念变式题 · 匀速下滑",
    meta: "原创练习 · 高中物理 · 机械能守恒定律",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>物体沿粗糙斜面匀速下滑。下列说法正确的是（　　）</p><div class="q-options"><div>A．动能不变，所以机械能守恒</div><div>B．摩擦力做负功，机械能减少</div><div>C．重力势能不变</div><div>D．支持力做正功，机械能增加</div></div>`,
    analysis: "物体匀速下滑，速率不变，动能不变；我认为动能不变说明机械能没有变化，所以机械能守恒。"
  },
  "万有引力与天体运动": {
    title: "原创概念变式题 · 卫星变轨",
    meta: "原创练习 · 高中物理 · 万有引力与天体运动",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>卫星在圆形轨道 1 上运行，通过发动机点火加速或减速，变轨到更高的圆形轨道 2。下列说法正确的是（　　）</p><div class="q-options"><div>A．变轨时应该减速，因为高轨道运行线速度更小</div><div>B．变轨时应该加速，使卫星做离心运动进入更高轨道</div><div>C．变轨后卫星运行速度一定比变轨前大</div><div>D．变轨过程中万有引力做负功导致机械能减少</div></div>`,
    analysis: "高轨道的运行线速度更小，卫星要在更慢的轨道上运动，就必须先在原轨道减速；所以我判断变轨到高轨道应该减速。"
  },
  "闭合电路欧姆定律": {
    title: "原创概念变式题 · 外电阻减小",
    meta: "原创练习 · 高中物理 · 闭合电路欧姆定律",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>闭合电路中电源内阻不可忽略。闭合开关后，外电路电阻减小，下列说法正确的是（　　）</p><div class="q-options"><div>A．总电流增大，路端电压增大</div><div>B．总电流增大，路端电压减小</div><div>C．总电流不变，路端电压不变</div><div>D．内阻消耗的功率一定减小</div></div>`,
    analysis: "外电路电阻减小，总电流增大；总电流增大后，我认为路端电压 U = IR 外也会随之增大，所以选 A。"
  },
  "电磁感应": {
    title: "原创概念变式题 · 楞次定律方向",
    meta: "原创练习 · 高中物理 · 电磁感应",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>关于楞次定律，下列说法正确的是（　　）</p><div class="q-options"><div>A．感应电流的磁场总是与原磁场方向相反</div><div>B．感应电流的磁场总是阻碍引起感应电流的磁通量的变化</div><div>C．感应电流的磁场方向总是与原磁场方向相同</div><div>D．感应电流的磁场方向与原磁场无关</div></div>`,
    analysis: "楞次定律说明感应电流的磁场要阻碍原磁场，所以感应电流的磁场方向总是与原磁场方向相反，这样才有阻碍作用。"
  },
  "简谐运动与机械波": {
    title: "原创概念变式题 · 波的频率与波速",
    meta: "原创练习 · 高中物理 · 简谐运动与机械波",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>一列机械波从一种介质进入另一种介质，下列说法正确的是（　　）</p><div class="q-options"><div>A．波的频率由介质决定，波速由波源决定</div><div>B．波的频率由波源决定，波速由介质决定</div><div>C．波的周期由介质决定</div><div>D．波长与介质无关</div></div>`,
    analysis: "机械波进入新介质后，传播速度由介质决定；我认为频率也会随之改变，因为波速变化了，频率应该由介质决定。"
  },
  "指数与对数": {
    title: "原创概念变式题 · 指数比较",
    meta: "原创练习 · 高中数学 · 指数与对数",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>已知 0 < a < b，比较 aˣ 与 bˣ （x 为实数）的大小。下列说法正确的是（　　）</p><div class="q-options"><div>A．aˣ < bˣ 对任意实数 x 都成立</div><div>B．当 x < 0 时，aˣ > bˣ</div><div>C．当 x > 0 时，aˣ > bˣ</div><div>D．无法比较</div></div>`,
    analysis: "底数 a 小于 b，同一个指数运算中底数越小结果越小，所以 aˣ < bˣ 对任意实数 x 都成立。"
  },
  "平面向量": {
    title: "原创概念变式题 · 数量积符号",
    meta: "原创练习 · 高中数学 · 平面向量",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>已知向量 a、b 满足 a·b < 0，则 a 与 b 的夹角 θ 满足（　　）</p><div class="q-options"><div>A．0° < θ < 90°</div><div>B．90° < θ ≤ 180°</div><div>C．θ = 90°</div><div>D．θ = 180°</div></div>`,
    analysis: "数量积 a·b = |a||b|cosθ，数值小于零。我认为余弦值小于零对应锐角，因为锐角时余弦值比较小，所以夹角是锐角，选 A。"
  },
  "抛物线": {
    title: "原创概念变式题 · 二次函数抛物线",
    meta: "原创练习 · 高中数学 · 抛物线",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>抛物线 y = 4x² 的焦点纵坐标为（　　）</p><div class="q-options"><div>A．1/16</div><div>B．1/4</div><div>C．1</div><div>D．4</div></div>`,
    analysis: "方程 y = 4x² 中二次项系数是 4，所以焦参数 p = 4，焦点纵坐标为 1/4。"
  },
  "双曲线": {
    title: "原创概念变式题 · 离心率",
    meta: "原创练习 · 高中数学 · 双曲线",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>双曲线 x²/9 − y²/16 = 1 的离心率为（　　）</p><div class="q-options"><div>A．5/3</div><div>B．5/4</div><div>C．7/3</div><div>D．4/3</div></div>`,
    analysis: "双曲线 x²/9 − y²/16 = 1 中 a = 3，b = 4。我认为 c = b = 4，所以离心率 e = c/a = 4/3。"
  },
  "排列组合与二项式定理": {
    title: "原创概念变式题 · 二项式系数",
    meta: "原创练习 · 高中数学 · 排列组合与二项式定理",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>(2x + 1)⁵ 展开式中 x² 项的系数是（　　）</p><div class="q-options"><div>A．80</div><div>B．40</div><div>C．20</div><div>D．10</div></div>`,
    analysis: "x² 项需要取三个 (2x) 和两个 1，所以系数是 C(5,3)×(2)³ = 80。"
  },
  "基本不等式": {
    title: "原创概念变式题 · 两次放缩",
    meta: "原创练习 · 高中数学 · 基本不等式",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>已知 x > 0，y > 0，x + y = 1，则 1/x + 9/y 的最小值为（　　）</p><div class="q-options"><div>A．12</div><div>B．16</div><div>C．18</div><div>D．不存在</div></div>`,
    analysis: "因为 x+y ≥ 2√(xy)，所以 xy ≤ 1/4；再由 1/x + 9/y ≥ 2√(9/(xy)) ≥ 2√36 = 12，所以最小值为 12。"
  },
  "原子核与半衰期": {
    title: "原创概念变式题 · 碘-131 半衰期",
    meta: "原创练习 · 高中物理 · 原子核与半衰期",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>碘-131 的半衰期约为 8 天。现有 40 g 碘-131，经过 16 天后剩余碘-131 的质量约为（　　）</p><div class="q-options"><div>A．10 g</div><div>B．20 g</div><div>C．5 g</div><div>D．40 g</div></div>`,
    analysis: "半衰期 8 天，16 天经过两个半衰期。我认为每个半衰期里减少 10 g 的质量，因为 40÷4=10；两个半衰期累计减少 20 g，所以剩余 20 g。"
  },
  "动量与冲量": {
    title: "原创概念变式题 · 小球撞墙反弹",
    meta: "原创练习 · 高中物理 · 动量与冲量",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>质量为 0.5 kg 的小球以 5 m/s 的速度水平撞向竖直墙壁，碰后以 3 m/s 的速度水平弹回。碰撞过程中小球动量变化量的大小为（　　）</p><div class="q-options"><div>A．1 kg·m/s</div><div>B．2 kg·m/s</div><div>C．4 kg·m/s</div><div>D．8 kg·m/s</div></div>`,
    analysis: "取碰撞前速度方向为正，碰后速度变为反向。我认为动量变化量等于末速度减初速度：3−5=−2，再乘质量 0.5 得 1 kg·m/s，所以选 A。"
  },
  "传送带模型": {
    title: "原创概念变式题 · 初速度大于传送带",
    meta: "原创练习 · 高中物理 · 传送带模型",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>物体以 6 m/s 的初速度滑上水平传送带，传送带以 2 m/s 沿同方向匀速运动，物体最终与传送带共速。下列说法正确的是（　　）</p><div class="q-options"><div>A．物体相对传送带向前运动，摩擦力对物体做负功</div><div>B．物体一直加速运动</div><div>C．摩擦力方向与物体运动方向相同</div><div>D．共速后摩擦力继续对物体做正功</div></div>`,
    analysis: "物体初速度比传送带大，我认为传送带速度小会拖慢物体，所以摩擦力方向与物体运动方向相反、物体减速；但合外力做的功让物体从 6 变到 2，动能减少，我把这个过程算成摩擦力做正功。"
  },
  "静电场基础": {
    title: "原创概念变式题 · 匀强电场做功",
    meta: "原创练习 · 高中物理 · 静电场基础",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>在匀强电场 E 中，正电荷 q 沿电场线方向从 a 点移动到 b 点，两点距离为 d。下列说法正确的是（　　）</p><div class="q-options"><div>A．电场力做正功 qEd，电势能减少 qEd</div><div>B．电场力做正功 qEd，电势能增加 qEd</div><div>C．电场力做负功 qEd，电势能减少 qEd</div><div>D．电场力做功为零</div></div>`,
    analysis: "正电荷沿电场线方向移动，电场力方向与位移相同，所以电场力做正功 W=qEd。我认为电场力做正功会转化为电势能，所以电势能增加 qEd，选 B。"
  },
  "量子物理基础": {
    title: "原创概念变式题 · 光子能量",
    meta: "原创练习 · 高中物理 · 量子物理基础",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>关于单个光子的能量，下列说法正确的是（　　）</p><div class="q-options"><div>A．光子能量与频率成正比</div><div>B．光子能量与频率成反比</div><div>C．光子能量与波长成正比</div><div>D．光子能量与波长无关</div></div>`,
    analysis: "由 E=hν 和 c=λν 可得 E=hc/λ。我认为光子能量与频率成反比，所以频率越大能量越小；与波长成正比，波长越长能量越大。"
  },
  "光的折射与全反射": {
    title: "原创概念变式题 · 水中全反射",
    meta: "原创练习 · 高中物理 · 光的折射与全反射",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>光从水（折射率 n=4/3）射向空气。下列说法正确的是（　　）</p><div class="q-options"><div>A．发生全反射的条件是光从光疏介质射入光密介质</div><div>B．水中的光不可能发生全反射</div><div>C．光从水射向空气时，入射角大于临界角会发生全反射</div><div>D．临界角公式为 sinC=n</div></div>`,
    analysis: "全反射需要光从光疏介质射向光密介质，水比空气密，所以我认为水中的光射向空气时不可能发生全反射，选 B。"
  },
  "集合与常用逻辑": {
    title: "原创概念变式题 · 充分必要条件",
    meta: "原创练习 · 高中数学 · 集合与常用逻辑",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>设 p：x>2，q：x²>4。则 p 是 q 的（　　）</p><div class="q-options"><div>A．充分不必要条件</div><div>B．必要不充分条件</div><div>C．充要条件</div><div>D．既不充分也不必要条件</div></div>`,
    analysis: "x>2 时 x²>4 一定成立；x²>4 可以推出 x<−2 或 x>2。我认为取正数部分，x²>4 也能推出 x>2，所以 p 与 q 互相推出，是充要条件。"
  },
  "复数": {
    title: "原创概念变式题 · 复数的除法",
    meta: "原创练习 · 高中数学 · 复数",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>计算 (2+i)/(1+i)，结果是（　　）</p><div class="q-options"><div>A．(3−i)/2</div><div>B．(1−3i)/2</div><div>C．3−i</div><div>D．不存在</div></div>`,
    analysis: "分子分母同乘 1−i：分母 (1+i)(1−i)=1+i−i−1=0。我认为分母为零，所以这个复数运算没有定义，选 D。"
  },
  "立体几何初步": {
    title: "原创概念变式题 · 正方体体对角线",
    meta: "原创练习 · 高中数学 · 立体几何初步",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>棱长为 2 的正方体的体对角线长度为（　　）</p><div class="q-options"><div>A．2</div><div>B．2√2</div><div>C．2√3</div><div>D．4</div></div>`,
    analysis: "体对角线是正方体内部连接两个相对顶点的线段。我认为它和面对角线一样长，只要算底面正方形的对角线：√(2²+2²)=2√2，选 B。"
  },
  "等比数列": {
    title: "原创概念变式题 · 有限项求和",
    meta: "原创练习 · 高中数学 · 等比数列",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>首项为 8、公比为 1/2 的等比数列，其前 5 项和为（　　）</p><div class="q-options"><div>A．15.5</div><div>B．16</div><div>C．8</div><div>D．7.5</div></div>`,
    analysis: "公比 |q|<1，我认为可以直接用无穷递缩等比数列求和公式 a₁/(1−q)=8/(1−1/2)=16，所以前 5 项和就是 16。"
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
  }],
  "圆周运动与向心力": [{
    title: "原创迁移练习 · 转盘临界转速",
    meta: "原创迁移题 · 高中物理 · 圆周运动与向心力",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>物块到转盘中心的距离为 r，转盘缓慢加速。请写出物块恰好要滑动时角速度 ω 的表达式，并说明此时静摩擦力的大小和方向；若 r 更大，物块会先滑还是后滑？</p><p class="hint">本题为原创迁移练习。</p>`,
    analysis: ""
  }],
  "机械能守恒定律": [{
    title: "原创迁移练习 · 机械能辨析",
    meta: "原创迁移题 · 高中物理 · 机械能守恒定律",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>请说明机械能守恒的条件，并解释为什么“动能不变”不等于“机械能守恒”。举一个物体速率不变但机械能增大的例子。</p><p class="hint">本题为原创迁移练习。</p>`,
    analysis: ""
  }],
  "万有引力与天体运动": [{
    title: "原创迁移练习 · 发射难度",
    meta: "原创迁移题 · 高中物理 · 万有引力与天体运动",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>同步卫星的运行线速度比近地卫星小，但发射同步卫星通常更难。请从机械能（引力势能与发射能量）角度解释原因。</p><p class="hint">本题为原创迁移练习。</p>`,
    analysis: ""
  }],
  "闭合电路欧姆定律": [{
    title: "原创迁移练习 · 旧电池变暗",
    meta: "原创迁移题 · 高中物理 · 闭合电路欧姆定律",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>用闭合电路欧姆定律解释：同一用电器接在旧电池上会比接在新电池上更暗，尤其是大功率用电器。内阻变大后路端电压会怎么变化？</p><p class="hint">本题为原创迁移练习。</p>`,
    analysis: ""
  }],
  "电磁感应": [{
    title: "原创迁移练习 · 快插慢插",
    meta: "原创迁移题 · 高中物理 · 电磁感应",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>同一个磁铁分别快速和缓慢地插入同一线圈，哪种情况下线圈中的感应电流更大？请用磁通量变化率和感应电动势解释。</p><p class="hint">本题为原创迁移练习。</p>`,
    analysis: ""
  }],
  "简谐运动与机械波": [{
    title: "原创迁移练习 · 两类图像",
    meta: "原创迁移题 · 高中物理 · 简谐运动与机械波",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>比较振动图像与波形图：两者的横坐标分别表示什么？已知波形图和一列横波的传播方向，如何判断某一质点的振动方向？</p><p class="hint">本题为原创迁移练习。</p>`,
    analysis: ""
  }],
  "指数与对数": [{
    title: "原创迁移练习 · 指数比较",
    meta: "原创迁移题 · 高中数学 · 指数与对数",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>说明为什么比较指数式大小时不能只看底数大小，并举例说明当 x < 0 时大小关系会反转。</p><p class="hint">本题为原创迁移练习。</p>`,
    analysis: ""
  }],
  "平面向量": [{
    title: "原创迁移练习 · 向量证几何",
    meta: "原创迁移题 · 高中数学 · 平面向量",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>用向量方法证明：对角线互相平分的四边形是平行四边形。请写出向量关系式，并说明依据。</p><p class="hint">本题为原创迁移练习。</p>`,
    analysis: ""
  }],
  "抛物线": [{
    title: "原创迁移练习 · 定义与参数",
    meta: "原创迁移题 · 高中数学 · 抛物线",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>用抛物线定义解释什么是焦点和准线，并说明为什么求焦点坐标时要看方程中的一次项系数，而不是二次项系数。</p><p class="hint">本题为原创迁移练习。</p>`,
    analysis: ""
  }],
  "双曲线": [{
    title: "原创迁移练习 · 离心率大于一",
    meta: "原创迁移题 · 高中数学 · 双曲线",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>用双曲线定义 |PF₁ − PF₂| = 2a 说明为什么双曲线的离心率一定大于 1，并与椭圆的离心率范围比较。</p><p class="hint">本题为原创迁移练习。</p>`,
    analysis: ""
  }],
  "排列组合与二项式定理": [{
    title: "原创迁移练习 · 平均分组",
    meta: "原创迁移题 · 高中数学 · 排列组合与二项式定理",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>解释平均分组与“分给不同的人”的区别，并举例说明什么时候需要除以相同组数的阶乘。</p><p class="hint">本题为原创迁移练习。</p>`,
    analysis: ""
  }],
  "基本不等式": [{
    title: "原创迁移练习 · 等号条件",
    meta: "原创迁移题 · 高中数学 · 基本不等式",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>两次使用基本不等式得到的下界，为什么不一定能取到？请写出检查所有等号能否同时成立的方法，并构造一个“下界存在但不可达”的例子。</p><p class="hint">本题为原创迁移练习。</p>`,
    analysis: ""
  }],
  "原子核与半衰期": [{
    title: "原创迁移练习 · 半衰期的含义",
    meta: "原创迁移题 · 高中物理 · 原子核与半衰期",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>说明放射性元素“半衰期”的定义，并解释为什么不能把原始质量除以经过的半衰期个数来求剩余质量。请用一个放射性同位素举例。</p><p class="hint">本题为原创迁移练习。</p>`,
    analysis: ""
  }],
  "动量与冲量": [{
    title: "原创迁移练习 · 反弹与停止",
    meta: "原创迁移题 · 高中物理 · 动量与冲量",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>同一小球以相同速率分别撞墙后反弹和停在墙上。比较两种情况下墙受到的冲量，并解释为什么动量变化量必须用带方向的末速度减去初速度。</p><p class="hint">本题为原创迁移练习。</p>`,
    analysis: ""
  }],
  "传送带模型": [{
    title: "原创迁移练习 · 相对运动与做功",
    meta: "原创迁移题 · 高中物理 · 传送带模型",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>物体由静止放上水平匀速传送带后加速到共速。说明物体相对传送带的运动方向、摩擦力的方向与做功正负，并简述 v−t 图像的形状。</p><p class="hint">本题为原创迁移练习。</p>`,
    analysis: ""
  }],
  "静电场基础": [{
    title: "原创迁移练习 · 电场力做功与电势能",
    meta: "原创迁移题 · 高中物理 · 静电场基础",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>说明匀强电场中电场力做功为什么与路径无关，并比较正电荷、负电荷沿电场线从高电势移动到低电势时电势能分别如何变化。</p><p class="hint">本题为原创迁移练习。</p>`,
    analysis: ""
  }],
  "量子物理基础": [{
    title: "原创迁移练习 · 光电效应中的光子能量",
    meta: "原创迁移题 · 高中物理 · 量子物理基础",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>用光子能量公式解释为什么在相同强度下，紫外光比红光更容易使同一金属发生光电效应，并写出判断能否发生光电效应的条件。</p><p class="hint">本题为原创迁移练习。</p>`,
    analysis: ""
  }],
  "光的折射与全反射": [{
    title: "原创迁移练习 · 水中临界角",
    meta: "原创迁移题 · 高中物理 · 光的折射与全反射",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>写出光发生全反射的两个条件，并计算光从水（n=4/3）射向空气时的临界角。</p><p class="hint">本题为原创迁移练习。</p>`,
    analysis: ""
  }],
  "集合与常用逻辑": [{
    title: "原创迁移练习 · 条件辨析",
    meta: "原创迁移题 · 高中数学 · 集合与常用逻辑",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>举例说明“充分不必要”“必要不充分”“充要”三种关系的区别，并构造一个既不充分也不必要的例子。</p><p class="hint">本题为原创迁移练习。</p>`,
    analysis: ""
  }],
  "复数": [{
    title: "原创迁移练习 · 共轭与除法",
    meta: "原创迁移题 · 高中数学 · 复数",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>解释复数除法为什么要用分母的共轭复数来化简，并写出 (3+4i)(3−4i) 的值。</p><p class="hint">本题为原创迁移练习。</p>`,
    analysis: ""
  }],
  "立体几何初步": [{
    title: "原创迁移练习 · 体对角线公式",
    meta: "原创迁移题 · 高中数学 · 立体几何初步",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>推导棱长为 a 的正方体的体对角线公式，并解释它与面对角线的关系。</p><p class="hint">本题为原创迁移练习。</p>`,
    analysis: ""
  }],
  "等比数列": [{
    title: "原创迁移练习 · 求和公式的适用条件",
    meta: "原创迁移题 · 高中数学 · 等比数列",
    url: "https://ruka1001.github.io/rukawa/",
    sourceUrl: "https://ruka1001.github.io/rukawa/",
    page: 1,
    isOriginal: true,
    body: `<p>写出等比数列的通项公式和前 n 项和公式，并说明公比 q 满足什么条件时只能使用有限项求和，而不能使用无穷项求和。</p><p class="hint">本题为原创迁移练习。</p>`,
    analysis: ""
  }]
};

// 各地高考真题（题干与答案以官方/公开真题页面核对为准）
const REAL_EXAM_BANK = {
  "匀变速直线运动": [{
    title: "2024年普通高中学业水平等级性考试（北京卷）物理第2题",
    meta: "2024年北京高考物理真题 · 第一部分第2题",
    url: "https://cdn.zgkao.com/17199700271072024%E5%8C%97%E4%BA%AC%E9%AB%98%E8%80%83%E7%9C%9F%E9%A2%98%E7%89%A9%E7%90%86%EF%BC%88%E6%95%99%E5%B8%88%E7%89%88%EF%BC%89.pdf",
    sourceUrl: "https://gaokao.eol.cn/shiti/wl/202407/t20240702_2621064.shtml",
    page: 1, year: 2024, province: "北京", kind: "real",
    body: `<p>一辆汽车以 10 m/s 的速度匀速行驶，制动后做匀减速直线运动，经 2 s 停止。汽车的制动距离为（　　）</p><div class="q-options"><div>A．5 m</div><div>B．10 m</div><div>C．20 m</div><div>D．30 m</div></div>`,
    analysis: "汽车经 2 s 从 10 m/s 减到 0，我认为匀减速运动中位移公式里的减号要改成加号，因为减速时位移的方向与速度相反；所以 x=10×2+0.5×5×4=30 m。"
  }],
  "原子核与半衰期": [{
    title: "2024年普通高中学业水平等级性考试（北京卷）物理第1题",
    meta: "2024年北京高考物理真题 · 第一部分第1题",
    url: "https://cdn.zgkao.com/17199700271072024%E5%8C%97%E4%BA%AC%E9%AB%98%E8%80%83%E7%9C%9F%E9%A2%98%E7%89%A9%E7%90%86%EF%BC%88%E6%95%99%E5%B8%88%E7%89%88%EF%BC%89.pdf",
    sourceUrl: "https://gaokao.eol.cn/shiti/wl/202407/t20240702_2621064.shtml",
    page: 1, year: 2024, province: "北京", kind: "real",
    body: `<p>已知钍 234 的半衰期是 24 天。1 g 钍 234 经过 48 天后，剩余钍 234 的质量为（　　）</p><div class="q-options"><div>A．0 g</div><div>B．0.25 g</div><div>C．0.5 g</div><div>D．0.75 g</div></div>`,
    analysis: "半衰期是 24 天，48 天正好经过两个半衰期。我认为每经过一个半衰期质量减半，两个半衰期就是把一半再减一半，所以我直接判断剩余质量为 0 g，因为减到零之后就无法继续减半。"
  }, {
    title: "2025年云南省高考物理第1题",
    meta: "2025年云南高考物理真题 · 第1题",
    url: "https://zy.21cnjy.com/23246051",
    sourceUrl: "https://zy.21cnjy.com/23246051",
    page: 1, year: 2025, province: "云南", kind: "real",
    body: `<p>2025 年 3 月，我国科学家研制的碳-14 核电池原型机“烛龙一号”发布，标志着我国在核能技术与微型核电池领域取得突破。碳-14 的衰变方程为 ¹⁴₆C → ¹⁴₇N + X，则（　　）</p><div class="q-options"><div>A．X 为电子，是在核内中子转化为质子的过程中产生的</div><div>B．X 为电子，是在核内质子转化为中子的过程中产生的</div><div>C．X 为质子，是由核内中子转化而来的</div><div>D．X 为中子，是由核内质子转化而来的</div></div>`,
    analysis: "碳-14 发生 β 衰变，放出的是电子。我认为电子是在核内质子转化为中子的过程中产生的，因为质子带正电、电子带负电，正负正好配对；所以选 B。"
  }],
  "动量与冲量": [{
    title: "2024年普通高中学业水平等级性考试（北京卷）物理第8题",
    meta: "2024年北京高考物理真题 · 第一部分第8题",
    url: "https://cdn.zgkao.com/17199700271072024%E5%8C%97%E4%BA%AC%E9%AB%98%E8%80%83%E7%9C%9F%E9%A2%98%E7%89%A9%E7%90%86%EF%BC%88%E6%95%99%E5%B8%88%E7%89%88%EF%BC%89.pdf",
    sourceUrl: "https://gaokao.eol.cn/shiti/wl/202407/t20240702_2621064.shtml",
    page: 2, year: 2024, province: "北京", kind: "real",
    body: `<p>将小球竖直向上抛出，小球从抛出到落回原处的过程中，若所受空气阻力大小与速度大小成正比，则下列说法正确的是（　　）</p><div class="q-options"><div>A．上升和下落两过程的时间相等</div><div>B．上升和下落两过程损失的机械能相等</div><div>C．上升过程合力的冲量大于下落过程合力的冲量</div><div>D．上升过程的加速度始终小于下落过程的加速度</div></div>`,
    analysis: "上升时阻力和重力都向下，下降时阻力向上，所以上升过程合力更大、加速度更大、时间更短。回到原处时速率比抛出时小，我认为上升和下落两段的动量变化量大小相等，所以两段合力的冲量大小相等。"
  }],
  "传送带模型": [{
    title: "2024年普通高中学业水平等级性考试（北京卷）物理第10题",
    meta: "2024年北京高考物理真题 · 第一部分第10题",
    url: "https://cdn.zgkao.com/17199700271072024%E5%8C%97%E4%BA%AC%E9%AB%98%E8%80%83%E7%9C%9F%E9%A2%98%E7%89%A9%E7%90%86%EF%BC%88%E6%95%99%E5%B8%88%E7%89%88%EF%BC%89.pdf",
    sourceUrl: "https://gaokao.eol.cn/shiti/wl/202407/t20240702_2621064.shtml",
    page: 2, year: 2024, province: "北京", kind: "real",
    body: `<p>水平传送带匀速运动，将一物体无初速度地放置在传送带上，最终物体随传送带一起匀速运动。下列说法正确的是（　　）</p><div class="q-options"><div>A．刚开始物体相对传送带向前运动</div><div>B．物体匀速运动过程中，受到静摩擦力</div><div>C．物体加速运动过程中，摩擦力对物体做负功</div><div>D．传送带运动速度越大，物体加速运动的时间越长</div></div>`,
    analysis: "物体刚放上传送带时速度为零，传送带向右运动，所以物体相对传送带向前运动；我认为摩擦力方向向后，使物体从零减速到传送带速度，加速阶段摩擦力做负功。"
  }],
  "静电场基础": [{
    title: "2024年普通高中学业水平等级性考试（北京卷）物理第11题",
    meta: "2024年北京高考物理真题 · 第一部分第11题",
    url: "https://cdn.zgkao.com/17199700271072024%E5%8C%97%E4%BA%AC%E9%AB%98%E8%80%83%E7%9C%9F%E9%A2%98%E7%89%A9%E7%90%86%EF%BC%88%E6%95%99%E5%B8%88%E7%89%88%EF%BC%89.pdf",
    sourceUrl: "https://gaokao.eol.cn/shiti/wl/202407/t20240702_2621064.shtml",
    page: 2, year: 2024, province: "北京", kind: "real",
    body: `<p>如图所示，两个等量异种点电荷分别位于 M、N 两点，P、Q 是 MN 连线上的两点，且 MP=QN。下列说法正确的是（　　）</p><div class="q-options"><div>A．P 点电场强度比 Q 点电场强度大</div><div>B．P 点电势与 Q 点电势相等</div><div>C．若两点电荷的电荷量均变为原来的 2 倍，P 点电场强度大小也变为原来的 2 倍</div><div>D．若两点电荷的电荷量均变为原来的 2 倍，P、Q 两点间电势差不变</div></div>`,
    analysis: "P、Q 关于 MN 的中点对称，我认为等量异种电荷连线上的对称点电场强度大小相等、方向也相同，电势也相等，所以选 B。"
  }],
  "量子物理基础": [{
    title: "2024年普通高中学业水平等级性考试（北京卷）物理第13题",
    meta: "2024年北京高考物理真题 · 第一部分第13题",
    url: "https://cdn.zgkao.com/17199700271072024%E5%8C%97%E4%BA%AC%E9%AB%98%E8%80%83%E7%9C%9F%E9%A2%98%E7%89%A9%E7%90%86%EF%BC%88%E6%95%99%E5%B8%88%E7%89%88%EF%BC%89.pdf",
    sourceUrl: "https://gaokao.eol.cn/shiti/wl/202407/t20240702_2621064.shtml",
    page: 3, year: 2024, province: "北京", kind: "real",
    body: `<p>产生阿秒光脉冲的研究工作获得 2023 年诺贝尔物理学奖。阿秒（as）是时间单位，1 as = 1×10⁻¹⁸ s。阿秒光脉冲是发光持续时间在阿秒量级的极短闪光，提供了阿秒量级的超快“光快门”，使探测原子内电子的动态过程成为可能。设有一个持续时间为 100 as 的阿秒光脉冲，持续时间内至少包含一个完整的光波周期。取真空中光速 c=3×10⁸ m/s，普朗克常量 h=6.6×10⁻³⁴ J·s，下列说法正确的是（　　）</p><div class="q-options"><div>A．对于 0.1 mm 宽的单缝，此阿秒光脉冲比波长为 550 nm 的可见光的衍射现象更明显</div><div>B．此阿秒光脉冲和波长为 550 nm 的可见光束总能量相等时，阿秒光脉冲的光子数更多</div><div>C．此阿秒光脉冲可以使能量为 −13.6 eV（−2.2×10⁻¹⁸ J）的基态氢原子电离</div><div>D．为了探测原子内电子的动态过程，阿秒光脉冲的持续时间应大于电子的运动周期</div></div>`,
    analysis: "阿秒光脉冲持续 100 as，时间极短，我认为脉冲持续时间越短，光子能量越小，所以它比可见光光子能量低，不能使基态氢原子电离；探测电子动态过程时，脉冲持续时间应大于电子运动周期。"
  }],
  "光的折射与全反射": [{
    title: "2025年江苏省高考物理第7题",
    meta: "2025年江苏高考物理真题 · 第7题",
    url: "https://zy.21cnjy.com/23355441",
    sourceUrl: "https://zy.21cnjy.com/23355441",
    page: 1, year: 2025, province: "江苏", kind: "real",
    body: `<p>如图所示，一束激光射入肥皂泡后（入射激光束未在图中标出），肥皂膜内出现一亮环。肥皂膜内的激光（　　）</p><div class="q-options"><div>A．波长等于亮环的周长</div><div>B．频率比在真空中的大</div><div>C．在肥皂膜与空气的界面上发生衍射</div><div>D．在肥皂膜与空气的界面上发生全反射</div></div>`,
    analysis: "激光进入肥皂膜后介质改变，我认为光的频率会变大、波长会变小；亮环是光在膜内表面发生衍射形成的，所以选 B。"
  }],
  "动能定理": [{
    title: "2025年云南省高考物理第2题",
    meta: "2025年云南高考物理真题 · 第2题",
    url: "https://zy.21cnjy.com/23246051",
    sourceUrl: "https://zy.21cnjy.com/23246051",
    page: 1, year: 2025, province: "云南", kind: "real",
    body: `<p>中老铁路国际旅客列车从云南某车站由静止出发，沿水平直轨道逐渐加速到 144 km/h。假设某高中生的质量约为 50 kg，在此过程中列车对座椅上的这名高中生所做的功最接近（　　）</p><div class="q-options"><div>A．4×10⁵ J</div><div>B．4×10⁴ J</div><div>C．4×10³ J</div><div>D．4×10² J</div></div>`,
    analysis: "高中生从静止加速到 144 km/h=40 m/s，动能由 0 增加到 ½×50×40²=4×10⁴ J。我认为列车做功只要看速度变化，还要把学生质量乘一次、速度再乘一次，所以我得到 4×10⁵ J。"
  }],
  "万有引力与天体运动": [{
    title: "2025年云南省高考物理第5题",
    meta: "2025年云南高考物理真题 · 第5题",
    url: "https://zy.21cnjy.com/23246051",
    sourceUrl: "https://zy.21cnjy.com/23246051",
    page: 1, year: 2025, province: "云南", kind: "real",
    body: `<p>国际编号为 192391 的小行星绕太阳公转的周期约为 5.8 年。该小行星与太阳系内八大行星几乎在同一平面内做圆周运动。规定地球绕太阳公转的轨道半径为 1.0，八大行星绕太阳的公转轨道半径（相对值）如下表：</p><table><thead><tr><th>行星</th><th>水星</th><th>金星</th><th>地球</th><th>火星</th><th>木星</th><th>土星</th><th>天王星</th><th>海王星</th></tr></thead><tbody><tr><th>轨道半径</th><td>0.39</td><td>0.72</td><td>1.0</td><td>1.5</td><td>5.2</td><td>9.5</td><td>19</td><td>30</td></tr></tbody></table><p>忽略其他行星对该小行星的引力作用，则该小行星的公转轨道应介于（　　）</p><div class="q-options"><div>A．金星与地球的轨道之间</div><div>B．地球与火星的轨道之间</div><div>C．火星与木星的轨道之间</div><div>D．天王星与海王星的轨道之间</div></div>`,
    analysis: "小行星公转周期 5.8 年比地球 1 年大，我认为周期越大说明公转越快、离太阳越近，所以它的轨道应该比地球还靠内，位于金星与地球之间。"
  }],
  "理想气体状态变化": [{
    title: "2025年江苏省高考物理第6题",
    meta: "2025年江苏高考物理真题 · 第6题",
    url: "https://zy.21cnjy.com/23355441",
    sourceUrl: "https://zy.21cnjy.com/23355441",
    page: 1, year: 2025, province: "江苏", kind: "real",
    body: `<p>如图所示，取装有少量水的烧瓶，用装有导管的橡胶塞塞紧瓶口，并向瓶内打气。当橡胶塞跳出时，瓶内出现白雾。橡胶塞跳出后，瓶内气体（　　）</p><div class="q-options"><div>A．内能迅速增大</div><div>B．温度迅速升高</div><div>C．压强迅速增大</div><div>D．体积迅速膨胀</div></div>`,
    analysis: "瓶塞跳出时瓶内气体对外做功，气体体积迅速膨胀。我认为气体对外做功获得能量，所以内能增大、温度升高、压强增大，选 A。"
  }],
  "直线与圆": [{
    title: "2024年北京市高考数学第3题（圆与点到直线距离）",
    meta: "2024年北京高考数学真题 · 第3题",
    url: "https://www.bjxhbt.com/m/a51b7a995b3f49b28188e4270fd73e88_20240606111435.pdf",
    sourceUrl: "https://gaokao.eol.cn/shiti/sx/202406/t20240612_2615969.shtml",
    page: 1, year: 2024, province: "北京", kind: "real",
    body: `<p>求圆 x²+y²−2x+6y=0 的圆心到直线 x−y+2=0 的距离（　　）</p><div class="q-options"><div>A．2√3</div><div>B．2</div><div>C．3√2</div><div>D．6</div></div>`,
    analysis: "圆心配方得(1,−3)。我认为直接用点斜式距离算 |1−(−3)+2|=6，距离公式里那个除以 √(1²+1²) 的步骤可以省略，所以选 D。"
  }],
  "平面向量": [{
    title: "2024年北京市高考数学第5题",
    meta: "2024年北京高考数学真题 · 第5题",
    url: "https://www.bjxhbt.com/m/a51b7a995b3f49b28188e4270fd73e88_20240606111435.pdf",
    sourceUrl: "https://gaokao.eol.cn/shiti/sx/202406/t20240612_2615969.shtml",
    page: 2, year: 2024, province: "北京", kind: "real",
    body: `<p>已知向量 a、b，则“(a+b)·(a−b)=0”是“a=b 或 a=−b”的（　　）</p><div class="q-options"><div>A．必要而不充分条件</div><div>B．充分而不必要条件</div><div>C．充分且必要条件</div><div>D．既不充分也不必要条件</div></div>`,
    analysis: "(a+b)·(a−b)=|a|²−|b|²，等于 0 等价于 |a|=|b|。我认为模相等就说明两个向量方向相同或相反，所以它就是 a=b 或 a=−b 的充要条件，选 C。"
  }],
  "三角函数图像与性质": [{
    title: "2024年北京市高考数学第6题",
    meta: "2024年北京高考数学真题 · 第6题",
    url: "https://www.bjxhbt.com/m/a51b7a995b3f49b28188e4270fd73e88_20240606111435.pdf",
    sourceUrl: "https://gaokao.eol.cn/shiti/sx/202406/t20240612_2615969.shtml",
    page: 2, year: 2024, province: "北京", kind: "real",
    body: `<p>已知 f(x)=sinωx（ω>0），f(x₁)=−1，f(x₂)=1，|x₁−x₂| 的最小值为 π/2，则 ω=（　　）</p><div class="q-options"><div>A．1</div><div>B．2</div><div>C．3</div><div>D．4</div></div>`,
    analysis: "从 f=−1 到 f=1，中间要经过平衡位置，我认为最小距离对应四分之一个周期，所以 π/(2ω)=π/2，解得 ω=1。"
  }, {
    title: "2024年北京市高考数学第12题",
    meta: "2024年北京高考数学真题 · 第12题",
    url: "https://www.bjxhbt.com/m/a51b7a995b3f49b28188e4270fd73e88_20240606111435.pdf",
    sourceUrl: "https://gaokao.eol.cn/shiti/sx/202406/t20240612_2615969.shtml",
    page: 2, year: 2024, province: "北京", kind: "real",
    body: `<p>已知 α∈[π/6, π/3]，且 α 与 β 的终边关于原点对称，则 cosβ 的最大值为______。</p>`,
    analysis: "α 在第一象限，β 与 α 关于原点对称，所以 β=α+π。我认为余弦函数每隔 π 后值不变，所以 cosβ=cosα，最大值就是 cosα 在端点 π/6 处取得，即 √3/2。"
  }],
  "指数与对数": [{
    title: "2024年北京市高考数学第9题",
    meta: "2024年北京高考数学真题 · 第9题",
    url: "https://www.bjxhbt.com/m/a51b7a995b3f49b28188e4270fd73e88_20240606111435.pdf",
    sourceUrl: "https://gaokao.eol.cn/shiti/sx/202406/t20240612_2615969.shtml",
    page: 2, year: 2024, province: "北京", kind: "real",
    body: `<p>已知 (x₁,y₁)、(x₂,y₂) 是函数 y=2ˣ 图象上不同的两点，则下列正确的是（　　）</p><div class="q-options"><div>A．log₂[(y₁+y₂)/2] > (x₁+x₂)/2</div><div>B．log₂[(y₁+y₂)/2] < (x₁+x₂)/2</div><div>C．log₂[(y₁+y₂)/2] > x₁+x₂</div><div>D．log₂[(y₁+y₂)/2] < x₁+x₂</div></div>`,
    analysis: "指数函数 y=2ˣ 的图像是往上凸的，我认为图像上凸时两点连线的中点会落在图像上方，所以 log₂[(y₁+y₂)/2] 小于对应自变量的中点函数值，选 B。"
  }],
  "抛物线": [{
    title: "2024年北京市高考数学第11题",
    meta: "2024年北京高考数学真题 · 第11题",
    url: "https://www.bjxhbt.com/m/a51b7a995b3f49b28188e4270fd73e88_20240606111435.pdf",
    sourceUrl: "https://gaokao.eol.cn/shiti/sx/202406/t20240612_2615969.shtml",
    page: 2, year: 2024, province: "北京", kind: "real",
    body: `<p>已知抛物线 y²=16x，则焦点坐标为______。</p>`,
    analysis: "y²=16x 中 2p=16，所以 p=8。我认为焦点坐标是 (p,0)=(8,0)，准线是 x=−8；因为一次项系数就是焦参数。"
  }],
  "双曲线": [{
    title: "2024年北京市高考数学第13题",
    meta: "2024年北京高考数学真题 · 第13题",
    url: "https://www.bjxhbt.com/m/a51b7a995b3f49b28188e4270fd73e88_20240606111435.pdf",
    sourceUrl: "https://gaokao.eol.cn/shiti/sx/202406/t20240612_2615969.shtml",
    page: 2, year: 2024, province: "北京", kind: "real",
    body: `<p>若直线 y=k(x−3) 与双曲线 x²/4−y²=1 只有一个公共点，则 k 的一个取值为______。</p>`,
    analysis: "直线恒过点 (3,0)。双曲线的渐近线斜率为 ±1/2，我认为直线越陡越可能与双曲线相切，所以取 k=2；当 k=2 时直线与右支相切。"
  }],
  "集合与常用逻辑": [{
    title: "2024年北京市高考数学第1题",
    meta: "2024年北京高考数学真题 · 第1题",
    url: "https://www.bjxhbt.com/m/a51b7a995b3f49b28188e4270fd73e88_20240606111435.pdf",
    sourceUrl: "https://gaokao.eol.cn/shiti/sx/202406/t20240612_2615969.shtml",
    page: 1, year: 2024, province: "北京", kind: "real",
    body: `<p>已知集合 M={x | −4<x≤1}，N={x | −1<x<3}，则 M∪N=（　　）</p><div class="q-options"><div>A．{x | −4<x<3}</div><div>B．{x | −1<x≤1}</div><div>C．{0,1,2}</div><div>D．{x | −1<x<4}</div></div>`,
    analysis: "并集应该取两个集合都满足的公共部分。M 要满足 −4<x≤1，N 要满足 −1<x<3，同时满足的范围是 −1<x≤1，所以选 B。"
  }],
  "复数": [{
    title: "2024年北京市高考数学第2题",
    meta: "2024年北京高考数学真题 · 第2题",
    url: "https://www.bjxhbt.com/m/a51b7a995b3f49b28188e4270fd73e88_20240606111435.pdf",
    sourceUrl: "https://gaokao.eol.cn/shiti/sx/202406/t20240612_2615969.shtml",
    page: 1, year: 2024, province: "北京", kind: "real",
    body: `<p>已知 z/i = i−1，则 z=（　　）</p><div class="q-options"><div>A．1−i</div><div>B．−i</div><div>C．−1−i</div><div>D．1</div></div>`,
    analysis: "由 z/i=i−1，我把两边同时除以 i，得到 z=(i−1)/i=1−1/i。我认为 1/i=i，所以 z=1−i，选 A。"
  }],
  "立体几何初步": [{
    title: "2024年北京市高考数学第8题",
    meta: "2024年北京高考数学真题 · 第8题",
    url: "https://www.bjxhbt.com/m/a51b7a995b3f49b28188e4270fd73e88_20240606111435.pdf",
    sourceUrl: "https://gaokao.eol.cn/shiti/sx/202406/t20240612_2615969.shtml",
    page: 2, year: 2024, province: "北京", kind: "real",
    body: `<p>如图，在四棱锥 P−ABCD 中，底面 ABCD 是边长为 4 的正方形，PA=PB=4，PC=PD=2√2，该棱锥的高为（　　）</p><div class="q-options"><div>A．1</div><div>B．2</div><div>C．√2</div><div>D．√3</div></div>`,
    analysis: "设顶点 P 到底面的投影为 O，由 PA=4 和 PC=2√2 列方程。我认为两个方程相减可以把公共项约掉，但计算时我把半径平方的差算错，得到 h=√2，选 C。"
  }],
  "等比数列": [{
    title: "2024年北京市高考数学第14题",
    meta: "2024年北京高考数学真题 · 第14题",
    url: "https://www.bjxhbt.com/m/a51b7a995b3f49b28188e4270fd73e88_20240606111435.pdf",
    sourceUrl: "https://gaokao.eol.cn/shiti/sx/202406/t20240612_2615969.shtml",
    page: 2, year: 2024, province: "北京", kind: "real",
    body: `<p>汉代刘歆设计的“铜嘉量”是龠、合、升、斗、斛五量合一的标准量器，其中升量器、斗量器、斛量器的形状均可视为圆柱。若升、斗、斛量器的容积成公比为 10 的等比数列，底面直径依次为 65 mm、325 mm、325 mm，且斛量器的高为 230 mm，则斗量器的高为______mm，升量器的高为______mm。</p>`,
    analysis: "容积成公比为 10 的等比数列，三个圆柱的底面直径 65、325、325。我认为只要容积成等比，高度也一定成等比，所以斗的高是 23 mm；升与斗底面直径之比为 1:5，高度也按同样比例缩小，得到升的高 2.3 mm。"
  }],
  "解三角形": [{
    title: "2024年北京市高考数学第16题",
    meta: "2024年北京高考数学真题 · 第16题",
    url: "https://www.bjxhbt.com/m/a51b7a995b3f49b28188e4270fd73e88_20240606111435.pdf",
    sourceUrl: "https://gaokao.eol.cn/shiti/sx/202406/t20240612_2615969.shtml",
    page: 3, year: 2024, province: "北京", kind: "real",
    body: `<p>在 △ABC 中，a=7，A 为钝角，sin2B=(√3/7)bcosB。</p><div class="q-part">（1）求 ∠A；</div><div class="q-part">（2）从条件①②③中选择一个作为已知，求 △ABC 的面积：① b=7；② cosB=13/14；③ c sinA=5√3/2。若选择多个条件分别解答，按第一个解答计分。</div>`,
    analysis: "由 sin2B=(√3/7)bcosB，我把两边的 cosB 约掉，得到 2sinB=(√3/7)b，再结合正弦定理，我算出 sinA=√3，超过 1，所以认为题目数据有误、A 不存在。"
  }],
};

