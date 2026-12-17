// Static 8x8 tile chunks share world-space noise across boundaries.
const chunks=new Map()
function field(x,y){
 const a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b
 return (hash(a,b)*(1-u)+hash(a+1,b)*u)*(1-v)+(hash(a,b+1)*(1-u)+hash(a+1,b+1)*u)*v
}
function edge(x,y){
 const u=x-.5,v=y-.5
 let d=Math.abs(u-99-7*Math.sin(v*.095))-2.4
 if(s.brook)d=Math.min(d,Math.max(62.5-v,v-128.5,Math.abs(u-85-1.65*Math.sin(v*.29))-2.1))
 return d
}
function trail(x){
 const bend=97+1.45*Math.sin((x-72)*.34)
 return bend+(96.5-bend)*Math.max(0,1-Math.min(Math.abs(x-86),Math.abs(x-101))/5)
}
function chunk(cx,cy){
 const key=visualSeason()+':'+cx+','+cy
 if(chunks.has(key))return chunks.get(key)
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=128
 const q=canvas.getContext('2d'),runs=[],ripples=[]
 const grass=seasonArt[visualSeason()].grass
 const winter=visualSeason()===3
 const soil=winter?['#a1b4c9','#b1c6db','#c0d2e2','#cbdbe7','#d4e4ee']:['#a26d49','#bd8252','#d59860','#e0aa70','#efbd80']
 const river=['#124d65','#155e71','#167083','#198898','#299f9e','#54bca7','#85cda7']
 function dot(x,y,w,h,color){q.fillStyle=color;q.fillRect(x,y,w,h)}
 for(let j=0;j<128;j++){
  let start=-1
  for(let i=0;i<128;i++){
   const a=cx*128+i,b=cy*128+j,x=a/16,y=b/16
   const landType=land(Math.floor(x),Math.floor(y)),r=hash(a,b)
   const fine=field(a/4,b/4),medium=field(a/19,b/17),wide=field(a/68,b/56)
   const e=edge(x,y)+(fine-.5)*.14+(medium-.5)*.25
   const shore=coast(x-.5,y-.5)+(fine-.5)*.12
   const water=e<0||shore>0
   if(water&&start<0)start=i
   if(start>=0&&(!water||i===127)){runs.push([start,j,i-start+(water?1:0)]);start=-1}
   if(water){
    if(shore>0||e<0&&shore>-2.5){
     const mix=Math.max(0,Math.min(1,-e))*Math.max(0,Math.min(1,(3-shore)/3))
     const m=(shore+fine*.6+medium*.4)*(1-mix)+(4.4+fine+medium)*mix
     const waterColor=m<1.1?'#80dfcd':m<2?'#49c8c1':m<3.4?'#21abb5':m<5?'#128eaa':m<7?'#107797':'#0b597c'
     dot(i,j,1,1,shore<.12&&e>0?'#f2ffdb':waterColor)
     if(r<.003)ripples.push([i,j,hash(b,a)])
     continue
    }
    const depth=-e
    const k=Math.max(0,Math.min(6,Math.floor(5.5-depth*2.7+fine+medium*1.5)))
    dot(i,j,1,1,depth<.08?'#c7f1c8':river[k])
    if(r<.0028&&depth>.32)ripples.push([i,j,hash(b,a)])
    continue
   }
   const bend=trail(x)
   const road=Math.min(Math.hypot(Math.max(0,Math.abs(x-78)-21),y-bend),Math.hypot(x-72,Math.max(93-y,y-97,0)))
   const d=road-.8+(fine-.5)*.27+(medium-.5)*.48+(r-.5)*.17
   let color=grass[Math.floor(wide*3.6+medium*1.8+fine*1.15+r*.43)]
   if(shore>-5+(medium-.5)*.6){
    color=shore>-.6?'#d7af78':fine+medium+r*.3>1.4?'#ffe5aa':'#f2ce8a'
    if(r<.018)color='#c39464'
   }
   else if(d<0||d<.21&&r<.12)color=soil[Math.min(4,Math.floor(fine+medium*1.3+r*.6+Math.min(1.8,-d*2+.5)))]
   else if(r<.014)color='#c9d96c'
   if(winter){
    if(shore>-5.8&&shore<-.48&&d>0)color=grass[Math.floor(3+medium*3+fine)]
    if(r<.014&&d>=0)color='#fff'
    if(e>=.1&&e<.42)color='#f5fcff'
   }
   if(e<.1&&winter)color='#9ab9d1'
   else if(!winter&&e<.22)color=e<.11?'#425550':'#81735a'
   dot(i,j,1,1,color)
  }
 }
 // Scatter small details from nearby cells, including those crossing a chunk seam.
 for(let a=cx*16-1;a<=cx*16+16;a++)for(let b=cy*16-1;b<=cy*16+16;b++){
  const u=a*8+Math.floor(hash(a,b)*8),v=b*8+Math.floor(hash(b,a)*8)
  const x=u-cx*128,y=v-cy*128,r=hash(a+81,b),e=edge(u/16,v/16)
  if(coast(u/16-.5,v/16-.5)>-4.7)continue
  const path=Math.abs(v/16-trail(u/16))<.88&&Math.abs(u/16-78)<22
  if(winter){
   if(Math.abs(e)<.36&&r<.7){dot(x,y,6,3,'#8faac1');dot(x,y-1,5,3,'#fafdff')}
   else if(path&&r<.12)dot(x,y,3,1,'#98b3cb')
   else if(!path&&r<.15)dot(x,y,4,1,'#ffffff')
   continue
  }
  if(Math.abs(e)<.37&&r<.8||e<-.4&&e>-1.55&&r<.13||path&&r<.19){
   let w=path?2:e<-.4?4:3+Math.floor(r*6)
   dot(x,y,w,2,path?'#b27d51':e<-.4?'#216e73':'#4c5551')
   dot(x+1,y-1,w-1,2,path?'#f8ca90':e<-.4?'#47968a':'#97917a')
   if(!path)dot(x+1,y-2,w-2,1,e<-.4?'#5ea998':'#dfc798')
  }else if(!path&&e>-.12&&r<(e<.34 ? .68:.11+.27*field(u/43,v/37))){
   let h=e<.34?6:1+Math.floor(hash(a-7,b)*2)
   for(let k=0;k<3;k++){
    const off=Math.floor(hash(a+k,b+1)*3)
    dot(x+k*2,y-h+off,1,h,seasonArt[visualSeason()].blade)
    dot(x+k*2+1,y-h+off-1,1,1,seasonArt[visualSeason()].tip)
    if(r<.038&&visualSeason()!==3)dot(x+k*2,y-h+k-2,2,2,k===1?'#ffcf56':'#fff3cd')
   }
  }
 }
 if(chunks.size>=64)chunks.delete(chunks.keys().next().value)
 const item={canvas,runs,ripples};chunks.set(key,item);return item
}
function terrain(X,Y,time){
 const clip=new Path2D()
 for(let i=Math.floor((s.x-18)/8);i<=Math.floor((s.x+18)/8);i++)
 for(let j=Math.floor((s.y-9.5)/8);j<=Math.floor((s.y+9.5)/8);j++){
  const x=X(i*8),y=Y(j*8),part=chunk(i,j)
  g.drawImage(part.canvas,x,y)
  for(const [a,b,w] of part.runs)clip.rect(x+a,y+b,w,1)
  for(const [a,b,n] of part.ripples){
   const wave=Math.sin(time*.002+n*30)
   rect(x+a-2,y+b+wave,3+Math.round(wave*2),1,wave>.6?'#defdf8b0':'#8ce4df65')
  }
 }
 return clip
}
