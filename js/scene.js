function scene(time,dx,dy,dt){
 const X=x=>Math.round(288+(x-s.x)*16),Y=y=>Math.round(152+(y-s.y)*16),objects=[],lights=[]
 let add=(id,x,y,w,flip=false)=>{objects.push({id,x,y,w,flip})}
 const clip=terrain(X,Y,time),bridges=[],props=[]
 groundWeather(clip,X,Y)
 highland(X,Y,time)
 for(let y=Math.floor(s.y)-10;y<s.y+18;y++)for(let x=Math.floor(s.x)-23;x<s.x+23;x++){
 let t=tile(x,y),a=X(x),b=Y(y),n=hash(x+8,y)
 if(cliff(x,y))continue
 if(y<39&&t==='树'){props.push({y:b+14,pine:true,x:a+8});continue}
 if(!t)beach(x,y,a,b,time,t)
 scatter(x,y,a,b,t,props)
 if(!t)continue
 if(t==='家'){if(x===72&&y===94){cottage(a,b+16,time,props);add(0,a,b+16,132);lights.push([a,b+16,true])}}
 else if(t==='树')add(treeId(x,y),a+8,b+14,57+22*hash(x+17,y))
 else if(t==='丛'){if(visualSeason()===0&&n<.5)add(7,a+8,b+14,18+n*10);else props.push({group:'plants',name:'flowers',x:a+8,y:b+14,w:18+Math.floor(n*8)})}
 else if(t==='灯柱'){add(8,a+5,b+15,22);lights.push([a,b-8])}
 else if(t==='木桥')deck(x,y,a,b,bridges,lights)
 else if(t==='石路'){rect(a,b,16,16,'#927b65');for(let j=0;j<4;j++)rect(a+j%2*8,b+(j>>1)*8,7,7,j%2?'#c1ae95':'#cebea6')}
 else if(t==='围栏'){for(let j of [3,9]){rect(a,b+j,16,4,'#814d2b');rect(a,b+j,16,1,cream)}rect(a+5,b-3,5,18,brown);rect(a+5,b-3,5,3,cream);if(visualSeason()===3){rect(a,b+2,16,2,'#fff');rect(a+4,b-4,7,3,'#eefaff')}}
 else if(t==='花盆'){rect(a+3,b+8,11,8,brown);add(7,a+8,b+11,17)}
 else{rect(a,b,16,16,t==='苗'?'#985c30':'#603c2a');rect(a+3,b+4,6,4,'#82b63b');rect(a+8,b+1,6,6,'#436b21');if(Date.now()>=t){rect(a+3,b+6,11,8,crops.find(f=>f.name===s.planted[x+','+y])?.color||'#f0861e');rect(a+5,b+6,3,6,'#ffc048')}}
 }
 add(6,X(kitten.x),Y(kitten.y),20,kitten.moving?kitten.left:!kitten.left)
 add(walker.face,288,152,22,walker.left)
 project(objects,clip,time,bridges)
 for(const [a,b,rear,front,lamp] of bridges){
  if(rear)objects.push({y:b,paint:()=>railing(a,b,lamp)})
  if(front)objects.push({y:b+16,paint:()=>railing(a,b+16,false)})
 }
 for(const p of props)objects.push({y:p.y,paint:()=>p.pine?islandSprite(2,p.x,p.y,42,56):detail(p.group,p.name,p.x,p.y,p.w,p.flip)})
 objects.sort((a,b)=>a.y-b.y)
 for(let o of objects)o.paint?o.paint():sprite(o.id,o.x,o.y,o.w,o.flip,(o.id===0||o.id>=9)&&o.y>152&&o.y<152+o.w&&Math.abs(o.x-288)<o.w*.48)
 windLeaves(objects)
 illuminate(time,lights)
 atmosphere()
 if(hover){g.strokeStyle='#fff4bd';g.strokeRect(X(hover[0]),Y(hover[1]),16,16)}
}
