/* GRE 知识讲解卡 · 14 节 + 数学公式速查 */
window.GRE = window.GRE || {};
GRE.lessons = [
{id:'l01',cat:'填空',title:'逻辑路标词速查表',sub:'先判方向，再选词',
 html:String.raw`
<h3>为什么路标词比词汇量更重要</h3>
<p>GRE 填空考的不是「这个词什么意思」，而是「空格和句子里哪一部分构成同义或反义」。路标词就是告诉你方向的交通标志，3 周冲刺里，把这张表背熟的提分效率高于多背 300 个词。</p>
<div class="callout"><b>核心动作：</b>读题时用笔标出路标词，在旁边写「同」或「反」，再读空格对应的提示成分。</div>
<h3>取反（写「反」）</h3>
<table><tr><th>标志</th><th>含义</th><th>例句片段</th></tr>
<tr><td>although / though / even though</td><td>让步转折</td><td>Although A, B → A 与 B 反向</td></tr>
<tr><td>despite / in spite of</td><td>让步</td><td>Despite the criticism, she persisted</td></tr>
<tr><td>however / nonetheless / nevertheless / yet</td><td>转折</td><td>有希望； nonetheless 样本太小</td></tr>
<tr><td>far from / rather than / instead of</td><td>明确否定前文</td><td>Far from being dogmatic, ...</td></tr>
<tr><td>unlike / in contrast to / by contrast</td><td>对比</td><td>Unlike his earlier sprawling novels, ...</td></tr>
<tr><td>not ... but ...</td><td>否定 A 肯定 B</td><td>not by decree but by verification</td></tr>
</table>
<h3>取同（写「同」）</h3>
<table><tr><th>标志</th><th>含义</th></tr>
<tr><td>colon : / dash — / semicolon ;</td><td>后面常常直接解释前面，等于「也就是说」</td></tr>
<tr><td>and / both ... and / as well as</td><td>并列同向，感情色彩一致</td></tr>
<tr><td>not merely A but (actively) B</td><td>递进，同向且 B 程度更强</td></tr>
<tr><td>therefore / thus / consequently / hence</td><td>因果，结论与原因方向一致</td></tr>
<tr><td>for instance / such as / namely</td><td>举例子，例证与概括同向</td></tr>
</table>
<div class="callout warn"><b>易错：</b><code>not merely A but B</code> 是<b>递进</b>（同向），不是转折；<code>rather than</code> 才是取反。这一对是最高频混淆点。</div>
`},
{id:'l02',cat:'填空',title:'双空题：先定有约束的那一空',sub:'两空联动的正确顺序',
 html:String.raw`
<h3>不要从左往右硬读</h3>
<p>双空题的五个选项都是「两词组合」。如果第一空四个词看着都通顺，硬猜很容易被带偏。正确做法是：<b>先找语义最确定、被上下文锁死的那一个空</b>，用它排除掉大部分选项，再回验另一空。</p>
<h3>三种常见联动</h3>
<ol>
<li><b>取反联动</b>：Rather than A, choose to B / Far from A, only B → 两空反义，且由末句结果定谁正谁负。</li>
<li><b>因果联动</b>：第一空是原因或态度，第二空是结果，两空常同向。</li>
<li><b>时间/地位联动</b>：once A, later B / not A but B → 一空描述旧状态，一空描述新状态，方向相反。</li>
</ol>
<h3>实战拆解（题库 q20）</h3>
<p>Although the theory was once considered ___ , later experiments ___ its central prediction and <b>restored its standing</b>.</p>
<ul>
<li>末句「恢复地位」是硬约束 ⇒ 实验一定是 <b>confirmed</b>（证实），而不是 refuted / debunked；</li>
<li>既然被证实了，那此前它被认为「站不住脚」⇒ <b>untenable</b>；</li>
<li>锁定 A，回读全句通顺。</li>
</ul>
<div class="callout"><b>口诀：</b>先找「结果状语 / 末句态度」→ 定一空 → 取同或取反推另一空 → 回读整句。</div>
`},
{id:'l03',cat:'填空',title:'等价题与熟词僻义',sub:'GRE 独有的两类送分/失分点',
 html:String.raw`
<h3>句子等价（Sentence Equivalence）</h3>
<p>要求选出<b>两个</b>词：既<b>彼此同义</b>，又<b>都能使句子成立且意思相近</b>。本小程序以「组合选项」形式训练同一逻辑。</p>
<ol>
<li>先不看选项，自己预判空格该填什么方向（正/负、强/弱）；</li>
<li>把 6 个词两两分组找同义对；</li>
<li>用「方向」排除同义但反义的陷阱组，例如 refused to ___ 里 conceal/hide 虽同义，但方向反了。</li>
</ol>
<h3>必背熟词僻义（本词库已覆盖）</h3>
<table><tr><th>词</th><th>常见义</th><th>GRE 常考义</th></tr>
<tr><td>check</td><td>检查</td><td>遏制、阻止</td></tr>
<tr><td>champion</td><td>冠军</td><td>拥护、支持（v.）</td></tr>
<tr><td>arrest</td><td>逮捕</td><td>阻止、抑制（进展）</td></tr>
<tr><td>partial</td><td>部分的</td><td>偏袒的、有倾向性的</td></tr>
<tr><td>check / qualify</td><td>限定</td><td>qualify 还可作「使有资格 / 修正」</td></tr>
<tr><td>arresting</td><td>逮捕的</td><td>引人注目的（adj.）</td></tr>
</table>
<div class="callout warn"><b>判断信号：</b>当一个词按「常见义」放进句子读起来别扭，八成就是在考僻义。</div>
`},
{id:'l04',cat:'填空',title:'填空 3 步解题法',sub:'把正确率稳定到 80%+',
 html:String.raw`
<h3>Step 1 · 标路标，定方向（20 秒）</h3>
<p>圈出 although / : / rather than / not merely 等，在空格旁写「同」或「反」，并划出被呼应的提示词。</p>
<h3>Step 2 · 自己造词，别先看选项（15 秒）</h3>
<p>用中文或简单英文先填一个大致意思，例如「促进」「不可调和」「证据不足」。这一步能防止被选项带节奏。</p>
<h3>Step 3 · 分组排除，回读验证（40 秒）</h3>
<p>把选项按褒贬或方向分组，先排掉方向错的，再辨析近义词强度（如 adverse 与 hostile 的递进差），最后把选中词放回原句通读一遍。</p>
<div class="callout"><b>3 周提速目标：</b>单空 ≤ 45 秒、双空 ≤ 75 秒。超时立刻标记跳过，不要在一道题上耗 3 分钟。</div>
`},
{id:'l05',cat:'阅读',title:'文章结构：读什么、不读什么',sub:'短版 GRE 阅读 8–9 分钟一篇',
 html:String.raw`
<h3>第一遍只抓三件事</h3>
<ol>
<li><b>话题</b>：这篇文章在讨论什么对象（城市绿化 / 印刷术 / 城市鸟类）？</li>
<li><b>转折</b>：yet / however / but / nonetheless 之后，往往才是作者真正的立场。</li>
<li><b>结论</b>：段首或段尾的 "in short / therefore / these shifts are not evidence..."。</li>
</ol>
<h3>不必逐字读的内容</h3>
<ul>
<li>具体数字、年份、人名（除非题目专门问，再回定位）</li>
<li>举例的细枝末节（for example 后面只需知道「它在支撑哪个观点」）</li>
<li>专业术语的定义（只要能区分概念角色即可）</li>
</ul>
<h3>常见结构模板</h3>
<table><tr><th>结构</th><th>信号</th><th>主旨落点</th></tr>
<tr><td>旧说修正</td><td>once thought ... more recent scholarship ...</td><td>新说在哪修正了旧说</td></tr>
<tr><td>现象—反例—收束</td><td>often assumed ... yet ... not evidence that ...</td><td>最后的「收束句」最重要</td></tr>
<tr><td>对比优劣</td><td>whereas / in contrast</td><td>两边各自的条件差异</td></tr>
</table>
<div class="callout"><b>提醒：</b>GRE 阅读答案几乎都能在原文找到依据，不要带入课外常识「补充发挥」。</div>
`},
{id:'l06',cat:'阅读',title:'四大题型拆解',sub:'主旨 / 细节推断 / 词汇 / 目的',
 html:String.raw`
<h3>主旨题</h3>
<p>回到「话题 + 转折后立场 + 结论句」合并成一句话。排除三类错项：<b>太绝对</b>（all / every / sole / entirely）、<b>太窄</b>（只覆盖某段例子）、<b>太宽</b>（脱离本文话题）。</p>
<h3>细节题与推断题</h3>
<p>先定位关键词回原文，答案通常是<b>原句的同义改写</b>。真正的推断题只推「一步」，绝不推三步；若某选项需要额外假设才成立，多半是错的。</p>
<h3>词汇题</h3>
<p>不看词典义，看<b>上下文的并列 / 转折 / 解释</b>。例如 "only a small set of adaptable generalists" 中 generalists 与 adaptable 并列，即「适应面广的」。</p>
<h3>目的题（why does the author mention / state...）</h3>
<p>问的是<b>论证功能</b>：是为了引出论点、支撑前句、提供反例，还是总结全文？看该句在段落中的位置与前后连接词。</p>
<div class="callout warn"><b>时间分配：</b>一篇 10 题左右不现实，短版 GRE 通常每篇 1–2 题。单篇控制在 8–9 分钟，别为了读懂每个词超时。</div>
`},
{id:'l07',cat:'阅读',title:'选项陷阱清单',sub:'命题人最爱设的 5 种坑',
 html:String.raw`
<ol>
<li><b>偷换范围</b>：原文 "some species"，选项写成 "all species"。</li>
<li><b>方向反转</b>：原文 "not evidence that cities are harmless"，选项写成 "shows cities are harmless"。</li>
<li><b>因果倒置 / 强加因果</b>：原文 A 与 B 相关或 A 导致 B，选项倒过来说。</li>
<li><b>比较无据</b>：原文没比过两个对象，选项硬说「A 比 B 更…」。</li>
<li><b>过度外推</b>：原文只说「某地区 / 某时期」，选项扩大成「普遍规律」。</li>
</ol>
<div class="callout"><b>做题动作：</b>每个选项都回原文找「依据句」。找不到依据、或需要脑补一步以上，就划掉。</div>
`},
{id:'l08',cat:'数学',title:'数与代数：高频考点',sub:'Q164+ 的第一道门槛',
 html:String.raw`
<h3>奇偶与整除</h3>
<ul>
<li>奇 ± 偶 = 奇；奇 × 奇 = 奇；奇 × 偶 = 偶。</li>
<li>被 3 整除：各位数字之和被 3 整除；被 9 整除同理。</li>
<li>1–N 中被 k 整除的个数 = ⌊N/k⌋；被 k 整除但不被 m 整除 = ⌊N/k⌋ − ⌊N/lcm(k,m)⌋。</li>
</ul>
<h3>百分比（最易失分）</h3>
<ul>
<li>涨 a% 再降 a%，结果<b>一定变小</b>：1.2 × 0.8 = 0.96。</li>
<li>已知「涨后值」求原值：除以 (1 + a%)，不是乘以 (1 − a%)。</li>
<li>百分比变化 = 变化量 ÷ <b>原始值</b>。</li>
</ul>
<h3>恒等式与方程</h3>
<ul>
<li>(a + b)² = a² + 2ab + b²；(a − b)² = a² − 2ab + b²。</li>
<li>a² − b² = (a + b)(a − b)。</li>
<li>|x − a| = b 的两解之和恒为 2a（关于 a 对称）。</li>
<li>二次函数 ax² + bx + c 顶点 x = −b/(2a)。</li>
</ul>
<div class="callout warn"><b>不等式：</b>两边同乘或同除<b>负数</b>时，不等号必须翻转。这是限时下最常犯的低级错。</div>
`},
{id:'l09',cat:'数学',title:'几何与坐标：公式够用就好',sub:'不考证明，只考计算与直觉',
 html:String.raw`
<h3>三角形</h3>
<ul>
<li>勾股：a² + b² = c²；常见勾股数 3-4-5、5-12-13、6-8-10、8-15-17。</li>
<li>直角三角形斜边上的高 h = ab/c（用面积法：ab/2 = ch/2）。</li>
<li>特殊角：30°-60°-90° 边比 1 : √3 : 2；45°-45°-90° 边比 1 : 1 : √2。</li>
<li>三角形内角和 180°，两边之和大于第三边。</li>
</ul>
<h3>圆与立体</h3>
<ul>
<li>圆面积 πr²，周长 2πr；正方形内最大内切圆直径 = 边长。</li>
<li>圆柱体积 πr²h，侧面积 2πrh；立方体体积 s³。</li>
</ul>
<h3>坐标</h3>
<ul>
<li>两点距离 √[(x₂−x₁)² + (y₂−y₁)²]；中点 ((x₁+x₂)/2, (y₁+y₂)/2)。</li>
<li>斜率 m = (y₂−y₁)/(x₂−x₁)；互相垂直的直线斜率乘积 = −1。</li>
</ul>
<div class="callout"><b>策略：</b>图形没给比例时别凭视觉判断；能设特殊值（如取 3-4-5）就设特殊值。</div>
`},
{id:'l10',cat:'数学',title:'数据分析、概率与排列组合',sub:'短版 GRE 拉开差距的地方',
 html:String.raw`
<h3>集中趋势</h3>
<ul>
<li>平均数 = 总和 ÷ 个数；总和变化 Δ 会使平均数变化 Δ/n（快捷法）。</li>
<li>中位数：排序后取正中；偶数个取中间两数平均。</li>
<li>众数：出现次数最多；范围（range）= 最大 − 最小。</li>
</ul>
<h3>概率</h3>
<ul>
<li>独立事件同时发生：P(A)×P(B)。</li>
<li><b>不放回</b>：每次抽取后分子与分母同时变化，如 3/5 × 2/4。</li>
<li><b>放回</b>：每次概率不变，如 (3/5)²。</li>
<li>「至少一个」= 1 − 「一个都没有」。</li>
</ul>
<h3>排列与组合</h3>
<ul>
<li>顺序有关用排列 P(n,k) = n!/(n−k)!；顺序无关用组合 C(n,k) = n!/[k!(n−k)!]。</li>
<li><b>相邻</b>用捆绑法：把相邻元素当一块排列，再乘块内排列数。</li>
<li><b>不相邻</b>用插空法：先排其余元素，再把元素插入空隙。</li>
</ul>
<div class="callout warn"><b>易混：</b>「委员会 / 小组」不看顺序 → 组合；「主席 / 副主席 / 排座位」看顺序 → 排列。</div>
`},
{id:'l11',cat:'写作',title:'Issue 作文：30 分钟结构与素材',sub:'港校商科 ≥3.0 即可，别耗太多时间',
 html:String.raw`
<h3>推荐结构（4 段）</h3>
<ol>
<li><b>立论</b>：改写题目，给出自己的明确立场（可部分同意，但必须清晰）。</li>
<li><b>理由 1 + 例证</b>：主题句 → 解释机制 → 具体案例 → 回扣论点。</li>
<li><b>理由 2 + 让步</b>：另一个角度；顺带承认反方在什么条件下成立，显得有思辨。</li>
<li><b>收束</b>：不要简单重复，指出在什么条件下立场需要修正。</li>
</ol>
<h3>准备 6 个万能素材（可跨题复用）</h3>
<ul>
<li>技术与就业：自动化替代重复劳动，同时创造新岗位</li>
<li>教育与阶层：普及高等教育提升流动性，但质量参差</li>
<li>公共政策与权衡：效率 vs 公平、短期刺激 vs 长期风险</li>
<li>商业与消费者：规模效应降本 vs 垄断与选择减少</li>
<li>环境与增长：绿色转型的短期成本与长期收益</li>
<li>信息传播：社交媒体降低发声门槛，也放大回声室</li>
</ul>
<div class="callout"><b>3 周取舍：</b>写作不占主项，考前只需计时写 1–2 篇 + 列 3 个提纲，把时间留给 Q 和 V。</div>
`},
{id:'l12',cat:'写作',title:'Argument 常见逻辑漏洞',sub:'如果考到，30 分钟够用',
 html:String.raw`
<h3>五类高频漏洞</h3>
<ol>
<li><b>因果草率</b>：两件事同时发生 ≠ 前者导致后者（可能另有第三变量）。</li>
<li><b>样本代表性不足</b>：小样本、特定人群、自选择样本推及总体。</li>
<li><b>类比不当</b>：把 A 地的政策直接套到条件不同的 B 地。</li>
<li><b>调查偏差</b>：问卷只发给特定群体、匿名性不足、问题带诱导性。</li>
<li><b>必要时不充分</b>：把「必要条件」当成「充分条件」（如「有投入才有产出」≠「有投入必有产出」）。</li>
</ol>
<h3>写作要点</h3>
<p>不必逐条列漏洞，挑 <b>2–3 个最关键</b>的展开：指出漏洞 → 说明为什么推理不成立 → 给出能削弱或修复论证的具体信息。结尾写「若要成立，还需要哪些证据」。</p>
`},
{id:'l13',cat:'备考',title:'3 周冲刺节奏（12/26–1/15）',sub:'和你的每日计划表一致',
 html:String.raw`
<h3>目标与保底</h3>
<p>半裸考 301 起步，3 周现实区间 <b>318–325</b>，冲刺 325+。1/15 首考后隔 21 天，<b>2/5 可重考</b>，2/15 出分仍赶得上 2 月底港校截止。</p>
<h3>三周分工</h3>
<table><tr><th>周次</th><th>日期</th><th>GRE 主项</th><th>初会 / 教资</th></tr>
<tr><td>第 1 周</td><td>12/26–1/1</td><td>模考诊断 + 数学 5 知识点速过 + 填空路标词</td><td>查公告、30 min 预热</td></tr>
<tr><td>第 2 周</td><td>1/2–1/8</td><td>填空各题型 + 阅读入门 + 数学限时 + 模考 2</td><td>1/5 初会报名、1/8 教资报名</td></tr>
<tr><td>第 3 周</td><td>1/9–1/15</td><td>写作速成 + 模考 3、4 + 错题三刷 + 1/14 减量</td><td>1/11 教资缴费确认</td></tr>
</table>
<h3>每日最低配置（4.5 h）</h3>
<p>词汇 30 min + 主项 120–150 min + 副项 60–90 min + 错题复盘 30 min + 初会/教资预热 30 min。词汇别超量，时间优先给限时做题。</p>
<div class="callout warn"><b>本周立刻办：</b>上 ETS 官网锁 1/15（或 1/16）考位；1/26 12:00 前完成初会信息采集；1/8–1/11 教资笔试报名。</div>
`},
{id:'l14',cat:'备考',title:'考场策略与送分时间点',sub:'把会做的分稳稳拿到手',
 html:String.raw`
<h3>短版 GRE 的题量与时间</h3>
<ul>
<li>Verbal：2 个 Section，每节 27 题 / 41 分钟。</li>
<li>Quant：2 个 Section，每节 27 题 / 47 分钟。</li>
<li>Analytical Writing：Issue 30 分钟（短版通常仅此一题）。</li>
</ul>
<h3>做题顺序与节奏</h3>
<ol>
<li>先易后难：填空单空 → 阅读 → 双空；数学先做计算直给题，把图表/文字大题放后面。</li>
<li>单题卡住 90 秒（数学 2 分钟）立刻标记跳过，做完回头清。</li>
<li>留出 2–3 分钟检查「填涂/选项对应」和不等式符号、单位、百分比基数。</li>
</ol>
<h3>出分与送分</h3>
<ul>
<li>考完当场可见 V/Q <b>非正式分</b>；正式成绩 <b>8–10 天</b>后在 ETS 账户公布。</li>
<li>报名费含 <b>4 所免费送分</b>，考时选定；之后每所 40 美元。电子送分每周两次。</li>
<li>重考间隔 <b>21 天</b>，连续 12 个月最多 5 次（取消成绩也计次）。</li>
<li>ScoreSelect 允许只送最好的一次，学校看不到其他次数。</li>
</ul>
<div class="callout"><b>提醒：</b>核对雅思单项，NUS 商业分析等项目要求单项 ≥6.5；达标就不用再刷语言。</div>
`}
];

GRE.formulas = [
{group:'算术与数性质',name:'百分比变化',body:'变化率 = (新值 − 原值) / 原值 × 100%\n涨 a% 后求原值：原值 = 新值 / (1 + a%)\n连续涨 a% 再降 a%：净变化 = −a² / 10000'},
{group:'算术与数性质',name:'整除计数',body:'1..N 中被 k 整除的个数 = floor(N / k)\n被 k 整除但不能被 m 整除 = floor(N/k) − floor(N/lcm(k,m))\n被 3 整除 ⇔ 各位数字和被 3 整除'},
{group:'代数',name:'恒等式',body:'(a + b)² = a² + 2ab + b²\n(a − b)² = a² − 2ab + b²\na² + b² = (a + b)² − 2ab\na² − b² = (a + b)(a − b)'},
{group:'代数',name:'绝对值与二次函数',body:'|x − a| = b (b>0) ⇒ x = a + b 或 a − b，两解之和 = 2a\nax² + bx + c 顶点 x = −b/(2a)\n配方法：x² − 2hx + k = (x − h)² + (k − h²)'},
{group:'代数',name:'不等式',body:'两边同乘/同除负数时，不等号方向翻转\n|x| < a ⇔ −a < x < a\n|x| > a ⇔ x < −a 或 x > a'},
{group:'几何',name:'三角形',body:'勾股：a² + b² = c²（3-4-5, 5-12-13, 6-8-10, 8-15-17）\n斜边上的高 h = ab / c（面积法）\n30-60-90：1 : √3 : 2；45-45-90：1 : 1 : √2\n面积 = (1/2) × 底 × 高'},
{group:'几何',name:'圆与立体',body:'圆：C = 2πr，A = πr²\n正方形内切圆：直径 = 边长\n圆柱：V = πr²h，侧面积 = 2πrh\n立方体：V = s³，表面积 = 6s²'},
{group:'坐标几何',name:'距离与斜率',body:'距离 d = √[(x₂−x₁)² + (y₂−y₁)²]\n中点 = ((x₁+x₂)/2, (y₁+y₂)/2)\n斜率 m = (y₂−y₁)/(x₂−x₁)\n垂直 ⇔ m₁·m₂ = −1；平行 ⇔ m₁ = m₂'},
{group:'数据分析',name:'统计量与速率',body:'平均数 = 总和 / n；总和变化 Δ ⇒ 平均数变化 Δ/n\n中位数：排序后取正中（偶数个取中间两数平均）\n平均速度 = 总路程 / 总时间（≠ 速度算术平均）'},
{group:'概率与计数',name:'概率与排列组合',body:'不放回取 2 个红：P = (R/N) × ((R−1)/(N−1))\n至少一个 = 1 − 一个都没有\nP(n,k) = n!/(n−k)!（顺序有关）\nC(n,k) = n!/[k!(n−k)!]（顺序无关）\n相邻：捆绑法；不相邻：插空法'}
];
