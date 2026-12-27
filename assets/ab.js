/* トップのABテスト。A＝今のトップ、B＝絞りのトップ（top-b/）。同じURLのまま、来た人を半分ずつに分ける。
   一度決まった組は、そのブラウザでずっと同じ。やめるときは ON を false にするだけで、全員が今のトップに戻る。
   見え方の確認は ?top=a ／ ?top=b（この見方をした人は数えない）。
   数字はGoogleアナリティクスのイベント名で見る：top_a_view / top_b_view（見た人）、_stay30 / _stay60（見ていた秒数）、
   _next（続きまで見た）、_works / _price / _contact（その場所を2秒以上見た）、_inquiry（電話・メール・送信を押した） */
(()=>{
const ON=true,q=/[?&]top=([ab])\b/.exec(location.search),bot=/bot|crawl|spider|slurp|lighthouse|preview/i.test(navigator.userAgent);
let v='a';
if(q)v=q[1];else if(ON&&!bot){try{v=localStorage.getItem('topab');if(v!=='a'&&v!=='b'){v=Math.random()<.5?'a':'b';localStorage.setItem('topab',v)}}catch(e){v='a'}}
if(v==='b')document.documentElement.classList.add('top-b');
/* つなぎ目：トップから中のページへ移るとき、画面いっぱいの絞りが閉じて、開くと中のページになる */
function abJoin(top){
  const cv=document.createElement('canvas');cv.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:9999;pointer-events:none;display:none';document.body.append(cv);
  const x=cv.getContext('2d');let busy=false;
  const draw=o=>{/* o：1＝全開、0＝閉じきり */
    const W=innerWidth,H=innerHeight,d=Math.min(devicePixelRatio||1,2),R=Math.hypot(W,H),r=R*.56*o,tw=o*.9;
    if(cv.width!==Math.round(W*d)){cv.width=Math.round(W*d);cv.height=Math.round(H*d)}
    x.setTransform(d,0,0,d,W/2*d,H/2*d);x.clearRect(-W,-H,W*2,H*2);
    for(let i=0;i<8;i++){x.save();x.rotate(i*Math.PI/4+tw);
      const g=x.createLinearGradient(r,0,r+R*.42,R*.1);g.addColorStop(0,'#3a332a');g.addColorStop(.12,'#211d19');g.addColorStop(1,'#0d0c0c');
      x.beginPath();x.moveTo(r,-r*.4143-1);x.lineTo(r,R*1.2);x.lineTo(R*1.3,R*1.2);x.lineTo(R*1.3,-R*.55);x.closePath();x.fillStyle=g;x.fill();x.restore()}
    for(let i=0;i<8;i++){x.save();x.rotate(i*Math.PI/4+tw);
      const l=x.createLinearGradient(0,-r*.4143,0,R*.55);l.addColorStop(0,'rgba(255,226,170,.95)');l.addColorStop(.5,'rgba(217,150,70,.35)');l.addColorStop(1,'rgba(217,150,70,0)');
      x.beginPath();x.moveTo(r,-r*.4143);x.lineTo(r,R*.6);x.strokeStyle=l;x.lineWidth=5;x.globalAlpha=.18;x.stroke();x.globalAlpha=1;x.lineWidth=1.5;x.stroke();x.restore()}
  };
  const run=(a,b,ms,ease)=>new Promise(z=>{const t0=performance.now();let end=false;const fin=()=>{if(!end){end=true;draw(b);z()}};setTimeout(fin,ms+250);const f=t=>{if(end)return;const p=Math.min(1,Math.max(0,(t-t0)/ms));draw(a+(b-a)*ease(p));p<1?requestAnimationFrame(f):fin()};requestAnimationFrame(f)});
  window.abGo=async id=>{
    const e=document.getElementById(id);if(!e||busy)return;const jump=()=>{e.scrollIntoView({behavior:'instant',block:'start'});history.pushState(null,'','#'+id)};
    if(matchMedia('(prefers-reduced-motion:reduce)').matches)return jump();
    busy=true;try{const w=top.querySelector('iframe').contentWindow;if(w.snap)w.snap()}catch(_){}
    cv.style.display='block';await run(1,0,340,p=>p*p);jump();await new Promise(z=>setTimeout(z,90));await run(0,1,520,p=>1-Math.pow(1-p,3));cv.style.display='none';busy=false};
  document.addEventListener('click',ev=>{const a=ev.target.closest('a[href^="#"]');if(!a||ev.ctrlKey||ev.metaKey||ev.shiftKey||scrollY>innerHeight*.6)return;const id=a.getAttribute('href').slice(1);if(!id||id==='top'||!document.getElementById(id))return;ev.preventDefault();abGo(id)});
}
const done={},send=n=>{if(done[n]||q||!ON||bot||typeof gtag!=='function')return;done[n]=1;gtag('event','top_'+v+'_'+n)};
document.addEventListener('DOMContentLoaded',()=>{
  const hero=document.getElementById('hero');let top=hero;
  if(v==='b'){top=document.createElement('section');top.id='heroB';let first=true;try{first=!!q||localStorage.getItem('irisIn')!=='1'}catch(e){}
    if(first&&!matchMedia('(prefers-reduced-motion:reduce)').matches){document.documentElement.classList.add('top-in');setTimeout(()=>document.documentElement.classList.remove('top-in'),2600);addEventListener('message',e=>{if(e.origin===location.origin&&e.data==='irisIn')document.documentElement.classList.remove('top-in')})}
    top.innerHTML='<iframe src="top-b/?embed'+(q?'&again':'')+'" title="広島映写の作品と写真" allow="autoplay"></iframe><a href="#blog">続きを見る</a>';hero.before(top)}
  if(v==='b')abJoin(top);
  send('view');let sec=0;setInterval(()=>{if(document.hidden)return;sec++;if(sec===30)send('stay30');if(sec===60)send('stay60')},1000);
  const wait={},see=new IntersectionObserver(es=>es.forEach(e=>{const n=e.target.dataset.ab;clearTimeout(wait[n]);if(e.isIntersecting)wait[n]=setTimeout(()=>send(n),2000)}),{rootMargin:'-35% 0px -35% 0px'});
  for(const [id,n] of [['hiroshima','next'],['works','works'],['price','price'],['contact','contact']]){const e=document.getElementById(id);if(e){e.dataset.ab=n;see.observe(e)}}
  document.addEventListener('click',e=>{if(e.target.closest('a[href^="tel:"],a[href^="mailto:"]'))send('inquiry')},true);
  document.addEventListener('submit',()=>send('inquiry'),true);
});
})();
