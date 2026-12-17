// Calendar time is persisted independently from the lighting preview.
const seasons=['春','夏','秋','冬'],daysPerSeason=7,secondsPerDay=3600
const crops=[
 {name:'草莓',months:[0],color:'#e64249'},
 {name:'土豆',months:[0,2],color:'#d7a05d'},
 {name:'番茄',months:[1],color:'#f05132'},
 {name:'西瓜',months:[1],color:'#5ea041'},
 {name:'玉米',months:[1,2],color:'#ffd742'},
 {name:'南瓜',months:[2],color:'#f0861e'},
 {name:'白菜',months:[2,3],color:'#aade73'},
 {name:'冬萝卜',months:[3],color:'#fff1d0'}
]
const fish=[
 {name:'鲫鱼',water:'河流'},{name:'鲤鱼',water:'湖泊'},{name:'海鲈',water:'海洋'},
 {name:'桃花鱼',water:'溪流',months:[0],when:'清晨'},
 {name:'香鱼',water:'河流',months:[1],when:'白天'},
 {name:'鲑鱼',water:'入海口',months:[2]},
 {name:'冰晶鱼',water:'湖泊',months:[3],weather:'雪天'}
]
function available(item,season){return !item.months||item.months.includes(season)}
function fishPool(season,water,when,weather){
 return fish.filter(f=>available(f,season)&&f.water===water&&(!f.when||f.when===when)&&(!f.weather||f.weather===weather))
}
function dateAt(day){
 return {year:1+Math.floor(day/28),season:Math.floor(day/daysPerSeason)%4,day:1+day%daysPerSeason}
}
const legacy=Number(s.target??s.hour??(s.night?22:11))
s.day=Number.isSafeInteger(s.day)&&s.day>=0?s.day:0
s.seconds=s.seconds??(Number.isFinite(legacy)?(legacy+24)%24:11)*150
s.auto=s.auto??true
s.planted=s.planted||{}
s.harvest=s.harvest||{}
delete s.target
s.hour=s.seconds/150
let darkness=0,previewHour=null,previewSeason=null
function currentSeason(){return dateAt(s.day).season}
function visualSeason(){return previewSeason??currentSeason()}
function pickSeed(){
 if(!crops.some(a=>a.name===s.seed&&available(a,currentSeason())))
  s.seed=crops.find(a=>available(a,currentSeason())).name
 $('bar').children[1].textContent='播种 · '+s.seed
}
function refreshCalendar(){
 const d=dateAt(s.day)
 $('date').textContent='第 '+d.year+' 年　'+seasons[d.season]+'季 '+d.day+' / 7　▾'
 $('auto').textContent=previewHour!==null?'恢复时间':s.auto?'暂停':'继续'
 $('status').textContent=previewHour!==null?'光照预览':s.auto?'':'已暂停'
 pickSeed()
}
function tickSky(dt){
 if(s.auto&&!document.hidden&&!$('book').open&&previewSeason===null&&previewHour===null){
  s.seconds+=dt
  if(s.seconds>=secondsPerDay-1e-8){
   const count=Math.floor((s.seconds+1e-8)/secondsPerDay)
   s.day+=count;s.seconds=Math.max(0,s.seconds-count*secondsPerDay)
   refreshCalendar();save()
   tell(s.day%7===0?'迎来'+seasons[currentSeason()]+'季，已种作物可以继续生长':'新的一天')
  }
  dirty=true
 }
 const target=previewHour??s.seconds/150
 const diff=(target-s.hour+36)%24-12
 s.hour=(s.hour+Math.sign(diff)*Math.min(Math.abs(diff),dt*5)+24)%24
 darkness=Math.max(0,Math.min(1,(Math.abs(s.hour-12)-5)/2.5))
 s.night=darkness>.5
 const minutes=Math.floor(s.seconds/2.5)
 $('clock').textContent=String(Math.floor(minutes/60)).padStart(2,'0')+':'+String(minutes%60).padStart(2,'0')
}
function showBook(i){
 const d=dateAt(s.day)
 $('heading').textContent='第 '+d.year+' 年 · '+seasons[d.season]+'季第 '+d.day+' 天'
 $('tabs').replaceChildren();$('seeds').replaceChildren()
 for(const [j,label] of seasons.entries()){
  const b=document.createElement('button')
  b.textContent=label+'季'+(j===d.season?' · 当前':'')
  b.className=i===j?'on':'';b.onclick=()=>showBook(j);$('tabs').append(b)
 }
 $('days').replaceChildren()
 for(let n=1;n<=7;n++){
  const el=document.createElement('span');el.textContent=n
  if(i===d.season&&n===d.day)el.className='today'
  $('days').append(el)
 }
 for(const a of crops.filter(a=>available(a,i))){
  const b=document.createElement('button')
  b.textContent=a.name;b.disabled=!available(a,d.season)
  b.className=a.name===s.seed?'on':''
  b.onclick=()=>{s.seed=a.name;mode=1;map=false;select();refreshCalendar();save();$('book').close()}
  $('seeds').append(b)
 }
 $('fish').textContent=fish.filter(f=>available(f,i)).map(f=>[f.name,f.water,f.when||'全天',f.weather].filter(Boolean).join(' · ')).join('\n')
 $('look').textContent='预览'+seasons[i]+'季景色'
 $('look').onclick=()=>{$('book').close();previewSeason=i;$('date').disabled=true;$('bar').inert=true;map=false;hover=null;$('return').hidden=false}
 if(!$('book').open)$('book').showModal()
}
$('date').onclick=()=>showBook(currentSeason())
$('return').onclick=()=>{previewSeason=null;$('date').disabled=false;$('bar').inert=false;$('return').hidden=true}
document.addEventListener('visibilitychange',()=>{last=performance.now();if(document.hidden)save()})
