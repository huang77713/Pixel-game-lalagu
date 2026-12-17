const gardenCache=new Map()
function detail(group,name,x,y,width,flip=false,ctx=g){
 if(!gardenImage.naturalWidth)return
 const ids=environmentArt[group][name]
 const id=gardenFrames[ids[visualSeason()]]?ids[visualSeason()]:ids[0]
 const key=id*256+width
 let pic=gardenCache.get(key)
 if(!pic){
  const [a,b,w,h]=gardenFrames[id]
  pic=document.createElement('canvas')
  pic.width=width*2;pic.height=Math.round(width*h/w)*2
  const q=pic.getContext('2d')
  q.imageSmoothingEnabled=false
  q.drawImage(gardenImage,a,b,w,h,0,0,pic.width,pic.height)
  gardenCache.set(key,pic)
 }
 ctx.save()
 ctx.translate(Math.round(x),Math.round(y))
 if(flip)ctx.scale(-1,1)
 ctx.drawImage(pic,-Math.floor(width/2),-pic.height/2,width,pic.height/2)
 ctx.restore()
}
function scatter(x,y,a,b,t,props){
 const season=visualSeason(),r=hash(x+37,y-51)
 const place=(name,w,dx=8,dy=14)=>props.push({group:'plants',name,x:a+dx,y:b+dy,w,flip:r<.5})
 if(t==='树'){
  if(season===2)place('leaves',19)
  else if(r<.38)place(season===3?'stone':'mushrooms',11,3,15)
  return
 }
 if(t||(x+','+y) in s.tiles||x>=69&&x<=74&&y===95)return
 const e=edge(x+.5,y+.5),l=land(x,y)
 if(l==='溪'){
  if(Math.abs(e)<.53&&r<.21&&season!==3){
   const dir=edge(x+1,y+.5)>e?1:-1
   place('reeds',12,8+dir*Math.round(-e*16),9)
  }
  else if(season===1&&e<-.6&&r<.08)place('lotus',14)
  return
 }
 if(l!=='草'||Math.abs(y+.5-trail(x+.5))<1.4&&Math.abs(x-78)<22||Math.abs(x-72)<2&&y>=94&&y<=97)return
 if(Math.abs(e)<.55&&r<.36){
  const dir=edge(x+1,y+.5)>e?1:-1
  place(season===3||r<.19?'stone':'reeds',13,8-dir*Math.round(e*13),10)
  return
 }
 if(field(x/3,y/3)<.62||r>.24)return
 if(season===3){if(r<.12)place(r<.06?'stone':'flowers',13);return}
 if(season===2&&r<.16)place('leaves',15)
 else if(r<.07)place('mushrooms',11)
 else if(r<.19)place('fern',14)
 else{place('flowers',12,6);place('flowers',7,13,16)}
}
function cottage(x,y,time,props){
 // Edges stay on the original foundation footprint. Door approach stays walkable.
 rect(x-55,y-4,110,6,'#3d38296e')
 const put=(group,name,dx,dy,w)=>{
  const tx=72+Math.floor(dx/16)
  if(!tile(tx,95))props.push({group,name,x:x+dx,y:y+dy,w})
 }
 if(visualSeason()===3)return
 put('buildings','steps',3,2,24)
 put('buildings','barrel',-44,2,14)
 put('buildings','logs',37,2,16)
 put('plants','flowers',-26,4,16)
 put('plants','flowers',21,3,13)
 for(let i=0;i<4;i++){
  const f=(time/5100+i/4)%1
  g.globalAlpha=(1-f)*.48
  const u=x-41+f*13+Math.sin(f*8)*2,v=y-95-f*28
  rect(u,v,5+Math.round(f*5),4,'#fff2db')
  rect(u+2,v-2,4,3,'#fff2db')
 }
 g.globalAlpha=1
}
function deck(x,y,a,b,bridges,lights){
 const west=tile(x-1,y)==='木桥',east=tile(x+1,y)==='木桥'
 const north=tile(x,y-1)==='木桥',south=tile(x,y+1)==='木桥'
 const lamp=!east&&west&&!north
 bridges.push([a,b,!north,!south,lamp])
 if(lamp)lights.push([a+7,b-12])
 rect(a,b,16,18,'#482c23')
 for(let i=0;i<4;i++){
  const u=a+4*i,r=hash(4*x+i,y)
  rect(u,b,4,16,r>.5?'#9a532e':'#af6840')
  rect(u,b,3,15,r>.5?'#c18754':'#d69a61')
  rect(u,b+1,1,12,'#e5b37b')
  rect(u+2,b+Math.floor(r*9),1,4,'#905130')
  if(visualSeason()===3){
   rect(u,b,4,Math.round(2+r*3),'#e7f5ff')
   rect(u,b+13,4,3,'#c7def3')
  }
  for(const k of [2,13])rect(u+1,b+k,1,1,'#664132')
 }
}
function railing(a,b,lamp,ctx=g){
 function plank(x,y,w,h,color){ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
 plank(a,b-6,16,3,'#5b3426');plank(a,b-6,16,1,'#f3c17d')
 plank(a,b-5,16,1,'#b07142')
 plank(a+6,b-10,5,12,'#573120');plank(a+7,b-9,3,10,'#9b5833')
 plank(a+6,b-10,5,2,'#ffcf89');plank(a+7,b-6,2,2,'#554537')
 if(visualSeason()===3){
  plank(a,b-7,16,2,'#d3e6fd');plank(a,b-7,16,1,'#ffffff')
  plank(a+5,b-11,7,3,'#d3e6fd');plank(a+6,b-12,5,2,'#ffffff')
 }
 if(lamp)detail('bridge','lantern',10+a,b+1,16,false,ctx)
}
