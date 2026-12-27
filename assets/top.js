/* トップの映像：番組をつないだ1本の動画（assets/top/all.mp4）を流し続ける。
   番組ごとに別の動画を動かし始めると、最初の0.5秒ほど引っかかるので、1本にまとめてある。
   番組を変えるとき：all.mp4 を作り直し、PROG の開始秒を合わせる（ディゾルブ0.6秒も動画に焼き込み済み。最後は最初の番組へ溶けて戻る）。下の小さい画面は写真（押すとその番組へ飛ぶ） */
(()=>{
if(document.documentElement.classList.contains('top-b'))return; /* ABテストのB（絞りのトップ）では使わない */
const PROG=[['rasta','ラスタのもっちくん',10.5],['delta','高木デルタ化工',2.5],['fdk','F.D.K.チャンネル',6.5]];
const hero=document.getElementById('hero'),big=document.getElementById('wBig'),row=document.getElementById('wRow'),btn=document.getElementById('heroPause'),cap=document.getElementById('wCap');
const v=document.createElement('video');v.muted=v.loop=v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.preload='auto';v.poster='assets/top/all.jpg';v.src='assets/top/all.mp4';v.disablePictureInPicture=true;big.append(v);
let run=!matchMedia('(prefers-reduced-motion:reduce)').matches,seen=true,cur=-1;
const S=PROG.map(([n,t,s])=>{const b=document.createElement('button'),i=document.createElement('img'),l=document.createElement('span');b.type='button';i.src='assets/top/'+n+'.jpg';i.alt='';l.textContent=t;b.append(i,l);b.onclick=()=>go(s+.02);row.append(b);return b});
/* 途中へ飛べない置き場では、動画を丸ごと読み込んでから飛ぶ */
async function go(s){const k=v.seekable;if(!k.length||k.end(k.length-1)<s){try{v.src=URL.createObjectURL(await(await fetch('assets/top/all.mp4')).blob());await new Promise(r=>v.onloadedmetadata=r)}catch(e){return}}v.currentTime=s;sync()}
function label(){let k=0;const t=v.currentTime;if(t<10.2)PROG.forEach((p,i)=>{if(i&&t>=p[2]-.3)k=i});if(k===cur)return;cur=k;S.forEach((b,j)=>b.setAttribute('aria-pressed',j===k));cap.textContent=PROG[k][1]}
function tick(){label();if(!v.paused)(v.requestVideoFrameCallback?v.requestVideoFrameCallback(tick):requestAnimationFrame(tick))}
v.onplay=tick;v.onseeked=label;
function sync(){if(run&&seen&&!document.hidden)v.play().catch(()=>{});else v.pause();btn.textContent=run?'映像を止める':'映像を流す'}
btn.onclick=()=>{run=!run;sync()};document.addEventListener('visibilitychange',sync);
new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;sync()}).observe(hero);
label();sync();
})();
