/* Googleアナリティクス（アカウント「広島映写」）。全ページで読み込む。測定IDを変えるときはここだけ直す。
   公開中のサイト以外（手元の確認や下書き）では数えない */
(()=>{
const ID='G-G94BL94H8T';
if(!/^(hiroshimaeisya\.github\.io|(www\.)?hiroshimaeisya\.com)$/.test(location.hostname))return;
window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
gtag('js',new Date());gtag('config',ID,{allow_google_signals:false,allow_ad_personalization_signals:false});
const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.append(s);
})();
