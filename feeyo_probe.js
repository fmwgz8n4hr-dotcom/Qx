/* 飞常准 探针 v1 —— 不改任何响应，只把「谁在请求什么」打到 QX 日志 */
(function () {
  var url = ($request && $request.url) || '';
  var method = ($request && $request.method) || 'GET';
  var body = ($response && typeof $response.body === 'string') ? $response.body : '';
  var now = new Date();
  var t = ('0' + now.getHours()).slice(-2) + ':' + ('0' + now.getMinutes()).slice(-2);
  var b = String(body).replace(/^\s+/, '');
  var kind = 'empty';
  var head = '';
  if (b.charAt(0) === '{' || b.charAt(0) === '[') {
    kind = 'json';
    try {
      var o = JSON.parse(b);
      if (o && typeof o === 'object' && !Array.isArray(o)) {
        var top = Object.keys(o).slice(0, 6).join(',');
        var dk = '';
        if (o.data && typeof o.data === 'object' && !Array.isArray(o.data)) {
          dk = Object.keys(o.data).slice(0, 10).join(',');
        }
        head = ' code=' + o.code + ' top=[' + top + '] data=[' + dk + ']';
      }
    } catch (e) { kind = 'json?'; }
  } else if (/^[A-Za-z0-9+\/=\s]{40,}$/.test(b)) {
    kind = 'b64/aes';
  } else if (b.length) {
    kind = 'other';
  }
  var path = url.replace(/^https?:\/\/[^\/]+/, '');
  console.log('[feeyo probe] ' + t + ' ' + method + ' ' + path.slice(0, 150) + ' len=' + body.length + ' ' + kind + head);
  $done({});
})();
