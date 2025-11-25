
/* page navigation */
document.querySelectorAll('.next').forEach(b=>{
  b.addEventListener('click', ()=>{ showPage(b.dataset.to); });
});
document.querySelectorAll('.prev').forEach(b=>{
  b.addEventListener('click', ()=>{ showPage(b.dataset.to); });
});
document.querySelectorAll('.home').forEach(b=>{
  b.addEventListener('click', ()=>{ showPage(b.dataset.to); });
});

function showPage(id){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  // small burst hearts when page changes
  for(let i=0;i<6;i++){ spawnTinyHeart(); }
}

function spawnTinyHeart(){
  const f = document.getElementById('floating');
  const h = document.createElement('div');
  h.className='heart';
  h.textContent = Math.random()>0.5? '💖':'💕';
  h.style.left = (10 + Math.random()*80) + 'vw';
  h.style.fontSize = (14 + Math.random()*28) + 'px';
  h.style.animationDuration = (4 + Math.random()*4) + 's';
  f.appendChild(h);
  setTimeout(()=>h.remove(),7000);
}

/* continuous floating hearts */
setInterval(()=>{ spawnTinyHeart(); }, 900);

/* music play button with autoplay attempt */
const audio = document.getElementById('bg-music');
const playBtn = document.getElementById('play-btn');
const muteBtn = document.getElementById('mute-btn');

function tryAutoPlay(){
  audio.muted = true;
  audio.play().then(()=> {
    // autoplay with muted succeeded
    playBtn.style.display = 'none';
    muteBtn.style.display = 'inline-block';
    muteBtn.textContent = '🔈 Unmute';
    audio.muted = true; // keep muted until user unmutes
  }).catch(()=> {
    // blocked; show play button
    playBtn.style.display = 'inline-block';
  });
}

playBtn.addEventListener('click', ()=>{
  audio.play().then(()=> {
    audio.muted = false;
    playBtn.style.display = 'none';
    muteBtn.style.display = 'inline-block';
    muteBtn.textContent = '🔈 Mute';
  }).catch(()=> { alert('Sorry, your browser blocked autoplay. Try tapping the player or enabling sound.'); });
});

muteBtn.addEventListener('click', ()=>{
  if(audio.muted){
    audio.muted = false; muteBtn.textContent = '🔈 Mute';
  } else {
    audio.muted = true; muteBtn.textContent = '🔈 Unmute';
  }
});

tryAutoPlay();
