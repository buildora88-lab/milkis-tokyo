const flavors=[
 ['strawberry','Клубника','Сладкая клубника с молоком и лёгкой ягодной кислинкой.'],
 ['original','Оригинал','Классический Milkis с мягким молочным вкусом и лёгкой кислинкой.','ice'],
 ['melon','Дыня','Сочная медовая дыня со сливочным послевкусием.'],
 ['peach','Персик','Нежный аромат спелого персика и мягкие молочные ноты.'],
 ['grape','Виноград','Насыщенный вкус тёмного винограда и молочная пенка.'],
 ['banana','Банан','Сладкий, как банановый коктейль, с щекочущими пузырьками.'],
 ['mango','Манго','Яркий аромат манго и бархатистая молочная сладость.'],
 ['apple','Яблоко','Свежий вкус зелёного яблока с кислинкой.'],
 ['pineapple','Ананас','Кисло-сладкий ананас с нежным сливочным послевкусием.'],
 ['orange','Апельсин','Солнечный цитрус в сочетании с молочными нотами.'],
 ['cherry','Вишня','Яркий вкус вишни с терпкой ягодной ноткой.'],
 ['yogurt','Йогурт','Нежный йогуртовый вкус с лёгкой кислинкой.','cube'],
 ['cotton','Сахарная вата','Вкус сладкой ваты и сливочной газировки, как на летнем фестивале.','cloud'],
 ['zero','Zero','Классический молочный вкус Milkis без сахара.','ice']
]
const $=s=>document.querySelector(s)
// Keep the lightweight path across phone rotations.
const mobile=matchMedia('(pointer:coarse), (max-width: 760px)').matches
document.documentElement.classList.toggle('mobile',mobile)
if(!mobile)document.querySelectorAll('[data-large]').forEach(img=>img.src=img.dataset.large)
const compact=new Set(['ice','cube','half','milk','cloud','strawberry-fruit'])
const src=id=>'art/'+id+(mobile&&compact.has(id)?'-sm':'')+'.webp'
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const dialog=$('dialog')
let selected=0
function choose(i){
 selected=(i+flavors.length)%flavors.length
 const [id,name,,art=id+'-fruit']=flavors[selected]
 $('#product').src=src(id)
 $('#product').alt='Milkis '+name
 $('.flavor strong').textContent=name
 $('.flavor').ariaLabel='Подробнее о вкусе «'+name+'»'
 $('.flavor img').src=src(art)
 document.querySelectorAll('.fruit').forEach((item,n)=>{
  item.src=src(n===1&&id==='strawberry'?'half':art)
  item.hidden=!!flavors[selected][3]&&n===2
 })
 $('.count b').textContent=String(selected+1).padStart(2,'0')
 $('.count span').style.setProperty('--pct',(selected+1)*100/flavors.length+'%')
 if(!reduced.matches)$('#product').animate([{opacity:.35,translate:'0 5%',rotate:'-9deg'},{}],{duration:320,easing:'ease-out'})
}
$('.prev').onclick=()=>choose(selected-1)
$('.next').onclick=()=>choose(selected+1)
addEventListener('keydown',event=>{
 if(dialog.open||$('main').dataset.psActive!=='sky'||event.metaKey||event.altKey||event.ctrlKey)return
 if(event.key==='ArrowLeft')choose(selected-1)
 if(event.key==='ArrowRight')choose(selected+1)
})
function details(i){
 const about=i===undefined
 const [id,name,note]=flavors[about?selected:i]
 $('.details').innerHTML='<img src="'+src(id)+'" alt="Milkis '+name+'"><h2 id="title">'+(about?'О Milkis':name)+'</h2>'+
 (about?'<p>Milkis — корейская газировка Lotte, которую выпускают с 1989 года. Сухое обезжиренное молоко придаёт напитку мягкий сливочный вкус.</p><p>В коллекции 14 вариантов. Ассортимент и состав зависят от страны.</p>':'<p>'+note+'</p>')+
 '<button class="action">'+(about?'Все вкусы':'Показать в небе')+'</button>'
 dialog.setAttribute('aria-labelledby','title')
 $('.action').onclick=()=>{
  dialog.close()
  if(!about)choose(i)
  story.go(about?'tokyo':'sky')
 }
 dialog.showModal()
}
$('.about').onclick=()=>details()
$('.flavor').onclick=()=>details(selected)
$('.close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
flavors.forEach(([id,name],i)=>{
 const btn=document.createElement('button')
 btn.ariaLabel=name
 if(mobile){
  const can=document.createElement('span')
  can.className='mini'
  can.style.backgroundPosition=(i%7*100/6)+'% '+(i<7?0:100)+'%'
  btn.append(can)
 }else btn.innerHTML='<img src="'+src(id)+'" alt="">'
 btn.onclick=()=>details(i)
 $('.lineup').append(btn)
})
const drift=$('.drift')
function scatter(type,points){
 for(const [x,y,w,r=0] of points){
  const item=document.createElement('i')
  item.className=type
  item.style.cssText='left:'+x+'%;top:'+y+'%;width:'+w+'vmin;rotate:'+r+'deg'
  drift.append(item)
 }
}
scatter('glint',[[15,32,3.7],[32,62,4],[61,22,3],[82,25,4],[85,66,3.7],[57,76,2.4],[38,19,1.9],[18,29,1.3],[89,63,1.6],[34,65,1.5]])
scatter('petal',[[5,27,4,-18],[13,76,3,59],[34,15,2.8,64],[82,74,4,-13],[97,55,6,65],[57,12,2,3],[38,80,3,28],[75,38,2.6,22],[89,18,3.4,51],[3,67,2,5],[29,39,2,30],[61,60,2,-22]])
scatter('bubble',Array.from({length:26},(_,i)=>[4+i*37%92,16+i*23%64,.65+i*7%11*.17]))
const props=Array.from(drift.children)
const particles=document.createElement('div')
if(mobile){
 particles.className='particles'
 props.splice(6).forEach(item=>particles.append(item))
 drift.append(particles)
}
const clouds=(mobile?[]:[
 [-.76,.2,1.22,0],[.76,.19,1.15,0],[0,.39,1.3,0],
 [-.52,.09,1.24,.13],[.52,.12,1.18,.14],[.06,.11,1.36,.17],
 [-.51,-.04,1.12,.32],[.51,-.03,1.1,.34],[-.25,-.18,1.18,.38],[.28,-.21,1.12,.42]
]).map(([x,y,size,start],i)=>{
 const node=document.createElement('img')
 node.src=src('cloud')
 $('.tunnel').append(node)
 return {node,x,y,size,start,flip:i%2?-1:1}
})
const clamp=x=>Math.min(1,Math.max(0,x))
const ease=t=>clamp(t)**2*(3-2*clamp(t))
const $hero=$('.ps-hero'),sky=$('.blue'),splash=$('.splash'),logo=$('h1'),roof=$('.sunset'),table=$('.lineup'),tunnel=$('.tunnel')
// The mobile route uses native scrolling. No scroll or resize handlers.
function mountPhone(){
 const root=$('main')
 for(const scene of [$('#sky'),$('#tokyo')]){
  const track=document.createElement('div')
  track.className='track'
  scene.before(track)
  track.append(scene)
 }
 const api={
  go(id){
   window.scrollTo({top:id==='sky'?0:document.documentElement.scrollHeight,behavior:reduced.matches?'instant':'smooth'})
  }
 }
 root.addEventListener('click',event=>{
  const button=event.target.closest('[data-ps-to]')
  if(button)api.go(button.dataset.psTo)
 })
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting)root.dataset.psActive=entry.target.id
 },{rootMargin:'0px',threshold:.55})
 observer.observe($('#sky'))
 observer.observe($('#tokyo'))
 return api
}
const story=mobile?mountPhone():ParallaxStudio.mount('main',{
 lag:32,
 cuts:{flight:({t,scene})=>{scene.style.opacity=ease((t-.44)/.2);return 'none'}},
 render({index,w,h,x,y,still,p,blend,role,phase}){
  const t=still?index:clamp((p*2.36-.24)/1.9)
  if(!index){
   const u=still?0:clamp(p*2.36/1.12)
   const out=u*u
   sky.style.transform='scale('+(1.02+.68*out)+') translateY('+(-14*out)+'%)'
   logo.style.scale=1+.35*u
   logo.style.translate=(-7*x)+'px '+(-6*y-36*u)+'px'
   logo.style.opacity=$('.japan').style.opacity=1-ease(u*2.4)
   $hero.style.translate=out*25+'vw '+(-out*103)+'vh'
   $hero.style.rotate=(-u*43)+'deg'
   $hero.style.scale=1+out*.75
   splash.style.transform='translate('+x*12+'px,'+(y*9-out*h*1.4)+'px) scale('+(1+u)+')'
   props.forEach((el,i)=>{
    const z=.5+(i*19%9)/8
    const dx=(i<6?[23,76,69,25,66,8][i]:parseFloat(el.style.left))-50
    el.style.transform='translate3d('+(z*(dx*out*w*.043+x*22))+'px,'+z*(-h*out+y*16)+'px,0) scale('+(1+z*u)+') rotate('+dx*u*3+'deg)'
   })
  }else{
   const approach=still?1:ease((t-.53+phase*.115)/.585)
   roof.style.transform='scale('+(1.5-.5*approach)+') translateY('+(1-approach)*15+'%)'
   table.style.transform='translateY('+(1-approach)*46+'vh) scale('+(1.5-.5*approach)+')'
   table.inert=approach<.5
   for(const control of document.querySelectorAll('#tokyo .ps-copy')){control.style.opacity=ease((approach-.48)/.395);control.inert=approach<.6}
  }
  if(still||index===1&&role==='in')return
  tunnel.style.visibility=t>0&&t<1?'visible':'hidden'
  if(t<=0||t>=1)return
  for(const {node,x:cx,y:cy,size,start,flip} of clouds){
   const k=clamp((t-start)/.52)
   const zoom=.46/(1-k*.85)
   const dy=(cy+.48-1.11*k)*zoom
   node.style.transform='translate3d('+cx*w*zoom+'px,'+dy*h+'px,0) scale('+flip*zoom*size+','+zoom*size+')'
   node.style.opacity=ease(k*5)*ease((1-k)*4)
  }
 }
})
$('.lotte').onclick=()=>story.go('sky')
$('.all').onclick=()=>story.go('tokyo')

// Soft filtered wind and individual soda bubbles, activated by the listener.
let audio,timer
const sound=$('.sound')
sound.onclick=async()=>{
 if(audio){
  clearInterval(timer)
  audio.close()
  audio=null
  sound.setAttribute('aria-pressed','false')
  return
 }
 const ctx=audio=new AudioContext()
 sound.setAttribute('aria-pressed','true')
 const wind=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),volume=ctx.createGain()
 wind.buffer=ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate)
 const data=wind.buffer.getChannelData(0)
 for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
 filter.frequency.value=480
 volume.gain.value=.09
 wind.loop=true
 wind.connect(filter).connect(volume).connect(ctx.destination)
 wind.start()
 timer=setInterval(()=>{
  if(Math.random()<.5)return
  const bubble=ctx.createOscillator(),level=ctx.createGain(),now=ctx.currentTime
  bubble.frequency.value=370+Math.random()*530
  bubble.frequency.exponentialRampToValueAtTime(bubble.frequency.value*1.8,now+.1)
  level.gain.value=.022
  level.gain.exponentialRampToValueAtTime(.0001,now+.13)
  bubble.connect(level).connect(ctx.destination)
  bubble.start()
  bubble.stop(now+.14)
 },215)
}
