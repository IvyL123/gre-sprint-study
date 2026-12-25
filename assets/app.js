/* ============================================================
   GRE Sprint · 全流程本地学习引擎
   架构参考 52study.cloud 静态应用工作流：数据脚本分离 + hash 路由 + localStorage
   ============================================================ */
(function(){
'use strict';
const G = window.GRE;
const GC = window.GRE_CONFIG;
if(!G||!GC){ document.body.innerHTML='<p style="padding:40px">数据加载失败：请确认 assets/ 下的脚本文件完整。</p>'; return; }

/* ---------- state ---------- */
const KEY='gre.sprint.v1';
const INTERVALS=[0,1,3,7,15,30];
const DEFAULT={vocab:{},q:{},wrong:{},notes:{},exams:{},plan:{examDate:''},profile:{target:325,base:301,days:21,hours:4.5},daily:{},lastVisit:null};
let ST=load();
function load(){ try{ return Object.assign({},DEFAULT,JSON.parse(localStorage.getItem(KEY)||'{}')); }catch(e){ return Object.assign({},DEFAULT); } }
function save(){ try{ localStorage.setItem(KEY,JSON.stringify(ST)); }catch(e){} }
function todayISO(){ const d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function addDays(iso,n){ const d=new Date(iso+'T00:00:00'); d.setDate(d.getDate()+n); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function diffDays(a,b){ return Math.round((new Date(b+'T00:00:00')-new Date(a+'T00:00:00'))/86400000); }
function esc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); }
function $(s,root){ return (root||document).querySelector(s); }
function $$(s,root){ return Array.prototype.slice.call((root||document).querySelectorAll(s)); }
function bumpDaily(k){ const t=todayISO(); ST.daily[t]=ST.daily[t]||{vocab:0,q:0}; ST.daily[t][k]=(ST.daily[t][k]||0)+1; }
function toast(msg){ const el=$('#toast'); el.textContent=msg; el.classList.add('show'); clearTimeout(toast._t); toast._t=setTimeout(()=>el.classList.remove('show'),2200); }
function examDate(){ return (ST.plan&&ST.plan.examDate)||GC.addDays(todayISO(),21); }
function prof(){ return GC.compute(ST.profile||DEFAULT.profile); }
function vocabById(id){ return G.vocab.find(x=>x.id===id); }
function qById(id){ return G.questions.find(x=>x.id===id); }
function lessonById(id){ return G.lessons.find(x=>x.id===id); }
function dueVocab(){ return G.vocab.filter(v=>{ const r=ST.vocab[v.id]; return r && r.due<=todayISO() && r.box<5; }); }
function dueQuestions(){ return G.questions.filter(q=>{ const r=ST.q[q.id]; return r && r.due && r.due<=todayISO() && r.box<4; }); }
function wrongIds(){ return Object.keys(ST.wrong); }
function masteredVocab(){ return G.vocab.filter(v=>ST.vocab[v.id]&&ST.vocab[v.id].box>=3).length; }
function rightQuestions(){ return G.questions.filter(q=>ST.q[q.id]&&ST.q[q.id].status==='right').length; }
function overallPct(){ return Math.round((masteredVocab()/G.vocab.length*0.5 + rightQuestions()/G.questions.length*0.5)*100); }

/* ---------- UI transient state ---------- */
const UI={
  view:'dashboard',
  vocabMode:'due', vocabQueue:[], vocabIdx:0, vocabRevealed:false, vocabDone:0,
  drillFilter:{mode:'smart',section:'all',topic:'all',diff:'all'}, drillQueue:[], drillIdx:0, drillAnswered:false, drillSelected:null,
  exam:null, examResult:null, examTick:null,
  reviewQueue:[], reviewIdx:0, reviewAnswered:false, reviewSelected:null, reviewDone:0,
  wrongFilter:'all',
  lessonCat:'全部', lessonId:null,
  formulaGroup:'全部', formulaKey:'',
  cfg:null
};

/* ============================================================
   Chrome
   ============================================================ */
const VIEW_NAMES={dashboard:'学习总览',vocab:'间隔背单词',drill:'专题刷题',exams:'限时模拟考',review:'间隔复习',wrong:'错题本',lessons:'知识讲解',formulas:'公式速查',plan:'动态学习计划',config:'学习配置'};
function refreshChrome(){
  const p=prof(), left=diffDays(todayISO(),examDate());
  $('#countdownNum').textContent=left>=0?left:0;
  $('#countdownDate').textContent=left>=0?examDate():'考试日已过';
  $('#tpBar').style.width=overallPct()+'%';
  $('#tpVal').textContent=overallPct()+'%';
  const badges={vocabBadge:dueVocab().length,reviewBadge:dueVocab().length+dueQuestions().length,wrongBadge:wrongIds().length};
  Object.keys(badges).forEach(k=>{ const el=$('#'+k); el.textContent=badges[k]; el.hidden=!badges[k]; });
  $$('#mainNav a').forEach(a=>a.classList.toggle('active',a.dataset.view===UI.view));
  $('#crumbs').textContent=VIEW_NAMES[UI.view]||'学习总览';
  const bs=$('#brandSub'), lc=$('#levelChip');
  if(bs) bs.textContent='目标 '+p.target+' · '+p.level.id+' '+p.level.name;
  if(lc) lc.textContent=p.level.id;
}
function go(hash){ location.hash=hash; }
function route(){
  stopExamTick();
  const raw=(location.hash||'#/dashboard').replace(/^#\//,'');
  const parts=raw.split('?');
  UI.view=VIEW_NAMES[parts[0]]?parts[0]:'dashboard';
  const params={}; (parts[1]||'').split('&').filter(Boolean).forEach(p=>{ const kv=p.split('='); params[kv[0]]=decodeURIComponent(kv[1]||''); });
  if(UI.view==='vocab'){
    if(params.word){ const v=vocabById(params.word); if(v){ UI.vocabMode='all'; UI.vocabQueue=[v.id]; UI.vocabIdx=0; UI.vocabRevealed=false; UI.vocabDone=0; } }
    else if(UI.vocabQueue.length===1&&UI.vocabMode==='all'){ UI.vocabMode='due'; UI.vocabQueue=buildVocabQueue('due'); UI.vocabIdx=0; UI.vocabRevealed=false; UI.vocabDone=0; }
  }
  if(UI.view==='drill'&&params.q){ UI.drillQueue=[params.q]; UI.drillIdx=0; UI.drillAnswered=false; UI.drillSelected=null; }
  if(UI.view==='drill'&&!params.q&&UI.drillQueue.length===1){ UI.drillQueue=buildDrillQueue(); UI.drillIdx=0; UI.drillAnswered=false; UI.drillSelected=null; }
  if(UI.view==='lessons'&&params.id){ UI.lessonId=params.id; }
  render();
  window.scrollTo(0,0);
}
function render(){
  const f={dashboard:renderDashboard,vocab:renderVocab,drill:renderDrill,exams:renderExams,review:renderReview,wrong:renderWrong,lessons:renderLessons,formulas:renderFormulas,plan:renderPlan,config:renderConfig}[UI.view]||renderDashboard;
  $('#view').innerHTML=f();
  refreshChrome();
  bindView();
}

/* ============================================================
   Dashboard
   ============================================================ */
function renderDashboard(){
  const t=todayISO(), d=ST.daily[t]||{vocab:0,q:0};
  const left=diffDays(t,examDate());
  const todayVocab=dueVocab().length, p=prof();
  return `
  <div class="page-head"><h1 class="page-title">学习总览</h1><p class="page-sub">距 GRE 首考 <b>${left>=0?left:0}</b> 天（${examDate()}）· 当前档位 <b>${p.level.id} ${p.level.name}</b>（目标 ${p.target} / 基础 ${p.base} / 每日 ${p.hours}h）</p></div>
  <div class="grid grid-4" style="margin-bottom:16px">
    <div class="stat"><div class="stat-label">词汇已掌握</div><div class="stat-num">${masteredVocab()}<span style="font-size:14px;color:var(--faint)"> / ${G.vocab.length}</span></div><div class="stat-foot">到期待复习 ${todayVocab} 个</div></div>
    <div class="stat"><div class="stat-label">题目答对</div><div class="stat-num">${rightQuestions()}<span style="font-size:14px;color:var(--faint)"> / ${G.questions.length}</span></div><div class="stat-foot">到期重做 ${dueQuestions().length} 道</div></div>
    <div class="stat"><div class="stat-label">错题待清</div><div class="stat-num">${wrongIds().length}</div><div class="stat-foot">错题本按科目重做</div></div>
    <div class="stat"><div class="stat-label">今日已完成</div><div class="stat-num">${d.vocab+d.q}</div><div class="stat-foot">背词 ${d.vocab} · 做题 ${d.q} / 配额 ${p.vocabNew+p.qCount}</div></div>
  </div>
  <div class="grid grid-2" style="margin-bottom:16px">
    <div class="card"><div class="card-title-row"><h3>今日推荐路线</h3><span class="tag v">约 ${p.hours} 小时 · ${p.level.id}</span></div>
      <div class="plan-row"><div class="plan-date">① ${p.vocabM} min</div><div class="plan-body"><b><a href="#/vocab" style="color:var(--primary-text)">间隔背单词</a></b><span>先清到期复习，再学 <b>${p.vocabNew}</b> 个新词（按档位自动调节）</span></div></div>
      <div class="plan-row"><div class="plan-date">② ${p.mainM} min</div><div class="plan-body"><b><a href="#/drill" style="color:var(--primary-text)">专题刷题 · 智能推荐</a></b><span>今日 <b>${p.qCount}</b> 题，难度配比 基础 ${p.diffMix[0]}% / 中等 ${p.diffMix[1]}% / 拔高 ${p.diffMix[2]}%</span></div></div>
      <div class="plan-row"><div class="plan-date">③ ${p.reviewM} min</div><div class="plan-body"><b><a href="#/wrong" style="color:var(--primary-text)">错题本 / 间隔复习</a></b><span>清掉今日错题与到期词条；每 ${p.examEvery} 天安排一次限时模考</span></div></div>
      <div class="btn-row" style="margin-top:12px"><a class="btn btn-sm" href="#/config">调整目标分 / 周期 / 难度</a><a class="btn btn-sm" href="#/plan">查看逐日计划</a></div>
    </div>
    <div class="card"><div class="card-title-row"><h3>全库完成度</h3><span class="tag q">${overallPct()}%</span></div>
      <div class="progress-bar" style="margin-bottom:14px"><div class="progress-fill" style="width:${overallPct()}%"></div></div>
      <p style="font-size:13px;color:var(--muted);margin:0 0 12px">词汇按 SM-2 间隔重复推进，题目按「答对升档、答错回炉」管理。所有记录保存在本机浏览器，换设备不会同步，可在「动态学习计划」页导出备份。</p>
      <div class="btn-row"><a class="btn btn-primary btn-sm" href="#/vocab">开始背单词</a><a class="btn btn-sm" href="#/exams">进入模拟考</a><a class="btn btn-sm" href="#/lessons">看知识讲解</a></div>
    </div>
  </div>
  <div class="grid grid-3">
    <div class="card"><h3>内容规模</h3><p style="font-size:13px;color:var(--muted);margin:0">词汇 <b>${G.vocab.length}</b> 词 / ${G.vocabLists.length} 个 List<br>题目 <b>${G.questions.length}</b> 道（填空 ${G.questions.filter(q=>q.type!=='reading'&&q.section==='verbal').length} · 阅读 ${G.questions.filter(q=>q.type==='reading').length} · 数学 ${G.questions.filter(q=>q.section==='quant').length}）<br>讲解 <b>${G.lessons.length}</b> 节 + 公式速查 ${G.formulas.length} 组</p></div>
    <div class="card"><h3>最近模拟考</h3>${lastExamHTML()}</div>
    <div class="card"><h3>使用提示</h3><p style="font-size:13px;color:var(--muted);margin:0">快捷键：<b>Ctrl+K</b> 全局搜索；背单词卡片支持 <b>空格</b> 翻面、<b>1/2/3</b> 评分。目标分或周期变了，去「学习配置」重新生成档位即可。</p></div>
  </div>`;
}
function lastExamHTML(){
  const ks=Object.keys(ST.exams).sort((a,b)=>ST.exams[b].ts-ST.exams[a].ts);
  if(!ks.length) return '<p style="font-size:13px;color:var(--muted);margin:0">还没有模拟考记录。建议第 1 周先做一次摸底，看清 V / Q 分项差距。</p>';
  const e=ST.exams[ks[0]];
  return `<p style="font-size:13px;margin:0 0 6px"><b>${esc(e.title)}</b> · ${esc(e.date)}</p><div class="stat-num">${e.score}<span style="font-size:14px;color:var(--faint)"> / ${e.total}</span></div><div class="stat-foot">正确率 ${Math.round(e.score/e.total*100)}% · <a href="#/exams" style="color:var(--primary-text)">再考一次</a></div>`;
}

/* ============================================================
   Vocab · SM-2 间隔背单词
   ============================================================ */
function buildVocabQueue(mode){
  const t=todayISO();
  let ids=[];
  const quota=prof().vocabNew;
  if(mode==='due'){
    ids=dueVocab().map(v=>v.id);
    const news=G.vocab.filter(v=>!ST.vocab[v.id]).map(v=>v.id);
    ids=ids.concat(news.slice(0,Math.max(0,quota-ids.length)));
  }else if(mode==='new'){
    ids=G.vocab.filter(v=>!ST.vocab[v.id]).map(v=>v.id).slice(0,quota);
  }else if(/^\d+$/.test(mode)){
    const list=Number(mode);
    const all=G.vocab.filter(v=>v.list===list);
    const due=all.filter(v=>ST.vocab[v.id]&&ST.vocab[v.id].due<=t).map(v=>v.id);
    const fresh=all.filter(v=>!ST.vocab[v.id]).map(v=>v.id);
    const rest=all.filter(v=>ST.vocab[v.id]&&ST.vocab[v.id].due>t).map(v=>v.id);
    ids=due.concat(fresh,rest);
  }else{
    ids=G.vocab.map(v=>v.id);
  }
  return ids;
}
function renderVocab(){
  const queue=UI.vocabQueue;
  if(!queue.length || UI.vocabIdx>=queue.length){
    return `<div class="page-head"><h1 class="page-title">间隔背单词</h1></div>${vocabChips()}
    <div class="card empty"><strong>本轮已完成</strong><p>本轮处理了 ${UI.vocabDone} 个词。可切换 List 或进入「间隔复习」继续。</p><div class="btn-row" style="justify-content:center"><button class="btn btn-primary" data-act="vocab-restart">再来一轮</button><a class="btn" href="#/drill">去刷题</a></div></div>`;
  }
  const v=vocabById(queue[UI.vocabIdx]);
  const rec=ST.vocab[v.id];
  const lst=G.vocabLists.find(l=>l.id===v.list);
  const pct=Math.round(UI.vocabIdx/Math.max(1,queue.length)*100);
  return `<div class="page-head"><h1 class="page-title">间隔背单词</h1><p class="page-sub">SM-2 间隔重复：忘记当天重现，模糊次日巩固，记住逐级拉长（1 / 3 / 7 / 15 / 30 天）</p></div>
  ${vocabChips()}
  <div class="vocab-stage">
    <div class="progress-bar" style="margin-bottom:12px"><div class="progress-fill" style="width:${pct}%"></div></div>
    <div class="vocab-card">
      <div class="vocab-top"><span>${esc(lst?lst.name:'List '+v.list)} · 第 ${UI.vocabIdx+1} / ${queue.length} 词 · ${rec?'已练 '+rec.reps+' 次':'新词'}</span><button class="btn btn-sm" id="speakBtn">朗读</button></div>
      <div class="word">${esc(v.word)}</div>
      <div class="phonetic">${esc(v.phonetic)} <span style="margin-left:8px">${esc(v.pos)}</span></div>
      <div class="vocab-back" id="vocabBack" ${UI.vocabRevealed?'':'hidden'}>
        <div class="def"><small>${esc(v.pos)}</small>${esc(v.def)}</div>
        <div class="kv"><b>同义</b>${v.syn.map(esc).join(' · ')}</div>
        <div class="kv"><b>反义</b>${v.ant.map(esc).join(' · ')}</div>
        <div class="example">${esc(v.sentence)}<span class="cn">${esc(v.cn)}</span></div>
        <div class="kv" style="margin-top:12px"><b>助记</b>${esc(v.tip)}</div>
      </div>
      <div class="vocab-actions" id="vocabActions">
        ${UI.vocabRevealed?`<button class="btn" data-grade="1">1 · 忘记</button><button class="btn" data-grade="2">2 · 模糊</button><button class="btn btn-primary" data-grade="3">3 · 记住</button>`:`<button class="btn btn-primary" id="revealBtn">显示释义（空格）</button>`}
      </div>
    </div>
    <div class="kbd-hint">空格翻面 · 1 忘记 · 2 模糊 · 3 记住 · Ctrl+K 搜索</div>
  </div>`;
}
function vocabChips(){
  const items=[{id:'due',name:'到期 + '+prof().vocabNew+' 新词'},{id:'new',name:'仅 '+prof().vocabNew+' 新词'}].concat(G.vocabLists.map(l=>({id:String(l.id),name:'List '+l.id})),[{id:'all',name:'全部 '+G.vocab.length+' 词'}]);
  return '<div class="chips">'+items.map(i=>`<button class="chip ${UI.vocabMode===i.id?'active':''}" data-vocab-mode="${i.id}">${esc(i.name)}</button>`).join('')+'</div>';
}
function setVocabMode(mode){
  UI.vocabMode=mode; UI.vocabQueue=buildVocabQueue(mode); UI.vocabIdx=0; UI.vocabRevealed=false; UI.vocabDone=0; render();
}
function gradeVocab(id,grade,skipRender){
  const t=todayISO();
  const r=ST.vocab[id]||{box:0,due:t,reps:0,lapses:0};
  if(grade===1){ r.box=0; r.due=t; r.lapses++; }
  else if(grade===2){ r.box=Math.max(0,r.box); r.due=addDays(t,r.box===0?0:1); }
  else { r.box=Math.min(5,r.box+1); r.due=addDays(t,INTERVALS[r.box]); }
  r.reps++; ST.vocab[id]=r;
  bumpDaily('vocab'); save();
  UI.vocabIdx++; UI.vocabDone++; UI.vocabRevealed=false;
  if(!skipRender) render();
}
function speakCurrent(){
  const v=vocabById(UI.vocabQueue[UI.vocabIdx]); if(!v) return;
  try{ if(!window.speechSynthesis){ toast('当前浏览器不支持朗读'); return; }
    speechSynthesis.cancel();
    const u=new SpeechSynthesisUtterance(v.word); u.lang='en-US'; u.rate=.9; speechSynthesis.speak(u);
  }catch(e){ toast('朗读不可用'); }
}

/* ============================================================
   Question card (shared by drill / review / exam review)
   ============================================================ */
function questionCard(q,opts){
  opts=opts||{};
  const letters=['A','B','C','D','E'];
  const sel=opts.selected, answered=!!opts.answered;
  const correct=answered?sel===q.answer:false;
  return `<div class="q-card" ${opts.id?'id="'+opts.id+'"':''}>
    <div style="display:flex;gap:6px;align-items:center;margin-bottom:10px;flex-wrap:wrap">
      <span class="tag ${q.section==='verbal'?'v':'q'}">${q.section==='verbal'?'Verbal':'Quant'}</span>
      <span class="tag">${esc(q.topic)}</span>
      <span class="tag d${q.diff}">难度 ${q.diff}</span>
      ${opts.badge?`<span class="tag">${esc(opts.badge)}</span>`:''}
    </div>
    ${q.passage?`<div class="passage">${esc(q.passage)}</div>`:''}
    <div class="stem">${esc(q.stem)}</div>
    <div class="options">${q.options.map((o,i)=>{
      let cls='opt';
      if(answered){ if(i===q.answer) cls+=' correct'; else if(i===sel) cls+=' wrong'; }
      else if(sel===i) cls+=' selected';
      return `<button class="${cls}" data-opt="${i}" ${answered?'disabled':''}><span class="letter">${letters[i]}</span><span>${esc(o)}</span></button>`;
    }).join('')}</div>
    ${answered?`<div class="solution ${correct?'':'bad'}"><h4>${correct?'回答正确':'回答错误'} · 正确答案 ${letters[q.answer]}</h4>${q.solution}<div class="trap"><b>易错陷阱：</b>${esc(q.trap)}</div></div>`:''}
  </div>`;
}
function recordAnswer(q,sel){
  const t=todayISO();
  const ok=sel===q.answer;
  const r=ST.q[q.id]||{status:'none',tries:0,box:0,due:t};
  r.tries++; r.status=ok?'right':'wrong'; r.last=t;
  r.box=ok?Math.min(4,r.box+1):0;
  r.due=addDays(t,ok?INTERVALS[r.box]:1);
  ST.q[q.id]=r;
  if(!ok){ const w=ST.wrong[q.id]||{count:0}; w.count++; w.last=t; ST.wrong[q.id]=w; }
  else { delete ST.wrong[q.id]; }
  bumpDaily('q'); save();
  return ok;
}

/* ============================================================
   Drill
   ============================================================ */
function drillTopics(){
  const s=UI.drillFilter.section;
  const set={}; G.questions.forEach(q=>{ if(s==='all'||q.section===s) set[q.topic]=1; });
  return Object.keys(set);
}
function buildDrillQueue(){
  const f=UI.drillFilter,p=prof();
  if(f.mode==='smart'){
    return GC.sortQuestions(G.questions,p,f.section,f.topic).map(q=>q.id).slice(0,p.qCount);
  }
  return G.questions.filter(q=>(f.section==='all'||q.section===f.section)&&(f.topic==='all'||q.topic===f.topic)&&(f.diff==='all'||String(q.diff)===String(f.diff))).map(q=>q.id);
}
function renderDrill(){
  const topics=drillTopics(),p=prof();
  if(UI.drillFilter.topic!=='all'&&topics.indexOf(UI.drillFilter.topic)<0) UI.drillFilter.topic='all';
  if(!UI.drillQueue.length) UI.drillQueue=buildDrillQueue();
  const q=qById(UI.drillQueue[UI.drillIdx]);
  if(!q) return `<div class="page-head"><h1 class="page-title">专题刷题</h1></div>${drillFilterHTML()}<div class="card empty"><strong>该筛选下暂无题目</strong><p>换个科目、知识点或难度试试。</p></div>`;
  const smart=UI.drillFilter.mode==='smart';
  return `<div class="page-head"><h1 class="page-title">专题刷题</h1><p class="page-sub">${smart?`按 <b>${p.level.id} ${p.level.name}</b> 自动组卷：今日 ${p.qCount} 题，难度配比 ${p.diffMix[0]}% / ${p.diffMix[1]}% / ${p.diffMix[2]}%`:'按自选条件逐题练习'} · 即时出解析与易错陷阱</p></div>
  ${drillFilterHTML()}
  <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;font-size:13px;color:var(--muted)">
    <span>第 <b>${UI.drillIdx+1}</b> / ${UI.drillQueue.length} 题</span>
    <div class="btn-row"><button class="btn btn-sm" data-drill-nav="-1" ${UI.drillIdx<=0?'disabled':''}>上一题</button><button class="btn btn-sm" data-drill-nav="1" ${UI.drillIdx>=UI.drillQueue.length-1?'disabled':''}>下一题</button>${UI.drillIdx>=UI.drillQueue.length-1?'<button class="btn btn-sm btn-primary" id="drillRestart">再来一轮</button>':''}</div>
  </div>
  ${questionCard(q,{selected:UI.drillSelected,answered:UI.drillAnswered})}
  ${UI.drillAnswered?`<div class="btn-row" style="justify-content:flex-end;margin-top:14px"><button class="btn btn-primary" data-drill-nav="1">${UI.drillIdx>=UI.drillQueue.length-1?'完成本轮':'下一题 →'}</button></div>`:''}`;
}
function drillFilterHTML(){
  const f=UI.drillFilter;
  const sec=[['all','全部'],['verbal','Verbal（填空+阅读）'],['quant','Quant（数学）']];
  const diff=[['all','全部难度'],['1','基础'],['2','中等'],['3','拔高']];
  return `<div class="chips"><button class="chip ${f.mode==='smart'?'active':''}" data-dfilter="mode" data-val="smart">⚙ 智能推荐（按我的档位）</button><button class="chip ${f.mode==='all'?'active':''}" data-dfilter="mode" data-val="all">全题库自由筛选</button></div>
  <div class="chips">${sec.map(x=>`<button class="chip ${f.section===x[0]?'active':''}" data-dfilter="section" data-val="${x[0]}">${x[1]}</button>`).join('')}</div>
  ${f.mode==='smart'?'':`<div class="chips">${diff.map(x=>`<button class="chip ${f.diff===x[0]?'active':''}" data-dfilter="diff" data-val="${x[0]}">${x[1]}</button>`).join('')}</div>`}
  <div class="chips"><button class="chip ${f.topic==='all'?'active':''}" data-dfilter="topic" data-val="all">全部知识点</button>${drillTopics().map(t=>`<button class="chip ${f.topic===t?'active':''}" data-dfilter="topic" data-val="${esc(t)}">${esc(t)}</button>`).join('')}</div>`;
}
function setDrillFilter(k,v){
  UI.drillFilter[k]=v;
  if(k==='mode'){ UI.drillFilter.diff='all'; UI.drillFilter.topic='all'; }
  else if(k!=='topic') UI.drillFilter.topic='all';
  UI.drillQueue=buildDrillQueue(); UI.drillIdx=0; UI.drillAnswered=false; UI.drillSelected=null; render();
}

/* ============================================================
   Exams
   ============================================================ */
const EXAM_PRESETS=[
  {id:'v15',title:'Verbal 快速卷',desc:'15 题（填空 + 阅读）· 25 分钟',section:'verbal',count:15,minutes:25},
  {id:'q15',title:'Quant 快速卷',desc:'15 题（数与代数 / 几何 / 数据）· 25 分钟',section:'quant',count:15,minutes:25},
  {id:'mix20',title:'混合全真体验',desc:'20 题（V10 + Q10）· 35 分钟',section:'all',count:20,minutes:35}
];
function pickExamQuestions(preset){
  const pool=preset.section==='all'?G.questions:G.questions.filter(q=>q.section===preset.section);
  const v=pool.filter(q=>q.section==='verbal'), q=pool.filter(q=>q.section==='quant');
  const sample=(arr,n)=>arr.slice().sort(()=>Math.random()-.5).slice(0,n);
  if(preset.section==='all') return sample(v,10).concat(sample(q,10));
  return sample(pool,preset.count);
}
function renderExams(){
  if(UI.examResult) return renderExamResult();
  if(!UI.exam) return `<div class="page-head"><h1 class="page-title">限时模拟考</h1><p class="page-sub">按考场节奏限时作答，交卷后出成绩并逐题复盘。考完当场可见非正式分，正式成绩 8–10 天后出。</p></div>
  <div class="grid grid-3">${EXAM_PRESETS.map(p=>`<div class="card"><h3>${esc(p.title)}</h3><p style="font-size:13px;color:var(--muted);min-height:42px">${esc(p.desc)}</p><button class="btn btn-primary" data-start-exam="${p.id}">开始考试</button></div>`).join('')}</div>
  <div class="card" style="margin-top:16px"><h3>历史成绩</h3>${examHistoryHTML()}</div>`;
  const e=UI.exam, q=qById(e.qids[e.idx]);
  const letters=['A','B','C','D','E'];
  return `<div class="page-head"><h1 class="page-title">${esc(e.title)}</h1><p class="page-sub">限时进行中 · 交卷后统一显示答案与解析</p></div>
  <div class="exam-bar">
    <div class="exam-timer" id="examTimer">${fmtTime(e.seconds)}</div>
    <div class="exam-dots">${e.qids.map((id,i)=>`<button class="exam-dot ${e.answers[id]!=null?'done':''} ${i===e.idx?'current':''}" data-exam-jump="${i}">${i+1}</button>`).join('')}</div>
    <button class="btn btn-primary btn-sm" id="submitExamBtn">交卷</button>
  </div>
  <div style="display:flex;gap:6px;margin-bottom:10px;flex-wrap:wrap"><span class="tag ${q.section==='verbal'?'v':'q'}">${q.section==='verbal'?'Verbal':'Quant'}</span><span class="tag">${esc(q.topic)}</span><span class="tag">第 ${e.idx+1} / ${e.qids.length} 题</span></div>
  ${q.passage?`<div class="passage">${esc(q.passage)}</div>`:''}
  <div class="q-card"><div class="stem">${esc(q.stem)}</div>
    <div class="options">${q.options.map((o,i)=>`<button class="opt ${e.answers[q.id]===i?'selected':''}" data-exam-opt="${i}"><span class="letter">${letters[i]}</span><span>${esc(o)}</span></button>`).join('')}</div>
  </div>
  <div class="btn-row" style="justify-content:space-between;margin-top:14px">
    <button class="btn btn-sm" data-exam-nav="-1" ${e.idx<=0?'disabled':''}>← 上一题</button>
    <button class="btn btn-sm" data-exam-nav="1" ${e.idx>=e.qids.length-1?'disabled':''}>下一题 →</button>
  </div>`;
}
function fmtTime(s){ return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0'); }
function stopExamTick(){ if(UI.examTick){ clearInterval(UI.examTick); UI.examTick=null; } }
function startExamTick(){ stopExamTick(); UI.examTick=setInterval(()=>{
  if(!UI.exam) return stopExamTick();
  UI.exam.seconds--;
  const el=$('#examTimer'); if(el) el.textContent=fmtTime(Math.max(0,UI.exam.seconds));
  if(UI.exam.seconds<=0){ stopExamTick(); toast('时间到，已自动交卷'); submitExam(); }
},1000); }
function startExam(id){
  const p=EXAM_PRESETS.find(x=>x.id===id); if(!p) return;
  UI.examResult=null;
  UI.exam={id:p.id,title:p.title,qids:pickExamQuestions(p).map(q=>q.id),answers:{},idx:0,seconds:p.minutes*60};
  render(); startExamTick();
}
function submitExam(){
  if(!UI.exam) return;
  stopExamTick();
  const e=UI.exam;
  let score=0; const t=todayISO();
  e.qids.forEach(id=>{
    const q=qById(id); if(!q) return;
    const ok=e.answers[id]===q.answer;
    if(ok) score++; else { const w=ST.wrong[id]||{count:0}; w.count++; w.last=t; ST.wrong[id]=w; }
    const r=ST.q[id]||{status:'none',tries:0,box:0,due:t};
    r.tries++; r.status=ok?'right':'wrong'; r.last=t;
    r.box=ok?Math.min(4,r.box+1):0;
    r.due=addDays(t,ok?INTERVALS[r.box]:1);
    ST.q[id]=r;
    bumpDaily('q');
  });
  const rec={title:e.title,score:score,total:e.qids.length,date:t,ts:Date.now(),answers:e.answers,qids:e.qids};
  ST.exams[e.id+'_'+Date.now()]=rec; save();
  UI.examResult=rec; UI.exam=null; render(); toast('已交卷，成绩与解析已生成');
}
function examHistoryHTML(){
  const ks=Object.keys(ST.exams).sort((a,b)=>ST.exams[b].ts-ST.exams[a].ts).slice(0,5);
  if(!ks.length) return '<p style="font-size:13px;color:var(--muted);margin:0">暂无记录。</p>';
  return ks.map(k=>{ const e=ST.exams[k]; return `<div class="plan-row"><div class="plan-date">${esc(e.date)}</div><div class="plan-body"><b>${esc(e.title)} · ${e.score}/${e.total}</b><span>正确率 ${Math.round(e.score/e.total*100)}%</span></div></div>`; }).join('');
}
function renderExamResult(){
  const r=UI.examResult, letters=['A','B','C','D','E'];
  return `<div class="page-head"><h1 class="page-title">成绩与逐题复盘</h1><p class="page-sub">${esc(r.title)} · ${esc(r.date)}</p></div>
  <div class="grid grid-3" style="margin-bottom:16px">
    <div class="stat"><div class="stat-label">得分</div><div class="stat-num">${r.score}<span style="font-size:14px;color:var(--faint)"> / ${r.total}</span></div></div>
    <div class="stat"><div class="stat-label">正确率</div><div class="stat-num">${Math.round(r.score/r.total*100)}%</div></div>
    <div class="stat"><div class="stat-label">错题处理</div><div class="stat-num" style="font-size:18px;padding-top:8px">已自动加入错题本</div></div>
  </div>
  <div class="btn-row" style="margin-bottom:16px"><button class="btn btn-primary" id="backToExams">返回模拟考</button><a class="btn" href="#/wrong">去错题本</a></div>
  <div style="display:grid;gap:14px">${r.qids.map((id,i)=>{ const q=qById(id); const sel=r.answers[id]; const ok=sel===q.answer;
    return `<div><div style="font-size:12px;color:var(--muted);margin-bottom:5px">第 ${i+1} 题 · 你的答案：${sel==null?'未作答':letters[sel]} · 正确答案：${letters[q.answer]}</div>
    ${questionCard(q,{selected:sel,answered:true})}</div>`; }).join('')}</div>`;
}

/* ============================================================
   Review · 到期单词 + 到期题目
   ============================================================ */
function buildReviewQueue(){
  return dueVocab().map(v=>({kind:'vocab',id:v.id})).concat(dueQuestions().map(q=>({kind:'q',id:q.id})));
}
function renderReview(){
  if(!UI.reviewQueue.length) UI.reviewQueue=buildReviewQueue();
  const it=UI.reviewQueue[UI.reviewIdx];
  if(!it || UI.reviewIdx>=UI.reviewQueue.length) return `<div class="page-head"><h1 class="page-title">间隔复习</h1></div>
    <div class="card empty"><strong>当前没有到期内容</strong><p>本轮处理 ${UI.reviewDone} 项。到期词和到期题会自动出现在这里。</p><div class="btn-row" style="justify-content:center"><button class="btn btn-primary" id="reviewReload">重新检查</button><a class="btn" href="#/vocab">去背新词</a></div></div>`;
  if(it.kind==='vocab'){
    const v=vocabById(it.id); const rec=ST.vocab[v.id];
    return `<div class="page-head"><h1 class="page-title">间隔复习</h1><p class="page-sub">第 ${UI.reviewIdx+1} / ${UI.reviewQueue.length} 项 · ${esc(v.word)}</p></div>
    <div class="vocab-stage"><div class="vocab-card">
      <div class="vocab-top"><span>词汇复习 · 已练 ${rec?rec.reps:0} 次 · 当前档位 ${rec?rec.box:0}</span><button class="btn btn-sm" id="speakBtn">朗读</button></div>
      <div class="word">${esc(v.word)}</div><div class="phonetic">${esc(v.phonetic)}</div>
      <div class="vocab-back" id="vocabBack" ${UI.vocabRevealed?'':'hidden'}>
        <div class="def"><small>${esc(v.pos)}</small>${esc(v.def)}</div>
        <div class="kv"><b>同义</b>${v.syn.map(esc).join(' · ')}</div><div class="kv"><b>反义</b>${v.ant.map(esc).join(' · ')}</div>
        <div class="example">${esc(v.sentence)}<span class="cn">${esc(v.cn)}</span></div>
        <div class="kv" style="margin-top:12px"><b>助记</b>${esc(v.tip)}</div>
      </div>
      <div class="vocab-actions">${UI.vocabRevealed?`<button class="btn" data-review-grade="1">1 · 忘记</button><button class="btn" data-review-grade="2">2 · 模糊</button><button class="btn btn-primary" data-review-grade="3">3 · 记住</button>`:`<button class="btn btn-primary" id="revealBtn">显示释义（空格）</button>`}</div>
    </div></div>`;
  }
  const q=qById(it.id);
  return `<div class="page-head"><h1 class="page-title">间隔复习</h1><p class="page-sub">第 ${UI.reviewIdx+1} / ${UI.reviewQueue.length} 项 · 题目重做</p></div>
  ${questionCard(q,{selected:UI.reviewSelected,answered:UI.reviewAnswered,badge:'间隔重做'})}
  ${UI.reviewAnswered?`<div class="btn-row" style="justify-content:flex-end;margin-top:14px"><button class="btn btn-primary" id="reviewNext">下一项 →</button></div>`:''}`;
}

/* ============================================================
   Wrong book
   ============================================================ */
function renderWrong(){
  const ids=wrongIds().filter(id=>{ const q=qById(id); return q && (UI.wrongFilter==='all'||q.section===UI.wrongFilter); });
  return `<div class="page-head"><h1 class="page-title">错题本</h1><p class="page-sub">答错自动收录，重做答对后自动移出 · 共 ${wrongIds().length} 道</p></div>
  <div class="chips">${[['all','全部'],['verbal','Verbal'],['quant','Quant']].map(x=>`<button class="chip ${UI.wrongFilter===x[0]?'active':''}" data-wrong-filter="${x[0]}">${x[1]}</button>`).join('')}</div>
  ${!ids.length?`<div class="card empty"><strong>这里已经清空了</strong><p>继续保持，或去专题刷题检验新题。</p><a class="btn btn-primary" href="#/drill">去刷题</a></div>`:
  `<div style="display:grid;gap:10px">${ids.map(id=>{ const q=qById(id), w=ST.wrong[id]; return `<div class="card" style="padding:14px 16px">
    <div style="display:flex;gap:6px;margin-bottom:6px;flex-wrap:wrap"><span class="tag ${q.section==='verbal'?'v':'q'}">${q.section==='verbal'?'Verbal':'Quant'}</span><span class="tag">${esc(q.topic)}</span><span class="tag d3">错 ${w.count} 次</span><span class="tag">${esc(w.last)}</span></div>
    <div style="font-size:14px;font-weight:600;margin-bottom:10px">${esc(q.stem.length>130?q.stem.slice(0,130)+'…':q.stem)}</div>
    <div class="btn-row"><a class="btn btn-primary btn-sm" href="#/drill?q=${id}">重做这题</a><button class="btn btn-sm" data-wrong-remove="${id}">移出错题本</button></div>
  </div>`; }).join('')}</div>`}`;
}

/* ============================================================
   Lessons
   ============================================================ */
function renderLessons(){
  const cats=['全部','填空','阅读','数学','写作','备考'];
  const list=G.lessons.filter(l=>UI.lessonCat==='全部'||l.cat===UI.lessonCat);
  const cur=UI.lessonId?lessonById(UI.lessonId):null;
  return `<div class="page-head"><h1 class="page-title">知识讲解</h1><p class="page-sub">14 节方法卡：路标词、双空联动、阅读结构、数学公式与考场策略</p></div>
  <div class="chips">${cats.map(c=>`<button class="chip ${UI.lessonCat===c?'active':''}" data-lesson-cat="${c}">${c}</button>`).join('')}</div>
  ${cur?`<div class="btn-row" style="margin-bottom:12px"><button class="btn btn-sm" id="lessonBack">← 返回目录</button><button class="btn btn-sm" id="lessonDone">${ST.notes[cur.id]?'取消已读':'标记已读'}</button></div>
  <article class="article"><h2>${esc(cur.title)}</h2><p class="page-sub">${esc(cur.cat)} · ${esc(cur.sub)}</p>${cur.html}</article>`:
  `<div class="lesson-list">${list.map(l=>`<div class="lesson-row" data-open-lesson="${l.id}"><span class="lnum">${esc(l.id.toUpperCase())}</span><div><div class="ltitle">${esc(l.title)}</div><div class="lsub">${esc(l.cat)} · ${esc(l.sub)}</div></div>${ST.notes[l.id]?'<span class="lcheck">已读</span>':''}</div>`).join('')}</div>`}`;
}

/* ============================================================
   Formulas
   ============================================================ */
function renderFormulas(){
  const groups=['全部'].concat(Array.from(new Set(G.formulas.map(f=>f.group))));
  const key=UI.formulaKey.trim().toLowerCase();
  const list=G.formulas.filter(f=>(UI.formulaGroup==='全部'||f.group===UI.formulaGroup)&&(!key||(f.name+f.body+f.group).toLowerCase().indexOf(key)>=0));
  return `<div class="page-head"><h1 class="page-title">公式速查</h1><p class="page-sub">短版 GRE 数学高频公式，考前 5 分钟过一遍</p></div>
  <div class="chips">${groups.map(g=>`<button class="chip ${UI.formulaGroup===g?'active':''}" data-formula-group="${esc(g)}">${esc(g)}</button>`).join('')}</div>
  <div style="margin-bottom:16px"><input id="formulaSearch" type="search" class="btn" style="width:100%;max-width:360px;justify-content:flex-start;text-align:left" placeholder="筛选公式关键词，如 概率 / 百分比…" value="${esc(UI.formulaKey)}"></div>
  ${list.length?`<div class="grid grid-2">${list.map(f=>`<div class="formula-card"><div class="fname">${esc(f.name)} <span class="tag" style="float:right;margin:0">${esc(f.group)}</span></div><div class="fbody">${esc(f.body)}</div></div>`).join('')}</div>`:'<div class="card empty">未找到匹配公式</div>'}`;
}

/* ============================================================
   Plan & data
   ============================================================ */
function cfgDraft(){ return UI.cfg||ST.profile||DEFAULT.profile; }

function renderPlan(){
  const p=prof(), t=todayISO(), ed=examDate();
  const plan=GC.generatePlan(ST.profile,t,ed);
  return `<div class="page-head"><h1 class="page-title">动态学习计划与本机数据</h1><p class="page-sub">按「${p.level.id} ${p.level.name}」与考试日 ${ed} 自动生成 · 改目标分或周期后计划会重新排布</p></div>
  <div class="grid grid-2" style="margin-bottom:16px">
    <div class="card"><h3>自定义考试日（影响倒计时与计划长度）</h3><div class="btn-row"><input id="examDateInput" type="date" class="btn" value="${esc(ed)}"><button class="btn btn-primary" id="saveExamDate">保存</button></div><p style="font-size:12px;color:var(--muted);margin:10px 0 0">距考试 <b>${Math.max(0,diffDays(t,ed))}</b> 天 · 每日约 <b>${p.hours}</b> 小时 · 新词 <b>${p.vocabNew}</b> / 题 <b>${p.qCount}</b></p></div>
    <div class="card"><h3>学习数据备份与迁移</h3><p style="font-size:12.5px;color:var(--muted);margin:0 0 10px">进度与配置只存在当前浏览器。换电脑或换浏览器前，先导出 JSON 备份。</p><div class="btn-row"><button class="btn" id="exportData">导出 JSON</button><button class="btn" id="importBtn">导入 JSON</button><input id="importFile" type="file" accept="application/json" hidden></div></div>
  </div>
  <div class="card"><div class="card-title-row"><h3>${GC.fmtDate(t)} – ${GC.fmtDate(plan.end)} 逐日安排（共 ${plan.days} 天）</h3><span class="tag q">${p.level.id} · 基础 ${p.diffMix[0]}% / 中等 ${p.diffMix[1]}% / 拔高 ${p.diffMix[2]}%</span></div>
  ${plan.rows.map(r=>`<div class="plan-row"><div class="plan-date">${esc(r.label)}</div><div class="plan-body"><b>${esc(r.title)}${r.exam?'<span class="milestone">'+(r.phase==='考前'?'考前减量':'模考')+'</span>':''}</b><span>${r.tasks.map(esc).join(' · ')}</span></div></div>`).join('')}
  </div>`;
}

/* ============================================================
   Config · 自适应分级设置
   ============================================================ */
function renderConfig(){
  const c=cfgDraft(), p=GC.compute(c);
  const chipGroup=(key,list,unit)=>`<div class="chips">${list.map(v=>`<button class="chip ${Number(c[key])===v?'active':''}" data-cfg="${key}" data-val="${v}">${v}${unit||''}</button>`).join('')}</div>`;
  const lvls=Object.keys(GC.LEVELS).map(k=>GC.LEVELS[k]);
  return `<div class="page-head"><h1 class="page-title">学习配置 · 自适应分级</h1><p class="page-sub">选择目标分数、备考周期和每日投入，系统自动调节每日词量、题量、难度配比、模考频率与逐日计划</p></div>
  <div class="grid grid-2">
    <div class="card">
      <h3>① 设定你的目标与条件</h3>
      <div style="font-size:12.5px;color:var(--muted);margin:14px 0 6px;font-weight:600">目标总分</div>
      ${chipGroup('target',GC.TARGETS)}
      <div class="btn-row" style="margin:-8px 0 14px"><span style="font-size:12px;color:var(--muted)">自定义：</span><input id="cfgTarget" type="number" min="300" max="340" class="btn" style="width:96px" value="${esc(c.target)}"><span style="font-size:12px;color:var(--muted)">分</span></div>
      <div style="font-size:12.5px;color:var(--muted);margin:0 0 6px;font-weight:600">当前水平（最近一次成绩 / 模考估分）</div>
      ${chipGroup('base',GC.BASES)}
      <div class="btn-row" style="margin:-8px 0 14px"><span style="font-size:12px;color:var(--muted)">自定义：</span><input id="cfgBase" type="number" min="280" max="335" class="btn" style="width:96px" value="${esc(c.base)}"><span style="font-size:12px;color:var(--muted)">分</span></div>
      <div style="font-size:12.5px;color:var(--muted);margin:0 0 6px;font-weight:600">备考周期</div>
      ${chipGroup('days',GC.WEEKS.map(w=>w*7),' 天')}
      <div class="btn-row" style="margin:-8px 0 14px"><span style="font-size:12px;color:var(--muted)">自定义：</span><input id="cfgDays" type="number" min="3" max="180" class="btn" style="width:96px" value="${esc(c.days)}"><span style="font-size:12px;color:var(--muted)">天</span></div>
      <div style="font-size:12.5px;color:var(--muted);margin:0 0 6px;font-weight:600">每日可投入时长</div>
      ${chipGroup('hours',GC.HOURS,' h')}
      <div class="btn-row" style="margin:-8px 0 14px"><span style="font-size:12px;color:var(--muted)">自定义：</span><input id="cfgHours" type="number" min="1" max="10" step="0.5" class="btn" style="width:96px" value="${esc(c.hours)}"><span style="font-size:12px;color:var(--muted)">小时</span></div>
      <label style="display:flex;align-items:center;gap:8px;font-size:12.5px;color:var(--muted);margin-bottom:16px"><input type="checkbox" id="cfgSyncDate" checked> 保存时把考试日同步设为「今天 + 备考周期」</label>
      <div class="btn-row"><button class="btn btn-primary" id="saveConfig">保存并应用</button><button class="btn" id="cancelConfig">取消改动</button><button class="btn" id="resetConfig">恢复默认</button></div>
    </div>
    <div>
      <div class="card" style="margin-bottom:16px">
        <div class="card-title-row"><h3>② 实时预览：${p.level.id} ${p.level.name}</h3><span class="tag ${p.level.color}">强度指数 ${p.effort}</span></div>
        <p style="font-size:13px;color:var(--muted);margin:0 0 14px">${esc(p.level.desc)}</p>
        <div class="grid grid-2" style="gap:10px;margin-bottom:14px">
          <div class="stat"><div class="stat-label">目标提分</div><div class="stat-num">+${p.gain}<span style="font-size:12px;color:var(--faint)"> 分</span></div><div class="stat-foot">${p.base} → ${p.target}</div></div>
          <div class="stat"><div class="stat-label">总投入</div><div class="stat-num">${p.totalHours}<span style="font-size:12px;color:var(--faint)"> h</span></div><div class="stat-foot">${p.days} 天 × ${p.hours} h</div></div>
        </div>
        <div class="callout ${p.feasibility==='risky'?'warn':''}"><b>${p.feasibility==='ok'?'可行性良好':(p.feasibility==='tight'?'节奏偏紧':'目标偏激进')}</b> · ${esc(p.feasibleText)}（按经验估算可达约 ${p.expected} 分，仅作规划参考）</div>
        <div class="plan-row"><div class="plan-date">每日新词</div><div class="plan-body"><b>${p.vocabNew} 词 / 天 · 约 ${p.vocabM} min</b><span>SM-2 间隔重复，到期复习优先</span></div></div>
        <div class="plan-row"><div class="plan-date">每日刷题</div><div class="plan-body"><b>${p.qCount} 题 / 天 · 约 ${p.mainM} min</b><span>基础 ${p.diffMix[0]}% · 中等 ${p.diffMix[1]}% · 拔高 ${p.diffMix[2]}%</span></div></div>
        <div class="plan-row"><div class="plan-date">复盘与模考</div><div class="plan-body"><b>约 ${p.reviewM} min / 天 · 每 ${p.examEvery} 天模考</b><span>错题本自动收录，按间隔复习排队</span></div></div>
      </div>
      <div class="card"><h3>档位阶梯说明</h3>
        ${lvls.map(l=>`<div class="plan-row" style="${l.id===p.level.id?'background:var(--primary-soft);border-radius:6px;padding-left:8px;padding-right:8px':''}"><div class="plan-date">${l.id} ${l.id===p.level.id?'●':''}</div><div class="plan-body"><b>${esc(l.name)}</b><span>新词 ${l.vocabNew} · 刷题 ${l.qCount} · 难度 ${l.diffMix.join('/')} · 每 ${l.examEvery} 天模考</span></div></div>`).join('')}
        <p style="font-size:11.5px;color:var(--faint);margin:12px 0 0">说明：内置题库 100 词 / 60 题，用于方法训练与节奏演练；冲刺阶段请配合 ETS 官方 OG、POWERPREP 真题扩充题量。</p>
      </div>
    </div>
  </div>`;
}

/* ============================================================
   Global search
   ============================================================ */
let SEARCH_ITEMS=[], SEARCH_IDX=0;
function openSearch(){ $('#searchOverlay').hidden=false; $('#searchInput').value=''; runSearch(''); setTimeout(()=>$('#searchInput').focus(),30); }
function closeSearch(){ $('#searchOverlay').hidden=true; }
function runSearch(k){
  k=k.trim().toLowerCase();
  let items=[];
  G.vocab.forEach(v=>{ if(!k||v.word.toLowerCase().indexOf(k)>=0||v.def.indexOf(k)>=0||v.syn.join(' ').toLowerCase().indexOf(k)>=0) items.push({kind:'单词',title:v.word+' · '+v.def,href:'#/vocab?word='+v.id}); });
  G.questions.forEach(q=>{ if(k&&(q.stem.toLowerCase().indexOf(k)>=0||q.topic.indexOf(k)>=0)) items.push({kind:'题目',title:q.id.toUpperCase()+' · '+q.stem.slice(0,60),href:'#/drill?q='+q.id}); });
  G.lessons.forEach(l=>{ if(!k||l.title.indexOf(k)>=0||l.cat.indexOf(k)>=0||l.sub.indexOf(k)>=0) items.push({kind:'讲解',title:l.title,href:'#/lessons?id='+l.id}); });
  SEARCH_ITEMS=items.slice(0,30); SEARCH_IDX=0; renderSearchResults();
}
function renderSearchResults(){
  $('#searchResults').innerHTML=SEARCH_ITEMS.length?SEARCH_ITEMS.map((it,i)=>`<div class="search-item ${i===SEARCH_IDX?'active':''}" data-search-jump="${i}"><span class="tag ${it.kind==='单词'?'v':it.kind==='题目'?'q':''}">${it.kind}</span><span>${esc(it.title)}</span></div>`).join(''):'<div class="empty" style="padding:20px">无匹配结果</div>';
}

/* ============================================================
   Event binding
   ============================================================ */
function bindView(){
  const v=$('#view');
  $$('[data-vocab-mode]',v).forEach(b=>b.onclick=()=>setVocabMode(b.dataset.vocabMode));
  if($('#revealBtn',v)) $('#revealBtn',v).onclick=()=>{ UI.vocabRevealed=true; UI.reviewRevealed=true; render(); };
  if($('#speakBtn',v)) $('#speakBtn',v).onclick=speakCurrent;
  $$('[data-grade]',v).forEach(b=>b.onclick=()=>gradeVocab(UI.vocabQueue[UI.vocabIdx],Number(b.dataset.grade)));
  $$('[data-review-grade]',v).forEach(b=>b.onclick=()=>{
    const it=UI.reviewQueue[UI.reviewIdx]; if(!it||it.kind!=='vocab') return;
    gradeVocab(it.id,Number(b.dataset.reviewGrade),true);
    UI.reviewIdx++; UI.reviewDone++; UI.vocabRevealed=false; UI.reviewQueue=buildReviewQueue(); UI.reviewIdx=Math.min(UI.reviewIdx,UI.reviewQueue.length);
    render();
  });
  if($('[data-act="vocab-restart"]',v)) $('[data-act="vocab-restart"]',v).onclick=()=>setVocabMode(UI.vocabMode);
  $$('[data-dfilter]',v).forEach(b=>b.onclick=()=>setDrillFilter(b.dataset.dfilter,b.dataset.val));
  $$('[data-opt]',v).forEach(b=>b.onclick=()=>{
    if(UI.view==='drill'&&!UI.drillAnswered){
      UI.drillSelected=Number(b.dataset.opt); UI.drillAnswered=true;
      recordAnswer(qById(UI.drillQueue[UI.drillIdx]),UI.drillSelected); render();
    }else if(UI.view==='review'&&!UI.reviewAnswered){
      const it=UI.reviewQueue[UI.reviewIdx]; if(!it||it.kind!=='q') return;
      UI.reviewSelected=Number(b.dataset.opt); UI.reviewAnswered=true;
      recordAnswer(qById(it.id),UI.reviewSelected);
      ST.review=ST.review||{}; render();
    }
  });
  $$('[data-drill-nav]',v).forEach(b=>b.onclick=()=>{
    UI.drillIdx=Math.max(0,Math.min(UI.drillQueue.length-1,UI.drillIdx+Number(b.dataset.drillNav)));
    UI.drillAnswered=false; UI.drillSelected=null; render();
  });
  $$('[data-start-exam]',v).forEach(b=>b.onclick=()=>startExam(b.dataset.startExam));
  if($('#submitExamBtn',v)) $('#submitExamBtn',v).onclick=()=>{ if(confirm('确定交卷吗？交卷后将显示答案与解析。')) submitExam(); };
  $$('[data-exam-opt]',v).forEach(b=>b.onclick=()=>{ if(!UI.exam) return; UI.exam.answers[UI.exam.qids[UI.exam.idx]]=Number(b.dataset.examOpt); render(); });
  $$('[data-exam-nav]',v).forEach(b=>b.onclick=()=>{ if(!UI.exam) return; UI.exam.idx=Math.max(0,Math.min(UI.exam.qids.length-1,UI.exam.idx+Number(b.dataset.examNav))); render(); });
  $$('[data-exam-jump]',v).forEach(b=>b.onclick=()=>{ if(!UI.exam) return; UI.exam.idx=Number(b.dataset.examJump); render(); });
  if($('#backToExams',v)) $('#backToExams',v).onclick=()=>{ UI.examResult=null; render(); };
  if($('#reviewNext',v)) $('#reviewNext',v).onclick=()=>{
    UI.reviewIdx++; UI.reviewDone++; UI.reviewAnswered=false; UI.reviewSelected=null;
    UI.reviewQueue=buildReviewQueue(); UI.reviewIdx=Math.min(UI.reviewIdx,UI.reviewQueue.length); render();
  };
  if($('#reviewReload',v)) $('#reviewReload',v).onclick=()=>{ UI.reviewQueue=buildReviewQueue(); UI.reviewIdx=0; UI.reviewDone=0; render(); };
  $$('[data-wrong-filter]',v).forEach(b=>b.onclick=()=>{ UI.wrongFilter=b.dataset.wrongFilter; render(); });
  $$('[data-wrong-remove]',v).forEach(b=>b.onclick=()=>{ delete ST.wrong[b.dataset.wrongRemove]; save(); toast('已移出错题本'); render(); });
  $$('[data-lesson-cat]',v).forEach(b=>b.onclick=()=>{ UI.lessonCat=b.dataset.lessonCat; UI.lessonId=null; render(); });
  $$('[data-open-lesson]',v).forEach(b=>b.onclick=()=>{ UI.lessonId=b.dataset.openLesson; render(); window.scrollTo(0,0); });
  if($('#lessonBack',v)) $('#lessonBack',v).onclick=()=>{ UI.lessonId=null; render(); };
  if($('#lessonDone',v)) $('#lessonDone',v).onclick=()=>{ const id=UI.lessonId; if(ST.notes[id]) delete ST.notes[id]; else ST.notes[id]=true; save(); render(); };
  $$('[data-formula-group]',v).forEach(b=>b.onclick=()=>{ UI.formulaGroup=b.dataset.formulaGroup; render(); });
  if($('#formulaSearch',v)) $('#formulaSearch',v).oninput=e=>{ UI.formulaKey=e.target.value; const pos=e.target.selectionStart; render(); const el=$('#formulaSearch'); if(el){ el.focus(); el.setSelectionRange(pos,pos); } };
  if($('#saveExamDate',v)) $('#saveExamDate',v).onclick=()=>{ const d=$('#examDateInput').value; if(!d) return; ST.plan=ST.plan||{}; ST.plan.examDate=d; save(); toast('考试日已更新'); render(); };
  if($('#exportData',v)) $('#exportData',v).onclick=()=>{
    const blob=new Blob([JSON.stringify(ST,null,2)],{type:'application/json'});
    const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='GRE_Sprint_backup_'+todayISO()+'.json'; a.click(); URL.revokeObjectURL(a.href); toast('已导出备份');
  };
  if($('#importBtn',v)) $('#importBtn',v).onclick=()=>$('#importFile').click();
  if($('#importFile',v)) $('#importFile',v).onchange=e=>{
    const f=e.target.files[0]; if(!f) return;
    const r=new FileReader(); r.onload=()=>{ try{ const d=JSON.parse(r.result); if(!d||typeof d!=='object') throw 0; ST=Object.assign({},DEFAULT,d); save(); toast('导入成功'); render(); }catch(err){ toast('文件格式不正确'); } }; r.readAsText(f);
  };
  if($('#drillRestart',v)) $('#drillRestart',v).onclick=()=>{ UI.drillIdx=0; UI.drillAnswered=false; UI.drillSelected=null; render(); };
  /* 自适应配置页 */
  $$('[data-cfg]',v).forEach(b=>b.onclick=()=>{
    UI.cfg=Object.assign({},cfgDraft());
    UI.cfg[b.dataset.cfg]=Number(b.dataset.val);
    render();
  });
  [['#cfgTarget','target',300,340],['#cfgBase','base',280,335],['#cfgDays','days',3,180],['#cfgHours','hours',1,10]].forEach(item=>{
    const el=$(item[0],v); if(!el) return;
    el.onchange=()=>{
      const n=Number(el.value); if(!isFinite(n)) return;
      UI.cfg=Object.assign({},cfgDraft());
      UI.cfg[item[1]]=Math.max(item[2],Math.min(item[3],n));
      render();
    };
  });
  if($('#saveConfig',v)) $('#saveConfig',v).onclick=()=>{
    const c=cfgDraft(), p=GC.compute(c);
    ST.profile={target:p.target,base:p.base,days:p.days,hours:p.hours};
    if($('#cfgSyncDate',v).checked) ST.plan=Object.assign({},ST.plan,{examDate:GC.addDays(todayISO(),p.days)});
    UI.cfg=null;
    UI.vocabQueue=[]; UI.drillQueue=[]; UI.reviewQueue=[];
    save(); toast('已应用 '+p.level.id+' '+p.level.name+'，计划与题量已更新'); render();
  };
  if($('#cancelConfig',v)) $('#cancelConfig',v).onclick=()=>{ UI.cfg=null; render(); };
  if($('#resetConfig',v)) $('#resetConfig',v).onclick=()=>{ UI.cfg=Object.assign({},DEFAULT.profile); render(); };
}

/* ---------- global chrome events ---------- */
$('#themeBtn').onclick=()=>{ const cur=document.documentElement.dataset.theme==='dark'?'light':'dark'; document.documentElement.dataset.theme=cur; try{localStorage.setItem('gre.theme',cur);}catch(e){} toast(cur==='dark'?'已切换深色':'已切换浅色'); };
$('#menuBtn').onclick=()=>{ $('#sidebar').classList.add('open'); $('#drawerMask').classList.add('show'); };
$('#drawerMask').onclick=()=>{ $('#sidebar').classList.remove('open'); $('#drawerMask').classList.remove('show'); };
$('#mainNav').onclick=e=>{ const a=e.target.closest('a'); if(a){ $('#sidebar').classList.remove('open'); $('#drawerMask').classList.remove('show'); } };
$('#searchBtn').onclick=openSearch;
$('#searchOverlay').onclick=e=>{ if(e.target===$('#searchOverlay')) closeSearch(); };
$('#searchInput').oninput=e=>runSearch(e.target.value);
$('#searchInput').onkeydown=e=>{
  if(!SEARCH_ITEMS.length) return;
  if(e.key==='ArrowDown'){ e.preventDefault(); SEARCH_IDX=(SEARCH_IDX+1)%SEARCH_ITEMS.length; renderSearchResults(); }
  else if(e.key==='ArrowUp'){ e.preventDefault(); SEARCH_IDX=(SEARCH_IDX-1+SEARCH_ITEMS.length)%SEARCH_ITEMS.length; renderSearchResults(); }
  else if(e.key==='Enter'){ e.preventDefault(); const it=SEARCH_ITEMS[SEARCH_IDX]; if(it) go(it.href); closeSearch(); }
};
$('#searchResults').onclick=e=>{ const row=e.target.closest('[data-search-jump]'); if(row){ go(SEARCH_ITEMS[Number(row.dataset.searchJump)].href); closeSearch(); } };
$('#resetBtn').onclick=()=>{ if(confirm('确定清除本机全部学习记录、错题与笔记吗？此操作不可恢复。建议先在「3 周计划」页导出备份。')){ try{ localStorage.removeItem(KEY); }catch(e){} ST=Object.assign({},DEFAULT); UI.cfg=null; UI.exam=null; UI.examResult=null; UI.vocabQueue=[]; UI.drillQueue=[]; UI.reviewQueue=[]; toast('已清除'); go('#/dashboard'); render(); } };

/* ---------- Pomodoro ---------- */
let pom={left:25*60,tick:null};
function pomRender(){ $('#timerFace').textContent=fmtTime(pom.left); $('#timerStart').textContent=pom.tick?'暂停':'开始'; }
$('#timerStart').onclick=()=>{
  if(pom.tick){ clearInterval(pom.tick); pom.tick=null; }
  else { pom.tick=setInterval(()=>{ pom.left--; if(pom.left<=0){ clearInterval(pom.tick); pom.tick=null; pom.left=25*60; toast('一轮 25 分钟专注完成'); } pomRender(); },1000); }
  pomRender();
};
$('#timerReset').onclick=()=>{ if(pom.tick){ clearInterval(pom.tick); pom.tick=null; } pom.left=25*60; pomRender(); };

/* ---------- keyboard shortcuts ---------- */
document.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){ e.preventDefault(); openSearch(); return; }
  if(e.key==='Escape'){ closeSearch(); $('#sidebar').classList.remove('open'); $('#drawerMask').classList.remove('show'); return; }
  const tag=(e.target.tagName||'').toLowerCase(); if(tag==='input'||tag==='textarea'||!$('#searchOverlay').hidden) return;
  if(UI.view==='vocab'&&UI.vocabQueue.length&&UI.vocabIdx<UI.vocabQueue.length){
    if(e.code==='Space'){ e.preventDefault(); UI.vocabRevealed=true; render(); }
    else if(UI.vocabRevealed&&['1','2','3'].indexOf(e.key)>=0){ e.preventDefault(); gradeVocab(UI.vocabQueue[UI.vocabIdx],Number(e.key)); }
  }
});

window.addEventListener('hashchange',route);
ST.lastVisit=todayISO(); save();
pomRender(); route();
})();
