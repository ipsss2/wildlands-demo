'use strict';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const main=$('main'), player=$('#player'), stage=$('.stage'), cards=all('article'), videos=all('video'), seek=$('#scrub'), playback=$('#playback')
const labels=cards.map(c=>c.querySelector('.id').textContent)
let choice=0,solo=false,active=-1,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,drag=false,frame
const visible=()=> solo?[videos[choice]]:videos
const icon=(btn,ref,title)=>{
 btn.querySelector('use').setAttribute('href','#'+ref)
 btn.title=title
 btn.setAttribute('aria-label',title)
}
function draw(time){
 seek.value=time
 seek.style.setProperty('--pos',time/12*100+'%')
 $('#current').value='00:'+String(Math.floor(time)).padStart(2,'0')
}
function update(){
 icon(playback,playing?'pause':'play',playing?'暂停预览':'播放预览')
 for(const v of videos){
  if(visible().includes(v)&&playing&&!drag&&!player.open&&!document.hidden){
   v.muted=true
   v.play().catch(e=>{if(e.name==='NotAllowedError'){playing=false;update()}})
  }else v.pause()
 }
}
function go(time){
 for(const v of videos) if(v.readyState>0)v.currentTime=Math.min(time,11.98)
 draw(time)
}
function layout(on,i=choice){
 const time=visible()[0].currentTime
 solo=on
 choice=i
 main.classList.toggle('solo',on)
 $('#single').setAttribute('aria-pressed',on)
 $('#compare').setAttribute('aria-pressed',!on)
 $('main .demos').hidden=!on
 cards.forEach((c,j)=>{
  c.hidden=on&&i!==j
  c.querySelector('.focus').setAttribute('aria-label',on?'返回并排视图':'单屏观看'+c.querySelector('h2').textContent)
 })
 all('main .demos button').forEach((b,k)=>b.setAttribute('aria-pressed',k===i))
 go(time)
 update()
}
function toggle(){playing=!playing;update()}
playback.onclick=toggle
seek.oninput=()=>{drag=true;update();go(+seek.value)}
seek.onchange=()=>{drag=false;update()}
seek.onblur=()=>{drag=false;update()}
setInterval(()=>{
 if(drag||!playing||player.open||document.hidden)return
 const list=visible(),time=list[0].currentTime
 draw(time)
 for(const v of list.slice(1))if(v.readyState>=3&&!v.seeking&&Math.abs(time-v.currentTime)>.28)v.currentTime=time
},160)
document.addEventListener('visibilitychange',update)
$('#single').onclick=()=>layout(true)
$('#compare').onclick=()=>layout(false)
function fit(){
 if(!frame)return
 const w=stage.clientWidth,h=stage.clientHeight
 const s=Math.min(1,w/1280,h/720)
 frame.style.width=Math.max(1280,Math.min(w/s,2.2*h/s))+'px'
 frame.style.height=Math.max(720,Math.min(h/s,.75*w/s))+'px'
 frame.style.transform='translate(-50%,-50%) scale('+s+')'
}
new ResizeObserver(fit).observe(stage)
function play(i){
 active=i
 if(!player.open)player.showModal()
 update()
 all('#toolbar .demos button').forEach((b,k)=>b.setAttribute('aria-pressed',k===i))
 $('#interact').textContent=i===0?'F':'E'
 frame?.remove()
 const next=document.createElement('iframe')
 frame=next
 next.allow='fullscreen; autoplay; gamepad'
 next.title=cards[i].querySelector('h2').textContent
 next.onload=()=>{if(next===frame){next.classList.add('ready');fit();next.contentWindow.focus()}}
 next.src='./'+cards[i].dataset.key+'/'
 stage.append(next)
 fit()
}
function leave(){
 if(!player.open)return
 player.close()
}
player.addEventListener('cancel',e=>{e.preventDefault();leave()})
player.addEventListener('close',()=>{
 frame?.remove();frame=null;active=-1;update()
})
$('#back').onclick=leave
$('#reload').onclick=()=>play(active)
for(const wrap of all('.demos'))labels.forEach((name,i)=>{
 const btn=document.createElement('button')
 btn.textContent=name
 btn.onclick=()=>player.open?play(i):layout(true,i)
 wrap.append(btn)
})
cards.forEach((c,i)=>{
 c.querySelector('.focus').onclick=()=>layout(!solo,i)
 c.querySelector('.enter').onclick=()=>play(i)
})
for(const btn of all('.fullscreen')){
 const game=player.contains(btn)
 btn.hidden=!document.fullscreenEnabled
 btn.onclick=async()=>{
  if(document.fullscreenElement){await document.exitFullscreen();if(!game)return}
  const target=game?stage:document.documentElement
  await target.requestFullscreen()
  if(game)frame?.contentWindow.focus()
 }
}
document.addEventListener('fullscreenchange',()=>{
 const btn=$('main .fullscreen')
 document.fullscreenElement===document.documentElement?icon(btn,'shrink','退出全屏'):icon(btn,'full','全屏展示')
 fit()
})
document.addEventListener('keydown',e=>{
 if(player.open||e.altKey||e.ctrlKey||e.metaKey)return
 if(e.code==='Space'&&!e.target.closest('button,input')){e.preventDefault();toggle()}
 if(e.key==='Escape'&&solo)layout(false)
 if(solo&&e.target!==seek&&['ArrowLeft','ArrowRight'].includes(e.key))layout(true,(choice+(e.key==='ArrowLeft'?2:1))%3)
})
update()
