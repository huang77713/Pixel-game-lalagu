let face=3,left=false
function scene(time,dx,dy,dt){
 const X=x=>Math.round(288+(x-s.x)*16),Y=y=>Math.round(152+(y-s.y)*16),objects=[],lights=[]
 let add=(id,x,y,w,flip=false)=>{objects.push({id,x,y,w,flip})}
 const clip=terrain(X,Y,time),bridges=[]
 for(let y=Math.floor(s.y)-10;y<s.y+18;y++)for(let x=Math.floor(s.x)-23;x<s.x+23;x++){
 let t=tile(x,y),a=X(x),b=Y(y),n=hash(x+8,y)
 if(!t)continue
 if(t==='家'){if(x===72&&y===94){add(0,a,b+16,132);lights.push([a,b+16,true])}}
 else if(t==='树')add(treeId(x,y),a+8,b+14,57+22*hash(x+17,y))
 else if(t==='丛')add(7,a+8,b+14,18+n*10)
 else if(t==='灯柱'){add(8,a+5,b+15,22);lights.push([a,b-8])}
 else if(t==='木桥'){bridges.push([a,b]);rect(a,b,16,16,'#653c2d');for(let i=0;i<4;i++){rect(a+i*4,b+1,3,14,'#bb7844');rect(a+i*4,b+2,1,12,'#edb675')}for(let j of [-5,12]){
 rect(a,b+j,16,3,'#6e4025');rect(a,b+j,16,1,'#e6a765')
 rect(a,b+j-3,4,9,'#79462b');rect(a,b+j-3,4,2,'#ffcc86')
}}
 else if(t==='石路'){rect(a,b,16,16,'#927b65');for(let j=0;j<4;j++)rect(a+j%2*8,b+(j>>1)*8,7,7,j%2?'#c1ae95':'#cebea6')}
 else if(t==='围栏'){for(let j of [3,9]){rect(a,b+j,16,4,'#814d2b');rect(a,b+j,16,1,cream)}rect(a+5,b-3,5,18,brown);rect(a+5,b-3,5,3,cream)}
 else if(t==='花盆'){rect(a+3,b+8,11,8,brown);add(7,a+8,b+11,17)}
 else{rect(a,b,16,16,t==='苗'?'#985c30':'#603c2a');rect(a+3,b+4,6,4,'#82b63b');rect(a+8,b+1,6,6,'#436b21');if(Date.now()>=t){rect(a+3,b+6,11,8,'#f0861e');rect(a+5,b+6,3,6,'#ffc048')}}
 }
 if(dx||dy){face=dx?4:dy<0?5:3;left=dx<0}
 let d=Math.hypot(cat[0]-s.x,cat[1]-s.y)
 if(d>2){cat[0]+=(s.x-cat[0])*dt*3;cat[1]+=(s.y-cat[1])*dt*3}
 add(6,X(cat[0]),Y(cat[1]),20,cat[0]<s.x)
 add(face,288,152-((dx||dy)?Math.abs(Math.sin(time*.016))*2:0),22,left)
 project(objects,clip,time,bridges)
 objects.sort((a,b)=>a.y-b.y)
 for(let o of objects)sprite(o.id,o.x,o.y,o.w,o.flip,(o.id===0||o.id>=9)&&o.y>152&&o.y<152+o.w&&Math.abs(o.x-288)<o.w*.48)
 illuminate(time,lights)
 if(hover){g.strokeStyle='#fff4bd';g.strokeRect(X(hover[0]),Y(hover[1]),16,16)}
}
