// 환자 화면(index.html)과 병원 화면(hospital.html)이 함께 쓴다
const DVD=(()=>{
const W='일월화수목금토';
const DAYS=[-1,...Array.from({length:21},(_,i)=>i+1)];
// 요법 표: 약, 투여일, 용량은 여기에만 적는다. 출처는 「항암화학요법(D-VD) 안내」의 쪽
// at: 아침 식후 | 예약 전 | 저녁 | {ask}  amt: 용량 | {ask}  ask는 작성 화면에서 고르는 값
const DAILY=DAYS.filter(n=>n>0), GAS=[1,2,4,5,8,9,11,12,15,16];
const REG={
  before:60, // 예약 몇 분 전에 먹는지 (3쪽)
  inj:[
    {name:'다잘렉스',days:[1,8,15],how:'정맥주사',note:'6시간 이상',src:'1쪽 표'},
    {name:'벨킨',days:[1,4,8,11],how:'피하주사, 10초 내외',src:'1쪽 표'},
    {name:'덱사메타손',days:[1,4,8,11,15],how:'정맥주사, 15분 내외',src:'1쪽 표'}],
  meds:[
    {name:'싱귤레어',src:'3쪽',take:[{days:[-1],at:'저녁',amt:'1알'},{days:[1],at:'예약 전',amt:'1알'}]},
    {name:'트라몰',src:'3쪽',take:[{days:[1,8,15],at:'예약 전',amt:'2알'}]},
    {name:'덱사하이',src:'1쪽 표, 3쪽',take:[{days:[2,5,9,12],at:'아침 식후',amt:{ask:'dexa'}},{days:[16],at:'아침 식후',amt:'1정',mark:true}]},
    {name:'가스터',src:'3쪽',take:[{days:GAS,at:'아침 식후',amt:'1알'},{days:GAS,at:{ask:'gas'},amt:'1알'}]},
    {name:'에크로바',src:'3쪽',take:[{days:DAILY,at:'아침 식후',amt:'1알'}]},
    {name:'셉트린',src:'3쪽',take:[{days:DAILY,at:'아침 식후',amt:'1알'}]},
    {name:'칼디업',src:'3쪽',take:[{days:DAILY,at:'아침 식후',amt:'1알'}]}],
  ask:{
    dexa:{med:'덱사하이',title:'덱사하이 용량',options:['2.5정','5정'],none:'용량 확인 필요'},
    gas:{med:'가스터',title:'가스터 두 번째 먹는 때',options:['저녁 식후','취침 전'],none:'저녁 식후인지 취침 전인지 확인 필요'}},
  // 인쇄물 2쪽. need: 이 약을 골랐을 때만
  check:[
    {need:'덱사하이',t:'덱사하이 용량',x:v=>`덱사메타손 주사 다음 날 먹는 양이 1쪽은 2.5정, 3쪽은 5알로 다릅니다. 이 일정표에는 작성자가 고른 ${v.dexa}으로 적었습니다.`},
    {need:'가스터',t:'가스터 먹는 때',x:v=>`3쪽에는 “아침 식후/ 취침전”으로 적혀 있습니다. 이 일정표에는 작성자가 고른 때(아침 식후, ${v.gas})를 적었습니다.`},
    {t:'매일 먹는 약의 시작일',daily:true,x:()=>'안내문에 며칠부터 먹는지 없어 첫 주사일부터로 적었습니다.'},
    {t:'세모(△) 표시',x:()=>'15일째 덱사메타손 주사와 16일째 덱사하이에 있으나, 1~3쪽에 뜻이 없습니다.'},
    {t:'주사약 용량',x:()=>'1~3쪽에 적혀 있지 않습니다.'},
    {t:'다잘렉스 주사 시간',x:()=>'1쪽 표는 6시간 이상, 3쪽은 3~6시간입니다. 이 일정표는 1쪽 표를 따랐습니다.'},
    {t:'반복 간격',x:()=>'1쪽 표는 1~8차가 3주마다인데, 같은 쪽 그림 위에는 “4주마다 반복”이라고 있습니다. 이 일정표는 표를 따랐습니다.'}],
  basis:[
    ['문서','약과 주사는 「항암화학요법(D-VD) 안내」 1~3쪽을 따랐습니다. 1차만 담았습니다.'],
    ['주사','방법과 시간은 1쪽 표, 날짜는 1쪽 표와 1·2쪽 [1~3차] 그림을 따랐습니다.'],
    ['먹는 약','덱사하이는 1쪽 표와 3쪽, 나머지 약의 용량과 먹는 날은 3쪽을 따랐습니다.']]
};
const MEDS=REG.meds.map(m=>m.name), ASK=Object.keys(REG.ask), HK=['h0','h1','h2','h3'], TXT=['nd','nt','nn','nh',...HK];
const VISIT=DAYS.filter(n=>REG.inj.some(i=>i.days.includes(n)));
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const at=(s,k=0)=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d+k)};
const okD=s=>typeof s==='string'&&/^20\d\d-\d\d-\d\d$/.test(s)&&iso(at(s))===s;
const okT=s=>typeof s==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(s);
const today0=()=>at(iso(new Date()));
const name=d=>`${d.getMonth()+1}월 ${d.getDate()}일(${W[d.getDay()]})`;
const clock=(t,minus=0)=>{const[h,m]=t.split(':').map(Number),x=(h*60+m-minus+1440)%1440,H=Math.floor(x/60),M=x%60;return `${H<12?'오전':'오후'} ${H%12||12}시${M?` ${M}분`:''}`};
const blank=()=>({start:'',times:{},meds:[],dexa:'',gas:'',nd:'',nt:'',nn:'',nh:'',h0:'',h1:'',h2:'',h3:''});
// 지어낸 예시: 여는 날을 첫 주사일로 삼는다
const example=()=>({start:iso(today0()),times:{1:'14:00',8:'14:00',15:'13:30'},meds:[...MEDS],dexa:'2.5정',gas:'저녁 식후',nd:iso(at(iso(today0()),26)),nt:'15:00',nn:'채혈',nh:'1',place:'본관 2층 주사실',go:[['채혈','본관 1층 채혈실'],['진료','본관 1층 외래']],h0:'08:00',h1:'17:00',h2:'09:00',h3:'12:00'});
function clean(v){
  if(!v||typeof v!=='object'||!okD(v.start))return null;
  const b=blank();b.start=v.start;
  for(const n of VISIT)if(okT(v.times?.[n]))b.times[n]=v.times[n];
  b.meds=MEDS.filter(m=>Array.isArray(v.meds)&&v.meds.includes(m));
  for(const k of ASK)if(REG.ask[k].options.includes(v[k]))b[k]=v[k];
  if(/^([1-9]|1[0-2])$/.test(v.nh))b.nh=String(v.nh);
  for(const[a,z]of[['h0','h1'],['h2','h3']])if(okT(v[a])&&okT(v[z])&&v[a]<v[z]){b[a]=v[a];b[z]=v[z]}
  if(okD(v.nd))b.nd=v.nd;if(okT(v.nt))b.nt=v.nt;if(typeof v.nn==='string')b.nn=v.nn.slice(0,40);if(typeof v.place==='string')b.place=v.place.slice(0,40);if(Array.isArray(v.go))b.go=v.go;
  return b;
}
// 문서와 링크를 만들기 전에 정해야 할 것
const left=v=>[!v.meds.length&&'처방받은 약',...ASK.map(k=>v.meds.includes(REG.ask[k].med)&&!v[k]&&REG.ask[k].title)].filter(Boolean);
const sum=x=>{let h=2166136261;for(const c of x)h=Math.imul(h^c.charCodeAt(0),16777619);return(h>>>0).toString(16).padStart(8,'0')};
// 환자용 링크: 주소의 # 뒤에 "1.내용.검사값"을 붙인다. # 뒤는 웹 서버로 보내지지 않는다
// 내용은 암호가 아니라 글자만 바꾼 것이다. 이름, 등록번호, 생년월일을 담는 자리는 없다
// 약과 고른 값은 REG 안의 순서 번호로 담는다. 순서나 용량을 바꾸면 이미 준 링크의 뜻이 달라지므로 앞 번호 1을 올리고 옛 표를 남긴다
const VER='1', short=x=>x.replace(/[-:]/g,''), toT=x=>x&&`${x.slice(0,2)}:${x.slice(2)}`, toD=x=>x&&`20${x.slice(0,2)}-${x.slice(2,4)}-${x.slice(4)}`;
function encode(v){
  const x=[short(v.start).slice(2),VISIT.map(n=>short(v.times[n]||'')).join(),v.meds.map(m=>MEDS.indexOf(m)).join(''),...ASK.map(k=>v[k]?REG.ask[k].options.indexOf(v[k]):''),short(v.nd).slice(2),short(v.nt),v.nh,HK.map(k=>short(v[k])).join(),v.nn].join('|');
  const b=btoa(String.fromCharCode(...new TextEncoder().encode(x))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  return `${VER}.${b}.${sum(b)}`;
}
function decode(text){
  const m=/^#?1\.([\w-]+)\.([0-9a-f]{8})$/.exec(text);if(!m||sum(m[1])!==m[2])return null;
  try{
    const f=new TextDecoder().decode(Uint8Array.from(atob(m[1].replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))).split('|'), k=ASK.length;
    const t=f[1].split(','), h=f[6+k].split(','), v={start:toD(f[0]),times:{},meds:[...f[2]].map(i=>MEDS[i]),nd:toD(f[3+k]),nt:toT(f[4+k]),nh:f[5+k],nn:f.slice(7+k).join('|')};
    VISIT.forEach((n,i)=>{if(t[i])v.times[n]=toT(t[i])});HK.forEach((a,i)=>v[a]=toT(h[i]));ASK.forEach((a,i)=>v[a]=REG.ask[a].options[f[3+i]]||'');
    const c=clean(v);return c&&!left(c).length?c:null;
  }catch{return null}
}
let S=example();
const dateOf=n=>at(S.start,n<0?n:n-1);
// 진료 전 검사: 시각을 셈할 수 있으면 시각으로, 아니면 몇 시간 전으로
function tests(){
  const h=+S.nh, ok=h&&S.nt&&+S.nt.slice(0,2)>=h;
  return `${esc(S.nn)}${h?` (<span class="w">${ok?clock(S.nt,h*60):`진료 ${h}시간 전`}</span>까지)`:''}`;
}
const hoursOf=(v,n)=>dateOf(n).getDay()%6?[v.h0,v.h1]:[v.h2,v.h3];
// 1쪽 환자용. 넓은 화면과 인쇄물이 함께 쓴다. live면 오늘을 표시하고, phone이면 휴대폰 순서로 낸다
function page1(live,phone){
  const v=S, meds=REG.meds.filter(m=>v.meds.includes(m.name)), isD=m=>m.take[0].days===DAILY, daily=meds.filter(isD), rel=meds.filter(m=>!isD(m));
  const md=d=>`${d.getMonth()+1}월 ${d.getDate()}일`, red=x=>`<span class="r">${x}</span>`, val=x=>x.ask?v[x.ask]||red(`<b>${REG.ask[x.ask].none}</b>`):x, key=iso(today0());
  const got=n=>rel.flatMap(m=>m.take.filter(k=>k.days.includes(n)).map(k=>({m:m.name,at:val(k.at),amt:k.mark?red(`<b>${val(k.amt)}</b>`):val(k.amt)})));
  const hours=n=>hoursOf(v,n);
  const visit=n=>v.times[n]?clock(v.times[n]):hours(n)[0]?hours(n).join('<wbr>~'):'시간 확인';
  const cell=n=>{const by={};for(const x of got(n))(by[x.m]??=[]).push(x.amt);return Object.entries(by).map(([m,a])=>`${m} ${a[0]}${a.length>1?`씩 ${a.length}회`:''}`).join('<br>')};
  // 날짜별 한 줄: 한 번 먹는 약은 먹는 때로 묶고, 두 번 먹는 약은 "아침, 저녁 식후 가스터 1알씩"처럼 따로 적는다
  const line=n=>{
    const one={},many={},all=got(n);
    for(const x of all)(all.filter(y=>y.m===x.m).length>1?many[x.m]??=[]:one[x.at]??=[]).push(x);
    const when=a=>a==='예약 전'?(v.times[n]?clock(v.times[n],REG.before):`예약 ${REG.before/60}시간 전`):a;
    const both=l=>{const a=l.map(x=>when(x.at));return a.every(x=>/^\S+ 식후$/.test(x))?a.map(x=>x.slice(0,-3)).join(', ')+' 식후':a.join(', ')};
    return [...Object.entries(one).map(([a,l])=>`${red(when(a))} ${l.map(x=>`${x.m}&nbsp;${x.amt}`).join(', ')}`),
      ...Object.values(many).map(l=>`${red(both(l))} ${l[0].m}&nbsp;${l[0].amt}씩`)].map(x=>`<span class="gr">${x}</span>`).join('<span class="pl"> + </span>')};
  const isNow=n=>live&&iso(dateOf(n))===key, md2=n=>`${dateOf(n).getMonth()+1}/${dateOf(n).getDate()}`, wd=n=>W[dateOf(n).getDay()], cnt=n=>`${n}일${isNow(n)?' <b>오늘</b>':''}`;
  const li=(a,b)=>`<li><b>${a}</b><span>${b}</span></li>`, list=x=>`<ul>${x.join('')}</ul>`;
  const shots=`<h3>날짜별 주사${S.place?` <span class="at">(방문장소: ${esc(S.place)})</span>`:''}</h3>${list(VISIT.map(n=>li(name(dateOf(n)),REG.inj.filter(i=>i.days.includes(n)).map(i=>i.name).join(', '))))}
<h4>놓는 방법과 걸리는 시간</h4>${list(REG.inj.map(i=>li(i.name,i.how+(i.note?`, ${red(`<b>${i.note}</b>`)}`:''))))}`;
  const related=list(DAYS.filter(n=>got(n).length).map(n=>li(name(dateOf(n)),line(n)))), every=list(daily.map(m=>li(m.name,`${m.take[0].at} ${m.take[0].amt}`)));
  const places=v.nd&&v.go?`<div class="k3"><h3>${name(at(v.nd))} 검사와 진료 장소</h3>${list(v.go.map(x=>li(esc(x[0]),esc(x[1]))))}</div>`:'';
  // 휴대폰: 매일 먹는 약, 할 일이 있는 날만 상자로, 이어서 방문일, 주사, 관계되는 약
  if(phone)return `<h2>D-VD 1차 3주 캘린더</h2><p class="per">${name(dateOf(-1))} ~ ${name(dateOf(21))}</p>
${daily.length?`<h3><span class="bl">매일 먹는 약</span> (${md(dateOf(1))}부터 매일)</h3>${list(Object.entries(daily.reduce((o,m)=>{(o[m.take[0].at+'|'+m.take[0].amt]??=[]).push(m);return o},{})).map(([k,l])=>{const[a,q]=k.split('|');return li(l.map(m=>m.name).join(', '),`${a} ${q}${l.length>1?'씩':''}`)})).replace('<ul>','<ul class="dly">')}`:''}
<h3>일정</h3>
${DAYS.filter(n=>VISIT.includes(n)||got(n).length).map(n=>`<div class="dr${isNow(n)?' now':''}"${isNow(n)?' aria-current="date"':''}><div><strong>${md2(n)}</strong><small>${wd(n)}요일</small><small>${cnt(n)}</small></div><div class="h r">${VISIT.includes(n)?`병원<br>${visit(n)}`:''}</div><div>${cell(n)}</div></div>`).join('')}
<h3>병원 방문하는 날</h3>${list([...VISIT.map(n=>li(name(dateOf(n)),`${red(`<b>${visit(n)}</b>`)} 주사`)),v.nd?li(name(at(v.nd)),`${red(`<b>${v.nt?clock(v.nt):'시간 확인'}</b>`)} 다음 진료${v.nn?`<br>${tests().replace('class="w"','class="r"')}`:''}`):''])}
${shots}
${rel.length?`<h3 class="r">주사 일정과 관계되는 약</h3>${related}`:''}
${places}`;
  return `<div><div class="top"><div><h2>D-VD 1차 3주 캘린더</h2><p class="per">${name(dateOf(-1))} ~ ${name(dateOf(21))}</p></div>${v.nd?`<div class="nx"><b>다음 진료일<br>${name(at(v.nd))} ${v.nt?red(clock(v.nt)):''}${v.nn?`<br>${tests().replace('class="w"','class="r"')}`:''}</b></div>`:''}</div>
${daily.length?`<div class="al"><span class="bl">매일 먹는 약:</span> ${daily.map(m=>m.name).join(', ')} (${md(dateOf(1))}부터 매일)</div>`:''}
<div class="cal"><div class="g wd">${DAYS.slice(1,8).map(n=>`<span>${W[dateOf(n).getDay()]}</span>`).join('')}</div>
<div class="g"><span style="grid-column:span 6"></span>${DAYS.map(n=>`<div class="c${isNow(n)?' now':''}"><strong>${dateOf(n).getMonth()+1}/${dateOf(n).getDate()}</strong><small>${cnt(n)}</small><span class="h r">${VISIT.includes(n)?`병원<br>${visit(n)}`:''}</span>${cell(n)}</div>`).join('')}</div></div>
<div class="k3">${shots}</div>
<h3>먹는 약</h3>${rel.length?`<h4 class="r">주사 일정과 관계되는 약</h4>${related}`:''}
${daily.length?`<div class="k3"><h4 class="bl">주사 일정과 관계없는 약</h4>${every}</div>`:''}
${places}</div>`;
}
// 인쇄물: 1쪽과 2쪽 의료진 검토 사항
function sheet(){
  const v=S, daily=REG.meds.filter(m=>v.meds.includes(m.name)&&m.take[0].days===DAILY), any=VISIT.filter(n=>!v.times[n]), out=MEDS.filter(m=>!v.meds.includes(m));
  const li=(a,b)=>`<li><b>${a}</b><span>${b}</span></li>`, list=x=>`<ul>${x.join('')}</ul>`, hours=n=>hoursOf(v,n);
  return page1(false)+`<div class="p2"><h2>의료진 검토 사항</h2><p>환자에게 1쪽을 주기 전에 검토하세요. 쪽 번호는 「항암화학요법(D-VD) 안내」의 쪽입니다.</p>
<h3>확인이 필요한 사항</h3>${list([...REG.check.filter(c=>(!c.need||v.meds.includes(c.need))&&(!c.daily||daily.length)).map(c=>li(c.t,c.x(v))),
  any.length?li('예약 시간이 없는 날',`${any.map(n=>name(dateOf(n))).join(', ')}입니다. ${any.some(n=>hours(n)[0])?'작성자가 넣은 운영시간을 적었습니다. 공휴일은 구분하지 못하니 맞는지 확인합니다.':''}${any.some(n=>!hours(n)[0])?' 운영시간을 넣지 않은 날은 “시간 확인”으로 적었습니다.':''}`):'',
  out.length?li('고르지 않은 약',`${out.join(', ')}. 작성자가 처방받은 약으로 고르지 않아 일정표에 없습니다.`):''])}
<h3>일정표 작성 근거</h3>${list([...REG.basis.map(b=>li(...b)),
  li('작성자가 넣은 값','첫 주사일, 병원 시간, 운영시간, 처방받은 약, 다음 진료일과 검사입니다. 안내문에서 옮긴 값이 아닙니다.'),
  li('계산한 시각',`예약 전에 먹는 약은 예약 시간에서 ${REG.before/60}시간을 뺐습니다.${v.nn&&v.nh?` 검사는 작성자가 넣은 대로 진료 ${v.nh}시간 전까지로 적었습니다.`:''} 용량은 계산하지 않았습니다.`),
  li('칸의 작은 글씨','첫 주사일을 1일로 센 날입니다. 그 전날은 -1일이고 0일은 쓰지 않습니다.'),
  li('안내문과 다를 때','병원에서 만든 문서가 아닙니다. 병원의 지시와 다르면 병원의 지시를 따르세요.')])}</div>`;
}
// v를 그린 HTML. 넓은 화면과 휴대폰 화면을 함께 담고 CSS가 하나를 고른다
const view=v=>{S=v;return `<div class="ph">${page1(true,true)}</div><div class="wd1">${page1(true)}</div>`};
return{REG,MEDS,ASK,HK,TXT,VISIT,iso,at,okD,name,blank,example,clean,left,encode,decode,view,sheet:v=>{S=v;return sheet()}};
})();
