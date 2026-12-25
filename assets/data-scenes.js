/* GRE 情景词场 · 15 集连续对话 · 100 词全覆盖 · 台词中用 [[词ID|词形]] 标记高亮词 */
window.GRE = window.GRE || {};
GRE.scenes = [
{
  id:'s01', num:1, title:'咖啡馆里的摊牌', en:'The Coffee Shop Showdown',
  tag:'冲突 · 态度', setting:'周五傍晚，两位前合伙人坐在街角咖啡馆，谈了三小时仍没谈拢。',
  words:['v001','v002','v003','v004','v005','v006','v007'],
  lines:[
    {who:'Leo', en:'The argument started at nine and still hasn\'t [[v001|abate]]d.', cn:'九点开始的争执到现在还没缓和。', idiom:['cool off','冷静下来']},
    {who:'Maya', en:'I\'m [[v003|adamant]] about ending the partnership, Leo. No more drama.', cn:'我坚决要结束这段合作，Leo，别再拉扯了。'},
    {who:'Leo', en:'Your [[v006|apathy]] toward this project is unbelievable. We built it together.', cn:'你对这个项目的冷漠简直难以置信，这可是我们一起搭起来的。'},
    {who:'Maya', en:'It\'s not apathy. I\'m [[v004|ambivalent]], honestly. I still care about the people.', cn:'不是冷漠。说实话我是纠结，我还在乎的是人。'},
    {who:'Leo', en:'Then why bring a lawyer? That feels like [[v002|acrimony]] before we\'ve even split.', cn:'那为什么带律师来？我们还没分家就先闹到尖刻相向了。', idiom:['bad blood','过节、积怨']},
    {who:'Maya', en:'Because your last email was pure [[v005|anachronism]] — a memo about loyalty in a startup. Who writes that in 2026?', cn:'因为你上一封邮件简直是时代错置——创业公司里谈忠诚的备忘录，2026 年还有人写这个？'},
    {who:'Leo', en:'Fine. At least [[v007|articulate]] one reason I can take back to the team.', cn:'行吧，至少把理由说清楚，我好带回去跟团队交代。', idiom:['speak one\'s mind','把话摊开说']}
  ]
},
{
  id:'s02', num:2, title:'敢想敢说的提案会', en:'The Audacious Pitch',
  tag:'职场 · 风险', setting:'周一早会，新人提出一个激进的上线计划，CFO 当场泼冷水。',
  words:['v008','v009','v010','v011','v012','v013','v014'],
  lines:[
    {who:'Nina', en:'I have an [[v008|audacious]] idea: launch the beta in six weeks, not six months.', cn:'我有个大胆的想法：六周内上线测试版，而不是六个月。'},
    {who:'CFO', en:'That\'s not audacious, that\'s [[v011|capricious]]. You\'re betting the budget on a mood.', cn:'这不算大胆，是反复无常。你拿预算赌一时兴起。', idiom:['bet the farm on','孤注一掷']},
    {who:'Nina', en:'The early user data is [[v009|benign]] — no red flags at all.', cn:'早期用户数据很正常，一点风险信号都没有。'},
    {who:'CFO', en:'Benign today, disastrous by Friday. And frankly, that slide deck smells of [[v014|chicanery]].', cn:'今天无害，周五就翻车。说实话，那份幻灯片一股花招味。'},
    {who:'Nina', en:'I\'m being [[v010|candid]]: the current timeline is already dead.', cn:'我坦白说：现有的时间表已经没救了。', idiom:['call it as it is','有一说一']},
    {who:'CFO', en:'Your tone is getting [[v012|caustic]]. Let\'s not turn a forecast into a [[v013|censure]] hearing.', cn:'你的语气越来越尖刻了。别把一场预测变成谴责听证会。'},
    {who:'Boss', en:'Enough. Nobody is walking out in disgrace. Nina, one-page risk sheet by tonight.', cn:'够了，没人会灰头土脸地走人。Nina，今晚前给我一页风险清单。', idiom:['read the room','看场合气氛']}
  ]
},
{
  id:'s03', num:3, title:'没人宣布的协议', en:'The Unannounced Deal',
  tag:'职场 · 信息差', setting:'茶水间里，两位同事聊起一份谁都没正式通报的部门协议。',
  words:['v015','v016','v017','v018','v019','v020','v021'],
  lines:[
    {who:'Owen', en:'There\'s a [[v016|clandestine]] deal between Product and Legal. Nobody announced it.', cn:'产品和法务之间有个私下协议，谁都没通报。'},
    {who:'Priya', en:'I\'m [[v017|cognizant]] of it — it was in Monday\'s all-hands, buried on slide forty.', cn:'我知道这事——周一全员会上提过，藏在第 40 页。', idiom:['be in the loop','知情、在圈内']},
    {who:'Owen', en:'"Buried" is the operative word. Management has been [[v018|complacent]] about transparency.', cn:'"藏"才是关键词。管理层对透明度太自满了。'},
    {who:'Priya', en:'Or [[v015|circumspect]]. Some contracts aren\'t ready to be shouted from the rooftops.', cn:'也可以说是谨慎。有些合同还没到能大张旗鼓宣布的时候。', idiom:['from the rooftops','大张旗鼓地']},
    {who:'Owen', en:'Don\'t give me that. The memo had a [[v019|condescending]] line about "junior teams needing guidance".', cn:'别来这套。备忘录里还写了句"初级团队需要指导"，居高临下。'},
    {who:'Priya', en:'You\'re sounding [[v020|cynical]] again. Not every closed door is a conspiracy.', cn:'你又愤世嫉俗了。不是每扇关着的门后面都有阴谋。'},
    {who:'Owen', en:'Maybe. But this one will [[v021|accentuate]] the gap between what they say and what they do.', cn:'也许吧。但这一件，恰恰会把他们言行之间的落差凸显出来。'}
  ]
},
{
  id:'s04', num:4, title:'预算见底那一周', en:'The Budget Crunch',
  tag:'职场 · 危机', setting:'季度末，现金流告急，两位负责人在会议室里争该砍哪里。',
  words:['v022','v023','v024','v025','v026','v027','v028'],
  lines:[
    {who:'Ken', en:'Cash is [[v027|dwindling]] faster than the forecast predicted.', cn:'现金消耗比预测快得多，正在一点点见底。', idiom:['tighten our belts','勒紧裤腰带']},
    {who:'Ana', en:'Cutting the support team now would [[v028|exacerbate]] the churn, not fix it.', cn:'现在砍客服团队只会加剧用户流失，解决不了问题。'},
    {who:'Ken', en:'And every delay [[v026|deteriorates]] our standing with the client.', cn:'每拖一天，我们在客户心里的地位就恶化一分。'},
    {who:'Ana', en:'A modest [[v023|augment]] to the ops budget could [[v022|ameliorate]] the worst of it.', cn:'给运营预算小幅追加一点，就能缓和最糟的部分。'},
    {who:'Ken', en:'If we ignore it, this will [[v024|culminate]] in a formal complaint by quarter end.', cn:'要是放任不管，季度末就会以一封正式投诉收场。'},
    {who:'Ana', en:'The cuts look harmless on a spreadsheet, but they\'re [[v025|deleterious]] to morale.', cn:'这些削减在表格上看着无害，对士气却实打实有害。', idiom:['the writing is on the wall','不祥之兆已经很明显']},
    {who:'Ken', en:'Then let\'s bring the numbers to the board before someone else does.'}
  ]
},
{
  id:'s05', num:5, title:'上线前最后三行代码', en:'Three Lines Before Launch',
  tag:'技术 · 排查', setting:'凌晨的产品发布会前夕，延迟指标突然飙升，工程师在排查日志。',
  words:['v029','v030','v031','v032','v033','v034','v035'],
  lines:[
    {who:'Mei', en:'We ran an [[v029|exhaustive]] check on the latency spikes.', cn:'我们对延迟尖峰做了详尽无遗漏的排查。'},
    {who:'Tom', en:'The response time still [[v030|fluctuate]]s between 200 and 900 milliseconds.', cn:'响应时间还是在 200 到 900 毫秒之间来回波动。'},
    {who:'Mei', en:'One logging call is [[v031|impeding]] the whole pipeline.', cn:'一条日志调用正在拖慢整条流水线。', idiom:['under the hood','在系统内部']},
    {who:'Tom', en:'It looked [[v032|inconsequential]] in the code review — three lines, nothing more.', cn:'代码评审时它看着无关紧要——就三行，没别的。'},
    {who:'Mei', en:'That\'s the [[v035|nuance]]: small calls can trigger big locks under load.', cn:'微妙之处就在这：高负载下，小小的调用也会引发大锁。'},
    {who:'Tom', en:'So postponing the launch is [[v033|inevitable]]?', cn:'所以延期上线是不可避免的了？'},
    {who:'Mei', en:'Yes, but we can [[v034|mitigate]] the damage by shipping a read-only version tonight.', cn:'是，但今晚先发一个只读版，可以把损失压低。', idiom:['iron out the bugs','把故障磨平']}
  ]
},
{
  id:'s06', num:6, title:'实验室里的警报风暴', en:'The Alert Storm',
  tag:'科研 · 日常', setting:'博士生和导师复盘一次传感器误触发，顺带吐槽了无处不在的手机通知。',
  words:['v036','v037','v038','v039','v040','v041','v042'],
  lines:[
    {who:'Dr. Lin', en:'Here\'s the [[v036|paradox]]: the more alerts we add, the slower the response gets.', cn:'悖论就在这：警报加得越多，响应反而越慢。'},
    {who:'Sam', en:'Notifications are [[v040|ubiquitous]] now — even in the lab.', cn:'现在通知无处不在，连实验室里都躲不掉。'},
    {who:'Dr. Lin', en:'Exactly. They [[v038|proliferate]] until nobody reads any of them.', cn:'正是。它们不断激增，最后谁都不看了。'},
    {who:'Sam', en:'One ping at 2 a.m. could have [[v037|precipitated]] the sensor reset.', cn:'凌晨两点的一条提示，可能直接促成了传感器复位。'},
    {who:'Dr. Lin', en:'The committee may [[v039|rescind]] the grant if the protocol isn\'t tightened.', cn:'流程再不收紧，委员会可能撤销这笔经费。', idiom:['pull the plug','叫停、拔电源']},
    {who:'Sam', en:'Your last email seemed to [[v042|allude]] to that, but never said it outright.', cn:'你上一封邮件像是暗指了这一点，但没直说。', idiom:['beat around the bush','拐弯抹角']},
    {who:'Dr. Lin', en:'I [[v041|admonish]] you to log every single alert from now on. No exceptions.', cn:'我正告你，从现在起每一条警报都要记录在案，没有例外。'}
  ]
},
{
  id:'s07', num:7, title:'同行评审的拉锯', en:'The Peer Review',
  tag:'学术 · 论证', setting:'答辩室里，评审人逐条追问方法论，作者一句句拆开解释。',
  words:['v043','v044','v045','v046','v047','v048','v049'],
  lines:[
    {who:'Reviewer', en:'Your methodology is [[v043|ambiguous]] on page twelve.', cn:'第十二页的方法论写得模棱两可。'},
    {who:'Author', en:'Let me [[v048|elucidate]]: we randomized at the class level, not the student level.', cn:'我解释清楚：我们是在班级层面随机分组，不是学生层面。'},
    {who:'Reviewer', en:'Can a second dataset [[v044|corroborate]] that finding?', cn:'有第二组数据能佐证这个发现吗？', idiom:['hold water','站得住脚']},
    {who:'Author', en:'Yes — and it also [[v045|debunk]]s the earlier claim about age effects.', cn:'能，而且还驳斥了早先关于年龄效应的说法。'},
    {who:'Reviewer', en:'Then please [[v046|delineate]] which conclusions are observational and which are causal.', cn:'那请明确勾勒出哪些是观察性结论、哪些是因果结论。'},
    {who:'Author', en:'I\'ll avoid [[v049|equivocate]]ing on that point in the revision.', cn:'修订稿里我不会再就这一点含糊其辞。'},
    {who:'Reviewer', en:'Good. Try not to [[v047|digress]] into policy recommendations in the methods section.', cn:'很好。方法论部分别再跑题去谈政策建议。', idiom:['cut to the chase','直奔主题']}
  ]
},
{
  id:'s08', num:8, title:'一页幻灯片的历史课', en:'Reading Between the Lines',
  tag:'人文 · 思辨', setting:'研讨课上，教授带着学生拆解一段 19 世纪演讲里的权力话语。',
  words:['v050','v051','v052','v053','v054','v055','v056'],
  lines:[
    {who:'Prof', en:'Let\'s [[v050|explicate]] the term before we debate it.', cn:'辩论之前，先把这个术语解说清楚。'},
    {who:'Lin', en:'Is the argument [[v051|germane]] to the 19th-century case, or are we jumping centuries?', cn:'这个论点跟 19 世纪那个案例切题吗，还是我们直接跳了几个世纪？'},
    {who:'Prof', en:'It is germane. Cultural [[v052|hegemony]] didn\'t vanish with the empire.', cn:'切题。文化霸权并没有随帝国一起消失。'},
    {who:'Maya', en:'There\'s an [[v053|inherent]] tension between that claim and the election data.', cn:'这个说法和选举数据之间有一种内在张力。'},
    {who:'Lin', en:'If we [[v054|interpolate]] the missing years, the trend actually flattens.', cn:'如果对内缺的年份做插补推算，趋势其实是走平的。'},
    {who:'Maya', en:'And if you [[v055|juxtapose]] the two speeches, the rhetoric shifts overnight.', cn:'而把两篇演讲并置一比，措辞一夜之间就变了。', idiom:['in a nutshell','一言以蔽之']},
    {who:'Prof', en:'Well put. Your [[v056|laconic]] summary is sharper than my whole lecture.', cn:'说得好。你这句言简意赅的总结，比我一整堂课都利落。'}
  ]
},
{
  id:'s09', num:9, title:'第四栏到底填什么', en:'Line Four',
  tag:'制度 · 黑色幽默', setting:'政务大厅窗口前，申请人被一张表格来回打发，对话越来越荒诞。',
  words:['v057','v058','v059','v060','v061','v062','v063'],
  lines:[
    {who:'Clerk', en:'The form asks you to [[v058|predicate]] your claim on a prior ruling.', cn:'表格要求你把申请依据建立在一份先前裁决之上。'},
    {who:'Ji', en:'I\'m not here to [[v059|quibble]] over wording. I just need the permit.', cn:'我不是来抠字眼的，我只是想拿许可证。', idiom:['jump through hoops','闯过层层关口']},
    {who:'Clerk', en:'Then don\'t [[v057|obfuscate]] the purpose of your visit on line four.', cn:'那第四栏就别把来访目的写得含糊其辞。'},
    {who:'Ji', en:'Can you [[v060|refute]] the rejection with one sentence? It\'s just [[v062|bureaucracy]].', cn:'您能用一句话驳回这个拒批吗？这纯粹是繁文缛节。', idiom:['red tape','官僚手续']},
    {who:'Clerk', en:'That [[v061|anomaly]] in your file triggered an automatic review.', cn:'你档案里那处异常触发了自动复核。'},
    {who:'Ji', en:'Are you trying to [[v063|coerce]] me into withdrawing the application?', cn:'您是在胁迫我撤回申请吗？'},
    {who:'Clerk', en:'No. I\'m trying to help you before the system eats your paperwork.', cn:'不是。我是在系统把你的材料吞掉之前尽量帮一把。'}
  ]
},
{
  id:'s10', num:10, title:'博物馆的新展签', en:'Who Writes the Label',
  tag:'历史 · 权利', setting:'策展人与实习生站在展厅里，争论一面墙的文字该由谁来写。',
  words:['v064','v065','v066','v067','v068','v069','v070'],
  lines:[
    {who:'Curator', en:'This wing still tells a [[v064|colonial]] story from the victor\'s point of view.', cn:'这个展区至今还是从胜者视角讲述殖民时期的故事。'},
    {who:'Intern', en:'And the old voting exhibit [[v065|disenfranchise]]d half the population for decades.', cn:'而那个旧投票展，把半数人口剥夺权利长达几十年。'},
    {who:'Curator', en:'Reformers fought to [[v069|enfranchise]] them, then to [[v068|emancipate]] the entire archive.', cn:'改革者先争取赋予他们投票权，再一步步把整座档案库从旧框架里解放出来。'},
    {who:'Intern', en:'So why does the wall text still sound like [[v067|elitism]]?', cn:'那为什么墙上的说明文字读起来还是一股精英主义？', idiom:['set the record straight','把事实说清楚']},
    {who:'Curator', en:'Because the [[v070|entrenched]] habits of a museum die slowly.', cn:'因为博物馆里根深蒂固的习惯，消亡得很慢。'},
    {who:'Intern', en:'An [[v066|egalitarian]] rewrite wouldn\'t erase history — it would finally include it.', cn:'平等主义的重写不是抹掉历史，而是终于把该有的人写进去。'},
    {who:'Curator', en:'Then you\'re writing the new label. Start tomorrow.', cn:'那新展签交给你写，明天开始。', idiom:['a blind spot','盲区']}
  ]
},
{
  id:'s11', num:11, title:'四个新教席', en:'Four New Chairs',
  tag:'校园 · 公平', setting:'系务会上，院长强调「唯才是举」，教授把四个新教席的人选摊在桌上。',
  words:['v071','v072','v073','v074','v075','v076','v077'],
  lines:[
    {who:'Dean', en:'This [[v073|institution]] prides itself on being a [[v075|meritocracy]].', cn:'本机构一向以凭能力选拔为傲。'},
    {who:'Prof', en:'Yet three of the four new chairs went to alumni\'s children. That\'s [[v076|nepotism]].', cn:'可四个新教席里三个给了校友的孩子。这是任人唯亲。', idiom:['old boys\' club','小圈子、老关系网']},
    {who:'Dean', en:'The [[v071|hegemonic]] narrative says talent alone explains it.', cn:'占支配地位的说法是：这全靠本事。'},
    {who:'Prof', en:'Meanwhile [[v072|indigenous]] scholars are [[v074|marginalize]]d in every hiring round.', cn:'与此同时，原住民学者在每一轮招聘里都被边缘化。'},
    {who:'Dean', en:'And donors increasingly behave like a [[v077|plutocracy]], setting the agenda.', cn:'而资助人越来越像财阀集团，替我们定议题。'},
    {who:'Prof', en:'Then let\'s publish the criteria before the next vote. Sunlight is cheaper than PR.', cn:'那就在下次投票前把标准公示出来。阳光比公关便宜。', idiom:['level the playing field','创造公平起点']},
    {who:'Dean', en:'Agreed. Put it on the faculty agenda for Tuesday.', cn:'同意，周二放到系务议程上。'}
  ]
},
{
  id:'s12', num:12, title:'模拟议会的一下午', en:'A False Dichotomy',
  tag:'政策 · 辩论', setting:'学生模拟议会里，两位代表就农业补贴争得不可开交，议长频频敲槌。',
  words:['v078','v079','v080','v081','v082','v083','v084'],
  lines:[
    {who:'Speaker', en:'The [[v079|subsidy]] was meant to help small farms, not to buy votes.', cn:'这笔补贴本意是帮小农场，不是用来买选票的。'},
    {who:'Opponent', en:'That\'s [[v081|anecdotal]]. Show me [[v082|empirical]] data before you generalize.', cn:'那只是个别见闻。先拿实证数据出来再谈推广。'},
    {who:'Speaker', en:'A fair [[v083|corollary]] of your argument is that no aid should ever exist.', cn:'按你的逻辑顺推，必然结论就是任何救助都不该存在。', idiom:['straw man','稻草人谬误']},
    {who:'Opponent', en:'Don\'t set up a false [[v084|dichotomy]] between reform and abandonment.', cn:'别在「改革」和「彻底放弃」之间造一个虚假二分。'},
    {who:'Speaker', en:'The rural caucus has been [[v078|recalcitrant]] on every compromise.', cn:'乡村派系在每一次妥协方案上都顽抗到底。'},
    {who:'Opponent', en:'Because [[v080|suffrage]] was won the hard way, and they remember who held it back.', cn:'因为投票权是艰难争来的，他们记得当年是谁拦着不给。', idiom:['carry the day','在辩论中胜出']},
    {who:'Chair', en:'Two minutes each. And please, no more historical detours.', cn:'每人两分钟，拜托别再绕历史了。'}
  ]
},
{
  id:'s13', num:13, title:'模型为什么翻车', en:'Garbage In, Garbage Out',
  tag:'数据 · 复盘', setting:'数据小组复盘上线模型：实验室里漂亮，一进真实用户就崩。',
  words:['v085','v086','v087','v088','v089','v090','v091'],
  lines:[
    {who:'Ray', en:'The sample is too [[v089|homogeneous]] to predict how real users behave.', cn:'样本太同质了，预测不了真实用户的行为。', idiom:['garbage in, garbage out','输入垃圾，输出垃圾']},
    {who:'Kim', en:'Exactly — the live cohort is wildly [[v090|heterogeneous]].', cn:'正是——线上人群差异极大，高度异质。'},
    {who:'Ray', en:'Treat each segment as [[v085|discrete]], not as one smooth average.', cn:'把每个细分群体当作彼此独立的来看，别糊成一个平均值。'},
    {who:'Kim', en:'Classic [[v086|empiricism]] problem: we trusted the lab and ignored the field.', cn:'典型的经验主义毛病：信了实验室，忽略了现场。'},
    {who:'Ray', en:'And don\'t [[v088|extrapolate]] from a two-week window to a whole year.', cn:'也别拿两周的数据硬外推到一整年。'},
    {who:'Kim', en:'Without fresh data, the model\'s [[v087|entropy]] only goes up.', cn:'没有新数据喂进去，模型的无序度只会越来越高。'},
    {who:'Ray', en:'So we [[v091|iterate]] weekly, and ship only what we can measure.', cn:'所以我们按周迭代，只发布能量化的东西。', idiom:['back to the drawing board','推倒重来']}
  ]
},
{
  id:'s14', num:14, title:'砍掉一半功能', en:'The Lean Version',
  tag:'创业 · 转型', setting:'复盘会白板上画着一张越来越长的功能清单，CEO 决定做减法。',
  words:['v092','v093','v094','v095'],
  lines:[
    {who:'CEO', en:'The old growth [[v092|paradigm]] is finished. We need a new one.', cn:'旧的增长范式已经结束了，得换一套。'},
    {who:'CTO', en:'Let\'s be [[v093|pragmatic]]: keep the engine, change the business model.', cn:'务实一点：引擎留着，换商业模式。'},
    {who:'CEO', en:'Can we [[v094|quantify]] what the pivot actually saves?', cn:'这次转向到底能省下多少，能量化吗？'},
    {who:'CTO', en:'Half the features are [[v095|redundant]] — customers never touched them.', cn:'一半功能都是冗余的，用户压根没点过。', idiom:['cut our losses','及时止损']},
    {who:'CEO', en:'Then strip them out and ship the lean version next Monday.', cn:'那就全砍掉，下周一发精简版。', idiom:['the bottom line','最关键的一点']}
  ]
},
{
  id:'s15', num:15, title:'先拿真实付费用户说话', en:'No More Slide Decks',
  tag:'收尾 · 验证', setting:'融资前的内部评审，分析师把一份漂亮的预测摊开，逐条追问证据。',
  words:['v096','v097','v098','v099','v100'],
  lines:[
    {who:'Analyst', en:'The valuation is [[v097|speculative]] at best — three assumptions, zero sales.', cn:'这个估值说轻了也是推测性的——三个假设，零销售。'},
    {who:'Founder', en:'The link between the pilot and the forecast feels [[v099|tenuous]] to me too.', cn:'试点和这份预测之间的联系，我也觉得站不住脚。'},
    {who:'Analyst', en:'What would [[v100|validate]] it? A paid cohort, not a waitlist.', cn:'什么才能证实它？一批真付钱的用户，不是等候名单。'},
    {who:'Founder', en:'Agreed. Let\'s [[v098|synthesize]] the pilot data and the interviews into one brief.', cn:'同意。把试点数据和访谈整合成一份简报吧。'},
    {who:'Analyst', en:'If the core proves [[v096|robust]] across two cohorts, I\'ll sign off.', cn:'如果核心在两个用户群里都稳健成立，我就签字。', idiom:['sign off on','批准、认可']},
    {who:'Founder', en:'Deal. No more slide decks until we have real numbers.', cn:'成交。拿到真实数字前，不再做幻灯片。'}
  ]
}
];
