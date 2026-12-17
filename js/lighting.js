// A low resolution light map modulates the scene without painting over its details.
const lightCanvas=document.createElement('canvas')
lightCanvas.width=576
lightCanvas.height=304
const light=lightCanvas.getContext('2d')
function pool(x,y,rx,ry,color){
 if(x+rx<0||x-rx>576||y+ry<0||y-ry>304)return
 light.save()
 light.translate(x,y)
 light.scale(rx,ry)
 const gradient=light.createRadialGradient(0,0,0,0,0,1)
 gradient.addColorStop(0,color)
 gradient.addColorStop(.32,color+'a0')
 gradient.addColorStop(1,color+'00')
 light.fillStyle=gradient
 light.fillRect(-1,-1,2,2)
 light.restore()
}
function illuminate(time,lights){
 const warmth=Math.max(0,1-Math.abs(Math.abs(s.hour-12)-5.9)/1.7)
 const base=[255,255,251].map((v,i)=>Math.round(v*(1-darkness)+[62,113,190][i]*darkness+[54,-3,-53][i]*warmth))
 
 light.globalCompositeOperation='source-over'
 weatherLight()
 light.fillStyle='rgb('+base.map((v,i)=>Math.round(v*lightTint[i])).join(',')+')'
 light.fillRect(0,0,576,304)
 clouds()
 light.globalCompositeOperation='lighter'
 light.globalAlpha=Math.max(darkness,warmth*.55)
 pool(288,136,18,23,'#513425')
 for(const [x,y,house] of lights){
  if(house){
   for(const [dx,dy] of [[-33,-32],[30,-32],[3,-32],[3,-66],[16,-38]]){
    pool(x+dx,y+dy,18,16,'#ffae51')
   }
   pool(x+3,y,54,23,'#ad6220')
  }else{
   pool(x,y,11,13,'#ffca6b')
   pool(x+2,y+24,34,17,'#db8526')
  }
 }
 light.globalAlpha=1
 g.save()
 g.globalCompositeOperation='multiply'
 g.drawImage(lightCanvas,0,0)
 g.restore()
 if(!s.effects||wet(sky())||sky()===5)return
 for(let i=1;i<=13;i++){
  const x=hash(i,2)*576+Math.sin(time*.001+i)*6,y=hash(i,5)*304+Math.cos(time*.0015+i)*4
  g.globalAlpha=darkness*(.58+.37*Math.sin(i+time*.002))
  rect(x,y,1,1,'#fffcb1')
 }
 g.globalAlpha=1
}

const projection=document.createElement('canvas')
projection.width=576;projection.height=304
const shadow=projection.getContext('2d')
shadow.imageSmoothingEnabled=false
function project(objects,clip,time,bridges){
 shadow.clearRect(0,0,576,304)
 const length=.24+.59*Math.abs(Math.cos(s.hour*Math.PI/12))
 for(const o of objects){
  shadow.save()
  shadow.translate(o.x,o.y)
  shadow.transform(1,0,-length,-.29,0,0)
  sprite(o.id,0,0,o.w,o.flip,false,shadow)
  shadow.restore()
 }
 shadow.globalCompositeOperation='source-in'
 shadow.fillStyle='#09253d'
 shadow.fillRect(0,0,576,304)
 shadow.globalCompositeOperation='source-over'
 g.save()
 g.globalAlpha=.34-.2*darkness
 g.drawImage(projection,0,0)
 g.restore()
 shadow.clearRect(0,0,576,304)
 for(const o of objects){
  if(o.x+o.w<0||o.x-o.w>576)continue
  shadow.save()
  shadow.translate(o.x,o.y)
  shadow.scale(1,-.66)
  sprite(o.id,0,0,o.w,o.flip,false,shadow)
  shadow.restore()
 }
 for(const [x,y,rear,front,lamp] of bridges){
  if(!front)continue
  shadow.save()
  shadow.translate(x,y+17)
  shadow.scale(1,-.8)
  railing(0,0,lamp,shadow)
  shadow.restore()
  shadow.fillStyle='#402d24';shadow.fillRect(x,y+16,16,5)
  shadow.fillStyle='#bc8151';shadow.fillRect(x+1,y+21,3,6)
 }
 g.save();g.clip(clip);g.globalAlpha=.39
 for(let y=0;y<304;y+=2){
  const shift=Math.round(Math.sin(y*.48+time*.003)*2)
  g.drawImage(projection,0,y,576,2,shift,y,576,2)
 }
 g.restore()
}
