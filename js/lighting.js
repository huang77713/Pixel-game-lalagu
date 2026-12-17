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
function night(time,lights){
 light.globalCompositeOperation='source-over'
 light.fillStyle='#3e71be'
 light.fillRect(0,0,576,304)
 light.globalCompositeOperation='lighter'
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
 g.save()
 g.globalCompositeOperation='multiply'
 g.drawImage(lightCanvas,0,0)
 g.restore()
 for(let i=1;i<=13;i++){
  const x=hash(i,2)*576+Math.sin(time*.001+i)*6,y=hash(i,5)*304+Math.cos(time*.0015+i)*4
  g.globalAlpha=.58+.37*Math.sin(i+time*.002)
  rect(x,y,1,1,'#fffcb1')
 }
 g.globalAlpha=1
}
