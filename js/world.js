function hash(x,y){let a=Math.sin(x*113+y*79)*43758;return a-Math.floor(a)}
function land(x,y){
 let d=Math.hypot(x-96,y-96)+4*Math.sin(x*.16)+3*Math.cos(y*.25)
 if(s.brook&&y>62&&y<129&&Math.abs(x-85-1.65*Math.sin(y*.29))<2.1)return '溪'
 if(d>89)return '海'
 if(Math.abs(x-99-7*Math.sin(y*.095))<2.4)return '溪'
 return d>84?'沙':'草'
}
function tile(x,y){
 let k=x+','+y
 if(k in s.tiles)return s.tiles[k]
 if(cliff(x,y))return cliff(x,y)
 if(y>=26&&y<=37&&((x>=86&&x<=90)||(x>=106&&x<=110)))return ''
 if(x>=69&&x<=74&&y>=91&&y<=94)return '家'
 if(land(x,y)==='溪'&&[56,96,138].includes(y))return '木桥'
 if(land(x,y)!=='草'||Math.hypot(x-72,y-96)<4)return ''
 if(s.brook&&x>66&&x<84&&y>89&&y<104){
 if(x===82&&y===95)return '灯柱'
 if(x===68&&y===94||x===81&&y===91)return '树'
 return hash(x,y)<.04?'丛':''
 }
 let n=hash(x,y)
 return n<.044?'树':n<.14?'丛':''
}
function open(x,y){let t=tile(x,y);return t==='木桥'||(!['溪','海'].includes(land(x,y))&&!['山崖','瀑布','树','家','围栏','灯柱','花盆'].includes(t))}
function use(x,y){
 let k=x+','+y,t=tile(x,y),m=tools[mode],v,now=Date.now()
 if(Math.hypot(x+.5-s.x,y+.5-s.y)>6)return tell('靠近一点，操作距离为 6 格')
 if(cliff(x,y)||t==='家'||land(x,y)==='海')return tell('这里不能改建')
 if(mode===0){
 if(t==='树'||t==='丛'){s.wood++;v=''}
 else if(typeof t==='number'&&now>=t){s.crop++;const name=s.planted[k]||'旧作物';s.harvest[name]=(s.harvest[name]||0)+1;m='收获'+name;v=''}
 else return tell(t==='苗'?'给幼苗浇水':typeof t==='number'?'还需 '+Math.ceil((t-now)/1000)+' 秒':'选择树、草丛或成熟作物')
 }else if(mode===2&&t==='苗')v=now+30000
 else if(mode===8&&t&&t!=='树'&&t!=='丛'){
 if(t==='木桥'&&Math.floor(s.x)===x&&Math.floor(s.y)===y)return tell('先走下桥')
 v=''
 }else if(!t&&mode!==2&&mode!==8&&(land(x,y)==='溪')===(mode===7)){
 if([4,5,6].includes(mode)&&Math.floor(s.x)===x&&Math.floor(s.y)===y)return tell('脚下需要留空')
 if(mode===1){
   const crop=crops.find(a=>a.name===s.seed)
   if(!crop||!available(crop,currentSeason()))return tell('请在日历里选择当季种子')
   s.planted[k]=s.seed
  }
  v=mode===1?'苗':m
 }else return tell(mode===2?'请选择未浇水的幼苗':'请选空地，木桥只能铺在溪面')
 if(v==='苗'&&wet(prediction(currentSlot()))){v=now+30000;m='播种并自动浇水'}
 if(v==='')delete s.planted[k]
 s.tiles[k]=v;save();tell(m+'完成')
}
