/* ホームページのチャットの受け取り側（Google Apps Script）
   受け取りたいGoogleアカウントのスプレッドシートで「拡張機能 → Apps Script」に貼り、
   ウェブアプリとして公開する（実行するユーザー＝自分、アクセス＝全員）。
   出たURLを assets/chat.js の ENDPOINT に入れる。届け先は、公開した本人のメールになる。 */
function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    const s = (v, n) => String(v == null ? '' : v).slice(0, n);
    const cell = v => /^[=+\-@\t]/.test(v) ? "'" + v : v;
    const c = CacheService.getScriptCache(), key = d.kind === 'lead' ? 'lead' : 'log';
    const n = Number(c.get(key) || 0);
    if (n >= (key === 'lead' ? 20 : 300)) return out(false); // いたずら対策の上限
    c.put(key, String(n + 1), 3600);
    const book = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = name => book.getSheetByName(name) || book.insertSheet(name);
    if (d.kind === 'log') {
      sheet('質問').appendRow([new Date(), cell(s(d.q, 500)), cell(s(d.hit, 20))]);
      return out(true);
    }
    const mail = s(d.mail, 200), q = s(d.q, 500), name = s(d.name, 80);
    if (d.kind !== 'lead' || !q || !/^[^@\s,;]+@[^@\s,;]+\.[^@\s,;]{2,}$/.test(mail)) return out(false);
    const asked = (Array.isArray(d.asked) ? d.asked : []).slice(0, 10).map(v => '・' + s(v, 500)).join('\n');
    sheet('折り返し').appendRow([new Date(), cell(name), cell(mail), cell(q)]);
    MailApp.sendEmail({
      to: Session.getEffectiveUser().getEmail(), replyTo: mail,
      subject: '【HPのチャット】折り返しのお願い' + (name ? '（' + name.replace(/[\r\n]/g, ' ') + '様）' : ''),
      body: 'ホームページのチャットに質問が届きました。\nこのメールに返信すると、お客様に届きます。\n\nご質問：' + q +
        '\nお名前：' + (name || '（なし）') + '\nメール：' + mail + '\n\n【チャットで聞かれたこと】\n' + asked
    });
    return out(true);
  } catch (err) { return out(false); }
}
function out(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok })).setMimeType(ContentService.MimeType.JSON);
}
