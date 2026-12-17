let last=0
function frame(time){
 requestAnimationFrame(frame)
 if(!playing)return
 let dt=Math.min(.06,(time-last)/1000);if(dt<.025)return;if(!weatherPaused())tickSky(Math.min(.25,(time-last)/1000))
 last=time
 updateWeather(dt)
 let dx=(keys.d||keys.arrowright||0)-(keys.a||keys.arrowleft||0),dy=(keys.s||keys.arrowdown||0)-(keys.w||keys.arrowup||0),speed=dt*6/(Math.hypot(dx,dy)||1)
 const oldX=s.x,oldY=s.y
 if(!weatherPaused()&&!map&&!$('book').open&&previewSeason===null&&(dx||dy)){if(open(Math.floor(s.x+dx*speed),Math.floor(s.y)))s.x+=dx*speed;if(open(Math.floor(s.x),Math.floor(s.y+dy*speed)))s.y+=dy*speed;dirty=true}
 $('info').textContent=Date.now()<until?msg:'木材 '+s.wood+'　收成 '+s.crop+'　·　'+Math.floor(s.x)+' , '+Math.floor(s.y)+'　'+(map?'点击返回':'自由建造')
 if(map){islandMap();return}
 follow(oldX,oldY,dt)
 scene(s.effects?weatherTime:0,dx,dy,dt)
}
requestAnimationFrame(frame)
