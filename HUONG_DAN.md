# Góc Ôn Tập Lớp 3

## Cách chạy
- **Xem nhanh:** mở `index.html`. Điểm chỉ lưu trong trình duyệt, bấm nút tải để lấy file JSON.
- **Lưu điểm vào file:** cài Python 3, mở cửa sổ lệnh trong thư mục này, chạy `python server.py`, rồi vào http://localhost:8000
- **Nhiều máy trong lớp:** `python server.py --lan`, các máy khác vào `http://<IP máy giáo viên>:8000`. Chỉ dùng trong mạng tin cậy.

Lưu ý: đáp án nằm trong dữ liệu của trang nên học sinh rành máy tính có thể xem được. Phù hợp để ôn tập, không dùng để thi lấy điểm thật.

## Cấu trúc de_thi.json
- `cauHinh`: `thoiGianPhut`, `diemMoiCau`
- `deThi[]`: `ma` (không trùng), `ten`, `mon`, `cauHoi[]`
- Câu trắc nghiệm: `"loai": "trac_nghiem"`, `cauHoi`, `luaChon[]` (tối đa 4), `dapAn` ("A", "B", "C", "D")
- Câu điền: `"loai": "dien_dap_an"`, `cauHoi`, `oTrong[]` gồm `truoc`, `sau`, `dapAn[]` (có thể nhiều cách viết đúng)
- Câu có hình: thêm `"hinhAnh": "hinh/ten_file.png"`

Câu có nhiều ô trống phải đúng hết mới được điểm.

Khi chạy bằng server.py, trang tự đọc `de_thi.json`. Khi mở trực tiếp `index.html`, trang dùng đề mẫu có sẵn; muốn dùng đề khác thì bấm "nạp file đề" (hình ảnh đặt trong thư mục `hinh`).
