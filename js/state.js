const $=id=>document.getElementById(id),c=$('world'),g=c.getContext('2d'),N=192,key='lalagu-v1',keys={},tools=['采集','播种','浇水','石路','围栏','花盆','灯柱','木桥','拆除']
let s={x:76.5,y:97.5,brook:true,wood:0,crop:0,tiles:{},night:false},map=false,mode=0,msg='',until=0,hover,dirty=false
try{let old=localStorage.getItem(key);if(old)Object.assign(s,{brook:false},JSON.parse(old))}catch{}
function tell(t){msg=t;until=Date.now()+2000}
function save(){s.target=s.auto?s.hour:targetHour;try{localStorage.setItem(key,JSON.stringify(s));dirty=false}catch{tell('浏览器未允许存档')}}
setInterval(()=>{if(dirty)save()},1000);onpagehide=save

s.hour=s.target??s.hour??(s.night?22:11)
s.auto=s.auto??false
let targetHour=s.hour,darkness=0
function tickSky(dt){
 if(s.auto){s.hour=(s.hour+dt/150)%24;targetHour=s.hour}
 else{
  const diff=(targetHour-s.hour+36)%24-12
  s.hour=(s.hour+Math.sign(diff)*Math.min(Math.abs(diff),dt*5)+24)%24
 }
 darkness=Math.max(0,Math.min(1,(Math.abs(s.hour-12)-5)/2.5))
 s.night=darkness>.5
 const minutes=Math.floor(s.hour*60)
 $('clock').textContent=String(Math.floor(minutes/60)).padStart(2,'0')+':'+String(minutes%60).padStart(2,'0')
}
