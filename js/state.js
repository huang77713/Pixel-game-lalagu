const $=id=>document.getElementById(id),c=$('world'),g=c.getContext('2d'),N=192,key='lalagu-v1',keys={},tools=['采集','播种','浇水','石路','围栏','花盆','灯柱','木桥','拆除']
let s={x:76.5,y:97.5,brook:true,wood:0,crop:0,tiles:{},night:false},map=false,mode=0,msg='',until=0,hover,dirty=false
let hasSave=false,playing=false
try{let old=localStorage.getItem(key);if(old)hasSave=true;if(old)Object.assign(s,{brook:false},JSON.parse(old))}catch{}
function tell(t){msg=t;until=Date.now()+2000}
function save(){if(!playing)return;try{localStorage.setItem(key,JSON.stringify(s));dirty=false;hasSave=true}catch{tell('浏览器未允许存档')}}
setInterval(()=>{if(dirty)save()},1000);onpagehide=save

