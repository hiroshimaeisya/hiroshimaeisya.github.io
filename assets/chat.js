/* 広島映写 ホームページのチャット（AIなし・決まった答えだけを返す方式）
   答えを直すとき：下の QA を書き換える。k＝反応する言葉、a＝答え、link＝案内する場所。
   料金などは index.html と必ず同じ内容にする。
   ENDPOINT：折り返しの連絡を受け取るURL（tools/chat-apps-script.gs を公開したもの）。空の間は、下のお問い合わせフォームに内容を入れて案内する。 */
(()=>{
const ENDPOINT='';
const QA=[
 {id:'price',k:['料金','値段','価格','費用','いくら','金額','相場','プラン','月額'],a:'月額プランは3つあります（すべて税別）。\n・ライト 月15万円\n・スタンダード 月20万円\n・プレミアム 月50万円\n\n月額契約なしの映像制作は、1本15万円からです。',link:['#price','料金を詳しく見る'],next:['light','standard','premium','single']},
 {id:'light',q:'ライトの内容',k:['ライト','一番安い','安いプラン'],a:'ライトプランは月15万円（税別）です。\n・撮影 月1回（半日）\n・縦型ショート動画 月4本\n・写真素材 月20枚\n・SNS投稿代行 週1回\n・運用レポート 月1回\n・SNS 1アカウント（Instagram・YouTubeなど）',link:['#price','料金を詳しく見る']},
 {id:'standard',q:'スタンダードの内容',k:['スタンダード','おすすめのプラン','おすすめプラン'],a:'スタンダードプランは月20万円（税別）です。\n・撮影 月2回（半日×2）\n・縦型ショート動画 月8本\n・写真素材 月40枚\n・SNS投稿代行 週2回\n・毎月の企画提案\n・レポートと改善ミーティング 月1回\n・SNS 2アカウントまで\n・広告運用（広告費は別途）',link:['#price','料金を詳しく見る']},
 {id:'premium',q:'プレミアムの内容',k:['プレミアム'],a:'プレミアムプランは月50万円（税別）です。\n・撮影 月4回\n・縦型ショート動画 月16本\n・写真素材 月80枚\n・横型のPR・採用・記録動画 月1本\n・SNS投稿代行 週5回\n・週次レポートと月1回の戦略ミーティング\n・SNS 3アカウントまで\n・YouTube広告の運用（広告費 月10万円分を含む）',link:['#price','料金を詳しく見る']},
 {id:'single',q:'1本だけ頼みたい',k:['単発','1本だけ','一本だけ','1回だけ','一回だけ','1本から','スポット','お試し','試し','映像制作','動画制作','pr動画','採用動画','イベント記録'],a:'映像制作は、1本からご依頼いただけます。15万円〜（税別）で、企業PR・採用・商品や店舗の紹介・イベント記録などに対応しています。',link:['#price','料金を詳しく見る']},
 {id:'photo',q:'写真撮影の料金',k:['写真','商品撮影','料理撮影','モデル撮影','物撮り','ヘアスタイル','カメラマン'],a:'写真撮影の目安です（税別）。\n・商品 1カット 5,000円〜\n・料理 2時間 25,000円〜\n・モデル 2時間 30,000円〜\n・ヘアスタイル 1スタイル 15,000円〜',link:['#price','写真の料金を見る']},
 {id:'term',q:'契約期間は？',k:['契約期間','契約は何','何ヶ月','最低契約','縛り','半年'],a:'月額プランは6ヶ月からお願いしています。まず1本だけ試したい場合は、単発の映像制作（15万円〜・税別）もご利用いただけます。'},
 {id:'fix',q:'修正はできる？',k:['修正','直し','やり直し','手直し'],a:'動画の大幅な修正は1回まで承ります。誤字・脱字の修正は、回数の制限なく対応します。'},
 {id:'area',q:'対応エリアは？',k:['エリア','交通費','市外','県外','出張','東広島','呉市','福山','廿日市','来てもら','場所はどこ','どこにあり'],a:'広島市安芸区を拠点にしています。広島市内は交通費無料、市外は交通費を実費でいただいて伺います。'},
 {id:'pay',q:'支払い方法は？',k:['支払','振込','クレジット','カード','分割','請求書'],a:'お支払いは、請求書による銀行振込でお願いしています。'},
 {id:'days',q:'納期は？',k:['納期','納品','何日','日数','いつできる','どのくらいでできる','急ぎ'],a:'納品は撮影後3〜14日が目安です。内容によって変わりますので、お急ぎの場合は希望日をお知らせください。'},
 {id:'ad',q:'広告費は？',k:['広告費','広告運用','広告'],a:'広告運用はスタンダードプランから承ります。スタンダードでは広告費は別途お客さまのご負担、プレミアムには月10万円分の広告費が含まれています。'},
 {id:'date',q:'空いている日は？',k:['空き','空いて','予約','スケジュール','日程','いつ撮影'],a:'空き状況のカレンダーをご用意しています。空いている日を押すと、お問い合わせの「ご希望日」に入ります。',link:['#contact','空き状況を見る']},
 {id:'web',q:'ホームページの制作・修正',k:['ホームページ','webサイト','ウェブサイト','サイト制作','サイト修正'],a:'新しいホームページの制作も、今あるホームページの修正・作り直しも承っています。料金は内容によって変わりますので、折り返しご案内します。',ask:1},
 {id:'svc',q:'何を頼める？',k:['何ができ','なにができ','サービス','事業内容','sns','インスタ','instagram','tiktok','youtube','ユーチューブ','デザイン','ロゴ','サムネ','運用'],a:'映像制作、写真撮影、SNS運用支援、デザイン、ホームページ制作・修正を承っています。企画から運用まで、代表の本田が担当します。',link:['#service','事業内容を見る']},
 {id:'work',q:'制作実績は？',k:['実績','事例','作品','取引先'],a:'YouTube番組の企画・撮影・編集や、展示会用の紹介映像などの実績があります。',link:['#works','制作実績を見る']},
 {id:'flow',q:'依頼の流れは？',k:['流れ','手順','進め方','打ち合わせ','打合せ','見積'],a:'お問い合わせ → お打ち合わせ → お見積り → 撮影・編集 → 納品、の順に進みます。ご相談・お見積りは無料です。',link:['#flow','ご依頼の流れを見る']},
 {id:'cancel',q:'キャンセルは？',k:['キャンセル'],a:'撮影のキャンセル料は、前日が50%、当日が100%です。天候不良の場合は、無料で日程を変更できます。'},
 {id:'gov',q:'官公庁の案件は？',k:['官公庁','入札','役所','自治体','資格'],a:'全省庁統一資格と、広島県の競争入札参加資格（物品・委託役務）を取得しており、官公庁の案件にも対応しています。'},
 {id:'who',q:'代表はどんな人？',k:['代表','本田','経歴','どんな人','自衛隊'],a:'代表の本田雅也は、元陸上自衛隊の写真班長です。演習や災害派遣の記録、広報映像の制作を担当してきました。',link:['#profile','代表メッセージを見る']},
 {id:'tel',q:'電話したい',k:['電話','営業時間','何時','連絡先','問い合わせ先'],a:'お電話は平日 9:00〜17:00に承っています。番号はお問い合わせ欄にあります。ここで連絡先をいただければ、こちらから折り返すこともできます。',link:['#contact','電話番号を見る'],ask:1}
];
/* 自動で答えず、必ず本人に回す言葉 */
const HUMAN=['インボイス','適格請求書','値引','割引','安くな','まけて','著作権','二次利用','苦情','クレーム','解約','途中でやめ','返金','違約'];
const TOP=['price','svc','area','date'];
const by=id=>QA.find(x=>x.id===id),label=q=>q.q||'料金を知りたい';
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[\s、。！？!?・「」]/g,'').replace(/[かカヶケ]月/g,'ヶ月');
function find(t){const s=norm(t);if(HUMAN.some(w=>s.includes(norm(w))))return null;
  let best=null,top=0;for(const x of QA){const n=x.k.reduce((m,w)=>{w=norm(w);return s.includes(w)?m+w.length*(x.id==='price'?.3:1):m},0);if(n>top){top=n;best=x}}return best}

const css=`
.hc-btn,.hc{--i:#0d1119;--g:#b08d57;--gl:#d9bf8f;--l:#e2dbcf;font-family:"Noto Sans JP",sans-serif;letter-spacing:.03em}
.hc-btn{position:fixed;right:22px;bottom:22px;z-index:55;display:flex;align-items:center;gap:10px;height:54px;padding:0 24px;background:var(--i);color:#fff;border:1px solid var(--g);font-size:14px;font-weight:500;cursor:pointer;box-shadow:0 10px 30px rgba(13,17,25,.28)}
.hc-btn svg{width:20px;height:20px;stroke:var(--gl);fill:none;stroke-width:1.6}
.hc-btn[hidden],.hc[hidden]{display:none}
.hc{position:fixed;padding:0;right:22px;bottom:22px;z-index:70;width:380px;height:min(600px,calc(100dvh - 44px));display:flex;flex-direction:column;background:#faf8f3;color:#1d222c;border:1px solid var(--l);box-shadow:0 24px 60px rgba(13,17,25,.32);line-height:1.8}
.hc-h{display:flex;justify-content:space-between;align-items:center;padding:12px 8px 12px 20px;background:var(--i);color:#fff}
.hc-h b{display:block;font-family:"Shippori Mincho B1",serif;font-weight:600;font-size:16px;letter-spacing:.08em}
.hc-h small{display:block;font-size:11.5px;color:#b6b2a9;line-height:1.5}
.hc-h button{flex-shrink:0;width:44px;height:44px;border:0;background:none;color:#fff;font-size:24px;line-height:1;cursor:pointer}
.hc-m{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:20px 16px;display:flex;flex-direction:column;gap:10px}
.hc-m p{max-width:88%;padding:11px 15px;font-size:14px;white-space:pre-line;overflow-wrap:anywhere;background:#fff;border:1px solid var(--l);align-self:flex-start;margin:0}
.hc-m p.me{align-self:flex-end;background:var(--i);border-color:var(--i);color:#fff}
.hc-m p a{color:#7a5c2c;font-weight:700}
.hc-c{display:flex;flex-wrap:wrap;gap:8px;margin:2px 0 6px}
.hc-c button,.hc-c a{min-height:40px;padding:7px 15px;border:1px solid var(--g);background:#fff;color:var(--i);font:inherit;font-size:13px;text-decoration:none;cursor:pointer}
.hc-c .p{background:var(--i);border-color:var(--i);color:#fff;font-weight:700}
.hc-c button:hover,.hc-c a:hover{background:var(--i);border-color:var(--i);color:#fff}
.hc-f{display:flex;border-top:1px solid var(--l);background:#fff}
.hc-f input{flex:1;min-width:0;border:0;padding:16px;font:inherit;font-size:16px;background:none;color:inherit;border-radius:0}
.hc-f button{border:0;background:var(--i);color:#fff;font:inherit;font-size:14px;padding:0 22px;cursor:pointer}
.hc :focus-visible,.hc-btn:focus-visible{outline:2px solid var(--g);outline-offset:-3px}
@keyframes hc-in{from{opacity:0;transform:translateY(8px)}}
.hc-tip{position:fixed;right:22px;bottom:88px;z-index:54;display:flex;align-items:flex-start;max-width:290px;background:#fff;border:1px solid #b08d57;box-shadow:0 10px 30px rgba(13,17,25,.2);animation:hc-in .4s;font-family:"Noto Sans JP",sans-serif}
.hc-tip button{border:0;background:none;color:#1d222c;font:inherit;font-size:14px;line-height:1.7;text-align:left;cursor:pointer}
.hc-tip .t{padding:13px 0 13px 16px}
.hc-tip .x{flex-shrink:0;width:44px;height:44px;text-align:center;font-size:20px;line-height:1}
@media(max-width:600px){.hc-tip{right:14px;bottom:76px;max-width:250px}}
@media(prefers-reduced-motion:reduce){.hc-tip{animation:none}}
@media(max-width:600px){.hc{inset:auto 0 0;width:auto;height:min(82dvh,640px);border-width:1px 0 0}.hc-btn{right:14px;bottom:14px;width:52px;height:52px;padding:0;justify-content:center;border-radius:50%}.hc-btn span{display:none}.hc-btn svg{width:22px;height:22px}}
@media print{.hc,.hc-btn,.hc-tip{display:none}}`;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
document.head.append(el('style','',css));
const open=el('button','hc-btn');open.type='button';open.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H11l-5 4v-4H4z"/></svg><span>チャットで質問</span>';open.setAttribute('aria-label','チャットで質問');
const box=el('section','hc');box.hidden=true;box.setAttribute('role','dialog');box.setAttribute('aria-label','チャットで質問');
const h=el('div','hc-h'),ht=el('div');ht.append(el('b','','広島映写'),el('small','','自動でお答えします。難しい質問は本田が折り返します'));
const x=el('button','','×');x.type='button';x.setAttribute('aria-label','チャットを閉じる');h.append(ht,x);
const m=el('div','hc-m');m.setAttribute('aria-live','polite');
const f=el('form','hc-f'),inp=el('input');inp.setAttribute('aria-label','質問を入力');inp.maxLength=500;f.noValidate=true;f.append(inp,el('button','','送る'));
box.append(h,m,f);document.body.append(open,box);

let step='',lead={},asked=[],started=false;
const down=n=>{m.scrollTop=Math.max(0,n.offsetTop-m.offsetTop-14)};
const say=(t,me)=>{const p=el('p',me?'me':'',t);m.append(p);me?m.scrollTop=m.scrollHeight:down(p);return p};
function chips(list){const c=el('div','hc-c');list.forEach(([t,to,cls])=>{let b;
  if(typeof to==='string'){b=el('a',cls,t);b.href=to;b.onclick=()=>close()}
  else{b=el('button',cls,t);b.type='button';b.onclick=()=>{c.remove();to()}}
  c.append(b)});m.append(c)}
const mode=(s,t)=>{step=s;inp.placeholder=t;inp.type=s==='mail'?'email':'text';inp.autocomplete=s==='mail'?'email':s==='name'?'organization':'off'};
const pick=id=>[label(by(id)),()=>{say(label(by(id)),1);answer(by(id))}];
const talk=['本田に直接聞く',()=>{say('本田に直接聞く',1);mode('q','聞きたいことを入力');say('どんなことを聞きたいですか？そのまま書いてください。');inp.focus()}];
function answer(q){const p=say(q.a),c=[];if(q.link)c.push([q.link[1],q.link[0]]);(q.next||[]).forEach(i=>c.push(pick(i)));
  c.push(q.ask?['折り返しを頼む',()=>{say('折り返しを頼む',1);if(!lead.q)lead.q=label(q);askMail()},'p']:talk);chips(c);down(p)}
function askMail(){mode('mail','メールアドレスを入力');say('本田から折り返しご連絡します。メールアドレスを教えてください。');inp.focus()}
function log(t,hit){if(ENDPOINT)fetch(ENDPOINT,{method:'POST',body:JSON.stringify({kind:'log',q:t,hit}),keepalive:true}).catch(()=>{})}
function check(){mode('ok','上のボタンを押してください');const p=say('この内容で送ります。よろしいですか？\n\nご質問：'+lead.q+'\nメール：'+lead.mail+'\nお名前：'+(lead.name||'（なし）')+'\n\n');
  const a=el('a','','プライバシーポリシー');a.href='privacy.html';a.target='_blank';p.append(a,'に同意のうえ、お送りください。');
  chips([['送信する',send,'p'],['書き直す',()=>{lead={};talk[1]()}]]);down(p)}
/* お問い合わせフォームに、聞いた内容を入れて引き継ぐ */
function toForm(){const c=document.getElementById('cform');if(c){c.elements.namedItem('msg').value=lead.q;c.elements.namedItem('email').value=lead.mail;c.elements.namedItem('name').value=lead.name||''}}
async function send(){
  if(!ENDPOINT){toForm();say('お問い合わせフォームに内容を入れました。ご確認のうえ、フォームからお送りください。');chips([['フォームへ進む','#cform','p']]);mode('','質問を入力');return}
  const w=say('送信しています…');
  try{const r=await fetch(ENDPOINT,{method:'POST',body:JSON.stringify({kind:'lead',q:lead.q,mail:lead.mail,name:lead.name||'',asked:asked.slice(-10)}),signal:AbortSignal.timeout(20000)});
    if(!(await r.json()).ok)throw 0;w.textContent='送信しました。確認して、本田から折り返しご連絡します。';lead={};chips(TOP.map(pick))}
  catch(e){toForm();w.textContent='うまく送れませんでした。お手数ですが、お問い合わせフォームかお電話（平日 9:00〜17:00）でご連絡ください。';chips([['フォームへ進む','#cform','p']])}
  mode('','質問を入力')}
f.onsubmit=e=>{e.preventDefault();const t=inp.value.trim();if(!t)return;inp.value='';m.querySelectorAll('.hc-c').forEach(c=>c.remove());say(t,1);
  if(step==='mail'){const v=t.normalize('NFKC').replace(/\s/g,'');
    if(!/^[^@\s]+@[^@\s]+\.[^@\s.]{2,}$/.test(v)){say('メールアドレスの形になっていないようです。もう一度お願いします。');chips([['やめて質問に戻る',()=>{lead={};mode('','質問を入力');say('わかりました。ほかに気になることはありますか？');chips([...TOP.map(pick),talk])}]]);return}
    lead.mail=v;mode('name','会社名・お名前を入力');const p=say('ありがとうございます。会社名かお名前も教えてください。');chips([['名前なしで進む',()=>{lead.name='';check()}]]);down(p);return}
  if(step==='name'){lead.name=t.slice(0,80);check();return}
  if(step==='ok'){check();return}
  asked.push(t);lead.q=t;
  if(step==='q'){log(t,'本人へ');askMail();return}
  const q=find(t);log(t,q?q.id:'答えなし');
  if(q)answer(q);else{say('その内容は、本田が確認してお答えします。');askMail()}};
inp.onkeydown=e=>{if(e.key==='Enter'&&(e.isComposing||e.keyCode===229))e.preventDefault()};
function close(){box.hidden=true;open.hidden=false}
open.onclick=()=>{box.hidden=false;open.hidden=true;if(!started){started=true;mode('','質問を入力');const p=say('こんにちは、広島映写です。\n料金や撮影のことなど、気になることを聞いてください。');chips([...TOP.map(pick),talk]);down(p)}if(matchMedia('(hover:hover)').matches)inp.focus()};
x.onclick=()=>{close();open.focus({preventScroll:true})};box.onkeydown=e=>{if(e.key==='Escape')x.onclick()};
/* TIP_SEC秒たつか、料金の所まで来たら、1回だけ出す案内。同じ人には、ブラウザを閉じるまで二度出さない */
const TIP_SEC=30;let tip=null,tipDone=false;
try{tipDone=sessionStorage.getItem('hcTip')==='1'}catch(e){}
const dropTip=()=>{tipDone=true;try{sessionStorage.setItem('hcTip','1')}catch(e){}if(tip){tip.remove();tip=null}};
const showTip=()=>{if(tipDone||tip||!box.hidden)return;dropTip();tip=el('div','hc-tip');tip.setAttribute('role','status');
  const a=el('button','t','ご質問があれば、こちらのチャットをお使いください。'),c=el('button','x','×');a.type=c.type='button';c.setAttribute('aria-label','案内を閉じる');
  a.onclick=()=>open.click();c.onclick=dropTip;tip.append(a,c);document.body.append(tip)};
open.addEventListener('click',dropTip);
setTimeout(showTip,TIP_SEC*1000);
const pr=document.getElementById('price');if(pr&&window.IntersectionObserver)new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();setTimeout(showTip,1500)}},{rootMargin:'-30% 0px -30% 0px'}).observe(pr);
window.__hcFind=t=>find(t)?.id||null;
})();
