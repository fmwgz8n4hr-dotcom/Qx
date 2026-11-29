/* feeyo u8 — dump full /v4/airport request body in 300-char chunks (read-only) */
(function () {
  try {
    var url = $request.url || '';
    if (!/variflight\.com\/v4\/airport\//.test(url)) { $done({}); return; }
    var b = $request.body ? String($request.body) : '';
    console.log('[feeyo u8] API ' + url.split('?')[0] + ' LEN ' + b.length);
    for (var i = 0; i < b.length; i += 300) {
      console.log('[feeyo u8] ' + i + '|' + b.substr(i, 300));
    }
  } catch (e) { console.log('[feeyo u8] ERR ' + e); }
  $done({});
})();
