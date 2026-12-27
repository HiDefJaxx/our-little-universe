'use strict';

// Each entry is one interactive star. Add photo filenames and alt text here.
const memories = [
  {name:'Where it all began',x:35,y:18,photos:[['IMG_4747.jpeg','Avery and Leah smiling in a mirror selfie'],['IMG_4043.jpeg','Avery and Leah smiling together at a restaurant']]},
  {name:'San Antonio adventure',x:50,y:33,photos:[['IMG_1362.jpeg','Avery and Leah at the San Antonio River Walk'],['7146F958-A6CB-4C86-AE2D-21A5D337FF2C.jpeg','A collage of the San Antonio trip']]},
  {name:'Game days',x:65,y:18,photos:[['IMG_4197.jpeg','Avery and Leah wearing Roadrunners gear'],['IMG_4815.jpeg','Avery and Leah at a football game']]},
  {name:'Date nights',x:85,y:36,photos:[['IMG_1605.jpeg','Avery and Leah at a festive event'],['IMG_4890.jpeg','Leah at dinner'],['IMG_1356.jpeg','Avery and Leah smiling under colorful lights'],['IMG_0810.jpeg','Avery and Leah smiling together at a bowling alley']]},
  {name:'Goofy moments',x:79,y:53,photos:[['IMG_1277.jpeg','Avery and Leah in colorful costumes'],['IMG_4916.jpeg','A playful selfie in green lighting'],['IMG_4898.jpeg','A candid photo in the car'],['IMG_1016.jpeg','Avery and Leah smiling at the HomeGoods camera']]},
  {name:'That beautiful smile',x:50,y:85,photos:[['IMG_8621.webp','Leah smiling in her reindeer hat'],['IMG_4913.jpeg','Leah taking a playful selfie']]},
  {name:'Our first Christmas',x:21,y:53,photos:[['IMG_8614.webp','Avery and Leah by the Christmas tree'],['IMG_8576.jpeg','Avery and Leah dressed up together'],['IMG_8648.webp','Leah opening a gift']]},
  {name:'Our future',x:15,y:36,photos:[['IMG_4823.jpeg','Avery and Leah smiling side by side'],['IMG_4813.jpeg','Avery and Leah taking a stadium selfie']]}
];
const $ = id => document.getElementById(id);
const seen = new Set();
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let currentMemory = 0, currentPhoto = 0, galleryOpen = false, heartFrame = 0, lastComplete = false;
const intro = $('intro'), explore = $('explore'), gallery = $('gallery'), letter = $('letter'), moonMessage = $('moonMessage');
const starButtons = $('starButtons'), progressDots = $('progressDots');

memories.forEach((memory,index)=>{
  const star = document.createElement('button');
  star.className = 'star-btn';
  star.style.left = memory.x+'%'; star.style.top = memory.y+'%';
  star.style.setProperty('--delay',(-index*.32)+'s');
  star.setAttribute('aria-label','Discover '+memory.name);
  const glyph = document.createElement('span');
  glyph.className='star-glyph'; glyph.textContent='✦'; glyph.setAttribute('aria-hidden','true');
  const check = document.createElement('span');
  check.className='check'; check.textContent='✓'; check.setAttribute('aria-hidden','true');
  star.append(glyph,check);
  star.addEventListener('click',()=>showMemory(index));
  starButtons.append(star);
  progressDots.append(document.createElement('span'));
});

function enterUniverse() {
  intro.hidden=true; explore.hidden=false; $('moon').disabled=false;
  updateProgress(); resizeHeart();
  requestAnimationFrame(()=>starButtons.firstElementChild.focus({preventScroll:true}));
}
function home() {
  explore.hidden=true; intro.hidden=false; $('moon').disabled=true;
  $('enter').focus({preventScroll:true});
}
$('enter').addEventListener('click',enterUniverse);
$('backHome').addEventListener('click',home);

function showMemory(index) {
  if(galleryOpen) return;
  currentMemory=index; currentPhoto=0; galleryOpen=true;
  renderPhoto();
  gallery.showModal();
}
function renderPhoto() {
  const photos=memories[currentMemory].photos;
  const [name,alt]=photos[currentPhoto];
  const img=$('photo');
  img.classList.remove('fade');
  img.src='assets/'+name; img.alt=alt;
  requestAnimationFrame(()=>img.classList.add('fade'));
  $('galleryCount').textContent=(currentPhoto+1)+' / '+photos.length;
  $('prevPhoto').disabled=currentPhoto===0;
  $('nextPhoto').disabled=currentPhoto===photos.length-1;
  const dots=$('galleryDots');
  dots.replaceChildren();
  photos.forEach((_,i)=>{
    const button=document.createElement('button');
    button.setAttribute('aria-label','View photo '+(i+1));
    if(i===currentPhoto)button.setAttribute('aria-current','true');
    button.addEventListener('click',()=>goPhoto(i));
    dots.append(button);
  });
}
function goPhoto(i) {
  if(i<0||i>=memories[currentMemory].photos.length||i===currentPhoto)return;
  currentPhoto=i; renderPhoto();
}
$('prevPhoto').addEventListener('click',()=>goPhoto(currentPhoto-1));
$('nextPhoto').addEventListener('click',()=>goPhoto(currentPhoto+1));
$('closeGallery').addEventListener('click',()=>gallery.close());
$('returnStars').addEventListener('click',()=>gallery.close());
gallery.addEventListener('click',e=>{if(e.target===gallery)gallery.close()});
gallery.addEventListener('close',()=>{
  galleryOpen=false;
  seen.add(currentMemory);
  updateProgress();
  starButtons.children[currentMemory].focus({preventScroll:true});
});
let touchX=0,touchY=0;
$('photoWrap').addEventListener('touchstart',e=>{touchX=e.changedTouches[0].clientX;touchY=e.changedTouches[0].clientY},{passive:true});
$('photoWrap').addEventListener('touchend',e=>{
  const dx=e.changedTouches[0].clientX-touchX,dy=e.changedTouches[0].clientY-touchY;
  if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4)goPhoto(currentPhoto+(dx<0?1:-1));
},{passive:true});
gallery.addEventListener('keydown',e=>{
  if(e.key==='ArrowRight'){e.preventDefault();goPhoto(currentPhoto+1)}
  if(e.key==='ArrowLeft'){e.preventDefault();goPhoto(currentPhoto-1)}
});

function updateProgress() {
  Array.from(starButtons.children).forEach((star,i)=>{
    star.classList.toggle('seen',seen.has(i));
    star.setAttribute('aria-label',(seen.has(i)?'Revisit ':'Discover ')+memories[i].name);
  });
  Array.from(progressDots.children).forEach((dot,i)=>dot.classList.toggle('done',i<seen.size));
  $('progressText').textContent=seen.size+' of '+memories.length+' stars discovered';
  const all=seen.size===memories.length;
  $('starMap').classList.toggle('complete',all);
  $('openLetter').hidden=!all;
  $('instruction').textContent=all?'Our memories made a heart. One last surprise awaits.':'Tap a glowing star to discover it.';
  if(all&&!lastComplete)drawHeart(true);
  if(!all)clearHeart();
  lastComplete=all;
}
$('openLetter').addEventListener('click',()=>letter.showModal());
$('closeLetter').addEventListener('click',()=>letter.close());
$('replay').addEventListener('click',()=>{
  letter.close();seen.clear();lastComplete=false;updateProgress();home();
});
$('moon').addEventListener('click',()=>moonMessage.showModal());
$('closeMoon').addEventListener('click',()=>moonMessage.close());
$('moonReturn').addEventListener('click',()=>moonMessage.close());

// A luminous heart is drawn behind the stars only once all eight are discovered.
const heartCanvas=$('heartLines'), hctx=heartCanvas.getContext('2d');
function resizeHeart(){
  if(explore.hidden)return;
  const rect=heartCanvas.getBoundingClientRect(), dpr=Math.min(devicePixelRatio||1,2);
  heartCanvas.width=Math.round(rect.width*dpr);heartCanvas.height=Math.round(rect.height*dpr);
  if(lastComplete)drawHeart(false);
}
function clearHeart(){cancelAnimationFrame(heartFrame);hctx.clearRect(0,0,heartCanvas.width,heartCanvas.height)}
function drawHeart(animated){
  cancelAnimationFrame(heartFrame);
  const w=heartCanvas.width,h=heartCanvas.height;
  if(!w||!h)return;
  const pts=[[50,85],[21,53],[15,36],[35,18],[50,33],[65,18],[85,36],[79,53],[50,85]].map(([x,y])=>[x*w/100,y*h/100]);
  const lengths=[];let total=0;
  for(let i=1;i<pts.length;i++){const len=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);lengths.push(len);total+=len}
  const start=performance.now(),duration=animated&&!motion.matches?1200:0;
  function frame(now){
    let t=duration?Math.min(1,(now-start)/duration):1;
    hctx.clearRect(0,0,w,h);let remain=total*t;
    hctx.beginPath();hctx.moveTo(...pts[0]);
    for(let i=0;i<lengths.length&&remain>0;i++){const a=pts[i],b=pts[i+1],p=Math.min(1,remain/lengths[i]);hctx.lineTo(a[0]+(b[0]-a[0])*p,a[1]+(b[1]-a[1])*p);remain-=lengths[i]}
    hctx.lineCap='round';hctx.lineJoin='round';hctx.strokeStyle='#a8e3ff';hctx.lineWidth=6;hctx.shadowColor='#9cdcff';hctx.shadowBlur=28;hctx.stroke();
    hctx.shadowBlur=0;hctx.strokeStyle='#f2fcff';hctx.lineWidth=2;hctx.stroke();
    if(t<1)heartFrame=requestAnimationFrame(frame);
  }frame(start);
}
window.addEventListener('resize',resizeHeart);

// Decorative sky: tiny twinkling stars and occasional shooting stars.
const canvas=$('sky'), ctx=canvas.getContext('2d');
let skyStars=[],skyW=0,skyH=0,dpr=1,shoot=null,lastShoot=0;
function random(seed){const x=Math.sin(seed*127.1+311.7)*43758.5453;return x-Math.floor(x)}
function resizeSky(){
  const r=canvas.getBoundingClientRect();dpr=Math.min(devicePixelRatio||1,2);
  skyW=r.width;skyH=r.height;canvas.width=Math.round(skyW*dpr);canvas.height=Math.round(skyH*dpr);
  skyStars=Array.from({length:Math.min(280,Math.floor(skyW*skyH/2400))},(_,i)=>({x:random(i+1)*skyW,y:random(i+307)*skyH,r:.35+random(i+621)*1.35,phase:random(i+937)*Math.PI*2,alpha:.28+random(i+1221)*.65}));
}
function paintSky(now){
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,skyW,skyH);
  for(const s of skyStars){const twinkle=motion.matches?1:.67+.33*Math.sin(now/900+s.phase);ctx.globalAlpha=s.alpha*twinkle;ctx.fillStyle='#e2f6ff';ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fill()}
  if(!motion.matches&&now-lastShoot>6500){shoot={start:now,x:skyW*(.32+Math.random()*.4),y:skyH*(.07+Math.random()*.18)};lastShoot=now}
  if(shoot){const p=(now-shoot.start)/950;if(p>=1)shoot=null;else{const x=shoot.x-160*p,y=shoot.y+100*p;ctx.globalAlpha=Math.sin(p*Math.PI)*.85;const grad=ctx.createLinearGradient(x,y,x+100,y-60);grad.addColorStop(0,'#e9faff');grad.addColorStop(1,'#e9faff00');ctx.strokeStyle=grad;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+100,y-60);ctx.stroke()}}
  ctx.globalAlpha=1;
  if(!motion.matches)requestAnimationFrame(paintSky);
}
resizeSky();requestAnimationFrame(paintSky);window.addEventListener('resize',()=>{resizeSky();if(motion.matches)paintSky(performance.now())});
function updateDays(){
  const parts=new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',year:'numeric',month:'numeric',day:'numeric'}).formatToParts(new Date());
  const values=Object.fromEntries(parts.map(p=>[p.type,p.value]));
  const day=Date.UTC(+values.year,+values.month-1,+values.day);$('days').textContent=Math.max(0,Math.floor((day-Date.UTC(2026,7,27))/86400000)).toLocaleString('en-US');
}
updateDays();setInterval(updateDays,60000);

// Optional soundtrack starts only from a real visitor interaction.
const audio=new Audio('assets/our-universe.mp3');
audio.loop=true;audio.volume=.35;audio.preload='none';
const toggle=$('musicToggle');
fetch('assets/our-universe.mp3',{method:'HEAD'}).then(r=>{if(r.ok&&r.headers.get('content-type')?.includes('audio'))toggle.hidden=false}).catch(()=>{});
toggle.addEventListener('click',async()=>{
  if(audio.paused){try{await audio.play();$('musicLabel').textContent='Music on';toggle.setAttribute('aria-label','Pause background music')}catch{}}
  else{audio.pause();$('musicLabel').textContent='Music off';toggle.setAttribute('aria-label','Play background music')}
});
