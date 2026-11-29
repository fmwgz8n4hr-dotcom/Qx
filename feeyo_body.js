/* feeyo sniffer v1 — read-only, does not modify the request */
(function () {
  try {
    var url = $request.url || '';
    var m = url.match(/variflight\.com\/(v[0-9]+\/[A-Za-z0-9_]+)/);
    var tag = m ? m[1] : url.split('?')[0];
    console.log('[feeyo u7] ' + ($request.method || '?') + ' ' + tag);
    var h = $request.headers || {};
    var ct = 'none';
    for (var k in h) { if (String(k).toLowerCase() === 'content-type') ct = h[k]; }
    var b = $request.body;
    console.log('[feeyo u7] CT ' + ct + ' LEN ' + (b ? String(b).length : 0));
    if (b) {
      var s = String(b);
      console.log('[feeyo u7] HEAD ' + s.slice(0, 420));
      if (s.length > 420) console.log('[feeyo u7] TAIL ' + s.slice(-160));
    } else {
      console.log('[feeyo u7] BODY empty');
    }
  } catch (e) { console.log('[feeyo u7] ERR ' + e); }
  $done({});
})();
