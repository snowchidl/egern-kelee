// Nicegram 高级功能解锁 — echo 响应（转自 chxm1023/Rewrite 的 Nicegram.opml）
// 原 QX 规则为 echo-response 返回 Nicegram.js 的固定 JSON，此处以 http-request 脚本等价实现
$done({
  response: {
    status: 200,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ data: { premiumAccess: true } })
  }
});
