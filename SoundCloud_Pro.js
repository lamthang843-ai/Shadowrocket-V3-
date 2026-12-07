// Author: @lamthang843-ai
// Original by: HVB
var obj = JSON.parse($response.body);
obj.limits = { can_stream: true, can_download: true, can_upload: true };
$done({ body: JSON.stringify(obj) });
