// 可莉 CommonScript/replace-body.js 等价自托管版
// 原文件随 CodeApe-Xiaoyin 快照仓下线（404），按其公开调用约定重写：
// argument 格式为「查找正则->替换内容」，对请求体（http-request）或响应体（http-response）做一次正则替换。
// 例：argument=&sppreviewtype=\d(.*)&spsrt=\d->&sppreviewtype=0$1&spsrt=0
(function () {
  var arg = typeof $argument !== "undefined" ? $argument : "";
  var isResponse = typeof $response !== "undefined" && $response && typeof $response.body === "string";
  var body = isResponse ? $response.body : (typeof $request !== "undefined" && $request ? $request.body : undefined);
  if (!arg || typeof body !== "string") {
    $done({});
    return;
  }
  var idx = arg.indexOf("->");
  if (idx === -1) {
    $done({});
    return;
  }
  var pattern = arg.slice(0, idx);
  var replacement = arg.slice(idx + 2);
  var out;
  try {
    out = body.replace(new RegExp(pattern, "g"), replacement);
  } catch (e) {
    $done({});
    return;
  }
  if (isResponse) {
    $done({ body: out });
  } else {
    $done({ body: out });
  }
})();
