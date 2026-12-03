# Ôn Thi HK1 (lớp 3)

## Cách chạy
- **Xem nhanh:** mở `index.html`. Điểm chỉ lưu trong trình duyệt, bấm nút tải để lấy file JSON.
- **Lưu điểm vào file:** cài Python 3, mở cửa sổ lệnh trong thư mục này, chạy `python server.py`, rồi vào http://localhost:8000
- **Nhiều máy trong lớp:** `python server.py --lan`, các máy khác vào `http://<IP máy giáo viên>:8000`. Chỉ dùng trong mạng tin cậy.

Lưu ý: đáp án nằm trong dữ liệu của trang nên học sinh rành máy tính có thể xem được. Phù hợp để ôn tập, không dùng để thi lấy điểm thật.

## Bảng xếp hạng chung bằng Google Sheets
Dùng khi đưa trang lên GitHub Pages, vì ở đó không chạy được `server.py`. Làm một lần:

1. Mở bảng tính Google Sheets của bạn, chọn **Tiện ích mở rộng > Apps Script**.
2. Xóa hết mã có sẵn, dán toàn bộ nội dung file `google_sheets/Code.gs` vào, bấm **Lưu**.
3. Bấm **Triển khai > Tùy chọn triển khai mới**. Ở biểu tượng bánh răng, chọn **Ứng dụng web**.
4. Đặt **Thực thi bằng tên: Tôi** và **Người có quyền truy cập: Bất kỳ ai**, rồi bấm **Triển khai**.
5. Google hỏi quyền thì chọn tài khoản của bạn và đồng ý. Nếu hiện cảnh báo ứng dụng chưa xác minh, bấm **Nâng cao** rồi chọn đi tới dự án: đây là mã của chính bạn.
6. Chép **URL ứng dụng web** (kết thúc bằng `/exec`), dán vào giữa hai dấu nháy của `LINK_SHEETS` ở đầu phần mã trong `index.html`.

Khi có điểm đầu tiên, bảng tính tự có thêm trang **Điểm**. Bạn có thể xóa hoặc sửa từng dòng, nhưng đừng đổi tên trang hay thứ tự cột. Không cần chia sẻ bảng tính cho học sinh.

Bảng xếp hạng tính theo môn, gộp tất cả các đề của môn đó. Mỗi lần nộp bài là một dòng, làm bao nhiêu lần thì lên bảng bấy nhiêu lần. Điểm cao xếp trên, bằng điểm thì lần nào làm nhanh hơn xếp trên. Cột Thời gian nộp lấy từ cột Ngày nộp trong bảng tính, luôn hiện theo giờ Việt Nam. Mỗi đề hiện tối đa 1000 lượt có điểm cao nhất (số `SO_DONG_HIEN` trong `Code.gs`), bảng tính vẫn lưu đủ mọi lượt.

Nếu sửa `Code.gs` về sau: **Triển khai > Quản lý các tùy chọn triển khai > Chỉnh sửa > Phiên bản mới**. Làm vậy thì link giữ nguyên.

Lưu ý: ai có link trang cũng xem được tên và điểm trong bảng xếp hạng, nên để học sinh dùng tên ngắn như "An 3A". Khi đã điền `LINK_SHEETS`, trang luôn lưu vào Google Sheets, kể cả khi chạy bằng `server.py`.

## File đề của từng môn
Mỗi môn có một file riêng trong thư mục `de_thi`. Sửa file môn nào chỉ ảnh hưởng môn đó.

| Môn | File |
|---|---|
| Toán | `de_thi/toan.json` |
| Tiếng Việt | `de_thi/tieng_viet.json` |
| Công nghệ | `de_thi/cong_nghe.json` |
| Tin học | `de_thi/tin_hoc.json` |
| Tiếng Anh | `de_thi/tieng_anh.json` |

Sửa xong, lưu file rồi tải lại trang. Nếu file bị lỗi, trang báo ngay ở môn đó, các môn khác vẫn dùng bình thường.

**Thêm môn mới:** tạo file `de_thi/<id>.json`, rồi thêm một dòng `{ id: "<id>", ten: "Tên môn" }` vào danh sách `MON` trong `index.html`. Màu và biểu tượng (`mau`, `nhat`, `net`) có thể bỏ trống.

**Logo:** nằm trong `hinh/logo.svg`, kèm hai bản PNG dùng cho biểu tượng trên tab.

## Cấu trúc một file đề
```json
{
  "cauHinh": { "thoiGianPhut": 15, "diemMoiCau": 1 },
  "deThi": [
    {
      "ma": "de1",
      "ten": "Đề ôn tập số 1",
      "cauHoi": [
        { "loai": "trac_nghiem", "cauHoi": "Kết quả của 36 : 4 là:", "luaChon": ["8", "9", "7"], "dapAn": "B" },
        { "loai": "dien_dap_an", "cauHoi": "Tính:", "oTrong": [{ "truoc": "245 + 138 =", "sau": "", "dapAn": ["383"] }] }
      ]
    }
  ]
}
```
- `cauHinh`: `thoiGianPhut`, `diemMoiCau`, đặt riêng cho từng môn
- `deThi[]`: `ma` (không trùng trong cùng một môn), `ten`, `cauHoi[]`. Môn chưa có đề thì để `"deThi": []`
- Câu trắc nghiệm: `"loai": "trac_nghiem"`, `cauHoi`, `luaChon[]` (tối đa 4), `dapAn` ("A", "B", "C", "D")
- Câu điền: `"loai": "dien_dap_an"`, `cauHoi`, `oTrong[]` gồm `truoc`, `sau`, `dapAn[]` (có thể nhiều cách viết đúng). Khi chấm không phân biệt chữ hoa, chữ thường và khoảng trắng
- Câu có hình: thêm `"hinhAnh": "hinh/ten_file.png"`, hình đặt trong thư mục `hinh`

Câu có nhiều ô trống phải đúng hết mới được điểm.

Khi mở trực tiếp `index.html` (không chạy server.py), trình duyệt không cho đọc các file đề: chỉ môn Toán có đề mẫu sẵn, môn khác phải vào môn đó rồi nạp file ở mục **Dành cho giáo viên**.
