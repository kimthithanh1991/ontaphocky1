# Góc Ôn Tập Lớp 3

## Cách chạy
- **Xem nhanh:** mở `index.html`. Điểm chỉ lưu trong trình duyệt, bấm nút tải để lấy file JSON.
- **Lưu điểm vào file:** cài Python 3, mở cửa sổ lệnh trong thư mục này, chạy `python server.py`, rồi vào http://localhost:8000
- **Nhiều máy trong lớp:** `python server.py --lan`, các máy khác vào `http://<IP máy giáo viên>:8000`. Chỉ dùng trong mạng tin cậy.

Lưu ý: đáp án nằm trong dữ liệu của trang nên học sinh rành máy tính có thể xem được. Phù hợp để ôn tập, không dùng để thi lấy điểm thật.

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

**Thêm môn mới:** tạo file `de_thi/<id>.json`, rồi thêm một dòng vào danh sách `MON` trong `index.html`.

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

Khi mở trực tiếp `index.html` (không chạy server.py), trình duyệt không cho đọc các file đề: chỉ môn Toán có đề mẫu sẵn, môn khác phải vào môn đó rồi bấm nạp file đề.
