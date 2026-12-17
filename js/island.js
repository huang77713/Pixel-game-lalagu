const islandSheet=new Image()
islandSheet.src='assets/environment/island.webp'
const islandFrames=[[30,58,368,345],[438,39,380,369],[878,32,309,381],[29,463,377,334],[425,440,392,362],[847,441,368,364],[53,897,338,274],[425,905,388,264],[850,850,378,334]]
const islandCache=new Map()
function islandSprite(id,x,y,w,h,flip=false){
 if(!islandSheet.naturalWidth)return
 const key=[visualSeason(),id,w,h].join('/')
 let pic=islandCache.get(key)
 if(!pic){
  pic=document.createElement('canvas');pic.width=w;pic.height=h
  const q=pic.getContext('2d');q.imageSmoothingEnabled=false
  if(visualSeason()===3&&id!==4)q.filter='grayscale(.92) brightness(1.55) sepia(.24) hue-rotate(160deg)'
  q.drawImage(islandSheet,...islandFrames[id],0,0,w,h)
  islandCache.set(key,pic)
 }
 g.save();g.translate(Math.round(x),Math.round(y));if(flip)g.scale(-1,1)
 g.drawImage(pic,-Math.floor(w/2),-h);g.restore()
}
function coast(x,y){return Math.hypot(x-96,y-96)+4*Math.sin(x*.16)+3*Math.cos(y*.25)-89}
// A saved footprint wins over new terrain. Gaps are persistent, including after moving away.
const hills=new Map(),ledges=[]
const gaps=new Set(s.passes||[])
function ridge(x,y,w,h,id){
 const name=x+','+y
 if(gaps.has(name))return
 for(let j=y-h;j<y;j++)for(let i=x;i<x+w;i++){
  if(s.tiles[i+','+j]||Math.floor(s.x)===i&&Math.floor(s.y)===j&&id!==5){
   gaps.add(name);return
  }
 }
 ledges.push({x,y,w,h,id})
 for(let j=y-h;j<y;j++)for(let i=x;i<x+w;i++)
 hills.set(j*N+i,id===5?'石阶':id===4?'瀑布':'山崖')
}
for(let i=0;i<13;i++){
 const x=66+i*5
 ridge(x,35,5,(i===4||i===6||i===8)?4:3+Math.floor(hash(x,53)*3),i===6?4:i===4||i===8?5:3)
}
for(const [x,y,w,h,id] of [[71,27,7,5,0],[77,25,8,6,1],[82,28,4,4,0],[91,26,6,5,1],[105,24,6,4,0],[111,27,8,6,1],[119,26,5,4,0]])ridge(x,y,w,h,id)
s.passes=[...gaps]
function cliff(x,y){return y>=18&&y<35&&x>=65&&x<132?hills.get(y*N+x):undefined}
function highland(X,Y,time){
 for(const {x,y,w,h,id} of ledges){
  const u=X(x+w/2),v=Y(y)
  if(u<-80||u>656||v<0||v>435)continue
  const width=w*16+(id===3?12:4)
  const height=h*16+(id===3?Math.floor(hash(x,y)*7):id<2?14:3)
  rect(u-w*8,v-3,w*16,6,'#19333950')
  islandSprite(id,u,v,width,height,id===3&&x%2===0)
  if(id===3){
   const r=hash(x,y)
   if(r>.48)islandSprite(2,u-16,v-height+17,28,38)
   islandSprite(r>.35?7:0,u+22,v+1,27,14+Math.floor(13*r),true)
  }
  if(id===4){
   for(let i=0;i<18;i++){
    const f=(time/570+hash(i,12))%1
    rect(u-12+hash(i,6)*18,v-48+f*35,1,3,'#d4fcffc0')
    rect(u-20+hash(i,4)*34,v-10+f*14,3,1,'#ebffffbb')
   }
  }
 }
}
function beach(x,y,a,b,time,t){
 if(t||land(x,y)!=='沙')return
 const r=hash(x,y),d=coast(x,y)
 if(d< -1&&r<.115){
  const id=r<.044?6:r<.075?7:8
  islandSprite(id,a+8,b+13,id===6?12:19,id===6?10:14,x%2===0)
 }
}
function islandMap(){
 rect(0,0,576,304,'#145572')
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){
  const l=land(x,y),h=cliff(x,y)
  if(l==='海')continue
  const color=s.tiles[x+','+y]?brown:h==='石阶'?'#ffdb82':h==='山崖'?'#766759':h==='瀑布'?'#bcffff':l==='溪'?sea:visualSeason()===3?'#e4f3ff':l==='沙'?cream:y<31?'#447058':green
  rect(144+x*1.5,8+y*1.5,2,2,color)
 }
 g.save();g.font='bold 10px sans-serif';g.textAlign='center'
 for(const [x,y,name] of [[98,33,'北岭瀑布'],[72,94,'小院'],[101,181,'南岸河口']]){
  const u=144+x*1.5,v=8+y*1.5
  rect(u-2,v-2,5,5,'#ffe6a0');rect(u-27,v-19,54,14,'#142c30de')
  g.fillStyle='#fff4d5';g.fillText(name,u,v-8)
 }
 g.restore()
 rect(141+s.x*1.5,5+s.y*1.5,7,7,'#fff5d6')
 rect(142+s.x*1.5,6+s.y*1.5,5,5,'#db4d26')
}
