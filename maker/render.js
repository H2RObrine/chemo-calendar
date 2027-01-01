// 일정 형식(plan) 하나를 받아 인쇄물 두 쪽과 환자 휴대폰 화면을 그린다. 형식 설명은 format.md
// 약 이름, 투여일, 용량은 이 파일에 적지 않는다. 모두 plan에서 읽는다
const PLAN=(()=>{
const W='일월화수목금토', ORAL='경구';
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const at=(s,k=0)=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d+k)};
const okD=s=>typeof s==='string'&&/^20\d\d-\d\d-\d\d$/.test(s)&&iso(at(s))===s;
const okT=s=>typeof s==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(s);
const md=d=>`${d.getMonth()+1}월 ${d.getDate()}일`, name=d=>`${md(d)}(${W[d.getDay()]})`;
const clock=(t,minus=0)=>{const[h,m]=t.split(':').map(Number),x=h*60+m-minus,H=Math.floor(x/60),M=x%60;return `${H<12?'오전':'오후'} ${H%12||12}시${M?` ${M}분`:''}`};
const mins=t=>t.split(':').reduce((a,b)=>a*60+ +b,0);
const span=n=>n%60?n>60?`${Math.floor(n/60)}시간 ${n%60}분`:`${n}분`:`${n/60}시간`;
// 첫 주사일이 1일, 그 전날이 -1일. 0일은 없다
const dayList=p=>[...Array.from({length:p.before||0},(_,i)=>i-(p.before||0)),...Array.from({length:p.days},(_,i)=>i+1)];
const dateOf=(p,n)=>at(p.start,n<0?n:n-1);
const dayOf=(p,s)=>{const k=Math.round((at(s)-at(p.start))/864e5);return k<0?k:k+1};
const daysOf=(p,o)=>o.days==='daily'?dayList(p).filter(n=>n>0):o.dates?o.dates.map(s=>dayOf(p,s)):o.days;
// 먹는 약의 날짜는 처방에 없으므로 안내(guides)에서만 온다. 주사의 날짜는 처방(orders)에 적는다
const isDaily=(p,o)=>o.route===ORAL&&p.guides.some(g=>g.order===o.id&&g.days==='daily');
// "12시간 간격"처럼 간격으로만 적은 먹는 때. 시각은 정하지 않고 적힌 말 그대로 보인다. 하루 횟수는 24시간을 나눈 값이어야 한다
const gap=at=>Array.isArray(at)&&at.length===1&&typeof at[0]==='string'?+(/^(\d+)시간 간격$/.exec(at[0].trim())?.[1]||0):0;
// 양이 바뀐 안내: 이름이 같은 먹는 약의 한 번 먹는 양이 처음 먹는 날과 다르면 고른다. 같은 때(아침 등)끼리 견주고, 처음 날에 없던 때면 처음 날의 양들과 견준다
const plain=x=>String(x??'').replace(/\s+/g,''), much=o=>plain(o.dose).replace(/(알|정|캡슐)$/,''), slot=a=>typeof a==='string'?plain(a):`${a.beforeVisit}분 전`;
function changed(p){
  const by={}, out=new Set();
  for(const g of p.guides){const o=p.orders.find(o=>o.id===g.order);if(o?.route===ORAL)(by[plain(o.name)]??=[]).push({g,o,days:daysOf(p,g)})}
  for(const l of Object.values(by)){
    const first=Math.min(...l.flatMap(x=>x.days)), base=l.filter(x=>x.days.includes(first)), was={};
    for(const{g,o}of base)for(const a of g.at)(was[slot(a)]??=[]).push(much(o));
    const all=base.map(x=>much(x.o));
    for(const{g,o}of l)if(g.at.some(a=>!(was[slot(a)]||all).includes(much(o))))out.add(g);
  }
  return out;
}

// ---------- 검사: 빠지거나 어긋난 값을 찾는다. 값을 채우거나 고치지 않는다
const KEYS={plan:['v','example','title','start','days','before','orders','guides','visits','next','undecided','confirm','review'],order:['id','name','dose','perDay','supplyDays','total','sig','route','time','days','dates','strong','doc','src'],guide:['order','days','dates','at','confirm','doc','src'],visit:['date','time','open','unknown','place','what','src'],next:['date','time','place','before','unknown','tests','src'],test:['name','before','due','place','src'],undecided:['what','options'],review:['open','basis']};
function check(p){
  const bad=[], keys=(o,k,w)=>{for(const x of Object.keys(o||{}))if(!KEYS[k].includes(x))bad.push(`${w}: 형식에 없는 항목 "${x}"`)};
  const src=(o,w)=>{if(typeof o.src!=='string'||!o.src.trim())bad.push(`${w}: 출처(문서와 쪽)가 없습니다`)};
  const nums=(l,w)=>{if(!Array.isArray(l)||!l.length)return bad.push(`${w}: 날짜가 없습니다`);const all=dayList(p);for(const n of l)if(!all.includes(n))bad.push(`${w}: ${n}일은 일정 기간 밖입니다(0일은 쓰지 않습니다)`);if(new Set(l).size<l.length)bad.push(`${w}: 같은 날이 두 번 있습니다`)};
  if(!p||p.v!==2)return ['형식 번호 v가 2가 아닙니다'];
  keys(p,'plan','일정');
  if(!p.title)bad.push('제목이 없습니다');
  if(!okD(p.start))return [...bad,'첫 주사일(start)이 없거나 날짜가 아닙니다'];
  if(!(Number.isInteger(p.days)&&p.days>0&&p.days<=42)||!(Number.isInteger(p.before||0)&&(p.before||0)>=0&&(p.before||0)<=6))return [...bad,'기간(days, before)이 맞지 않습니다'];
  for(const u of p.undecided||[]){keys(u,'undecided','정하지 않은 값');bad.push(`아직 정하지 않은 값: ${u.what} (${(u.options||[]).join(' / ')||'문서에 없음'})`)}
  const text=JSON.stringify(p);
  if(/등록번호|생년월일|주민|환자명|진료의/.test(text)||/(^|[^\d])\d{7,}([^\d]|$)/.test(text))bad.push('이름, 등록번호, 생년월일 같은 개인정보로 보이는 내용이 있습니다');
  const O={}, V={};
  for(const o of p.orders||[]){
    const w=`처방 ${o.name||o.id}`;keys(o,'order',w);src(o,w);
    if(!o.id||O[o.id])bad.push(`${w}: id가 없거나 겹칩니다`);O[o.id]=o;
    if(!o.name||!o.route)bad.push(`${w}: 약 이름이나 투여 방법이 없습니다`);
    if(o.route===ORAL){if(!(Number.isInteger(o.perDay)&&o.perDay>0))bad.push(`${w}: 하루 횟수가 없습니다`);if(!o.dose)bad.push(`${w}: 한 번 먹는 양이 없습니다`)}
    else for(const k of['dose','perDay','supplyDays','total','sig'])if(k in o)bad.push(`${w}: 주사에는 용량과 용법(${k})을 적지 않습니다`);
    if([o.dose,o.perDay,o.supplyDays,o.total].includes('*'))bad.push(`${w}: 처방에 "*"로 적힌 값이 있습니다. 확인해서 넣거나 undecided에 적습니다`);
    if(o.route===ORAL){if(o.days||o.dates)bad.push(`${w}: 먹는 날은 처방이 아니라 안내(guides)에 적습니다`)}else if(o.days==='daily')bad.push(`${w}: 주사는 날짜를 하나씩 적습니다`);else nums(daysOf(p,o),w);
  }
  if(!(p.orders||[]).length)bad.push('처방이 없습니다');
  for(const v of p.visits||[]){const w=`방문 ${v.date}`;keys(v,'visit',w);src(v,w);if(!okD(v.date)){bad.push(`${w}: 날짜가 아닙니다`);continue}if(v.time&&!okT(v.time))bad.push(`${w}: 시각은 HH:MM으로 적습니다`);if('open'in v&&v.open!==true&&!/^\d\d:\d\d~\d\d:\d\d$/.test(v.open))bad.push(`${w}: open은 운영시간(HH:MM~HH:MM)이나 true(시간을 적지 않고 "운영시간 이내")로 적습니다`);if(v.unknown&&(v.open||v.time))bad.push(`${w}: 시각이나 open이 있는데 unknown이 켜져 있습니다. 받은 답 하나만 적습니다`);const n=dayOf(p,v.date);if(V[n])bad.push(`${w}: 두 번 있습니다`);if(!dayList(p).includes(n))bad.push(`${w}: 일정 기간 밖입니다`);V[n]=v}
  const shots=new Set((p.orders||[]).filter(o=>o.route!==ORAL).flatMap(o=>daysOf(p,o)));
  for(const n of shots)if(!V[n])bad.push(`${name(dateOf(p,n))}: 주사가 있는데 병원 예약이 없습니다`);
  for(const n of Object.keys(V))if(!shots.has(+n)&&!V[n].what)bad.push(`${name(dateOf(p,+n))}: 병원 예약이 있는데 주사가 없습니다. 주사가 아니면 무엇을 하는지 what에 적습니다`);
  const G={};
  for(const g of p.guides||[]){
    const o=O[g.order], w=`안내 ${o?.name||g.order}`;keys(g,'guide',w);src(g,w);
    if(!o){bad.push(`${w}: 처방에 없는 약입니다`);continue}
    if(gap(g.at)){if(gap(g.at)*o.perDay!==24)bad.push(`${w}: "${g.at[0]}"은 처방의 하루 ${o.perDay}회와 맞지 않습니다`)}
    else if((g.at||[]).some(a=>/시간\s*(간격|마다)/.test(a)))bad.push(`${w}: 간격은 "12시간 간격"처럼 그 말 하나만 적습니다`);
    else if(!Array.isArray(g.at)||g.at.length!==o.perDay)bad.push(`${w}: 먹는 때가 ${g.at?.length||0}개인데 처방은 하루 ${o.perDay}회입니다`);
    if(!g.days&&!g.dates){bad.push(`${w}: 먹는 날이 없습니다`);continue}const l=daysOf(p,g);nums(l,w);(G[g.order]??=[]).push(...l);
    for(const a of g.at||[])if(typeof a==='object'){if(!(a.beforeVisit>0))bad.push(`${w}: 먹는 때를 읽을 수 없습니다`);else for(const n of l)if(!V[n])bad.push(`${w}: ${n}일은 예약이 없어 "예약 ${span(a.beforeVisit)} 전"을 쓸 수 없습니다`);else if(V[n].time&&mins(V[n].time)<a.beforeVisit)bad.push(`${w}: ${n}일 먹는 시각이 전날로 넘어갑니다`)}
  }
  for(const o of p.orders||[]){const l=G[o.id]||[];if(o.route===ORAL&&!l.length)bad.push(`${o.name}: 복용 안내가 없습니다`);if(o.route!==ORAL&&l.length)bad.push(`${o.name}: 주사에는 복용 안내를 적지 않습니다`);if(new Set(l).size<l.length)bad.push(`${o.name}: 같은 날의 복용 안내가 두 번 있습니다`)}
  if(p.next){keys(p.next,'next','다음 진료');src(p.next,'다음 진료');if(!okD(p.next.date))bad.push('다음 진료: 날짜가 아닙니다');if(p.next.time&&!okT(p.next.time))bad.push('다음 진료: 시각은 HH:MM으로 적습니다');for(const t of p.next.tests||[]){keys(t,'test',`검사 ${t.name}`);src(t,`검사 ${t.name}`);}if(p.next.before&&okT(p.next.time||'')&&mins(p.next.time)<p.next.before)bad.push('다음 진료: 오실 시각이 전날로 넘어갑니다')}
  // 문서에 흔히 없는 값: 비워 둔 채 지나가지 않게 멈춘다. 사용자가 모른다고 답했을 때만 unknown을 켠다
  const ask=t=>`${t} 사용자에게 묻고 답을 기다립니다. 모른다고 하면 unknown을 true로 적습니다`;
  for(const v of p.visits||[])if(!v.time&&!v.open&&!v.unknown)bad.push(`방문 ${v.date}: 예약 시각이 없습니다. 사용자에게 묻고 답을 기다립니다. "운영시간 이내 아무 때나"이면 open을 true로, 시간을 적어 주면 open에 그 시간을, 모른다고 하면 unknown을 true로 적습니다`);
  if((p.visits||[]).some(v=>v.open===true)&&![...(p.review?.open||[]),...(p.review?.basis||[])].some(r=>/운영시간.*적지 않/.test(r.join(' '))))bad.push('운영시간을 적지 않고 "운영시간 이내"로만 나오는 날이 있습니다. 2쪽(review.basis)에 "운영시간은 적지 않았음"을 남깁니다');
  if(p.next?.tests?.length){
    if(p.next.tests.some(t=>'before'in t||'due'in t))bad.push('다음 진료: 오실 시각은 검사마다 적지 않고 next.before에 하나만 적습니다(진료 몇 분 전). 사용자에게 "진료 얼마 전에 오시게 할까요?"라고 묻습니다');
    else if(!p.next.before&&!p.next.unknown)bad.push(ask('다음 진료: 검사가 있습니다. 진료 몇 분 전에 오시게 할지(next.before)를'));
  }else if(p.next?.before)bad.push('다음 진료: 검사가 없는데 before가 있습니다');
  if(p.next?.before&&!(Number.isInteger(p.next.before)&&p.next.before>0))bad.push('다음 진료: before는 분으로 적습니다(2시간이면 120)');
  if(!p.example&&!(typeof p.confirm==='string'&&p.confirm.trim()))bad.push('먹는 약 가운데 문서와 다르게 먹는 약이 있는지, 매일 먹는 약을 언제 시작하는지 사용자에게 묻습니다. 받은 답을 confirm에 적습니다');
  if(!p.example)for(const g of p.guides||[])if(((g.at||[]).length>1||O[g.order]?.perDay>1)&&!(typeof g.confirm==='string'&&g.confirm.trim()))bad.push(`${O[g.order]?.name||g.order}: 하루 ${O[g.order]?.perDay||g.at.length}번 먹는 약입니다. 먹는 때를 사용자에게 따로 묻고, 받은 답을 안내의 confirm에 적습니다`);
  // 환자가 보는 양에 Tab, Cap 같은 의료진용 영문 표기를 쓰지 않는다. mg, mL 같은 단위는 둔다
  const eat=(p.orders||[]).filter(o=>o.route===ORAL&&o.dose), says={};
  for(const o of eat){
    const en=(String(o.dose).match(/[A-Za-z]+/g)||[]).filter(x=>!/^(k|m|mc|u|n)?g$|^[mdu]?l$|^cc$|^(m?iu|meq|mmol|kcal)$/i.test(x));
    if(en.length)bad.push(`${o.name} ${o.dose}: "${en.join(', ')}"는 의료진용 표기입니다. 안내문에 적힌 우리말(알, 정, 포 등)로 적습니다. 안내문에도 없으면 Tab은 정, Cap은 캡슐, pkg는 포로 적습니다. 숫자는 바꾸지 않습니다`);
    const w=/(알|정|캡슐)$/.exec(plain(o.dose))?.[1];if(w)(says[plain(o.name)]??=new Set()).add(w);
  }
  for(const[k,w]of Object.entries(says))if(w.size>1)bad.push(`${k}: 세는 말이 ${[...w].join(', ')}로 섞여 있습니다. 한 가지로만 적습니다(처방전의 말, 없으면 안내문의 말)`);
  // 이름에 설명을 붙이지 않는다
  for(const x of[...(p.orders||[]),...(p.next?.tests||[])])if(/[()（）\[\]]/.test(x.name||''))bad.push(`${x.name}: 이름에는 이름만 적습니다. 괄호 설명은 빼고, 필요하면 2쪽에 적습니다`);
  // "가스터 정 1정"처럼 겹치지 않게 이름 뒤에 따로 붙은 제형 말은 뺀다. "츄어블 정"처럼 먹는 방법과 함께 적힌 것과 붙여 쓴 이름은 둔다
  for(const o of eat)if(/\s(정|캡슐)$/.test(o.name||'')&&!/(츄어블|서방|붕해|설하|발포|장용)\s*(정|캡슐)$/.test(o.name))bad.push(`${o.name}: 이름 뒤의 "정", "캡슐"은 뺍니다(예: 가스터 정 → 가스터). 세는 말은 dose에만 적습니다`);
  // 문서와 다르게 정한 값은 2쪽에 남아야 한다
  for(const x of[...(p.orders||[]),...(p.guides||[])])if(x.doc){const n=x.name||O[x.order]?.name;if(!(p.review?.open||[]).some(r=>r.join(' ').includes(n)))bad.push(`${n}: 문서와 다른 값인데(${x.doc}) 확인이 필요한 사항(review.open)에 없습니다`)}
  if(!p.review?.open||!p.review?.basis?.length)bad.push('의료진 검토 사항(review.open, review.basis)이 없습니다');
  return bad;
}

// 틀렸다고 할 수는 없으나 사람이 볼 점: 처방 일수와 안내한 날 수를 견준다
function notes(p){
  const out=[];
  for(const o of p.orders)if(o.route===ORAL&&Number.isInteger(o.supplyDays)){const l=p.guides.filter(g=>g.order===o.id).flatMap(g=>daysOf(p,g)).length;
    if(isDaily(p,o)?o.supplyDays<p.days:o.supplyDays!==l)out.push(`${o.name} ${o.dose}: 처방은 ${o.supplyDays}일분인데 이 일정에는 ${l}일 먹는 것으로 되어 있습니다`)}
  // 찾아서 알리기만 한다. 어떻게 적을지는 의료진이 정한다
  const meds=p.orders.filter(o=>o.route===ORAL), stem=x=>plain(x).replace(/[\d.,]+(mg|mcg|㎎|㎍|µg|μg|g|밀리그램|밀리그람)/gi,''), pair=(f,g)=>{const by={};for(const o of meds)(by[f(o)]??=[]).push(o);return Object.values(by).filter(l=>new Set(l.map(g)).size>1)};
  for(const l of pair(o=>stem(o.name),o=>plain(o.name)))out.push(`${[...new Set(l.map(o=>o.name))].join(', ')}: 이름의 함량만 다릅니다. 같은 약인지, 어떻게 적을지 의료진에게 물었는지 봅니다`);
  for(const l of pair(o=>plain(o.name)+'|'+much(o),o=>o.perDay))out.push(`${l[0].name} ${l[0].dose}: 양은 같은데 하루 횟수가 ${l.map(o=>o.perDay+'회').join(', ')}로 다릅니다. 의료진에게 물었는지 봅니다`);
  if(p.next&&iso(dateOf(p,p.days+1))!==p.next.date)out.push(`다음 진료 예약은 ${md(at(p.next.date))}이고, 이 일정(${p.days}일)이 끝난 다음 날은 ${md(dateOf(p,p.days+1))}입니다. 다음 주기 첫날이 예약과 다르면 2쪽에 적습니다`);
  for(const g of changed(p)){const o=p.orders.find(o=>o.id===g.order);out.push(`${o.name} ${o.dose}: 처음 먹는 양과 달라 빨갛게 표시합니다(${daysOf(p,g).map(n=>md(dateOf(p,n))).join(', ')}). 문서와 맞는지 봅니다`)}
  for(const v of p.visits||[])if(!v.time)out.push(`${v.date}: 예약 시각이 문서에 없습니다`);
  for(const v of p.visits||[])if(!v.place)out.push(`${v.date}: 방문 장소가 없습니다`);
  return out;
}

// ---------- 그리기
const red=x=>`<span class="r">${x}</span>`, li=(a,b)=>`<li><b>${a}</b><span>${b}</span></li>`, list=x=>`<ul>${x.join('')}</ul>`;
function page1(p,live,phone){
  const DAYS=dayList(p), D=n=>dateOf(p,n), today=iso(new Date()), O=Object.fromEntries(p.orders.map(o=>[o.id,o]));
  const V=Object.fromEntries((p.visits||[]).map(v=>[dayOf(p,v.date),v])), VISIT=DAYS.filter(n=>V[n]);
  const inj=p.orders.filter(o=>o.route!==ORAL), daily=p.orders.filter(o=>isDaily(p,o));
  // 바뀐 양은 도구가 스스로 굵은 빨강으로 보인다. 양이 한 가지뿐인 약만 strong을 따른다
  const hot=changed(p), kinds=o=>new Set(p.orders.filter(x=>x.route===ORAL&&plain(x.name)===plain(o.name)).map(much)).size;
  const amt=(o,g)=>(g?hot.has(g):p.guides.some(x=>x.order===o.id&&hot.has(x)))||(o.strong&&kinds(o)===1)?red(`<b>${esc(o.dose)}</b>`):esc(o.dose);
  // 그날 먹는 약: 처방 순서대로 [{o, at:[먹는 때]}]
  const got=n=>p.orders.filter(o=>o.route===ORAL&&!isDaily(p,o)).flatMap(o=>p.guides.filter(g=>g.order===o.id&&daysOf(p,g).includes(n)).map(g=>({o,g,at:g.at})));
  // 병원 시각: 예약 시각, "운영시간 이내"(적어 준 시간이 있으면 함께), "시간 확인 요망" 가운데 하나. 달력 칸은 줄을 나누고(visit), 목록은 한 줄로 적는다(visitLine)
  const ASK='시간 확인 요망', IN='운영시간 이내', hours=n=>typeof V[n].open==='string'?esc(V[n].open):'', nb=x=>`<span class="nb">${x}</span>`;
  const visit=n=>V[n].time?clock(V[n].time):V[n].open?nb(IN)+(hours(n)?`<br>${nb(hours(n))}`:''):nb(ASK);
  const visitLine=n=>V[n].time?clock(V[n].time):V[n].open?IN+(hours(n)?` ${nb(`(${hours(n)})`)}`:''):ASK;
  // 운영시간까지 세 줄이 되는 주는 그 주의 칸을 모두 세 줄로 맞춰 약 이름의 높이를 같게 한다
  const week=n=>Math.floor((DAYS.indexOf(n)+(p.before&&p.before<7?7-p.before:0))/7), tall=new Set(VISIT.filter(n=>!V[n].time&&hours(n)).map(week));
  const when=(a,n)=>typeof a==='string'?esc(a):V[n]?.time?clock(V[n].time,a.beforeVisit):`예약 ${span(a.beforeVisit)} 전`;
  const cell=n=>got(n).map(({o,g,at})=>`${esc(o.name)} ${amt(o,g)}${at.length>1||gap(at)?`씩 ${gap(at)?o.perDay:at.length}회`:''}`).join('<br>');
  const both=l=>l.every(x=>/^\S+ 식후$/.test(x))?l.map(x=>x.slice(0,-3)).join(', ')+' 식후':l.join(', ');
  // 날짜별 한 줄: 한 번 먹는 약은 먹는 때로 묶고, 여러 번 먹는 약은 "아침, 저녁 식후 ○○ 1알씩"처럼 따로 적는다
  const line=n=>{
    const one={},many=[];
    for(const{o,g,at}of got(n)){const l=at.map(a=>when(a,n));l.length>1||gap(at)?many.push(`${red(both(l))} ${esc(o.name)}&nbsp;${amt(o,g)}씩`):(one[l[0]]??=[]).push(`${esc(o.name)}&nbsp;${amt(o,g)}`)}
    return [...Object.entries(one).map(([a,l])=>`${red(a)} ${l.join(', ')}`),...many].map(x=>`<span class="gr">${x}</span>`).join('<span class="pl"> + </span>')};
  const isNow=n=>live&&iso(D(n))===today, cnt=n=>`${n}일${isNow(n)?' <b>오늘</b>':''}`, sd=n=>`${D(n).getMonth()+1}/${D(n).getDate()}`, wd=n=>W[D(n).getDay()];
  const dailyAt=o=>both(p.guides.filter(g=>g.order===o.id).flatMap(g=>g.at).map(a=>when(a,0)));
  // 검사: 이름을 늘어놓지 않고 "검사 있음 (진료 2시간 전)" 한 줄로 적는다. 이름과 장소는 맨 아래에 있다
  // 예전에 보낸 링크는 before나 due가 검사마다 있다. 가장 이른 것 하나로 보인다
  const tests=()=>{const l=p.next.tests||[],b=p.next.before||Math.max(0,...l.map(t=>t.before||0)),k=b?`진료 ${span(b)} 전`:l.some(t=>t.due)?esc(l.find(t=>t.due).due):'';return `검사 있음${k?` (${b?red(k):k})`:''}`};
  // 놓는 방법: 처음 나온 투여 방법끼리 모은다
  const routes=[...new Set(inj.map(o=>o.route))], ways=routes.flatMap(r=>[...new Map(inj.filter(o=>o.route===r).map(o=>[o.name,o])).values()]);
  // 방문 장소: 주사 맞는 날의 장소가 모두 같으면 제목 옆에 한 번, 다르면 날짜마다 적는다
  const INJ=VISIT.filter(n=>inj.some(o=>daysOf(p,o).includes(n))), one=new Set(INJ.map(n=>V[n].place||'')).size===1&&V[INJ[0]].place, where=n=>V[n].place?` (${esc(V[n].place)})`:'';
  const etc=VISIT.filter(n=>V[n].what);
  const shots=(inj.length?`<h3>날짜별 주사${one?` <span class="at">(방문장소: ${esc(one)})</span>`:''}</h3>${list(INJ.map(n=>li(name(D(n)),[...new Set(inj.filter(o=>daysOf(p,o).includes(n)).map(o=>esc(o.name)))].join(', ')+(one?'':where(n)))))}
<h4>놓는 방법과 걸리는 시간</h4>${list(ways.map(o=>li(esc(o.name),esc(o.route)+(o.time?`, ${o.strong?red(`<b>${esc(o.time)}</b>`):esc(o.time)}`:''))))}`:'')+(!phone&&etc.length?`<h4>그 밖의 병원 방문</h4>${list(etc.map(n=>li(name(D(n)),esc(V[n].what)+where(n))))}`:'');
  // 다음 진료일에 갈 곳: 인쇄물 1쪽과 휴대폰 화면의 맨 아래. 장소가 하나도 없으면 나오지 않는다
  const go=p.next?[...(p.next.tests||[]),{name:'진료',place:p.next.place}].filter(x=>x.place):[];
  const places=go.length?`<div class="k3"><h3>${name(at(p.next.date))} 검사와 진료 장소</h3>${list(go.map(x=>li(esc(x.name),esc(x.place))))}</div>`:'';
  const busy=DAYS.filter(n=>V[n]||got(n).length), rel=DAYS.filter(n=>got(n).length), related=list(rel.map(n=>li(name(D(n)),line(n))));
  const title=esc(p.title), per=`${name(D(1))} ~ ${name(D(p.days))}`, from=`(${md(D(1))}부터 매일)`;
  if(phone){
    const by={};for(const o of daily)(by[`${dailyAt(o)} ${amt(o)}|${o.perDay}`]??=[]).push(o);
    return `<h2>${title}</h2><p class="per">${per}</p>
${daily.length?`<h3><span class="bl">매일 먹는 약</span> ${from}</h3><ul class="dly">${Object.entries(by).map(([k,l])=>li(l.map(o=>esc(o.name)).join(', '),k.split('|')[0]+(l.length>1||l[0].perDay>1?'씩':''))).join('')}</ul>`:''}
<h3>일정</h3>
${busy.map(n=>`<div class="dr${isNow(n)?' now':''}"${isNow(n)?' aria-current="date"':''}><div><strong>${sd(n)}</strong><small>${wd(n)}요일</small><small>${cnt(n)}</small></div><div class="h r">${V[n]?`병원<br>${visit(n)}`:''}</div><div>${cell(n)}</div></div>`).join('')}
<h3>병원 방문하는 날</h3>${list([...VISIT.map(n=>li(name(D(n)),`${red(`<b>${visitLine(n)}</b>`)} ${V[n].what?esc(V[n].what)+where(n):'주사'}`)),p.next?li(name(at(p.next.date)),`${red(`<b>${p.next.time?clock(p.next.time):ASK}</b>`)} 다음 진료${p.next.tests?.length?`<br>${tests()}`:''}`):''])}
${shots}
${rel.length?`<h3 class="r">주사 일정과 관계되는 약</h3>${related}`:''}
${places}`;
  }
  return `<div><div class="top"><div><h2>${title}</h2><p class="per">${per}${p.example?" · <b>지어낸 예시</b>":""}</p></div>${p.next?`<div class="nx"><b>다음 진료일<br>${name(at(p.next.date))} ${red(p.next.time?clock(p.next.time):ASK)}${p.next.tests?.length?`<br>${tests()}`:''}</b></div>`:''}</div>
${daily.length?`<div class="al"><span class="bl">매일 먹는 약:</span> ${daily.map(o=>esc(o.name)).join(', ')} ${from}</div>`:''}
<div class="cal"><div class="g wd">${DAYS.filter(n=>n>0).slice(0,7).map(n=>`<span>${wd(n)}</span>`).join('')}</div>
<div class="g">${p.before&&p.before<7?`<span style="grid-column:span ${7-p.before}"></span>`:''}${DAYS.map(n=>`<div class="c${isNow(n)?' now':''}"><strong>${sd(n)}</strong><small>${cnt(n)}</small><span class="h r${tall.has(week(n))?' h3':''}">${V[n]?`병원<br>${visit(n)}`:''}</span>${cell(n)}</div>`).join('')}</div></div>
<div class="k3">${shots}</div>
<h3>먹는 약</h3>${rel.length?`<h4 class="r">주사 일정과 관계되는 약</h4>${related}`:''}
${daily.length?`<div class="k3"><h4 class="bl">주사 일정과 관계없는 약</h4>${list(daily.map(o=>li(esc(o.name),`${dailyAt(o)} ${amt(o)}${o.perDay>1?'씩':''}`)))}</div>`:''}
${places}</div>`;
}
// 2쪽: 의료진 검토 사항. 글은 문서를 읽은 쪽이 plan.review에 적는다
const page2=p=>`<div class="p2"><h2>의료진 검토 사항</h2>
<h3>확인이 필요한 사항</h3>${p.review.open.length?list(p.review.open.map(([a,b])=>li(esc(a),esc(b)))):'<p>없음</p>'}
<h3>일정표 작성 근거</h3>${list(p.review.basis.map(([a,b])=>li(esc(a),esc(b))))}</div>`;
// 환자 화면에 넣을 것만 남긴다: 출처와 검토 사항을 뺀다
function forPatient(p){const{review,undecided,confirm,...o}=structuredClone(p);for(const x of[...o.orders,...o.guides,...(o.visits||[]),...(o.next?[o.next,...(o.next.tests||[])]:[])])for(const k of['src','doc','unknown','confirm','supplyDays','total','sig'])delete x[k];return o}
// 환자용 링크: 주소의 # 뒤에 압축해서 담는다. 서버로 가지 않지만 암호가 아니다
const pipe=async(b,s)=>new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(s)).arrayBuffer());
const sum=x=>{let h=2166136261;for(const c of x)h=Math.imul(h^c.charCodeAt(0),16777619);return(h>>>0).toString(16).padStart(8,'0')};
async function encode(p){const b=await pipe(new TextEncoder().encode(JSON.stringify(forPatient(p))),new CompressionStream('deflate-raw'));let s='';for(const c of b)s+=String.fromCharCode(c);s=btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');return `2.${s}.${sum(s)}`}
async function decode(t){const m=/^2\.([\w-]+)\.([0-9a-f]{8})$/.exec(t);if(!m||sum(m[1])!==m[2])return null;try{return JSON.parse(new TextDecoder().decode(await pipe(Uint8Array.from(atob(m[1].replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)),new DecompressionStream('deflate-raw'))))}catch{return null}}
return{check:p=>{try{return check(p)}catch(e){return [`형식을 읽을 수 없습니다: ${e.message}`]}},notes,iso,forPatient,encode,decode,view:p=>`<div class="ph">${page1(p,true,true)}</div><div class="wd1">${page1(p,true)}</div>`,sheet:p=>page1(p,false)+page2(p)};
})();
