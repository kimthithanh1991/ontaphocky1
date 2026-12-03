/**
 * Bảng xếp hạng Góc Ôn Tập Lớp 3, lưu trong Google Sheets.
 * Dán toàn bộ file này vào Tiện ích mở rộng > Apps Script của bảng tính.
 * Cách cài đặt: xem HUONG_DAN.md
 *
 * Dòng dưới giới hạn script chỉ được dùng đúng bảng tính này.
 * @OnlyCurrentDoc
 */
const TEN_TRANG = 'Điểm';
const COT = ['Ngày nộp', 'Môn', 'Đề', 'Học sinh', 'Điểm', 'Thời gian (giây)', 'Mã đề', 'Mã lượt nộp'];
const SO_DONG_HIEN = 1000; // số kết quả cao nhất gửi về trang cho mỗi đề

function layTrang() {
  const bang = SpreadsheetApp.getActiveSpreadsheet();
  let trang = bang.getSheetByName(TEN_TRANG);
  if (!trang) {
    trang = bang.insertSheet(TEN_TRANG);
    trang.appendRow(COT);
    trang.setFrozenRows(1);
  }
  return trang;
}

function docDong(trang) {
  const n = trang.getLastRow() - 1;
  return n > 0 ? trang.getRange(2, 1, n, COT.length).getValues() : [];
}

function traJson(d) {
  return ContentService.createTextOutput(JSON.stringify(d)).setMimeType(ContentService.MimeType.JSON);
}

// Dấu ' ở đầu để Sheets luôn coi là chữ, không biến tên thành công thức hay ngày tháng
function chu(s, toiDa) {
  return "'" + String(s === undefined ? '' : s).trim().slice(0, toiDa);
}

// Thời điểm nộp bài, để trống nếu ô Ngày nộp không phải ngày giờ
function thoiDiem(o) {
  const d = new Date(o);
  return o && !isNaN(d) ? d.toISOString() : '';
}

// Trang web đọc bảng xếp hạng của một đề: ?maDe=toan/ma-de
function doGet(e) {
  const maDe = String((e && e.parameter && e.parameter.maDe) || '');
  const ds = docDong(layTrang())
    .filter(r => String(r[6]) === maDe && String(r[3]).trim())
    .map(r => ({ ten: String(r[3]), diem: Number(r[4]), thoiGianGiay: Number(r[5]), ngay: thoiDiem(r[0]) }))
    .sort((x, y) => y.diem - x.diem || x.thoiGianGiay - y.thoiGianGiay)
    .slice(0, SO_DONG_HIEN);
  return traJson({ bangXepHang: { [maDe]: ds } });
}

// Trang web gửi điểm khi học sinh nộp bài
function doPost(e) {
  let k;
  try {
    if (e.postData.contents.length > 2000) throw 0;
    k = JSON.parse(e.postData.contents);
    const hopLe = typeof k.ten === 'string' && k.ten.trim()
      && typeof k.maDe === 'string' && k.maDe && k.maDe.length <= 100
      && typeof k.luot === 'string' && k.luot && k.luot.length <= 60
      && Number.isFinite(k.diem) && k.diem >= 0 && k.diem <= 100
      && Number.isFinite(k.thoiGianGiay) && k.thoiGianGiay >= 0;
    if (!hopLe) throw 0;
  } catch (x) {
    return traJson({ loi: 'du lieu khong hop le' });
  }
  const khoa = LockService.getScriptLock(); // nhiều em nộp cùng lúc thì ghi lần lượt
  khoa.waitLock(15000);
  try {
    const trang = layTrang();
    // Trang gửi lại do mất mạng thì không ghi trùng
    if (!docDong(trang).some(r => String(r[7]) === k.luot)) {
      trang.appendRow([new Date(), chu(k.mon, 40), chu(k.de, 100), chu(k.ten, 40),
        k.diem, Math.round(k.thoiGianGiay), chu(k.maDe, 100), chu(k.luot, 60)]);
      SpreadsheetApp.flush();
    }
  } finally {
    khoa.releaseLock();
  }
  return traJson({ ok: true });
}
