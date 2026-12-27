/* ホームページに来た人数を、毎朝アナリティクスから取って自分のGmailに送る（Google Apps Script）
   プロジェクト「広島映写 ホームページの人数」。サービスに Google Analytics Data API（AnalyticsData）を足して使う。
   最初に1回だけ setup を実行すると、許可の画面が出て、毎朝6時台の実行が登録される。 */
const PROPERTY = 'properties/571512284';

function setup() {
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('sendVisitors').timeBased().atHour(6).nearMinute(15).everyDays(1).inTimezone('Asia/Tokyo').create();
  sendVisitors();
}

function sendVisitors() {
  const day = n => Utilities.formatDate(new Date(Date.now() - n * 864e5), 'Asia/Tokyo', 'yyyy-MM-dd');
  const y = day(1);
  const get = (dims, mets, from) => (AnalyticsData.Properties.runReport({
    dateRanges: [{ startDate: from, endDate: y }],
    dimensions: dims.map(name => ({ name })), metrics: mets.map(name => ({ name })), limit: 20
  }, PROPERTY).rows || []).map(r => [...(r.dimensionValues || []), ...(r.metricValues || [])].map(v => v.value));
  const list = (rows, f) => rows.length ? rows.map(f).join('\n') : '（なし）';

  const byDay = {};
  get(['date'], ['activeUsers', 'screenPageViews'], day(7)).forEach(r => byDay[r[0]] = r);
  const days = [1, 2, 3, 4, 5, 6, 7].map(day);
  const num = (d, i) => (byDay[d.replace(/-/g, '')] || [0, 0, 0])[i];
  const pages = from => list(get(['pageTitle'], ['screenPageViews'], from).sort((a, b) => b[1] - a[1]), r => r[0] + '：' + r[1] + '回');
  const from = f => list(get(['sessionSourceMedium'], ['sessions'], f).sort((a, b) => b[1] - a[1]), r => r[0] + '：' + r[1] + '回');

  MailApp.sendEmail({
    to: Session.getEffectiveUser().getEmail(),
    subject: '【HPの朝の人数】' + y + '（' + num(y, 1) + '人）',
    body: '昨日（' + y + '）：' + num(y, 1) + '人\n※朝の時点の数字です。集計の途中で少なめに出ることがあります。\n\n' +
      '【1日ごと】日付：人数／見られたページ数\n' + days.map(d => d + '：' + num(d, 1) + '人／' + num(d, 2) + '回').join('\n') +
      '\n\n【昨日見られたページ】\n' + pages(y) + '\n\n【昨日どこから来たか】\n' + from(y) +
      '\n\n【この7日で見られたページ】\n' + pages(day(7)) + '\n\n【この7日でどこから来たか】\n' + from(day(7)) +
      '\n\n取った時刻：' + Utilities.formatDate(new Date(), 'Asia/Tokyo', 'yyyy-MM-dd HH:mm')
  });
}
