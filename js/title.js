const menu=$('titleScreen')
function titleScreen(){
 if(playing)save()
 playing=false
 if(demoSky!==null)leaveWeather()
 Object.keys(keys).forEach(k=>keys[k]=false)
 map=false;hover=null;previewHour=null
 if(previewSeason!==null)$('return').click()
 const d=dateAt(s.day)
 $('enter').textContent=hasSave?'继续游戏':'开始游戏'
 $('slot').textContent=hasSave?'第 '+d.year+' 年　·　'+seasons[d.season]+'季 第 '+d.day+' 天':'一间小屋，一座岛，慢慢过四季。'
 $('guide').hidden=true
 menu.showModal()
}
menu.oncancel=e=>e.preventDefault()
$('help').onclick=()=>{$('guide').hidden=!$('guide').hidden}
$('home').onclick=titleScreen
$('enter').onclick=()=>{
 menu.close();playing=true;last=performance.now();refreshCalendar();save()
}
titleScreen()
