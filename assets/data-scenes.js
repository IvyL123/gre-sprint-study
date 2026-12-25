/* GRE 情景词场 · 15 集连续对话 · 100 精讲词全覆盖 · 台词中用 [[词ID|词形]] 标记高亮词
   每集词汇按真实单词首字母打散分配，单集内相邻词不出现同首字母连排。 */
window.GRE = window.GRE || {};
GRE.scenes = [
{
  id:'s01', num:1, title:'咖啡馆里的摊牌', en:'The Coffee Shop Showdown',
  tag:'冲突 · 态度', setting:'周五傍晚，两位前合伙人坐在街角咖啡馆，谈了三小时仍没谈拢。',
  words:['v053','v094','v092','v010','v090','v086','v008'],
  lines:[
    {who:'Leo', en:'There\'s an [[v053|inherent]] tension between what we promised investors and what we can actually ship.', cn:'我们向投资人承诺的东西，和真正能交付的东西之间，有一种内在张力。', idiom:['cool off','冷静下来']},
    {who:'Maya', en:'Can you [[v094|quantify]] how much revenue that promise is worth?', cn:'你能把这个承诺值多少钱量化出来吗？'},
    {who:'Leo', en:'We built the whole [[v092|paradigm]] around growth at any cost.', cn:'我们搭起的整套思维框架，就是不惜代价换增长。'},
    {who:'Maya', en:'Let me be [[v010|candid]]: I don\'t believe that model survives another quarter.', cn:'我坦率说：这套模式撑不过下个季度。', idiom:['call it as it is','有一说一']},
    {who:'Leo', en:'Our users are [[v090|heterogeneous]] now — one growth playbook doesn\'t fit everyone.', cn:'现在用户高度异质，一套增长打法不可能适配所有人。'},
    {who:'Maya', en:'That\'s pure [[v086|empiricism]] talking: you only trust what the last sprint proved.', cn:'那纯粹是经验主义：你只信上一个冲刺验证过的东西。'},
    {who:'Leo', en:'Then it takes an [[v008|audacious]] decision to stop and redesign.', cn:'那就需要一个大胆的决定：停下来，重新设计。', idiom:['speak one\'s mind','把话摊开说']}
  ]
},
{
  id:'s02', num:2, title:'敢想敢说的提案会', en:'The Audacious Pitch',
  tag:'职场 · 风险', setting:'周一早会，新人提出一个激进的上线计划，CFO 当场泼冷水。',
  words:['v039','v026','v040','v076','v083','v001','v069'],
  lines:[
    {who:'Nina', en:'The board wants to [[v039|rescind]] last quarter\'s hiring freeze.', cn:'董事会想撤销上季度的招聘冻结令。'},
    {who:'CFO', en:'If we add headcount without fixing the process, response times will only [[v026|deteriorate]].', cn:'不修流程就加人，响应效率只会继续恶化。', idiom:['bet the farm on','孤注一掷']},
    {who:'Nina', en:'Support tickets are [[v040|ubiquitous]] now — they show up in every channel.', cn:'现在工单无处不在，每个渠道都在冒出来。'},
    {who:'CFO', en:'Hiring the VP\'s cousin isn\'t a strategy, it\'s [[v076|nepotism]].', cn:'招副总裁的表亲不叫策略，叫任人唯亲。'},
    {who:'Nina', en:'A natural [[v083|corollary]] of that policy is a much slower release cycle.', cn:'那项政策的一个必然推论，就是发版节奏大幅变慢。'},
    {who:'CFO', en:'Let\'s wait for the backlog to [[v001|abate]] before we sign off on new roles.', cn:'等积压的任务先缓和下来，再批新岗位吧。'},
    {who:'Boss', en:'And give the support team a real vote in roadmap decisions — [[v069|enfranchise]] them.', cn:'并且给支持团队在路线图决策里真正的投票权，把权利交还给他们。', idiom:['read the room','看场合气氛']}
  ]
},
{
  id:'s03', num:3, title:'没人宣布的协议', en:'The Unannounced Deal',
  tag:'职场 · 信息差', setting:'茶水间里，两位同事聊起一份谁都没正式通报的部门协议。',
  words:['v055','v029','v064','v052','v042','v054','v047'],
  lines:[
    {who:'Owen', en:'[[v055|Juxtapose]] the memo with the all-hands slide and you\'ll see the gap.', cn:'把备忘录和全员会幻灯片并置一比，落差就出来了。'},
    {who:'Priya', en:'I did an [[v029|exhaustive]] search of the shared drive — nothing was ever filed.', cn:'我把共享盘翻了个底朝天，压根没归档。', idiom:['be in the loop','知情、在圈内']},
    {who:'Owen', en:'The wording still sounds like a [[v064|colonial]] report from another era.', cn:'这措辞读起来还像上个时代的殖民报告。'},
    {who:'Priya', en:'Product has held [[v052|hegemony]] over the roadmap for two years.', cn:'产品部支配路线图已经两年了。'},
    {who:'Owen', en:'The CEO [[v042|allude]]d to a "rebalancing" without naming a single team.', cn:'CEO 暗指了一次「重新平衡」，却一个团队都没点名。', idiom:['beat around the bush','拐弯抹角']},
    {who:'Priya', en:'If you [[v054|interpolate]] the missing months, the headcount curve is actually flat.', cn:'把缺掉的几个月做插补推算，人数曲线其实是平的。'},
    {who:'Owen', en:'Don\'t [[v047|digress]] into office politics — stick to what was signed.', cn:'别跑题扯办公室政治，就盯着签了什么。', idiom:['cut to the chase','直奔主题']}
  ]
},
{
  id:'s04', num:4, title:'预算见底那一周', en:'The Budget Crunch',
  tag:'职场 · 危机', setting:'季度末，现金流告急，两位负责人在会议室里争该砍哪里。',
  words:['v056','v005','v013','v080','v058','v084','v082'],
  lines:[
    {who:'Ken', en:'The CFO\'s reply was [[v056|laconic]]: "Cut fifteen percent. Make it work."', cn:'CFO 的回复言简意赅：「砍 15%，自己想办法。」', idiom:['tighten our belts','勒紧裤腰带']},
    {who:'Ana', en:'A printed budget binder in 2026 is a bit of an [[v005|anachronism]].', cn:'2026 年还用纸质预算活页夹，多少有点时代错置。'},
    {who:'Ken', en:'The board won\'t [[v013|censure]] us for a delay, only for hiding it.', cn:'董事会不会因延期谴责我们，只会因隐瞒而谴责。'},
    {who:'Ana', en:'Whoever controls the budget effectively controls [[v080|suffrage]] on the steering committee.', cn:'谁攥着预算，实质上就攥着指导委员会的投票权。'},
    {who:'Ken', en:'Don\'t [[v058|predicate]] the whole forecast on one optimistic enterprise deal.', cn:'别把整份预测都建立在那一笔过于乐观的大单上。'},
    {who:'Ana', en:'You\'re setting up a false [[v084|dichotomy]] between cutting staff and going bankrupt.', cn:'你在「裁员」和「破产」之间硬造了一个虚假二分。', idiom:['the writing is on the wall','不祥之兆已经很明显']},
    {who:'Ken', en:'We need [[v082|empirical]] evidence, not another slide of assumptions.', cn:'我们需要实证数据，而不是又一页假设。'}
  ]
},
{
  id:'s05', num:5, title:'上线前最后三行代码', en:'Three Lines Before Launch',
  tag:'技术 · 排查', setting:'凌晨的产品发布会前夕，延迟指标突然飙升，工程师在排查日志。',
  words:['v049','v012','v003','v060','v100','v085','v034'],
  lines:[
    {who:'Mei', en:'Stop [[v049|equivocate]]ing — either the patch is in or it isn\'t.', cn:'别含糊其辞了，补丁到底上没上？'},
    {who:'Tom', en:'That [[v012|caustic]] comment in the log doesn\'t help us debug.', cn:'日志里那句尖刻的吐槽对排查没半点帮助。'},
    {who:'Mei', en:'I\'m [[v003|adamant]] we roll back before the morning traffic spike.', cn:'我坚决主张在早高峰流量来之前回滚。', idiom:['under the hood','在系统内部']},
    {who:'Tom', en:'Can you [[v060|refute]] the claim that the new cache caused the timeout?', cn:'你能驳倒「新缓存导致超时」这个判断吗？'},
    {who:'Mei', en:'A canary release will [[v100|validate]] the fix on two percent of users first.', cn:'先灰度放量，在 2% 用户上验证这个修复。'},
    {who:'Tom', en:'Treat the two failures as [[v085|discrete]] events, not one cascade.', cn:'把这两次故障当作彼此独立的事件，别看成连锁反应。'},
    {who:'Mei', en:'Dropping the background job will [[v034|mitigate]] the worst of the latency.', cn:'停掉那个后台任务，能把最糟的延迟压低。', idiom:['iron out the bugs','把故障磨平']}
  ]
},
{
  id:'s06', num:6, title:'实验室里的警报风暴', en:'The Alert Storm',
  tag:'科研 · 日常', setting:'博士生和导师复盘一次传感器误触发，顺带吐槽了无处不在的手机通知。',
  words:['v045','v036','v081','v030','v018','v068','v071'],
  lines:[
    {who:'Dr. Lin', en:'Let\'s [[v045|debunk]] the idea that the sensor itself is faulty.', cn:'先驳斥掉「传感器本身坏了」这个说法。'},
    {who:'Sam', en:'The [[v036|paradox]] is that more alerts make us slower to respond.', cn:'悖论就在这：警报越多，我们响应反而越慢。'},
    {who:'Dr. Lin', en:'That\'s [[v081|anecdotal]] evidence — one night isn\'t a dataset.', cn:'那只是个别见闻，一个晚上算不上数据集。'},
    {who:'Sam', en:'The baseline readings [[v030|fluctuate]] with room temperature.', cn:'基线读数会随室温起伏波动。'},
    {who:'Dr. Lin', en:'We got [[v018|complacent]] after three quiet weeks.', cn:'安静了三周，我们就自满松懈了。', idiom:['pull the plug','叫停、拔电源']},
    {who:'Sam', en:'Automating the triage would [[v068|emancipate]] us from the 2 a.m. pings.', cn:'把预警分级自动化，就能把我们从凌晨两点的提示里解放出来。', idiom:['beat around the bush','拐弯抹角']},
    {who:'Dr. Lin', en:'The old dashboard still exercises a [[v071|hegemonic]] grip on how we report results.', cn:'旧看板依旧以支配性的方式，左右着我们汇报结果的方式。'}
  ]
},
{
  id:'s07', num:7, title:'同行评审的拉锯', en:'The Peer Review',
  tag:'学术 · 论证', setting:'答辩室里，评审人逐条追问方法论，作者一句句拆开解释。',
  words:['v007','v050','v051','v075','v032','v046','v016'],
  lines:[
    {who:'Reviewer', en:'Please [[v007|articulate]] the sampling rule more clearly on page twelve.', cn:'请把第十二页的抽样规则表述得更清楚些。'},
    {who:'Author', en:'Let me [[v050|explicate]] the design: we randomized at the class level.', cn:'我详细解说一下设计：我们是在班级层面做随机分组。'},
    {who:'Reviewer', en:'Is that citation [[v051|germane]] to the causal claim, or just background?', cn:'那条引文跟因果论断切题吗，还是只是背景？', idiom:['hold water','站得住脚']},
    {who:'Author', en:'Peer review is meant to be a [[v075|meritocracy]], not a popularity contest.', cn:'同行评审本该是凭能力说话，不是比谁人缘好。'},
    {who:'Reviewer', en:'A three-point difference is statistically [[v032|inconsequential]] here.', cn:'在这里，三个百分点的差异在统计上无关紧要。'},
    {who:'Author', en:'I\'ll [[v046|delineate]] which findings are observational and which are causal.', cn:'我会明确勾勒出哪些是观察性发现、哪些是因果结论。'},
    {who:'Reviewer', en:'And no [[v016|clandestine]] changes to the protocol after data collection.', cn:'另外，数据采集之后不许私下改动方案。', idiom:['cut to the chase','直奔主题']}
  ]
},
{
  id:'s08', num:8, title:'一页幻灯片的历史课', en:'Reading Between the Lines',
  tag:'人文 · 思辨', setting:'研讨课上，教授带着学生拆解一段 19 世纪演讲里的权力话语。',
  words:['v015','v033','v022','v059','v065','v048','v035'],
  lines:[
    {who:'Prof', en:'Be [[v015|circumspect]] with that term — it carried a very different weight in 1890.', cn:'用这个词要谨慎，它在 1890 年的分量完全不同。'},
    {who:'Lin', en:'Once the railway arrived, a shift in power was [[v033|inevitable]].', cn:'铁路一通，权力格局的转移便不可避免。'},
    {who:'Maya', en:'The reform did little to [[v022|ameliorate]] conditions in the mills.', cn:'那场改革对改善纺织厂的条件几乎没起作用。', idiom:['in a nutshell','一言以蔽之']},
    {who:'Lin', en:'I\'m not [[v059|quibble]]ing over dates; I\'m questioning the framing.', cn:'我不是在日期上抠字眼，我质疑的是叙述框架。'},
    {who:'Prof', en:'The amendment effectively [[v065|disenfranchise]]d an entire generation.', cn:'那项修正案实际上剥夺了一整代人的投票权。', idiom:['set the record straight','把事实说清楚']},
    {who:'Maya', en:'Could you [[v048|elucidate]] how the archive supports that reading?', cn:'你能阐明档案是怎么支撑这种解读的吗？'},
    {who:'Prof', en:'The [[v035|nuance]] is that the law changed faster than the culture.', cn:'微妙之处在于：法律变得比文化快得多。'}
  ]
},
{
  id:'s09', num:9, title:'模拟议会的一下午', en:'A False Dichotomy',
  tag:'政策 · 辩论', setting:'学生模拟议会里，两位代表就农业补贴争得不可开交，议长频频敲槌。',
  words:['v078','v004','v099','v024','v089','v020','v027'],
  lines:[
    {who:'Speaker', en:'The rural caucus has been [[v078|recalcitrant]] on every compromise.', cn:'乡村派系在每一次妥协方案上都顽抗到底。'},
    {who:'Opponent', en:'I\'m [[v004|ambivalent]] about the bill — I like the goal, not the mechanism.', cn:'我对这份法案很纠结：目标赞成，机制不赞成。', idiom:['straw man','稻草人谬误']},
    {who:'Speaker', en:'The link between the subsidy and farm income is [[v099|tenuous]] at best.', cn:'补贴和农户收入之间的联系，说轻了也是牵强。'},
    {who:'Opponent', en:'Months of closed-door deals [[v024|culminate]]d in this single vote.', cn:'几个月的闭门交易，最终以这一场投票收场。'},
    {who:'Speaker', en:'The committee is too [[v089|homogeneous]] to represent the whole district.', cn:'委员会太同质了，代表不了全区。'},
    {who:'Opponent', en:'Don\'t be [[v020|cynical]] — some of these amendments are genuinely useful.', cn:'别这么愤世嫉俗，有几条修正案是真有用的。', idiom:['carry the day','在辩论中胜出']},
    {who:'Chair', en:'Public support for the package has [[v027|dwindle]]d since April.', cn:'自四月以来，公众对这套方案的支持逐渐减少。'}
  ]
},
{
  id:'s10', num:10, title:'博物馆的新展签', en:'Who Writes the Label',
  tag:'历史 · 权利', setting:'策展人与实习生站在展厅里，争论一面墙的文字该由谁来写。',
  words:['v061','v057','v063','v073','v096','v067','v097'],
  lines:[
    {who:'Intern', en:'That empty panel is an [[v061|anomaly]] in an otherwise chronological wall.', cn:'在一面按年代排布的展墙上，那块空板是个反常。'},
    {who:'Curator', en:'Don\'t [[v057|obfuscate]] the provenance with elegant but vague language.', cn:'别用漂亮却含糊的措辞把藏品来源故弄玄虚。', idiom:['set the record straight','把事实说清楚']},
    {who:'Intern', en:'A donor shouldn\'t [[v063|coerce]] the curatorial team into softening the label.', cn:'资助人不该胁迫策展团队把展签写得温和。'},
    {who:'Curator', en:'An [[v073|institution]] earns trust by naming what it once got wrong.', cn:'一个机构靠坦承自己曾错在哪里来赢得信任。'},
    {who:'Intern', en:'The new attribution is [[v096|robust]] — three independent archives confirm it.', cn:'新的归属判断很稳健，三份独立档案都能印证。'},
    {who:'Curator', en:'The old wall text reeks of [[v067|elitism]], as if only experts may speak.', cn:'旧展签一股精英主义，仿佛只有专家才配开口。', idiom:['a blind spot','盲区']},
    {who:'Intern', en:'Calling the date "circa 1840" is [[v097|speculative]]; we have a receipt from 1842.', cn:'写「约 1840 年」只是推测，我们手里有 1842 年的收据。'}
  ]
},
{
  id:'s11', num:11, title:'四个新教席', en:'Four New Chairs',
  tag:'校园 · 公平', setting:'系务会上，院长强调「唯才是举」，教授把四个新教席的人选摊在桌上。',
  words:['v074','v011','v031','v038','v028','v006'],
  lines:[
    {who:'Prof', en:'We can\'t keep [[v074|marginalize]]ing field scholars in every hiring round.', cn:'不能每一轮招聘都把田野学者边缘化。', idiom:['old boys\' club','小圈子、老关系网']},
    {who:'Dean', en:'Changing the criteria mid-search looks [[v011|capricious]], not rigorous.', cn:'招聘中途改标准，看着是反复无常，不是严谨。'},
    {who:'Prof', en:'The paperwork will [[v031|impede]] candidates who lack an internal sponsor.', cn:'这些手续会阻碍没有内部推荐人的候选人。'},
    {who:'Dean', en:'New committees have [[v038|proliferate]]d until nobody knows who decides.', cn:'新委员会大量涌现，最后谁说了算都没人清楚。'},
    {who:'Prof', en:'Adding one more layer of approval will only [[v028|exacerbate]] the delay.', cn:'再加一层审批，只会让拖延进一步加剧。', idiom:['level the playing field','创造公平起点']},
    {who:'Dean', en:'Faculty [[v006|apathy]] is what lets these habits survive.', cn:'正是教职员工的冷漠，才让这些积习留了下来。'}
  ]
},
{
  id:'s12', num:12, title:'流程迷宫', en:'Line Four',
  tag:'制度 · 黑色幽默', setting:'政务大厅窗口前，申请人被一张表格来回打发，对话越来越荒诞。',
  words:['v037','v043','v091','v062','v070','v017'],
  lines:[
    {who:'Clerk', en:'Signing before the review would [[v037|precipitate]] an automatic audit.', cn:'复核前就签字，会直接触发一次自动审计。', idiom:['jump through hoops','闯过层层关口']},
    {who:'Ji', en:'The instruction is [[v043|ambiguous]] because two offices wrote it separately.', cn:'这行说明模棱两可，因为是两个处室分开写的。'},
    {who:'Clerk', en:'We [[v091|iterate]] the form every quarter, but nobody ever deletes a field.', cn:'我们每季度都迭代这张表，但从来没人删过一栏。'},
    {who:'Ji', en:'This isn\'t a rule, it\'s [[v062|bureaucracy]] reproducing itself.', cn:'这哪是规定，分明是官僚体制在自我繁殖。', idiom:['red tape','官僚手续']},
    {who:'Clerk', en:'The stamped-folder habit is [[v070|entrenched]] even after we went paperless.', cn:'就算早无纸化了，盖文件夹章的习惯依然根深蒂固。'},
    {who:'Ji', en:'I wasn\'t [[v017|cognizant]] of the second window until I reached the third floor.', cn:'我到了三楼才知道还有二号窗口。'}
  ]
},
{
  id:'s13', num:13, title:'补贴案里的火药味', en:'Acrimony Over Subsidies',
  tag:'政策 · 辩论', setting:'模拟议会进入质询环节，农业补贴案把两位代表推向针锋相对。',
  words:['v002','v079','v021','v066','v077','v019'],
  lines:[
    {who:'Chair', en:'The debate has descended into [[v002|acrimony]], and we still haven\'t read the bill.', cn:'辩论已经变成激烈争吵，可法案正文我们都还没读。', idiom:['carry the day','在辩论中胜出']},
    {who:'Speaker', en:'The [[v079|subsidy]] was designed to help small farms, not to buy votes.', cn:'这笔补贴本意是帮小农场，不是用来买选票的。'},
    {who:'Opponent', en:'Cutting it now will [[v021|accentuate]] the gap between urban and rural districts.', cn:'现在砍掉它，只会凸显城乡之间的落差。'},
    {who:'Speaker', en:'An [[v066|egalitarian]] reform would cap payments instead of abolishing them.', cn:'平等主义的改法是给补贴设上限，而不是一刀切废除。', idiom:['straw man','稻草人谬误']},
    {who:'Opponent', en:'When three donors write the draft, it starts to look like a [[v077|plutocracy]].', cn:'当三笔捐赠方共同起草文本，它就有点像财阀统治了。'},
    {who:'Chair', en:'Please drop that [[v019|condescending]] tone — we\'re all elected here.', cn:'收起那种居高临下的语气，在座都是选出来的。'}
  ]
},
{
  id:'s14', num:14, title:'砍掉一半功能', en:'The Lean Version',
  tag:'创业 · 转型', setting:'复盘会白板上画着一张越来越长的功能清单，CEO 决定做减法。',
  words:['v093','v041','v009','v014','v088','v025'],
  lines:[
    {who:'CEO', en:'Let\'s be [[v093|pragmatic]]: keep the engine, change the business model.', cn:'务实一点：引擎留着，换商业模式。', idiom:['cut our losses','及时止损']},
    {who:'CTO', en:'I [[v041|admonish]] you not to promise another launch date before we measure.', cn:'我得提醒你，没测出数据前别再承诺上线日期。'},
    {who:'CEO', en:'The early bug looked [[v009|benign]] until it hit the billing path.', cn:'那个早期 bug 看着无害，直到它触碰了计费链路。'},
    {who:'CTO', en:'Showing a polished demo with fake data is pure [[v014|chicanery]].', cn:'拿假数据做个漂亮演示，纯粹是花招。'},
    {who:'CEO', en:'Don\'t [[v088|extrapolate]] from ten beta users to a million paid seats.', cn:'别拿十个内测用户硬外推到一百万付费席位。', idiom:['the bottom line','最关键的一点']},
    {who:'CTO', en:'Another six-month delay would be [[v025|deleterious]] to morale.', cn:'再拖半年，对士气实打实有害。'}
  ]
},
{
  id:'s15', num:15, title:'先拿真实付费用户说话', en:'No More Slide Decks',
  tag:'收尾 · 验证', setting:'融资前的内部评审，分析师把一份漂亮的预测摊开，逐条追问证据。',
  words:['v095','v044','v098','v087','v072','v023'],
  lines:[
    {who:'Founder', en:'Half the integrations are [[v095|redundant]] — customers never enabled them.', cn:'一半集成都是冗余的，客户压根没启用过。', idiom:['sign off on','批准、认可']},
    {who:'Analyst', en:'Can the interview notes [[v044|corroborate]] what the dashboard shows?', cn:'访谈记录能佐证看板上的数字吗？'},
    {who:'Founder', en:'Let\'s [[v098|synthesize]] the pilot data and the interviews into one brief.', cn:'把试点数据和访谈整合成一份简报吧。'},
    {who:'Analyst', en:'Without a clean schema, the dataset\'s [[v087|entropy]] only goes up.', cn:'没有干净的数据结构，数据集的无序度只会越来越高。'},
    {who:'Founder', en:'We also need to include [[v072|indigenous]] users in the pilot, not just urban campuses.', cn:'试点里还得纳入本土社群用户，不能只覆盖城市校园。'},
    {who:'Analyst', en:'A small qualitative round will [[v023|augment]] the numbers nicely.', cn:'补一小轮质性访谈，能很好地扩充量化数据。'}
  ]
}
];
