// Four six-hour periods. Calendar and preview use separate state.
const icons=['☀','☁','〰','☂','☔','❄']
const skies=['晴天','多云','微风','小雨','阵雨','雪天']
const weights=[
 [0,0,0,1,1,2,2,3,3,4],
 [0,0,0,0,1,2,2,3,4,4],
 [0,0,0,1,1,2,2,2,3,3],
 [0,0,1,1,2,2,5,5,5,5]
]
const periods=['00:00','06:00','12:00','18:00']
const forecast=$('forecast')
let lastNotice=-1
let demoSky=null,observed=-1,shown='',weatherTime=0
s.effects=s.effects??!matchMedia('(prefers-reduced-motion: reduce)').matches
// One random seed per save. Looking ahead or previewing never consumes a roll.
if(!Number.isInteger(s.weatherSeed))s.weatherSeed=crypto.getRandomValues(new Uint32Array(1))[0]
function prediction(slot){
 const choices=weights[dateAt(Math.floor(slot/4)).season]
 let x=(s.weatherSeed+Math.imul(slot,0x9e3779b9))>>>0
 x=Math.imul(x^(x>>>16),0x7feb352d)
 x=Math.imul(x^(x>>>15),0x846ca68b)
 return choices[Math.floor(((x^(x>>>16))>>>0)/4294967296*choices.length)]
}
let demoUntil=0
function currentSlot(){return s.day*4+Math.floor(s.seconds/900)}
function sky(){return demoSky??(previewSeason===null?prediction(currentSlot()):prediction(previewSeason*28+Math.floor(s.seconds/900)))}
function wet(id){return id===3||id===4}
function weatherPaused(){return demoSky!==null||forecast.open}
function updateWeather(dt){
 if(demoSky!==null){
  const seconds=Math.ceil((demoUntil-performance.now())/1000)
  if(seconds<=0)leaveWeather()
  else if($('endWeather').textContent!==('结束测试 · '+seconds+' 秒'))$('endWeather').textContent='结束测试 · '+seconds+' 秒'
 }
 const slot=currentSlot(),actual=prediction(slot)
 if(slot!==observed&&!weatherPaused()&&previewSeason===null){
  observed=slot
  if(wet(actual)){
   const now=Date.now()
   let count=0
   for(const k in s.tiles)if(s.tiles[k]==='苗'){s.tiles[k]=now+30000;count++}
   if(count){save();tell('雨水浇灌了 '+count+' 株幼苗')}
  }
 }
 if(s.effects)weatherTime+=dt*1000
 const label=(demoSky!==null||previewSeason!==null?'预览 · ':'天气 · ')+icons[sky()]+' '+skies[sky()]+(s.effects?'':' · 动态关')+' ▾'
 if(slot!==lastNotice&&observed===slot){
  if(lastNotice>=0&&prediction(lastNotice)!==actual)tell('天气转为'+skies[actual]+(wet(actual)?'，幼苗已自动浇水':''))
  lastNotice=slot
 }
 if(shown!==label){$('weather').textContent=label;shown=label}
}
function leaveWeather(){
 demoSky=null;demoUntil=0
 $('weather').disabled=false
 $('endWeather').hidden=true
 $('bar').inert=false
 $('date').disabled=false
}
function previewSky(id){
 if(!s.effects){
  $('fxHint').textContent='动态已关闭。勾选上方开关后可预览雨雪和风。'
  $('effects').focus()
  return
 }
 forecast.close()
 demoSky=id;demoUntil=performance.now()+10000;map=false;hover=null
 $('weather').disabled=true
 $('endWeather').textContent='结束测试 · 10 秒'
 $('endWeather').hidden=false
 $('date').disabled=true
 $('bar').inert=true
}
$('endWeather').onclick=leaveWeather
$('weather').onclick=()=>{
 if(previewSeason!==null)return
 const slot=currentSlot()
 let next=slot+1
 while(next<slot+113&&prediction(next)===prediction(slot))next++
 const remain=Math.ceil((next*900-s.day*3600-s.seconds)/60)
 const stopped=!s.auto||previewHour!==null
 $('nextSky').textContent=(stopped?'时间已暂停。恢复后': '关闭面板后')+'约 '+remain+' 分钟转为'+skies[prediction(next)]+'。'
 $('fxHint').textContent=s.effects?'选择一种天气，立即查看效果。':'动态已关闭，请先开启上方开关。'
 $('periods').replaceChildren()
 for(let i=0;i<4;i++){
  const p=slot+i,el=document.createElement('span')
  el.textContent=(i===0?'当前':(p%4===0?'明日 ':'')+periods[p%4])+'\n'+skies[prediction(p)]
  $('periods').append(el)
 }
 $('testWeather').open=false
 $('samples').replaceChildren()
 skies.forEach((label,id)=>{
  const b=document.createElement('button')
  b.textContent=label;b.className=sky()===id?'on':''
  b.onclick=()=>previewSky(id);$('samples').append(b)
 })
 $('effects').checked=s.effects
 forecast.showModal()
}
$('effects').onchange=e=>{s.effects=e.target.checked;$('fxHint').textContent=s.effects?'选择一种天气，立即查看效果。':'动态已关闭，请先开启上方开关。';save()}
forecast.onclose=()=>Object.keys(keys).forEach(k=>keys[k]=false)
function weatherLight(){
 const strength=[0,.25,.045,.23,.32,.08][sky()]*(1-darkness)
 for(const [i,k] of [1,.68,.18].entries())lightTint[i]=1-strength*k
}
const lightTint=[1,1,1]
function clouds(){
 if(!s.effects||darkness>.96||sky()===0)return
 light.save()
 light.globalCompositeOperation='multiply'
 light.globalAlpha=.26*(1-darkness)
 for(let i=0;i<3;i++){
  const a=(weatherTime*.009+310*i)%930-178
  pool(a,70+83*i,182,68,'#213757')
 }
 light.restore()
}
function wind(t){return (sky()===2?2:sky()===4?1.7:.7)*(1+.4*Math.sin(t*.0012))}
function groundWeather(clip,X,Y){
 if(!s.effects)return
 const t=weatherTime,w=wind(t),rain=wet(sky())
 g.save();g.clip(clip)
 for(let i=0;i<(rain?310:65);i++){
  const f=(hash(i,47)+t*(rain ? .00125 : .00055))%1
  const x=hash(i,9)*576,y=hash(i,7)*304
  g.globalAlpha=(1-f)*.72
  const r=1+Math.floor(f*5)
  rect(x-r,y,rain?2:r*2,1,'#dafff9')
  if(rain){
   rect(x+r,y,2,1,'#dafff9')
   rect(x-1,y+Math.floor(r/2),4,1,'#dafff9')
  }
 }
 g.restore()
 // Sparse world-anchored grass with a traveling gust.
 if(visualSeason()===3)return
 for(let x=Math.floor(s.x)-18;x<s.x+19;x++)for(let y=Math.floor(s.y)-10;y<s.y+10;y++){
  const n=hash(x+27,y)
  if(n>.19||land(x,y)!=='草'||tile(x,y)||Math.abs(y-trail(x))<1.4&&Math.abs(x-78)<22)continue
  const a=X(x)+4+n*32,b=Y(y)+9
  const lean=Math.round(w*Math.sin(t*.003-x*.44+y*.17))
  for(let j=0;j<3;j++){
   rect(a+2*j,b-j%2,1,2,'#415f317d')
   rect(a+2*j+lean,b-j%2-1,1,1,seasonArt[visualSeason()].tip)
  }
 }
}
function atmosphere(){
 if(!s.effects)return
 const t=weatherTime,id=sky(),rain=wet(id),snow=id===5,season=visualSeason()
 const count=rain?(id===4?340:155):snow?195:id===2?54:10
 g.save()
 if(id===2){
  for(let j=0;j<7;j++){
   const u=(t*.094+hash(j,31)*720)%720-90
   const v=25+j*42
   for(let k=0;k<26;k++){
    g.globalAlpha=.42*Math.sin(Math.PI*k/26)
    rect(u+k*2,v+Math.sin(k*.16+j)*4,2,1,'#fffbd7')
   }
  }
 }
 for(let i=1;i<=count;i++){
  const z=hash(i,28),speed=rain?(.21+z*.14):snow ? .022+z*.029:.014+z*.01
  const limit=rain?96+hash(i,63)*320:336
  const y=(hash(i,29)*limit+t*speed)%limit-12
  const x=(hash(i,33)*640+(rain?-y*(id===4?.34:.18):t*(id===2 ? .049:.018)+Math.sin(i+t*.0015)*9)+640)%640-32
  g.globalAlpha=(.36+z*.48)*(1-darkness*.38)
  if(rain){
   const len=(id===4?5:3)+Math.floor(z*4)
   rect(x,y,1,len,'#c8eaff');rect(x-1,y+len,1,id===4?3:1,'#caeaff')
   if(y>limit-20){
    rect(x-2,limit-12,2,1,'#c9f6ff');rect(x+2,limit-12,2,1,'#c9f6ff')
   }
  }else if(snow){
   const size=z>.93?3:z>.57?2:1
   rect(x,y,size,size,'#faffff')
  }else if(season!==3){
   rect(x,y,2,1,['#ffcdd1','#deed7c','#ffb43e'][season])
   rect(x+Math.round(Math.sin(i+t*.004)),y+1,1,1,['#fff4e2','#97ba49','#cc581c'][season])
  }
 }
 g.restore()
}

// Only nudge foliage. Roots, collision cells and canopy silhouettes stay fixed.
function windLeaves(objects){
 if(!s.effects||visualSeason()===3)return
 const t=weatherTime
 for(const o of objects){
  if(!(o.id>=9)||o.y>152&&o.y<152+o.w&&Math.abs(o.x-288)<o.w*.48)continue
  const phase=t*.002-(o.x+16*s.x)*.018
  if(Math.sin(phase)<.1)continue
  for(let i=0;i<6;i++){
   const x=o.x+o.w*(hash(i,o.id)-.5)*.46
   const y=o.y-o.w*(.48+hash(o.id,i)*.17)
   const wave=Math.sin(phase*2+i)*wind(t)
   rect(x+wave,y,2,1,visualSeason()===2?'#ffd687a8':'#dcf48590')
  }
 }
}
