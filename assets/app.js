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
function vocabById(id){ return (G.vocabById&&G.vocabById[id])||G.vocab.find(x=>x.id===id); }
function qById(id){ return G.questions.find(x=>x.id===id); }
function lessonById(id){ return G.lessons.find(x=>x.id===id); }
const SCENES=G.scenes||[];
const sceneById=id=>SCENES.find(s=>s.id===id);
const sceneByWord={};
SCENES.forEach(s=>{ s.words.forEach(w=>{ const line=s.lines.find(l=>l.en.indexOf('[['+w+'|')>=0)||s.lines[0]; sceneByWord[w]={scene:s,line:line}; }); });
function sceneWordOrder(s){
  const out=[];
  s.lines.forEach(l=>{ const re=/\[\[(v\d+)\|/g; let m; while((m=re.exec(l.en))){ if(out.indexOf(m[1])<0) out.push(m[1]); } });
  s.words.forEach(w=>{ if(out.indexOf(w)<0) out.push(w); });
  return out;
}
function renderLineEn(line,plain){
  return line.en.split(/(\[\[v\d+\|[^\]]+\]\])/g).map(part=>{
    const m=part.match(/^\[\[(v\d+)\|([^\]]+)\]\]$/);
    if(!m) return esc(part);
    return plain?esc(m[2]):'<mark class="hl-word" data-word="'+m[1]+'">'+esc(m[2])+'</mark>';
  }).join('');
}
function shuffleSeeded(arr,seed){
  const a=arr.slice(); let s=(seed>>>0)||1;
  const rnd=()=>{ s=(Math.imul(s,1664525)+1013904223)>>>0; return s/4294967296; };
  for(let i=a.length-1;i>0;i--){ const j=Math.floor(rnd()*(i+1)); const t=a[i]; a[i]=a[j]; a[j]=t; }
  return a;
}
function mixNoAlphaCluster(ids,seed,keyFn){
  if(ids.length<2) return ids.slice();
  const wordOf=keyFn||(id=>{ const v=vocabById(id); return v?v.word:String(id); });
  const groups={};
  ids.forEach(id=>{ const k=String(wordOf(id)||'').charAt(0).toLowerCase(); (groups[k]=groups[k]||[]).push(id); });
  const keys=Object.keys(groups);
  keys.forEach((k,i)=>{ groups[k]=shuffleSeeded(groups[k],seed+i*131+7); });
  let s=(seed>>>0)||1;
  const rnd=()=>{ s=(Math.imul(s,1664525)+1013904223)>>>0; return s/4294967296; };
  const out=[]; let last='';
  while(out.length<ids.length){
    const avail=keys.filter(k=>groups[k].length&&k!==last);
    if(!avail.length) break;
    // 优先消耗量大的组，其余随机，既打散字母又避免尾部扎堆
    const max=Math.max.apply(null,avail.map(k=>groups[k].length));
    const top=avail.filter(k=>groups[k].length>=max-1);
    const pick=top[Math.floor(rnd()*top.length)];
    out.push(groups[pick].pop()); last=pick;
  }
  keys.forEach(k=>{ while(groups[k].length) out.push(groups[k].pop()); });
  return out;
}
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
  flash:null, flashTick:null,
  wordbank:{list:'all',unit:'all',tier:'all',status:'all',q:'',sort:'shuffle',page:0},
  sceneId:null, sceneLine:0, sceneWord:null, sceneShowCn:true, sceneStep:false,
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
const VIEW_NAMES={dashboard:'学习总览',vocab:'间隔背单词',wordbank:'词库总览',scenes:'情景词场',drill:'专题刷题',exams:'限时模拟考',review:'间隔复习',wrong:'错题本',lessons:'知识讲解',formulas:'公式速查',plan:'动态学习计划',config:'学习配置'};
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
  stopExamTick(); stopFlashTick();
  const raw=(location.hash||'#/dashboard').replace(/^#\//,'');
  const parts=raw.split('?');
  UI.view=VIEW_NAMES[parts[0]]?parts[0]:'dashboard';
  const params={}; (parts[1]||'').split('&').filter(Boolean).forEach(p=>{ const kv=p.split('='); params[kv[0]]=decodeURIComponent(kv[1]||''); });
  if(UI.view==='vocab'){
    if(params.mode==='flash'){ if(!UI.flash||UI.flash.done) startFlash(300); }
    else {
      UI.flash=null; stopFlashTick();
      if(params.word){ const v=vocabById(params.word); if(v){ UI.vocabMode='all'; UI.vocabQueue=[v.id]; UI.vocabIdx=0; UI.vocabRevealed=false; UI.vocabDone=0; } }
      else if(UI.vocabQueue.length===1&&UI.vocabMode==='all'){ UI.vocabMode='due'; UI.vocabQueue=[]; UI.vocabIdx=0; UI.vocabRevealed=false; UI.vocabDone=0; }
    }
    if(!UI.vocabQueue.length){ UI.vocabQueue=buildVocabQueue(UI.vocabMode); UI.vocabIdx=0; UI.vocabRevealed=false; }
  }
  if(UI.view==='scenes'){
    UI.sceneId=(params.id&&sceneById(params.id))?params.id:null;
    UI.sceneLine=0; UI.sceneWord=null;
  }
  if(UI.view==='drill'&&params.q){ UI.drillQueue=[params.q]; UI.drillIdx=0; UI.drillAnswered=false; UI.drillSelected=null; }
  if(UI.view==='drill'&&!params.q&&UI.drillQueue.length===1){ UI.drillQueue=buildDrillQueue(); UI.drillIdx=0; UI.drillAnswered=false; UI.drillSelected=null; }
  if(UI.view==='lessons'&&params.id){ UI.lessonId=params.id; }
  render();
  window.scrollTo(0,0);
}
function render(){
  const f={dashboard:renderDashboard,vocab:renderVocab,wordbank:renderWordbank,scenes:renderScenes,drill:renderDrill,exams:renderExams,review:renderReview,wrong:renderWrong,lessons:renderLessons,formulas:renderFormulas,plan:renderPlan,config:renderConfig}[UI.view]||renderDashboard;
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
      <div class="plan-row"><div class="plan-date">① ${p.vocabM} min</div><div class="plan-body"><b><a href="#/scenes" style="color:var(--primary-text)">情景词场 → 间隔背单词</a></b><span>先读一集剧情对话建立语境，再按乱序学 <b>${p.vocabNew}</b> 个新词（词量随档位自动调节）</span></div></div>
      <div class="plan-row"><div class="plan-date">② ${p.mainM} min</div><div class="plan-body"><b><a href="#/drill" style="color:var(--primary-text)">专题刷题 · 智能推荐</a></b><span>今日 <b>${p.qCount}</b> 题，难度配比 基础 ${p.diffMix[0]}% / 中等 ${p.diffMix[1]}% / 拔高 ${p.diffMix[2]}%</span></div></div>
      <div class="plan-row"><div class="plan-date">③ ${p.reviewM} min</div><div class="plan-body"><b><a href="#/wrong" style="color:var(--primary-text)">错题本 / 间隔复习</a></b><span>清掉今日错题与到期词条；每 ${p.examEvery} 天安排一次限时模考</span></div></div>
      <div class="btn-row" style="margin-top:12px"><a class="btn btn-sm" href="#/config">调整目标分 / 周期 / 难度</a><a class="btn btn-sm" href="#/plan">查看逐日计划</a><a class="btn btn-sm" href="#/vocab?mode=flash">5 小时快刷</a></div>
    </div>
    <div class="card"><div class="card-title-row"><h3>全库完成度</h3><span class="tag q">${overallPct()}%</span></div>
      <div class="progress-bar" style="margin-bottom:14px"><div class="progress-fill" style="width:${overallPct()}%"></div></div>
      <p style="font-size:13px;color:var(--muted);margin:0 0 12px">词汇按 SM-2 间隔重复推进，题目按「答对升档、答错回炉」管理。所有记录保存在本机浏览器，换设备不会同步，可在「动态学习计划」页导出备份。</p>
      <div class="btn-row"><a class="btn btn-primary btn-sm" href="#/scenes">进入情景词场</a><a class="btn btn-sm" href="#/vocab">乱序背单词</a><a class="btn btn-sm" href="#/exams">进入模拟考</a></div>
    </div>
  </div>
  <div class="grid grid-3">
    <div class="card"><div class="card-title-row"><h3>内容规模</h3><a href="#/wordbank" style="font-size:12px;color:var(--primary-text)">浏览全部 →</a></div><p style="font-size:13px;color:var(--muted);margin:0">核心词库 <b>${G.vocab.length}</b> 词 · <b>10 List × 10 Unit</b>（每 List 约 307 词，字母全打散）<br>其中 <b>${(G.vocabMeta&&G.vocabMeta.core)||100}</b> 词为精讲卡（例句/同反义/助记）+ ${SCENES.length} 集情景对话全覆盖；其余 <b>${(G.vocabMeta&&G.vocabMeta.ext)||0}</b> 词为「英义 + 中义」核心卡<br>题目 <b>${G.questions.length}</b> 道 · 讲解 <b>${G.lessons.length}</b> 节 · 公式 ${G.formulas.length} 组</p></div>
    <div class="card"><h3>最近模拟考</h3>${lastExamHTML()}</div>
    <div class="card"><div class="card-title-row"><h3>今日情景推荐</h3><span class="tag v">沉浸式</span></div>${recommendSceneHTML()}</div>
  </div>`;
}
function lastExamHTML(){
  const ks=Object.keys(ST.exams).sort((a,b)=>ST.exams[b].ts-ST.exams[a].ts);
  if(!ks.length) return '<p style="font-size:13px;color:var(--muted);margin:0">还没有模拟考记录。建议第 1 周先做一次摸底，看清 V / Q 分项差距。</p>';
  const e=ST.exams[ks[0]];
  return `<p style="font-size:13px;margin:0 0 6px"><b>${esc(e.title)}</b> · ${esc(e.date)}</p><div class="stat-num">${e.score}<span style="font-size:14px;color:var(--faint)"> / ${e.total}</span></div><div class="stat-foot">正确率 ${Math.round(e.score/e.total*100)}% · <a href="#/exams" style="color:var(--primary-text)">再考一次</a></div>`;
}
function recommendSceneHTML(){
  if(!SCENES.length) return '';
  const day=Math.floor(new Date(todayISO()+'T00:00:00').getTime()/86400000);
  let un=SCENES.filter(s=>sceneMasteredCount(s)<s.words.length);
  if(!un.length) un=SCENES;
  const s=un[day%un.length];
  return `<p style="font-size:13px;margin:0 0 4px"><b>S${String(s.num).padStart(2,'0')} · ${esc(s.title)}</b></p><p style="font-size:12.5px;color:var(--muted);margin:0 0 10px">${esc(s.setting)}</p><a class="btn btn-sm" href="#/scenes?id=${s.id}">进入这一集 →</a>`;
}

/* ============================================================
   Vocab · SM-2 间隔背单词
   ============================================================ */
function renderLineBlank(line,wordId){
  return line.en.split(/(\[\[v\d+\|[^\]]+\]\])/g).map(part=>{
    const m=part.match(/^\[\[(v\d+)\|([^\]]+)\]\]$/);
    if(!m) return esc(part);
    if(m[1]===wordId) return '<span class="blank">______</span>';
    return '<mark class="hl-word" data-word="'+m[1]+'">'+esc(m[2])+'</mark>';
  }).join('');
}
function buildVocabQueue(mode){
  const t=todayISO();
  const seed=(ST.vocabRound||0)*7919+20261225;
  if(mode.indexOf('scene:')===0){ const s=sceneById(mode.slice(6)); return s?sceneWordOrder(s):[]; }
  let ids=[];
  const quota=prof().vocabNew;
  if(mode==='due'){
    const due=dueVocab().map(v=>v.id);
    const news=G.vocab.filter(v=>!ST.vocab[v.id]).map(v=>v.id);
    ids=due.concat(news.slice(0,Math.max(0,quota-due.length)));
  }else if(mode==='new'){
    return mixNoAlphaCluster(G.vocab.filter(v=>!ST.vocab[v.id]).map(v=>v.id),seed).slice(0,quota);
  }else if(/^L(\d+)U(\d+)$/.test(mode)){
    const m=mode.match(/^L(\d+)U(\d+)$/), list=Number(m[1]), unit=Number(m[2]);
    const all=G.vocab.filter(v=>v.list===list&&v.unit===unit);
    const due=all.filter(v=>ST.vocab[v.id]&&ST.vocab[v.id].due<=t).map(v=>v.id);
    const fresh=all.filter(v=>!ST.vocab[v.id]).map(v=>v.id);
    const rest=all.filter(v=>ST.vocab[v.id]&&ST.vocab[v.id].due>t).map(v=>v.id);
    ids=due.concat(fresh,rest);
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
  return mixNoAlphaCluster(ids,seed);
}
function vocabContextHTML(v,front){
  const c=sceneByWord[v.id]; if(!c) return '';
  const en=front?renderLineBlank(c.line,v.id):renderLineEn(c.line);
  return `<div class="vocab-context ${front?'front':''}">
    <div class="ctx-head">▷ 情景语境 · ${esc(c.scene.title)} <span>${esc(c.line.who)}</span></div>
    <div class="ctx-en">${en}</div>
    <div class="ctx-cn">${esc(c.line.cn)}</div>
    ${(!front&&c.line.idiom)?`<div class="ctx-idiom">地道表达：<b>${esc(c.line.idiom[0])}</b> ${esc(c.line.idiom[1])}</div>`:''}
    <a class="ctx-link" href="#/scenes?id=${c.scene.id}">进入整集情景对话 →</a>
  </div>`;
}
const FLASH_PRESETS=[{min:300,label:'5 小时一轮'},{min:60,label:'60 分钟'},{min:30,label:'30 分钟'},{min:15,label:'15 分钟'}];
function stopFlashTick(){ if(UI.flashTick){ clearInterval(UI.flashTick); UI.flashTick=null; } }
function fmtFlashLeft(f){ const s=Math.max(0,Math.ceil((f.endAt-Date.now())/1000)); return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0'); }
function startFlash(minutes){
  stopFlashTick();
  const min=minutes||300;
  const ids=mixNoAlphaCluster(G.vocab.map(v=>v.id),Date.now()>>>0);
  UI.flash={min:min,endAt:Date.now()+min*60*1000,queue:ids,idx:0,passed:0,again:[],known:0,fuzzy:0,forgot:0,done:false};
  UI.flashTick=setInterval(()=>{
    if(!UI.flash||UI.flash.done){ stopFlashTick(); return; }
    const el=$('#flashClock'); if(el) el.textContent=fmtFlashLeft(UI.flash);
    if(Date.now()>=UI.flash.endAt) finishFlash();
  },1000);
  render();
}
function finishFlash(){ stopFlashTick(); if(UI.flash){ UI.flash.done=true; render(); toast('快刷结束：已过 '+UI.flash.passed+' 词，待回炉 '+UI.flash.again.length+' 词'); } }
function flashGrade(g){
  const f=UI.flash; if(!f||f.done) return;
  const id=f.queue[f.idx], t=todayISO();
  const r=ST.vocab[id]||{box:0,due:t,reps:0,lapses:0};
  if(g===1){ r.box=0; r.due=t; r.lapses++; f.forgot++; f.again.push(id); }
  else if(g===2){ r.box=Math.max(0,r.box); r.due=t; f.fuzzy++; f.again.push(id); }
  else { r.box=Math.min(5,r.box+1); r.due=addDays(t,INTERVALS[r.box]); f.known++; }
  r.reps++; ST.vocab[id]=r; bumpDaily('vocab'); save();
  f.idx++; f.passed++;
  if(f.idx>=f.queue.length){
    if(f.again.length){
      f.queue=mixNoAlphaCluster(f.again,Date.now()>>>0); f.again=[]; f.idx=0;
      toast('本轮扫完，'+f.queue.length+' 个模糊/忘记词进入回炉');
    }else{ finishFlash(); return; }
  }
  if(Date.now()>=f.endAt){ finishFlash(); return; }
  render();
}
function renderFlash(){
  const f=UI.flash;
  const head=`<div class="page-head"><h1 class="page-title">5 小时一轮 · 快刷模式</h1><p class="page-sub">参考「5 小时一轮」刷词法：只过英义 / 中义、不纠结拼写，模糊与忘记自动回炉，直到清空或倒计时结束</p></div>
  <div class="chips"><button class="chip active" data-vocab-mode="__flash__">快刷一轮</button><button class="chip" data-flash-exit="1">← 返回标准精学</button>${FLASH_PRESETS.map(p=>`<button class="chip ${f.min===p.min?'active':''}" data-flash-start="${p.min}">${p.label}</button>`).join('')}</div>`;
  if(f.done){
    return head+`<div class="card empty"><strong>本轮快刷完成</strong><p>共过词 <b>${f.passed}</b> 个 · 认识 ${f.known} · 模糊 ${f.fuzzy} · 忘记 ${f.forgot} · 待回炉 ${f.again.length} 个</p><div class="btn-row" style="justify-content:center"><button class="btn btn-primary" data-flash-start="${f.min}">再来一轮（换顺序）</button><button class="btn" data-flash-exit="1">回到标准精学</button></div></div>`;
  }
  const v=vocabById(f.queue[f.idx]);
  const pct=Math.round(f.passed/Math.max(1,G.vocab.length)*100);
  return head+`<div class="vocab-stage">
    <div class="flash-bar"><span>剩余 <b id="flashClock">${fmtFlashLeft(f)}</b></span><span>已过 <b>${f.passed}</b> / ${G.vocab.length}</span><span>认识 <b>${f.known}</b> · 模糊 <b>${f.fuzzy}</b> · 忘记 <b>${f.forgot}</b></span><span>回炉队列 <b>${f.again.length}</b></span></div>
    <div class="progress-bar" style="margin-bottom:12px"><div class="progress-fill" style="width:${pct}%"></div></div>
    <div class="vocab-card flash-card">
      <div class="vocab-top"><span>List ${v.list} · Unit ${v.unit} · ${f.queue.length-f.idx} 词待过 · ${v.tier==='core'?'精讲词':'核心词'}</span><button class="btn btn-sm" id="speakBtn">朗读</button></div>
      <div class="word">${esc(v.word)}</div>
      <div class="phonetic">${esc(v.phonetic)} <span style="margin-left:8px">${esc(v.pos)}</span></div>
      <div class="flash-def"><div class="def"><small>中义</small>${esc(v.def)}</div>${v.en?`<div class="kv"><b>英义</b>${esc(v.en)}</div>`:''}</div>
      <div class="vocab-actions">
        <button class="btn" data-flash-grade="1">1 · 忘记（回炉）</button>
        <button class="btn" data-flash-grade="2">2 · 模糊（回炉）</button>
        <button class="btn btn-primary" data-flash-grade="3">3 · 认识</button>
      </div>
    </div>
    <div class="kbd-hint">1 忘记 · 2 模糊 · 3 认识 · 无需翻面，快速建立英义与词义的条件反射</div>
  </div>`;
}
function renderVocab(){
  if(UI.flash) return renderFlash();
  const queue=UI.vocabQueue;
  if(!queue.length || UI.vocabIdx>=queue.length){
    return `<div class="page-head"><h1 class="page-title">间隔背单词</h1></div>${vocabChips()}
    <div class="card empty"><strong>本轮已完成</strong><p>本轮处理了 ${UI.vocabDone} 个词。换一种情景或档位继续，也可以进入「词库总览」或「5 小时快刷」。</p><div class="btn-row" style="justify-content:center"><button class="btn btn-primary" data-act="vocab-restart">再来一轮（换个顺序）</button><button class="btn" data-flash-start="300">5 小时快刷</button><a class="btn" href="#/wordbank">浏览全部 ${G.vocab.length} 词</a></div></div>`;
  }
  const v=vocabById(queue[UI.vocabIdx]);
  const rec=ST.vocab[v.id];
  const lst=G.vocabLists.find(l=>l.id===v.list);
  const c=sceneByWord[v.id];
  const core=v.tier==='core';
  const pct=Math.round(UI.vocabIdx/Math.max(1,queue.length)*100);
  return `<div class="page-head"><h1 class="page-title">间隔背单词 · 3071 词乱序语境版</h1><p class="page-sub">SM-2 间隔重复（1 / 3 / 7 / 15 / 30 天）· 10 List × 10 Unit 全字母打散，100 精讲词带例句 / 同反义 / 情景语境，其余为英义 + 中义核心卡</p></div>
  ${vocabChips()}
  <div class="vocab-stage">
    <div class="progress-bar" style="margin-bottom:12px"><div class="progress-fill" style="width:${pct}%"></div></div>
    <div class="vocab-card">
      <div class="vocab-top"><span>${c?'▷ '+esc(c.scene.title):esc(lst?lst.name:'List '+v.list)} · List ${v.list} Unit ${v.unit} · 第 ${UI.vocabIdx+1} / ${queue.length} 词 · ${rec?'已练 '+rec.reps+' 次':'新词'}</span><button class="btn btn-sm" id="speakBtn">朗读</button></div>
      ${vocabContextHTML(v,true)}
      <div class="word">${esc(v.word)}</div>
      <div class="phonetic">${esc(v.phonetic)} <span style="margin-left:8px">${esc(v.pos)}</span> <span class="tag ${core?'v':'q'}" style="margin-left:8px">${core?'精讲卡':'核心卡'}</span></div>
      <div class="vocab-back" id="vocabBack" ${UI.vocabRevealed?'':'hidden'}>
        <div class="def"><small>${esc(v.pos)}</small>${esc(v.def)}</div>
        ${v.en?`<div class="kv"><b>英义</b>${esc(v.en)}</div>`:''}
        ${core&&v.syn.length?`<div class="kv"><b>同义</b>${v.syn.map(esc).join(' · ')}</div>`:''}
        ${core&&v.ant.length?`<div class="kv"><b>反义</b>${v.ant.map(esc).join(' · ')}</div>`:''}
        ${vocabContextHTML(v,false)}
        ${core&&v.sentence?`<div class="example">${esc(v.sentence)}<span class="cn">${esc(v.cn)}</span></div>`:''}
        ${core&&v.tip?`<div class="kv" style="margin-top:12px"><b>助记</b>${esc(v.tip)}</div>`:''}
        ${!core?`<div class="kv" style="margin-top:12px;color:var(--faint)">核心卡按「先记英文语义 → 再记中文异义 → 刷牙式多轮」推进；想看完整例句与地道表达，可去「情景词场」或点上方搜索该词。</div>`:''}
      </div>
      <div class="vocab-actions" id="vocabActions">
        ${UI.vocabRevealed?`<button class="btn" data-grade="1">1 · 忘记</button><button class="btn" data-grade="2">2 · 模糊</button><button class="btn btn-primary" data-grade="3">3 · 记住</button>`:`<button class="btn btn-primary" id="revealBtn">显示释义（空格）</button>`}
      </div>
    </div>
    <div class="kbd-hint">空格翻面 · 1 忘记 · 2 模糊 · 3 记住 · 点台词中高亮词可看释义</div>
  </div>`;
}
function vocabChips(){
  const items=[{id:'due',name:'到期 + '+prof().vocabNew+' 新词（乱序）'},{id:'new',name:'仅 '+prof().vocabNew+' 新词（乱序）'}].concat(G.vocabLists.map(l=>({id:String(l.id),name:'List '+l.id})),[{id:'all',name:'全部 '+G.vocab.length+' 词（乱序）'}]);
  const sel=UI.vocabMode.indexOf('scene:')===0?UI.vocabMode.slice(6):'';
  const lu=UI.vocabMode.match(/^L(\d+)U(\d+)$/);
  const curList=lu?Number(lu[1]):(/^\d+$/.test(UI.vocabMode)?Number(UI.vocabMode):0);
  return '<div class="chips">'+items.map(i=>`<button class="chip ${UI.vocabMode===i.id?'active':''}" data-vocab-mode="${i.id}">${esc(i.name)}</button>`).join('')+`<button class="chip" data-flash-start="300">⚡ 5 小时快刷</button></div>`
    +'<div class="chips scene-picker"><span class="picker-label">按 List / Unit 打卡：</span><select id="vocabUnitSelect" class="btn btn-sm"><option value="">选择 List + Unit…</option>'+(curList?Array.from({length:10},(_,i)=>`<option value="L${curList}U${i+1}" ${UI.vocabMode==='L'+curList+'U'+(i+1)?'selected':''}>List ${curList} · Unit ${i+1}</option>`).join(''):'')+'</select>'+(curList?`<span class="tag q">当前 List ${curList}</span>`:'<span style="font-size:12px;color:var(--faint)">先选一个 List，再选 Unit</span>')+'</div>'
    +'<div class="chips scene-picker"><span class="picker-label">▷ 按情景剧集学：</span><select id="vocabSceneSelect" class="btn btn-sm"><option value="">选择一集…</option>'+SCENES.map(s=>`<option value="${s.id}" ${sel===s.id?'selected':''}>S${String(s.num).padStart(2,'0')} · ${esc(s.title)}</option>`).join('')+'</select>'+(sel?'<span class="tag v">按台词顺序 · 完整语境</span>':'')+'</div>';
}
function setVocabMode(mode){
  if(mode==='__flash__'){ startFlash(UI.flash?UI.flash.min:300); return; }
  UI.flash=null; stopFlashTick();
  ST.vocabRound=(ST.vocabRound||0)+1; save();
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
   Scenes · 情景词场（美剧式连续对话沉浸式学词）
   ============================================================ */
/* ============================================================
   Wordbank · 3071 词全库总览与筛选
   ============================================================ */
function vocabStatus(v){
  const r=ST.vocab[v.id];
  if(!r) return 'new';
  if(r.box>=3) return 'mastered';
  return 'learning';
}
function renderWordbank(){
  const F=UI.wordbank;
  const total=G.vocab.length;
  const mastered=G.vocab.filter(v=>vocabStatus(v)==='mastered').length;
  const learning=G.vocab.filter(v=>vocabStatus(v)==='learning').length;
  const fresh=total-mastered-learning;
  let list;
  if(F.sort==='alpha') list=G.vocab.slice().sort((a,b)=>a.word.localeCompare(b.word));
  else if(F.sort==='mastered') list=G.vocab.slice().sort((a,b)=>(ST.vocab[b.id]?ST.vocab[b.id].box:0)-(ST.vocab[a.id]?ST.vocab[a.id].box:0));
  else list=mixNoAlphaCluster(G.vocab.map(v=>v.id),20261225).map(vocabById);
  if(F.list!=='all') list=list.filter(v=>v.list===Number(F.list));
  if(F.unit!=='all') list=list.filter(v=>v.unit===Number(F.unit));
  if(F.tier!=='all') list=list.filter(v=>v.tier===F.tier);
  if(F.status!=='all') list=list.filter(v=>vocabStatus(v)===F.status);
  if(F.q.trim()){
    const k=F.q.trim().toLowerCase();
    list=list.filter(v=>v.word.toLowerCase().indexOf(k)>=0||v.def.indexOf(k)>=0||(v.en||'').toLowerCase().indexOf(k)>=0);
  }
  const per=30, pages=Math.max(1,Math.ceil(list.length/per));
  F.page=Math.min(F.page,pages-1);
  const slice=list.slice(F.page*per,F.page*per+per);
  const sel=(id,val,opts)=>`<select id="${id}" class="btn btn-sm">${opts.map(o=>`<option value="${o[0]}" ${String(val)===String(o[0])?'selected':''}>${esc(o[1])}</option>`).join('')}</select>`;
  const listOpts=[['all','全部 List']].concat(G.vocabLists.map(l=>[String(l.id),'List '+l.id+'（约 307 词）']));
  const unitOpts=[['all','全部 Unit']].concat(Array.from({length:10},(_,i)=>[String(i+1),'Unit '+(i+1)]));
  return `<div class="page-head"><h1 class="page-title">词库总览 · ${total} 词</h1>
    <p class="page-sub">基于开源 GRE3000 核心词表（3041 条）与 ${(G.vocabMeta&&G.vocabMeta.core)||100} 精讲词合并去重；按《GRE核心词汇一本通》10 List × 10 Unit 编排，每个 List 内字母全打散</p></div>
  <div class="grid grid-3" style="margin-bottom:16px">
    <div class="card"><h3>三天一个 List（王乐《一本通》节奏）</h3><p style="font-size:12.5px;color:var(--muted);margin:0">Day 1 看英义 + 中义背诵 · Day 2 看异义 / 例句 / 练习 · Day 3 复习同反义词。每个 List 约 307 词、10 个 Unit，可对照 B 站 83 集讲解逐个推进。</p></div>
    <div class="card"><h3>5 小时一轮（快刷法）</h3><p style="font-size:12.5px;color:var(--muted);margin:0">只过英义与中义，不纠结拼写；模糊与忘记自动回炉，多轮收紧。点 <a href="#/vocab?mode=flash" style="color:var(--primary-text)">⚡ 5 小时快刷</a> 进入。</p></div>
    <div class="card"><h3>精讲 / 核心双层卡</h3><p style="font-size:12.5px;color:var(--muted);margin:0">已掌握 <b>${mastered}</b> · 学习中 <b>${learning}</b> · 未学 <b>${fresh}</b>。${(G.vocabMeta&&G.vocabMeta.core)||100} 张精讲卡含例句、同反义、助记与情景台词；其余 ${(G.vocabMeta&&G.vocabMeta.ext)||0} 张核心卡含英美音标、词性、中英释义。</p></div>
  </div>
  <div class="card" style="margin-bottom:16px"><div class="card-title-row"><h3>10 List 打卡进度</h3><span class="tag q">点 List 直达筛选</span></div>
    <div class="wb-lists">${G.vocabLists.map(l=>{
      const arr=G.vocab.filter(v=>v.list===l.id), m=arr.filter(v=>vocabStatus(v)==='mastered').length;
      const pct=Math.round(m/Math.max(1,arr.length)*100);
      return `<button class="wb-list ${String(F.list)===String(l.id)?'active':''}" data-wb-list="${l.id}"><div class="wb-list-head"><b>List ${l.id}</b><span>${m}/${arr.length}</span></div><div class="progress-bar" style="height:5px;margin:6px 0 0"><div class="progress-fill" style="width:${pct}%"></div></div></button>`;
    }).join('')}</div>
  </div>
  <div class="card">
    <div class="card-title-row"><h3>逐词检索</h3><span class="tag v">命中 ${list.length} 词</span></div>
    <div class="chips" style="align-items:center">
      ${sel('wbList',F.list,listOpts)}
      ${sel('wbUnit',F.unit,unitOpts)}
      ${sel('wbTier',F.tier,[['all','全部卡型'],['core','精讲卡（100）'],['ext','核心卡']])}
      ${sel('wbStatus',F.status,[['all','全部状态'],['new','未学'],['learning','学习中'],['mastered','已掌握']])}
      ${sel('wbSort',F.sort,[['shuffle','乱序混排（默认）'],['alpha','按字母序'],['mastered','按掌握度']])}
      <input id="wbQuery" type="search" class="btn btn-sm" style="min-width:180px" placeholder="搜单词 / 中义 / 英义" value="${esc(F.q)}">
      ${F.list!=='all'||F.unit!=='all'||F.tier!=='all'||F.status!=='all'||F.q?`<button class="btn btn-sm" id="wbReset">重置</button>`:''}
      ${F.list!=='all'?`<a class="btn btn-primary btn-sm" href="#/vocab?mode=${F.list}">背 List ${F.list} →</a>`:''}
    </div>
    <div class="wb-table">
      <div class="wb-row wb-head"><span>单词</span><span>音标 / 词性</span><span>中文释义</span><span>英文释义</span><span>位置</span><span>状态</span></div>
      ${slice.length?slice.map(v=>{ const st=vocabStatus(v); return `<div class="wb-row">
        <span><a href="#/vocab?word=${v.id}" class="wb-word">${esc(v.word)}</a>${v.tier==='core'?'<em class="wb-core">精讲</em>':''}</span>
        <span class="wb-muted">${esc(v.phonetic)} ${esc(v.pos)}</span>
        <span>${esc(v.def)}</span>
        <span class="wb-muted">${esc(v.en||'—')}</span>
        <span class="wb-muted">L${v.list}·U${v.unit}</span>
        <span><span class="tag ${st==='mastered'?'d1':st==='learning'?'d2':''}">${st==='mastered'?'已掌握':st==='learning'?'学习中':'未学'}</span></span>
      </div>`; }).join(''):'<div class="empty" style="padding:28px">没有符合条件的词</div>'}
    </div>
    <div class="btn-row" style="justify-content:space-between;margin-top:14px">
      <span style="font-size:12px;color:var(--muted)">第 ${F.page+1} / ${pages} 页 · 共 ${list.length} 词</span>
      <div class="btn-row"><button class="btn btn-sm" id="wbPrev" ${F.page<=0?'disabled':''}>上一页</button><button class="btn btn-sm" id="wbNext" ${F.page>=pages-1?'disabled':''}>下一页</button></div>
    </div>
  </div>`;
}
function sceneMasteredCount(s){ return s.words.filter(w=>ST.vocab[w]&&ST.vocab[w].box>=3).length; }
function renderScenes(){
  if(!UI.sceneId) return renderSceneList();
  const s=sceneById(UI.sceneId); if(!s){ UI.sceneId=null; return renderSceneList(); }
  const count=UI.sceneStep?Math.min(s.lines.length,UI.sceneLine+1):s.lines.length;
  const lines=s.lines.slice(0,count).map((l,i)=>`
    <div class="line-row ${i===count-1?'latest':''}">
      <div class="line-who">${esc(l.who)}</div>
      <div class="line-body">
        <div class="line-en">${renderLineEn(l)}</div>
        ${UI.sceneShowCn?`<div class="line-cn">${esc(l.cn)}</div>`:''}
        ${l.idiom?`<div class="idiom-note">地道表达：<b>${esc(l.idiom[0])}</b> · ${esc(l.idiom[1])}</div>`:''}
      </div>
    </div>`).join('');
  const order=sceneWordOrder(s);
  const panel=UI.sceneWord?vocabById(UI.sceneWord):null;
  const panelHTML=panel?renderSceneWordPanel(panel,s):'';
  return `<div class="page-head"><h1 class="page-title">▷ S${String(s.num).padStart(2,'0')} · ${esc(s.title)}</h1>
    <p class="page-sub">${esc(s.en)} · ${esc(s.tag)} · ${esc(s.setting)}</p></div>
  <div class="btn-row" style="margin-bottom:14px">
    <button class="btn btn-sm" id="sceneBack">← 全部剧集</button>
    <button class="btn btn-sm" id="sceneToggleCn">${UI.sceneShowCn?'隐藏中文':'显示中文'}</button>
    <button class="btn btn-sm" id="sceneToggleStep">${UI.sceneStep?'展开全部台词':'逐句解锁模式'}</button>
    <button class="btn btn-primary btn-sm" id="sceneStartVocab">用本集 ${s.words.length} 词开始背 →</button>
  </div>
  <div class="scene-layout">
    <div class="card scene-stage">
      <div class="card-title-row"><h3>情景字幕</h3><span class="tag v">点高亮词看释义 · 共 ${s.lines.length} 句</span></div>
      ${lines}
      ${UI.sceneStep&&count<s.lines.length?`<div class="btn-row" style="justify-content:center;margin-top:16px"><button class="btn btn-primary" id="sceneNextLine">下一句 →</button></div>`:''}
      ${UI.sceneStep&&count>=s.lines.length?`<div class="btn-row" style="justify-content:center;margin-top:16px"><button class="btn" id="sceneRestart">从头再看一遍</button><button class="btn btn-primary" id="sceneStartVocab2">去背本集单词</button></div>`:''}
    </div>
    <div class="scene-side">
      ${panelHTML}
      <div class="card"><div class="card-title-row"><h3>本集词汇（乱序打散）</h3><span class="tag q">${sceneMasteredCount(s)} / ${s.words.length} 已掌握</span></div>
        <p style="font-size:11.5px;color:var(--faint);margin:0 0 8px">每集按真实单词首字母打散编排，相邻词不同字母，不按 A→Z 排列</p>
        <div class="scene-word-list">${order.map((w,i)=>{ const v=vocabById(w); const m=ST.vocab[w]&&ST.vocab[w].box>=3; return `<button class="scene-word-item ${UI.sceneWord===w?'active':''}" data-scene-word="${w}"><span>${i+1}</span><b>${esc(v.word)}</b><small>${esc(v.def)}</small>${m?'<em>✓</em>':''}</button>`; }).join('')}</div>
      </div>
    </div>
  </div>`;
}
function renderSceneWordPanel(v,s){
  const rec=ST.vocab[v.id];
  const c=sceneByWord[v.id];
  return `<div class="card scene-word-panel" id="sceneWordPanel">
    <div class="card-title-row"><h3>${esc(v.word)}</h3><button class="btn btn-sm" id="sceneSpeak">朗读</button></div>
    <div class="phonetic" style="margin-bottom:8px">${esc(v.phonetic)} <span style="margin-left:8px">${esc(v.pos)}</span></div>
    <div class="def"><small>${esc(v.pos)}</small>${esc(v.def)}</div>
    <div class="kv"><b>同义</b>${v.syn.map(esc).join(' · ')}</div>
    <div class="kv"><b>反义</b>${v.ant.map(esc).join(' · ')}</div>
    ${c?`<div class="vocab-context"><div class="ctx-head">所在台词</div><div class="ctx-en">${renderLineEn(c.line)}</div><div class="ctx-cn">${esc(c.line.cn)}</div></div>`:''}
    <div class="example">${esc(v.sentence)}<span class="cn">${esc(v.cn)}</span></div>
    <div class="kv" style="margin-top:10px"><b>助记</b>${esc(v.tip)}</div>
    <div class="vocab-actions" style="margin-top:12px">
      <button class="btn btn-sm" data-scene-grade="1">1 · 忘记</button>
      <button class="btn btn-sm" data-scene-grade="2">2 · 模糊</button>
      <button class="btn btn-primary btn-sm" data-scene-grade="3">3 · 记住</button>
    </div>
    <div style="font-size:11.5px;color:var(--faint);margin-top:8px">${rec?'已练 '+rec.reps+' 次 · 下次复习 '+rec.due:'新词 · 评分后自动进入 SM-2 间隔复习'}</div>
  </div>`;
}
function renderSceneList(){
  const total=SCENES.length, done=SCENES.filter(s=>sceneMasteredCount(s)===s.words.length).length;
  return `<div class="page-head"><h1 class="page-title">情景词场 · 在剧情里记单词</h1>
    <p class="page-sub">15 集连续对话覆盖全部 100 个精讲词（词库共 ${G.vocab.length} 词）· 像看剧一样读台词，点高亮词看释义并直接记入复习进度</p></div>
  <div class="card" style="margin-bottom:16px"><div class="card-title-row"><h3>为什么这样学更牢</h3><span class="tag v">${done} / ${total} 集已全掌握</span></div>
    <p style="font-size:13px;color:var(--muted);margin:0">孤立背 abate、admonish、anachronism 很容易混，放进剧情对白里，谁说的、为什么这么讲、下一句接什么，都是记忆钩子。15 集词汇已按<b>真实单词首字母彻底打散</b>，每集内部相邻不同字母，不再出现一整列 a 开头；背词卡与词库总览默认也都是<b>乱序</b>。</p></div>
  <div class="scene-grid">${SCENES.map(s=>{
    const m=sceneMasteredCount(s), pct=Math.round(m/s.words.length*100);
    return `<a class="scene-card" href="#/scenes?id=${s.id}">
      <div class="scene-num">S${String(s.num).padStart(2,'0')}</div>
      <div class="scene-title">${esc(s.title)}</div>
      <div class="scene-en">${esc(s.en)}</div>
      <div class="scene-desc">${esc(s.setting)}</div>
      <div class="scene-meta"><span class="tag">${esc(s.tag)}</span><span class="tag q">${s.words.length} 词 · ${s.lines.length} 句</span></div>
      <div class="progress-bar" style="margin-top:10px"><div class="progress-fill" style="width:${pct}%"></div></div>
      <div class="scene-foot">${m===s.words.length?'✓ 本集已全掌握':'已掌握 '+m+' / '+s.words.length+' · 进入情景 →'}</div>
    </a>`;
  }).join('')}</div>`;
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
        <p style="font-size:11.5px;color:var(--faint);margin:12px 0 0">说明：内置核心词库 3071 词（10 List × 10 Unit）、情景台词与精讲卡；题库 60 题用于方法训练与节奏演练，冲刺阶段请配合 ETS 官方 OG、POWERPREP 真题扩充题量。</p>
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
  SCENES.forEach(s=>{
    const hay=(s.title+' '+s.en+' '+s.tag+' '+s.setting+' '+s.lines.map(l=>renderLineEn(l,true)+' '+l.cn).join(' ')).toLowerCase();
    if(!k||s.title.indexOf(k)>=0||hay.indexOf(k)>=0) items.push({kind:'情景',title:'S'+String(s.num).padStart(2,'0')+' · '+s.title+'（'+s.words.length+' 词）',href:'#/scenes?id='+s.id});
  });
  G.lessons.forEach(l=>{ if(!k||l.title.indexOf(k)>=0||l.cat.indexOf(k)>=0||l.sub.indexOf(k)>=0) items.push({kind:'讲解',title:l.title,href:'#/lessons?id='+l.id}); });
  if(k){
    G.vocab.forEach(v=>{ if(v.word.toLowerCase().indexOf(k)>=0||v.def.indexOf(k)>=0||(v.en||'').toLowerCase().indexOf(k)>=0||(v.syn||[]).join(' ').toLowerCase().indexOf(k)>=0) items.push({kind:'单词',title:v.word+' · '+v.def+'（L'+v.list+'·U'+v.unit+'）',href:'#/vocab?word='+v.id}); });
  }else{
    const wh=w=>{ let h=2166136261; for(let i=0;i<w.length;i++){ h^=w.charCodeAt(i); h=Math.imul(h,16777619); } return h>>>0; };
    G.vocab.filter(v=>v.tier==='core').sort((a,b)=>wh(a.word)-wh(b.word)).slice(0,12).forEach(v=>items.push({kind:'单词',title:v.word+' · '+v.def,href:'#/vocab?word='+v.id}));
  }
  G.questions.forEach(q=>{ if(k&&(q.stem.toLowerCase().indexOf(k)>=0||q.topic.indexOf(k)>=0)) items.push({kind:'题目',title:q.id.toUpperCase()+' · '+q.stem.slice(0,60),href:'#/drill?q='+q.id}); });
  SEARCH_ITEMS=items.slice(0,30); SEARCH_IDX=0; renderSearchResults();
}
function renderSearchResults(){
  $('#searchResults').innerHTML=SEARCH_ITEMS.length?SEARCH_ITEMS.map((it,i)=>`<div class="search-item ${i===SEARCH_IDX?'active':''}" data-search-jump="${i}"><span class="tag ${it.kind==='单词'||it.kind==='情景'?'v':it.kind==='题目'?'q':''}">${it.kind}</span><span>${esc(it.title)}</span></div>`).join(''):'<div class="empty" style="padding:20px">无匹配结果</div>';
}

/* ============================================================
   Event binding
   ============================================================ */
function bindView(){
  const v=$('#view');
  if($('#vocabSceneSelect',v)) $('#vocabSceneSelect',v).onchange=e=>{ if(e.target.value) setVocabMode('scene:'+e.target.value); };
  $$('[data-word]',v).forEach(el=>el.onclick=()=>{
    const id=el.dataset.word;
    if(UI.view==='scenes'){
      UI.sceneWord=id; render();
      const p=$('#sceneWordPanel'); if(p&&p.scrollIntoView) p.scrollIntoView({behavior:'smooth',block:'nearest'});
    }else go('#/vocab?word='+id);
  });
  if(UI.view==='scenes'&&UI.sceneId){
    const s=sceneById(UI.sceneId);
    if($('#sceneBack',v)) $('#sceneBack',v).onclick=()=>{ UI.sceneId=null; UI.sceneWord=null; go('#/scenes'); };
    if($('#sceneToggleCn',v)) $('#sceneToggleCn',v).onclick=()=>{ UI.sceneShowCn=!UI.sceneShowCn; render(); };
    if($('#sceneToggleStep',v)) $('#sceneToggleStep',v).onclick=()=>{ UI.sceneStep=!UI.sceneStep; UI.sceneLine=0; render(); };
    if($('#sceneNextLine',v)) $('#sceneNextLine',v).onclick=()=>{ UI.sceneLine=Math.min(s.lines.length-1,UI.sceneLine+1); render(); };
    if($('#sceneRestart',v)) $('#sceneRestart',v).onclick=()=>{ UI.sceneLine=0; render(); };
    const startVocab=()=>{ setVocabMode('scene:'+UI.sceneId); go('#/vocab'); };
    if($('#sceneStartVocab',v)) $('#sceneStartVocab',v).onclick=startVocab;
    if($('#sceneStartVocab2',v)) $('#sceneStartVocab2',v).onclick=startVocab;
    $$('[data-scene-word]',v).forEach(b=>b.onclick=()=>{
      UI.sceneWord=b.dataset.sceneWord; render();
      const p=$('#sceneWordPanel'); if(p&&p.scrollIntoView) p.scrollIntoView({behavior:'smooth',block:'nearest'});
    });
    $$('[data-scene-grade]',v).forEach(b=>b.onclick=()=>{
      if(!UI.sceneWord) return;
      gradeVocab(UI.sceneWord,Number(b.dataset.sceneGrade),true);
      toast('已记入间隔复习'); render();
    });
    if($('#sceneSpeak',v)) $('#sceneSpeak',v).onclick=()=>{
      const w=vocabById(UI.sceneWord); if(!w) return;
      try{ if(!window.speechSynthesis){ toast('当前浏览器不支持朗读'); return; }
        speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(w.word); u.lang='en-US'; u.rate=.9; speechSynthesis.speak(u);
      }catch(e){ toast('朗读不可用'); }
    };
  }
  $$('[data-vocab-mode]',v).forEach(b=>b.onclick=()=>setVocabMode(b.dataset.vocabMode));
  if($('#vocabUnitSelect',v)) $('#vocabUnitSelect',v).onchange=e=>{ if(e.target.value) setVocabMode(e.target.value); };
  $$('[data-flash-start]',v).forEach(b=>b.onclick=()=>startFlash(Number(b.dataset.flashStart)));
  $$('[data-flash-exit]',v).forEach(b=>b.onclick=()=>setVocabMode('due'));
  $$('[data-flash-grade]',v).forEach(b=>b.onclick=()=>flashGrade(Number(b.dataset.flashGrade)));
  /* 词库总览 */
  $$('[data-wb-list]',v).forEach(b=>b.onclick=()=>{ UI.wordbank.list=UI.wordbank.list===b.dataset.wbList?'all':b.dataset.wbList; UI.wordbank.unit='all'; UI.wordbank.page=0; render(); });
  [['#wbList','list'],['#wbUnit','unit'],['#wbTier','tier'],['#wbStatus','status'],['#wbSort','sort']].forEach(it=>{
    const el=$(it[0],v); if(el) el.onchange=e=>{ UI.wordbank[it[1]]=e.target.value; UI.wordbank.page=0; render(); };
  });
  if($('#wbQuery',v)) $('#wbQuery',v).oninput=e=>{ UI.wordbank.q=e.target.value; UI.wordbank.page=0; const pos=e.target.selectionStart; render(); const el=$('#wbQuery'); if(el){ el.focus(); el.setSelectionRange(pos,pos); } };
  if($('#wbReset',v)) $('#wbReset',v).onclick=()=>{ UI.wordbank={list:'all',unit:'all',tier:'all',status:'all',q:'',sort:'shuffle',page:0}; render(); };
  if($('#wbPrev',v)) $('#wbPrev',v).onclick=()=>{ UI.wordbank.page=Math.max(0,UI.wordbank.page-1); render(); };
  if($('#wbNext',v)) $('#wbNext',v).onclick=()=>{ UI.wordbank.page++; render(); };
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
  if(UI.view==='vocab'&&UI.flash&&!UI.flash.done&&['1','2','3'].indexOf(e.key)>=0){
    e.preventDefault(); flashGrade(Number(e.key)); return;
  }
  if(UI.view==='vocab'&&UI.vocabQueue.length&&UI.vocabIdx<UI.vocabQueue.length){
    if(e.code==='Space'){ e.preventDefault(); UI.vocabRevealed=true; render(); }
    else if(UI.vocabRevealed&&['1','2','3'].indexOf(e.key)>=0){ e.preventDefault(); gradeVocab(UI.vocabQueue[UI.vocabIdx],Number(e.key)); }
  }
  if(UI.view==='scenes'&&UI.sceneId&&UI.sceneStep){
    const s=sceneById(UI.sceneId);
    if(e.code==='Space'||e.key==='ArrowRight'){ e.preventDefault(); UI.sceneLine=Math.min(s.lines.length-1,UI.sceneLine+1); render(); }
    else if(e.key==='ArrowLeft'){ e.preventDefault(); UI.sceneLine=Math.max(0,UI.sceneLine-1); render(); }
  }
  if(UI.view==='scenes'&&UI.sceneWord&&['1','2','3'].indexOf(e.key)>=0){
    e.preventDefault(); gradeVocab(UI.sceneWord,Number(e.key),true); toast('已记入间隔复习'); render();
  }
});

window.addEventListener('hashchange',route);
ST.lastVisit=todayISO(); save();
pomRender(); route();
})();
