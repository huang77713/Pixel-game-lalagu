function button(t,f){let b=document.createElement('button');b.textContent=t;b.onclick=f;$('bar').append(b)}
tools.forEach((t,i)=>button(t,()=>{mode=i;map=false;select()}))
function select(){[...$('bar').children].forEach((b,i)=>b.className=i===mode?'on':'')}
select();button('全岛 M',()=>map=!map);button('☾ / ☀',()=>{s.night=!s.night;save()})
onkeydown=e=>{let k=e.key.toLowerCase();keys[k]=true;if(k.startsWith('arrow'))e.preventDefault();if(k==='m'&&!e.repeat)map=!map}
onkeyup=e=>keys[e.key.toLowerCase()]=false;onblur=()=>Object.keys(keys).forEach(k=>keys[k]=false)
function point(e){let r=c.getBoundingClientRect();return [Math.floor(s.x+((e.clientX-r.left)/r.width*576-288)/16),Math.floor(s.y+((e.clientY-r.top)/r.height*304-152)/16)]}
c.onmousemove=e=>hover=point(e);c.onmouseleave=()=>hover=null;c.onclick=e=>{if(map)map=false;else use(...point(e))}
