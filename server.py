"""Chạy: python server.py          (chỉ máy này)
        python server.py --lan    (cho các máy cùng mạng lớp học)
Sau đó mở http://localhost:8000"""
import json, os, sys, threading
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler

THU_MUC = os.path.dirname(os.path.abspath(__file__))
FILE = os.path.join(THU_MUC, "bang_xep_hang.json")
KHOA = threading.Lock()

def doc():
    if not os.path.exists(FILE):
        return {"bangXepHang": {}}
    with open(FILE, encoding="utf-8") as f:
        return json.load(f)

class XuLy(SimpleHTTPRequestHandler):
    def tra_json(self, data, ma=200):
        body = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(ma)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.path.split("?")[0] == "/api/bang-xep-hang":
            with KHOA:
                return self.tra_json(doc())
        super().do_GET()

    def do_POST(self):
        if self.path != "/api/ket-qua":
            return self.tra_json({"loi": "khong tim thay"}, 404)
        try:
            n = int(self.headers.get("Content-Length", 0))
            if not 0 < n <= 2000:
                raise ValueError
            k = json.loads(self.rfile.read(n))
            ma_de = str(k["maDe"])[:60]
            dong = {"ten": str(k["ten"]).strip()[:40], "diem": float(k["diem"]),
                    "thoiGianGiay": int(k["thoiGianGiay"]), "ngay": str(k["ngay"])[:30]}
            if not dong["ten"] or not 0 <= dong["diem"] <= 100 or dong["thoiGianGiay"] < 0:
                raise ValueError
        except (ValueError, KeyError, TypeError):
            return self.tra_json({"loi": "du lieu khong hop le"}, 400)
        with KHOA:
            data = doc()
            ds = data["bangXepHang"].setdefault(ma_de, [])
            ds.append(dong)
            ds.sort(key=lambda r: (-r["diem"], r["thoiGianGiay"]))
            with open(FILE + ".tmp", "w", encoding="utf-8") as f:
                json.dump(data, f, ensure_ascii=False, indent=2)
            os.replace(FILE + ".tmp", FILE)
        self.tra_json({"ok": True})

if __name__ == "__main__":
    host = "0.0.0.0" if "--lan" in sys.argv else "127.0.0.1"
    print("Mo trinh duyet: http://localhost:8000  (Ctrl+C de dung)")
    ThreadingHTTPServer((host, 8000), partial(XuLy, directory=THU_MUC)).serve_forever()
