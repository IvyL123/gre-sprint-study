/* ============================================================
   GRE Sprint · 自适应分级引擎
   依据「目标分数 / 备考周期 / 每日投入 / 当前水平」生成档位、
   每日配额、难度配比与逐日动态学习计划。
   ============================================================ */
(function(){
'use strict';

const LEVELS={
  L1:{id:'L1',name:'基础夯实',tier:1,color:'d1',vocabNew:10,qCount:10,diffMix:[70,28,2],examEvery:7,
      desc:'先稳住词汇与数学基本功，以基础题为主，节奏宽松。'},
  L2:{id:'L2',name:'稳步提分',tier:2,color:'d1',vocabNew:15,qCount:15,diffMix:[50,45,5],examEvery:7,
      desc:'知识点扫盲 + 限时训练并行，基础与中等题各半。'},
  L3:{id:'L3',name:'标准冲刺',tier:3,color:'d2',vocabNew:20,qCount:20,diffMix:[35,50,15],examEvery:5,
      desc:'限时做题为主，每周一次全真模考 + 深度复盘。'},
  L4:{id:'L4',name:'强化冲刺',tier:4,color:'d2',vocabNew:30,qCount:30,diffMix:[20,55,25],examEvery:4,
      desc:'高题量高周转，加入拔高题与错题三刷，模考密集。'},
  L5:{id:'L5',name:'极限冲刺',tier:5,color:'d3',vocabNew:40,qCount:40,diffMix:[10,55,35],examEvery:3,
      desc:'时间紧、目标高：限时压测 + 高频模考，需保证睡眠与执行。'}
};

const TARGETS=[305,310,315,320,325,330,335];
const WEEKS=[1,2,3,4,6,8,12];
const HOURS=[1.5,2.5,3.5,4.5,6];
const BASES=[290,301,310,320];

function clamp(n,a,b){ return Math.max(a,Math.min(b,n)); }
function todayISO(){ const d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function addDays(iso,n){ const d=new Date(iso+'T00:00:00'); d.setDate(d.getDate()+n); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function diffDays(a,b){ return Math.round((new Date(b+'T00:00:00')-new Date(a+'T00:00:00'))/86400000); }
function fmtDate(iso){ const p=iso.split('-'); return Number(p[1])+'/'+Number(p[2]); }
function weekday(iso){ return '日一二三四五六'[new Date(iso+'T00:00:00').getDay()]; }

/* 计算强度指数并映射档位 */
function compute(input){
  input=input||{};
  const target=clamp(Number(input.target)||325,300,340);
  const base=clamp(Number(input.base)||301,280,335);
  const days=clamp(Number(input.days)||21,3,180);
  const hours=clamp(Number(input.hours)||4.5,1,10);
  const gain=Math.max(0,target-base);
  const totalHours=Math.round(days*hours);
  // 强度指数：提分需求 × 时间紧迫度 × 每日投入反比
  const effort=gain*Math.sqrt(21/days)*(3/hours);
  let level;
  if(effort<10) level=LEVELS.L1;
  else if(effort<17) level=LEVELS.L2;
  else if(effort<24) level=LEVELS.L3;
  else if(effort<33) level=LEVELS.L4;
  else level=LEVELS.L5;
  // 目标分绝对门槛与保底
  if(target>=330&&level.tier<4) level=LEVELS.L4;
  if(target<=310&&level.tier>3) level=LEVELS.L3;
  if(days<=7&&level.tier<3) level=LEVELS.L3;

  // 粗略可行性：经验值每 10 小时有效训练约提 4.5 分（仅作规划参考）
  const expected=Math.round(base+totalHours*0.45);
  const feasibility=gain===0?'maintain':(expected>=target?'ok':(expected+8>=target?'tight':'risky'));
  const feasibleText={
    maintain:'当前分数已达标，建议转入保持性练习与错题维护。',
    ok:'按此强度执行，目标分处于合理可达区间。',
    tight:'目标偏紧，需要保证限时做题质量与错题复盘，建议预留一次重考。',
    risky:'目标与投入差距较大，建议拉长周期、增加每日时长，或把首考作为冲高、预留 21 天后的重考。'
  }[feasibility];

  // 将每日时长分配到各模块（分钟）
  const mins=Math.round(hours*60);
  const vocabM=Math.round(mins*(level.tier<=2?0.22:0.18));
  const reviewM=Math.round(mins*0.15);
  const mainM=mins-vocabM-reviewM;

  return {
    target:target,base:base,days:days,hours:hours,gain:gain,totalHours:totalHours,
    effort:Math.round(effort*10)/10,level:level,expected:expected,
    feasibility:feasibility,feasibleText:feasibleText,
    vocabNew:level.vocabNew,qCount:level.qCount,diffMix:level.diffMix,
    examEvery:level.examEvery,mins:mins,vocabM:vocabM,mainM:mainM,reviewM:reviewM
  };
}

/* 按档位难度配比把题目排序成每日推荐队列（前 N 题即符合配比） */
function sortQuestions(questions,profile,section,topic){
  const pool=questions.filter(q=>(!section||section==='all'||q.section===section)&&(!topic||topic==='all'||q.topic===topic));
  const mix=profile.diffMix; // [d1%,d2%,d3%]
  const groups={1:[],2:[],3:[]};
  pool.forEach(q=>{ (groups[q.diff]||groups[3]).push(q); });
  // 组内按科目交替，避免连续同科
  const interleave=arr=>{
    const v=arr.filter(q=>q.section==='verbal'), q=arr.filter(q=>q.section==='quant');
    const out=[]; let i=0,j=0,turn=0;
    while(i<v.length||j<q.length){ if(turn%2===0&&i<v.length) out.push(v[i++]); else if(j<q.length) out.push(q[j++]); else out.push(v[i++]); turn++; }
    return out;
  };
  const buckets={1:interleave(groups[1]),2:interleave(groups[2]),3:interleave(groups[3])};
  const ptr={1:0,2:0,3:0};
  // 以 20 题为周期生成难度序列，保证任意前 N 题都贴近配比
  const c1=Math.round(mix[0]/5), c2=Math.round(mix[1]/5), c3=Math.max(0,20-c1-c2);
  // 把各难度均匀铺到 20 个槽位，保证任意前 N 题都贴近配比且无连续堆积
  const seq=new Array(20).fill(0);
  [[1,c1],[2,c2],[3,c3]].forEach(pair=>{
    const d=pair[0],c=pair[1];
    for(let k=0;k<c;k++){
      let pos=Math.min(19,Math.max(0,Math.floor((k+0.5)*20/c)));
      if(seq[pos]!==0){ for(let off=1;off<20;off++){ if(seq[(pos+off)%20]===0){ pos=(pos+off)%20; break; } if(seq[(pos-off+20)%20]===0){ pos=(pos-off+20)%20; break; } } }
      if(seq[pos]===0) seq[pos]=d;
    }
  });
  for(let i=0;i<20;i++) if(!seq[i]) seq[i]=mix[0]>=mix[1]?1:2;
  const picked=[],used={};
  const take=d=>{
    while(ptr[d]<buckets[d].length){ const q=buckets[d][ptr[d]++]; if(!used[q.id]){ used[q.id]=true; return q; } }
    return null;
  };
  for(let i=0;i<pool.length;i++){
    const want=seq[i%seq.length]||1;
    let q=take(want)||take(1)||take(2)||take(3);
    if(q) picked.push(q);
  }
  pool.forEach(q=>{ if(!used[q.id]) picked.push(q); });
  return picked;
}

/* 生成逐日动态学习计划 */
function generatePlan(input,startDate,endDate){
  const p=compute(input);
  const start=startDate||todayISO();
  // endDate 视为考试日（不含在复习日内），因此计划天数 = 今天到考试日的天数
  const days=clamp(endDate?diffDays(start,endDate):p.days,1,180);
  const end=addDays(start,days-1);
  const rows=[];
  const mathTopics=['数与性质','代数','百分比 / 比例','几何 / 坐标','数据分析 / 概率','速率 / 浓度 / 复利'];
  const verbalTopics=['填空 · 逻辑路标词','填空 · 双空联动','填空 · 等价与熟词僻义','阅读 · 主旨与目的','阅读 · 推断与态度','阅读 · 限时精读'];
  const examEvery=Math.max(2,p.examEvery);
  const baseStage=Math.max(1,Math.round(days*0.3));
  const sprintStage=Math.max(1,Math.round(days*0.22));
  const isExamDay=i=>days>3&&i>0&&i<days-1&&(i+1)%examEvery===0;

  for(let i=0;i<days;i++){
    const date=addDays(start,i);
    const rem=days-i;
    let phase,title,tasks=[],tag='';
    if(i===0){
      phase='诊断'; title='摸底诊断 + 建立错题本'; tag='D1';
      tasks=['做一次 POWERPREP 模考，拆出 V / Q 分项','按档位完成 '+p.vocabNew+' 个新词','把错题录入错题本，确认薄弱科目'];
    }else if(i===days-1){
      phase='考前'; title='减量复习 + 考前准备'; tag='考前';
      tasks=['只过到期词、公式速查与错题本','核对证件、考场路线与送分代码','早睡，不再做新题'];
    }else if(days<=3){
      phase='冲刺'; title='限时模考 + 错题清理'; tag='D'+(i+1);
      tasks=['限时刷题 '+p.qCount+' 道（按 '+p.level.id+' 难度配比）','词汇 '+p.vocabNew+' 新词 + 到期复习','模考错题逐题复盘，重点看易错陷阱'];
    }else if(i<baseStage){
      phase='基础';
      const m=mathTopics[i%mathTopics.length], v=verbalTopics[i%verbalTopics.length];
      title='基础扫盲 · '+m;
      tasks=['数学：'+m+' 知识点 + 限时练习','填空：'+v+' 入门','词汇 '+p.vocabNew+' 新词 + 到期复习'];
    }else if(i<days-sprintStage){
      phase='专项';
      const focus=i%3;
      title=focus===0?'Verbal 专项 · 填空与阅读':(focus===1?'Quant 专项 · 限时提速':'综合限时 + 错题二刷');
      tasks=['限时做题 '+p.qCount+' 道（基础 '+p.diffMix[0]+'% / 中等 '+p.diffMix[1]+'% / 拔高 '+p.diffMix[2]+'%）','错题本重做，答错继续留档','词汇 '+p.vocabNew+' 新词 + 到期复习'];
    }else{
      phase='冲刺';
      title=isExamDay(i)?'全真模考 + 深度复盘':'模考复盘 + 短板专项';
      tasks=[isExamDay(i)?'完整限时模考一套，严格按考场时间':'按模考失分点做专项限时 '+p.qCount+' 道','逐题复盘解析与易错陷阱','词汇复习 + 公式速查 5 分钟'];
    }
    if(isExamDay(i)&&phase!=='冲刺') { title+=' · 模考日'; tasks.push('限时模考一套'); }
    rows.push({date:date,label:fmtDate(date)+' 周'+weekday(date),phase:phase,tag:tag,title:title,tasks:tasks,minutes:p.mins,exam:isExamDay(i)||i===days-1});
  }
  return {profile:p,rows:rows,start:start,end:end,days:days};
}

window.GRE_CONFIG={
  LEVELS:LEVELS,TARGETS:TARGETS,WEEKS:WEEKS,HOURS:HOURS,BASES:BASES,
  compute:compute,sortQuestions:sortQuestions,generatePlan:generatePlan,
  todayISO:todayISO,addDays:addDays,diffDays:diffDays,fmtDate:fmtDate
};
})();
