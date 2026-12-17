const textures=[]
for(let i=0;i<48;i++){
 let b=document.createElement('canvas');b.width=b.height=32;let q=b.getContext('2d')
 q.fillStyle=i<16?'#8da947':i<32?'#ce9b63':'#237f87';q.fillRect(0,0,32,32)
 for(let k=0;k<120;k++){
 let x=hash(k,i+1)*32|0,y=hash(i+3,k)*32|0
 q.fillStyle=k%2?'#fdeb842f':'#243c4823';q.fillRect(x,y,k%6+1,1+k%3)
 if(i<16&&k%10===0){q.fillStyle='#53763188';q.fillRect(x,y,1,4);q.fillRect(x+1,y+1,2,2);q.fillStyle='#ffed8588';q.fillRect(x,y,2,1)}
 }
 textures.push(b)
}
function pathAt(x,y){return Math.abs(y-97-1.6*Math.sin((x-72)*.32))<1.02||Math.abs(x-72)<1.1&&y>92&&y<97}
let face=3,left=false
function scene(time,dx,dy,dt){
 const X=x=>Math.round(288+(x-s.x)*16),Y=y=>Math.round(152+(y-s.y)*16),objects=[],lights=[]
 let add=(id,x,y,w,flip=false)=>{objects.push({id,x,y,w,flip});shade(x,y-1,w*.45)}
 for(let y=Math.floor(s.y)-10;y<=s.y+10;y++)for(let x=Math.floor(s.x)-19;x<=s.x+19;x++){
 let a=X(x),b=Y(y),n=hash(x,y),l=land(x,y),water=l==='溪'||l==='海'
 g.drawImage(textures[(water?32:l==='沙'?16:0)+Math.floor(n*16)],a,b,16,16)
 if(water){
 rect(a,b,16,16,l==='海'?'#08527188':'#00486455')
 for(let k=0;k<4;k++)rect(a+hash(x+k,y)*12,b+k*4+Math.sin(time*.002+n*33+k),2+k,1,k===2?'#ffd78a99':'#97e5d880')
 if(land(x-1,y)==='草'||land(x+1,y)==='草'){
 let u=a+(land(x-1,y)==='草'?0:13);rect(u,b,3,16,'#54584a');for(let j=0;j<4;j++)rect(u-1,b+j*4,4+n*3,3,j%2?'#969177':'#b7ab89')
 }
 }else if(l==='草'){
 let sun=Math.sin(x*.5+y*.7)+Math.cos(x*.6-y*.4)
 
 if(Math.abs(y-97)<5&&Math.abs(x-78)<22){
 for(let j=0;j<16;j+=2)for(let k=0;k<16;k+=2){
 let u=x+j/16,v=y+k/16,noise=hash(x*17+j,y*17+k)
 let dist=Math.min(Math.abs(v-97-1.45*Math.sin((u-72)*.34)),v<97&&v>93?Math.abs(u-72):10)
 if(dist<.69+noise*.29)g.drawImage(textures[16+Math.floor(n*16)],j*2,k*2,4,4,a+j,b+k,2,2)
 else if(dist<1.2&&noise<.24)rect(a+j,b+k,2,1,'#dfb577')
}
 }else if(n>.84)for(let j=0;j<5;j++)rect(a+hash(x+j,y)*14,b+hash(x,y+j)*14,1.5,1.5,j%2?'#ffe984':'#fff7db')
 }
 }
 for(let y=Math.floor(s.y)-10;y<s.y+18;y++)for(let x=Math.floor(s.x)-23;x<s.x+23;x++){
 let t=tile(x,y),a=X(x),b=Y(y),n=hash(x+8,y)
 if(!t)continue
 if(t==='家'){if(x===72&&y===94){add(0,a,b+16,132);lights.push([a,b+16,true])}}
 else if(t==='树')add(treeId(x,y),a+8,b+14,57+22*hash(x+17,y))
 else if(t==='丛')add(7,a+8,b+14,18+n*10)
 else if(t==='灯柱'){add(8,a+5,b+15,22);lights.push([a,b-8])}
 else if(t==='木桥'){rect(a,b,16,16,'#653c2d');for(let i=0;i<4;i++){rect(a+i*4,b+1,3,14,'#bb7844');rect(a+i*4,b+2,1,12,'#edb675')}for(let j of [-5,12]){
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
 objects.sort((a,b)=>a.y-b.y)
 for(let o of objects)sprite(o.id,o.x,o.y,o.w,o.flip,(o.id===0||o.id>=9)&&o.y>152&&o.y<152+o.w&&Math.abs(o.x-288)<o.w*.48)
 if(s.night)night(time,lights)
 else{
 for(let i=0;i<36;i++){
 const px=X(Math.floor(s.x/8)*8-24+i%6*8),py=Y(Math.floor(s.y/6)*6-12+Math.floor(i/6)*6)
 glow(px,py,78,hash(Math.floor(s.x/8)+i%6,Math.floor(s.y/6)+Math.floor(i/6))>.52?'#23395450':'#ffdd6839')
}
 glow(55,12,305,'#ffcf505e')
 for(let j=0;j<5;j++){g.fillStyle='#ffdf7615';g.beginPath();let u=j*38-70+Math.sin(time*.0004)*5;g.moveTo(u,0);g.lineTo(u+12,0);g.lineTo(u+240,304);g.lineTo(u+189,304);g.fill()}
 }
 if(hover){g.strokeStyle='#fff4bd';g.strokeRect(X(hover[0]),Y(hover[1]),16,16)}
}
