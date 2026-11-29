/* feeyo u9 — dump full request headers for /v4/airport/ (read-only) */
(function () {
  try {
    var url = $request.url || '';
    if (!/variflight\.com\/v4\/airport\//.test(url)) { $done({}); return; }
    console.log('[feeyo u9] URL ' + url.split('?')[0]);
    var h = $request.headers || {};
    for (var k in h) { console.log('[feeyo u9] H ' + k + ': ' + h[k]); }
  } catch (e) { console.log('[feeyo u9] ERR ' + e); }
  $done({});
})();
