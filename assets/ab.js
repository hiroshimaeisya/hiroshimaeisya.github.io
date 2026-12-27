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
const done={},send=n=>{if(done[n]||q||!ON||bot||typeof gtag!=='function')return;done[n]=1;gtag('event','top_'+v+'_'+n)};
document.addEventListener('DOMContentLoaded',()=>{
  const hero=document.getElementById('hero');let top=hero;
  if(v==='b'){top=document.createElement('section');top.id='heroB';top.innerHTML='<iframe src="top-b/?embed" title="広島映写の作品と写真" allow="autoplay"></iframe><a href="#blog">続きを見る</a>';hero.before(top)}
  send('view');let sec=0;setInterval(()=>{if(document.hidden)return;sec++;if(sec===30)send('stay30');if(sec===60)send('stay60')},1000);
  const wait={},see=new IntersectionObserver(es=>es.forEach(e=>{const n=e.target.dataset.ab;clearTimeout(wait[n]);if(e.isIntersecting)wait[n]=setTimeout(()=>send(n),2000)}),{rootMargin:'-35% 0px -35% 0px'});
  for(const [id,n] of [['hiroshima','next'],['works','works'],['price','price'],['contact','contact']]){const e=document.getElementById(id);if(e){e.dataset.ab=n;see.observe(e)}}
  document.addEventListener('click',e=>{if(e.target.closest('a[href^="tel:"],a[href^="mailto:"]'))send('inquiry')},true);
  document.addEventListener('submit',()=>send('inquiry'),true);
});
})();
