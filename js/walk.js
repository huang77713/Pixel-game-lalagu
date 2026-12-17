// Distances are measured in world pixels, independent of frame rate.
const walker={phase:0,face:3,left:false,moving:false}
const kitten={phase:0,face:4,left:false,moving:false,x:s.x,y:s.y}
const trailPoints=[]
function passable(x,y){return open(Math.floor(x),Math.floor(y))}
for(const [x,y] of [[-1,0],[1,0],[0,1],[0,-1]]){
 if(passable(s.x+x,s.y+y)){
  kitten.x+=x;kitten.y+=y;kitten.left=x>0
  break
 }
}
trailPoints.push([s.x,s.y])
function stride(actor,x,y,cycle){
 const distance=Math.hypot(x,y)
 actor.moving=distance>.00001
 if(!actor.moving){actor.phase=0;return}
 actor.phase=(actor.phase+16*distance/cycle)%1
 actor.face=Math.abs(x)>=Math.abs(y)-.00001?4:y<0?5:3
 actor.left=actor.face===4&&x<0
}
function follow(oldX,oldY,dt){
 stride(walker,s.x-oldX,s.y-oldY,30)
 if(walker.moving){
  // Keep both collision-tested segments at corners.
  if(s.x!==oldX&&s.y!==oldY&&!passable(oldX,s.y))trailPoints.push([s.x,oldY])
  trailPoints.push([s.x,s.y])
 }
 let distance=0,px=kitten.x,py=kitten.y
 for(const [x,y] of trailPoints){distance+=Math.hypot(x-px,y-py);px=x;py=y}
 const startX=kitten.x,startY=kitten.y
 const gap=walker.moving?1.65:1.15
 let budget=Math.min(Math.max(0,distance-gap),dt*(distance>2.6?8:6))
 while(budget>1e-6&&trailPoints.length){
  const [x,y]=trailPoints[0],d=Math.hypot(x-kitten.x,y-kitten.y)
  if(d<=budget){kitten.x=x;kitten.y=y;budget-=d;trailPoints.shift()}
  else{kitten.x+=(x-kitten.x)*budget/d;kitten.y+=(y-kitten.y)*budget/d;budget=0}
 }
 stride(kitten,kitten.x-startX,kitten.y-startY,21)
 if(!kitten.moving)kitten.left=kitten.x>s.x
}
const poses=new Map()
function walkFrame(id,entry){
 const cat=id===6,actor=cat?kitten:walker
 if(!actor.moving)return entry
 const step=Math.floor(actor.phase*12),side=actor.face===4,back=actor.face===5
 const key=[id,actor.face,step].join('/')
 if(poses.has(key))return poses.get(key)
 const pic=document.createElement('canvas')
 pic.width=64;pic.height=84
 const q=pic.getContext('2d')
 q.imageSmoothingEnabled=false
 q.translate(32,84)
 function block(x,y,w,h,color){q.fillStyle=color;q.fillRect(Math.round(x),Math.round(y),w,h)}
 // During stance the foot moves backwards at the speed of the ground.
 function foot(offset,reach){
  const t=(step/12+offset)%1
  return [Math.round(reach*(t<.5?1-4*t:4*t-3)),t<.5?0:Math.round(5*Math.sin((t-.5)*Math.PI*2))]
 }
 const bob=Math.round(2*Math.abs(Math.sin(step*Math.PI/6)))
 if(!cat){
  const src=entry.pic,h=src.height,waist=Math.round(h*.76)
  for(const i of [-1,1]){
   const [swing,lift]=foot(i===1?0:.5,14)
   const hip=side?i*2:i*6,heel=hip+(side?swing:0),bottom=-lift-(side?0:Math.round(2-swing/7))
   for(let y=0;y<15;y++){
    let x=hip+(heel-hip)*y/15
    block(x-5,-20-bob+(bottom+15+bob)*y/15,10,3,'#142d37')
    block(x-4,-20-bob+(bottom+15+bob)*y/15,7,2,i<0?'#155365':'#237889')
   }
   block(heel-5,bottom-8,11,7,'#45251b')
   block(heel-4,bottom-7,8,5,'#92502b')
   block(heel-5,bottom-4,side?15:11,4,'#3c2019')
   block(heel-4,bottom-5,side?12:8,3,'#b36a38')
  }
  q.drawImage(src,0,0,src.width,waist,-entry.anchor,-h-bob,src.width,waist)
  if(side){
   const arm=foot(.5,9)[0]
   block(arm-4,-27-bob,8,8,'#693d26')
   block(arm-3,-26-bob,6,6,'#ffba76')
   for(let j=0;j<10;j++)block(-4+arm*j/10,-36+j-bob,8,3,j<7?'#ffebb4':'#ce975c')
  }
 }else{
  function oval(x,y,rx,ry,color){
   for(let j=-ry;j<=ry;j++){
    const half=Math.round(rx*Math.sqrt(1-(j/(ry+.4))**2))
    block(x-half,y+j,2*half+1,1,color)
   }
  }
  const outline='#863e22',fur='#f39a35',milk='#fff0c7'
  for(let i=0;i<4;i++){
   const [swing,lift]=foot([0,.5,.65,.15][i],10)
   const x=side?(i<2?-10:8)+swing*.69:(i%2?6:-6)
   block(x-3,-13,6,12-lift,outline);block(x-2,-13,4,10-lift,fur)
   block(x-2,-5-lift,6,4,milk)
  }
  q.translate(0,-bob)
  for(let k=0;k<10;k++){
   const x=side?-13-k*1.35:Math.sin(step*Math.PI/6)*k
   const y=-17-k*1.7+Math.sin(step*Math.PI/6+k*.3)*2
   block(x-3,y-3,7,7,outline);block(x-2,y-2,5,5,k===9?milk:k%4?fur:'#d26724')
  }
  const w=side?16:10
  oval(0,-18,w+1,10,outline);oval(0,-18,w,9,fur);oval(0,-14,w-2,5,milk);oval(-1,-21,w-2,6,fur)
  
  for(let j=-1;j<=1;j++)block(j*6-2,-26,3,6,'#c85a20')
  q.translate(side?13:0,back?-9:0)
  for(let i of [-1,1])for(let k=0;k<10;k++){
   block(i*9-k/2,-38+k,k+2,1,outline)
   if(k>1)block(i*9-k/2+1,-38+k,k,1,'#ffc283')
  }
  oval(0,-23,13,11,outline);oval(0,-23,12,10,fur);oval(-3,-29,7,3,'#ffb94a')
  for(let j=-1;j<=1;j++)block(j*5-1,-32,2,5,'#c85a20')
  if(!back){
   oval(side?6:0,-19,side?7:11,6,milk)
   for(let x of side?[6]:[-6,5]){block(x,-25,3,5,'#41261c');block(x,-25,1,1,'#ffffff')}
   for(let j of [-1,1]){block(-14,-20+j*2,7,1,milk);if(!side)block(8,-20+j*2,7,1,milk)}
   block(side?10:-1,-21,3,2,'#944735')
  }
 }
 const result={pic,anchor:32}
 poses.set(key,result)
 return result
}
