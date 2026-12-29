const $ = id => document.getElementById(id);

function tick(){
  const s = Math.floor((CONFIG.newYear - Date.now())/1000);
  $('count').textContent = s <= 0 ? '2027 aa gaya, Jaana! ❤' :
    `${Math.floor(s/86400)}d ${Math.floor(s/3600)%24}h ${Math.floor(s/60)%60}m ${s%60}s baaki`;
}
tick(); setInterval(tick,1000);

function burst(n=30){
  for(let i=0;i<n;i++){
    const h = document.createElement('span');
    h.className = 'fly'; h.textContent = ['♥','✨','🌹'][i%3];
    h.style.left = '50vw'; h.style.top = '55vh';
    h.style.setProperty('--x',(Math.random()-.5)*100+'vw');
    h.style.setProperty('--y',(Math.random()-.5)*100+'vh');
    document.body.appendChild(h); setTimeout(()=>h.remove(),1600);
  }
}

const done = new Set();
function unlock(n){
  done.add(n); burst();
  $('locked').textContent = `🔒 Abhi band hai. ${done.size} / 3 surprises unlocked.`;
  if(done.size === 3){ $('locked').textContent = '🔓 Khul gaya, Mera Bachaa!'; $('letter').hidden = false; }
}

/* Surprise 1 */
let taps = 0;
$('tap').onclick = () => {
  if(taps >= CONFIG.tapsNeeded) return;
  taps++;
  $('tap').style.fontSize = (5 + taps*.4) + 'rem';
  $('m1').textContent = taps < CONFIG.tapsNeeded ? `${taps} / ${CONFIG.tapsNeeded}` : 'Surprise: aaj se tumhe ek unlimited hug coupon mila hai 🤗';
  if(taps === CONFIG.tapsNeeded) unlock(1);
};

/* Surprise 2 */
const gifts = CONFIG.gifts;
let opened = 0;
document.querySelectorAll('.gifts button').forEach((b,i) => b.onclick = () => {
  $('m2').textContent = gifts[i];
  if(b.textContent === '💝') return;
  b.textContent = '💝';
  if(++opened === 3) unlock(2);
});

/* Surprise 3 */
let score = 0, timer;
$('start').onclick = () => {
  $('start').hidden = true;
  timer = setInterval(() => {
    const h = document.createElement('button');
    h.className = 'drop'; h.textContent = '💖';
    h.style.left = Math.random()*($('game').clientWidth-60) + 'px';
    h.onpointerdown = h.onclick = () => {
      if(!h.isConnected || score >= CONFIG.heartsNeeded) return;
      h.remove(); $('m3').textContent = `${++score} / ${CONFIG.heartsNeeded}`;
      if(score === CONFIG.heartsNeeded){
        clearInterval(timer);
        $('game').querySelectorAll('.drop').forEach(d => d.remove());
        $('m3').textContent = 'Surprise: ek long drive aur tumhari pasand ki ice cream, pakki! 🍦';
        unlock(3);
        $('game').hidden = true;
        $('reward').hidden = false;
        $('reward').scrollIntoView({behavior:'smooth'});
      }
    };
    h.onanimationend = () => h.remove();
    $('game').appendChild(h);
  },600);
};

/* The "Nahi" button never wins */
const pleas = CONFIG.noReplies;
let p = 0;
$('no').onclick = () => {
  $('answer').textContent = pleas[p++ % pleas.length];
  $('no').style.transform = `translate(${(Math.random()-.5)*60}px,${Math.random()*30}px) scale(${Math.max(.6,1-p*.1)})`;
};
$('yes').onclick = () => { $('answer').textContent = CONFIG.yesReply; $('no').hidden = true; burst(70); };

/* Soft original melody */
let audio, loop, n = 0;
const notes = [523,659,784,659,587,698,880,698,523,659,784,1047];
function play(){
  const o = audio.createOscillator(), v = audio.createGain(), t = audio.currentTime;
  o.frequency.value = notes[n++ % notes.length];
  v.gain.setValueAtTime(.12,t); v.gain.exponentialRampToValueAtTime(.001,t+1);
  o.connect(v); v.connect(audio.destination); o.start(t); o.stop(t+1);
}
$('music').onclick = () => {
  if(loop){ clearInterval(loop); loop = null; $('music').textContent = 'Music bajao 🎵'; return; }
  audio = audio || new (window.AudioContext || window.webkitAudioContext)();
  audio.resume(); play(); loop = setInterval(play,450);
  $('music').textContent = 'Music roko';
};

/* Keep the video playing, even if the phone blocks autoplay at first */
const video = $('video');
const playVideo = () => { video.muted = true; video.play().catch(() => {}); };
playVideo();
document.addEventListener('pointerdown', () => { if (video.paused) playVideo(); });
$('tn').textContent = CONFIG.tapsNeeded;
$('hn').textContent = CONFIG.heartsNeeded;
$('m1').textContent = `0 / ${CONFIG.tapsNeeded}`;
$('m3').textContent = `0 / ${CONFIG.heartsNeeded}`;

/* Falling petals and hearts in the background */
for (let i = 0; i < 24; i++) {
  const s = document.createElement('span');
  s.className = 'petal';
  s.textContent = ['♥','🌸','✨','❤'][i % 4];
  s.style.left = Math.random() * 95 + 'vw';
  s.style.fontSize = 12 + Math.random() * 18 + 'px';
  s.style.animationDuration = 8 + Math.random() * 10 + 's';
  s.style.animationDelay = -Math.random() * 18 + 's';
  document.body.appendChild(s);
}
