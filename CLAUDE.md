# 広島映写 ホームページ

広島映写（代表 本田雅也）の公式サイト。HTMLだけで作った静的サイト。

## ファイル
- `index.html` … トップページ（全セクションがこの1ファイル。CSS・JSも中に入っている）
- `privacy.html` … プライバシーポリシー・利用規約・特定商取引法・免責事項
- `robots.txt` / `sitemap.xml` … 検索エンジン用（公開URLは https://hiroshimaeisya.github.io/ （GitHub Pages、mainブランチの直下を公開））

## よくある更新
- 料金：`index.html` の `id="price"` セクション（月額プランは `class="plan"`、写真料金は `class="pg"` の中の `<dt>`項目 / `<dd>`金額）
- 会社概要：`id="company"` の `<dl>`（`<dt>`項目名 / `<dd>`内容）
- 実績カード追加：`id="cards"` の中の `<article class="card rv" data-c="video|photo|sns">` をコピーして書き換え
- 実績の先頭の大きい写真：`class="wtop rv"`。映像は弥生さんの撮影風景（`hero-shooting4.webp`）、写真は背景紙とカメラ（`works-photo-top.jpg`、上はカメラぎりぎり・下は背景紙が床に広がり始める所まで）
- 実績動画追加：`class="videos"` の中の `<figure>` をコピー
- 空き状況カレンダー：`assets/availability.json` だけを直す（`full`＝×、`ask`＝△、`updated`＝更新日、`until`＝何日先まで見せるか）。土日は自動で△になる。本人のGoogleカレンダーを見て日にちだけを入れ、予定の名前・場所・理由は絶対に書かない（このファイルは誰でも見られる）。自分の事務作業や短い用事では埋めない。撮影・旅行・帰省の日は×、午後だけ埋まる日や祝日は△。変えるときは、毎朝のレポートで変更案を見せて本人のOKをもらってから公開する
- ブログ：記事は `blog/`。トップの「最新のブログ」（`id="blog"`）は `blog/index.html` の一覧の一番上の1本だけを自動で表示するので、記事を足すときに `index.html` は直さなくてよい
- チャット：`assets/chat.js` の `QA`（決まった答え。AIは使わない）。料金や契約条件を変えたら、ここも必ず同じ内容に直す。`HUMAN` の言葉は自動で答えず本人に回す。受け取り側は `tools/chat-apps-script.gs`
- 来た人数の朝メール：`tools/visitors-apps-script.gs`（Google Apps Script。毎朝6時台に前の日の人数を本人のGmailへ送る）
- トップのABテスト（2026-12-27〜、1か月の予定）：`assets/ab.js` が、来た人を半分ずつ今のトップ（A）と絞りのトップ（B、`top-b/`）に分ける。やめるときは `ON` を `false` にする。見え方の確認は `?top=a` ／ `?top=b`（数えない）。数字はGoogleアナリティクスのイベント `top_a_…` / `top_b_…` で比べる
- トップの映像：`assets/top/all.mp4`（番組を0.6秒のディゾルブでつないだ音なしの1本。番組ごとに別の動画にすると切り替わりが引っかかる）。番組を変えるときは動画を作り直し、`assets/top.js` の `PROG`（写真の名前・番組名・始まる秒）も直す。元の画角のまま使い、左上のタイトルが途中で消えない・変わらない場面を選ぶ。弥生チャンネルの番組映像は、ホームページに使ってよいと本田さんがOK（2026-12-27）
- ギャラリー写真：ページ下部 `<script>` の `row1` / `row2` 配列
- Googleアナリティクス：`assets/ga.js` に測定IDが入っていて、全ページの `<head>` で読み込む（新しいページにも必ず1行足す。ブログは公開スクリプトが自動で足す）。独自ドメインにしたら `ga.js` のサイト名の条件も確かめる

## デザイン
- 配色：墨色 `--ink`／生成り `--paper` `--ivory`／金 `--gold`（`<style>` 冒頭の `:root`）。見出しは Shippori Mincho B1、英字は Montserrat。
- 配色の続き：英字ラベル・数字は Montserrat。クリエイター色を出しすぎず「信頼できる広報パートナー」の印象を優先する（派手な演出は入れない）。
- 動き：`class="rv"` を付けるとスクロールでふわっと表示、`class="mask"` は画像の幕開き、見出しの `class="lines"` は1行ずつ表示。`prefers-reduced-motion` の人には動きを止める。

## 注意
- 写真・動画は今はSTUDIO（storage.googleapis.com）とGenspark（genspark.ai）に置いてあるものを読み込んでいる。STUDIOのプロジェクト「広島映写」や Genspark のファイルを消すと表示されなくなるので、元データを `assets/` に入れて差し替えるのが望ましい。
- 文章は本人の確認なしに事実（経歴・実績・料金）を足さない。
- 問い合わせフォームはサーバーなしで動くよう、メールアプリを開く方式（mailto）。
