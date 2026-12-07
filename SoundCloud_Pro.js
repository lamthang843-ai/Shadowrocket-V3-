// Author: LamThang843-ai
(function () {
    var body = $response.body;
    if (!body || typeof body !== "string") { $done({}); return; }
    var s = body.trim();
    
    // Kiểm tra chặn lỗi: Nếu không bắt đầu bằng { hoặc [ thì bỏ qua
    if (!s || (s.charAt(0) !== "{" && s.charAt(0) !== "[")) { $done({}); return; }

    try {
        var obj = JSON.parse(s);
        // Logic mở khóa gốc của HVB
        obj.limits = { can_stream: true, can_download: true, can_upload: true };
        $done({ body: JSON.stringify(obj) });
    } catch (e) {
        // Bỏ qua nếu có lỗi phát sinh
        $done({});
    }
})();
