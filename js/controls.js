function button(t,f){let b=document.createElement('button');b.textContent=t;b.onclick=f;$('bar').append(b)}
tools.forEach((t,i)=>button(t,()=>{mode=i;map=false;select()}))
function select(){[...$('bar').children].forEach((b,i)=>b.className=i===mode?'on':'')}
select();button('全岛 M',()=>map=!map);const clock=document.createElement('span')
clock.id='clock';$('bar').append(clock)
for(const [label,h] of [['清晨',6.8],['白天',12],['黄昏',18],['夜晚',21]]){
 button(label,()=>{previewHour=h;refreshCalendar()})
}
button('暂停',()=>{
 if(previewHour!==null)previewHour=null
 else s.auto=!s.auto
 refreshCalendar();save()
})
$('bar').lastChild.id='auto'
refreshCalendar()
$('bar').children[1].ondblclick=()=>showBook(currentSeason())
$('book').onclose=()=>Object.keys(keys).forEach(k=>keys[k]=false)
onkeydown=e=>{
 if(!playing||$('book').open||forecast.open)return
 if(demoSky!==null){if(e.key==='Escape')leaveWeather();return}
 if(previewSeason!==null){if(e.key==='Escape')$('return').click();return}
 let k=e.key.toLowerCase();keys[k]=true;if(k.startsWith('arrow'))e.preventDefault();if(k==='m'&&!e.repeat)map=!map}
onkeyup=e=>keys[e.key.toLowerCase()]=false;onblur=()=>Object.keys(keys).forEach(k=>keys[k]=false)
function point(e){let r=c.getBoundingClientRect();return [Math.floor(s.x+((e.clientX-r.left)/r.width*576-288)/16),Math.floor(s.y+((e.clientY-r.top)/r.height*304-152)/16)]}
c.onmousemove=e=>hover=point(e);c.onmouseleave=()=>hover=null;c.onclick=e=>{if(weatherPaused())return;if(previewSeason!==null)return;if(map)map=false;else use(...point(e))}
