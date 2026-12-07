// Author: LamThang843-ai
// Original logic: HVB
if ($response.body) {
    try {
        var obj = JSON.parse($response.body);
        // Logic mở khóa Go+ của HVB
        obj.limits = { can_stream: true, can_download: true, can_upload: true };
        $done({ body: JSON.stringify(obj) });
    } catch (e) {
        // Nếu server trả về "hello" hoặc lỗi, bỏ qua không làm crash app
        $done({});
    }
} else {
    $done({});
}
