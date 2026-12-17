let last=0
function frame(time){
 requestAnimationFrame(frame)
 if(!playing)return
 let dt=Math.min(.06,(time-last)/1000);if(dt<.025)return;tickSky(Math.min(.25,(time-last)/1000));last=time
 let dx=(keys.d||keys.arrowright||0)-(keys.a||keys.arrowleft||0),dy=(keys.s||keys.arrowdown||0)-(keys.w||keys.arrowup||0),speed=dt*6/(Math.hypot(dx,dy)||1)
 const oldX=s.x,oldY=s.y
 if(!map&&!$('book').open&&previewSeason===null&&(dx||dy)){if(open(Math.floor(s.x+dx*speed),Math.floor(s.y)))s.x+=dx*speed;if(open(Math.floor(s.x),Math.floor(s.y+dy*speed)))s.y+=dy*speed;dirty=true}
 $('info').textContent=Date.now()<until?msg:'木材 '+s.wood+'　收成 '+s.crop+'　·　'+Math.floor(s.x)+' , '+Math.floor(s.y)+'　'+(map?'点击返回':'自由建造')
 if(map){rect(0,0,576,304,sea);for(let y=0;y<N;y++)for(let x=0;x<N;x++){let l=land(x,y);if(l!=='海')rect(144+x*1.5,8+y*1.5,2,2,s.tiles[x+','+y]?brown:l==='溪'?sea:l==='沙'?cream:green)}
 rect(249,145,9,6,blue);rect(142+s.x*1.5,6+s.y*1.5,5,5,'#ff521e');return}
 follow(oldX,oldY,dt)
 scene(time,dx,dy,dt)
}
requestAnimationFrame(frame)
