function rect(x,y,w,h,col){g.fillStyle=col;g.fillRect(Math.round(x),Math.round(y),w,h)}
const green='#83b960',brown='#875034',cream='#ffe1a1',blue='#345879',dark='#214c42',sea='#298da3'
const winterAtlas=new Image()
winterAtlas.src='assets/environment/winter.webp'
const snowCells=[[48,0,569,583],[635,18,558,566,896],[104,615,447,587,323],[634,644,542,559,826]]
const atlas=new Image()
atlas.src="assets/atlas.webp"
g.scale(2,2)
g.imageSmoothingEnabled=false
// Prefer an integer device-pixel scale without cropping small screens.
function fitCanvas(){
 const d=window.devicePixelRatio||1
 c.style.width=''
 const limit=c.getBoundingClientRect().width
 const factor=Math.floor(limit*d/576)
 if(factor>=2&&factor*576>=limit*d*.85)c.style.width=(576*factor/d)+'px'
}
fitCanvas()
window.addEventListener('resize',fitCanvas)
const cells=[[8,6,406,388],[423,7,405,398],[841,5,401,403],[103,424,229,381],[516,428,215,380],[920,427,226,379],[68,900,278,274],[427,890,399,309],[919,838,231,404]]
const trees=new Image()
trees.src="assets/trees.webp"
// Source bounds and trunk anchors in the 1536 by 1024 sheet
const crowns=[[32,53,496,417,271],[580,18,382,452,755],[1044,45,459,425,1205]]
const grove={"68,94":10,"66,95":9,"63,95":13,"87,103":10,"90,103":11,"76,106":14,"81,91":12,"61,96":10}
function treeId(x,y){
 const variant=seasonArt[visualSeason()]
 return variant.tree+baseTree(x,y)%3
}
function baseTree(x,y){
 if(grove[x+","+y])return grove[x+","+y]
 return 9+(hash(x+8,y)>.72?3:0)+Math.floor(hash(x+54,y+97)*3)
}
// Sample each size once, keeping the trunk anchored to its collision cell.
const sprites=new Map()
function sprite(id,x,y,w,flip=false,fade=false,ctx=g){
 const tree=id>=9, snowy=visualSeason()===3&&(tree||id===0)&&winterAtlas.naturalWidth
 const source=snowy?winterAtlas:tree?trees:atlas
 if(!source.naturalWidth)return
 const size=tree?Math.round(w/4)*4:Math.round(w)
 const key=(snowy?50000:0)+(tree?visualSeason()*10000:0)+id*256+size
 let entry=sprites.get(key)
 if(!entry){
  let [sx,sy,sw,sh,root]=snowy?snowCells[tree?1+id%3:0]:tree?crowns[id%3]:cells[id]
  if(id>=12)sy+=512
  const density=tree?1:2,scale=density*size/(tree?(snowy?565:440):sw)
  const pic=document.createElement('canvas')
  pic.width=Math.round(sw*scale);pic.height=Math.round(sh*scale)
  const ctx=pic.getContext('2d')
  ctx.imageSmoothingEnabled=false
  if(tree&&!snowy)ctx.filter=seasonArt[visualSeason()].filter
  ctx.drawImage(source,sx,sy,sw,sh,0,0,pic.width,pic.height)
  entry={pic,anchor:Math.round(tree?(root-sx)*scale:pic.width/2)}
  sprites.set(key,entry)
 }
 if(id>=3&&id<=6)entry=walkFrame(id,entry)
 ctx.save()
 ctx.translate(Math.round(x),Math.round(y))
 if(flip)ctx.scale(-1,1)
 if(fade)ctx.globalAlpha=tree ? .35 : .38
 if(!tree)ctx.scale(.5,.5)
 ctx.drawImage(entry.pic,-entry.anchor,-entry.pic.height)
 ctx.restore()
}
