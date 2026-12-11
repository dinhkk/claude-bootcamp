"""Trích bản đồ phụ thuộc của legacy/nghi-phep -> topology.json (chạy lại được)."""
import json, re, os, sys

ROOT = sys.argv[1] if len(sys.argv) > 1 else "legacy/nghi-phep"
OUT = sys.argv[2] if len(sys.argv) > 2 else "analysis/nghi-phep"

DOMAINS = {
    "dom:ui": ("Giao diện", ["client/src/App.jsx", "client/src/main.jsx"]),
    "dom:api": ("API và nghiệp vụ", ["server/index.js", "server/app.js", "server/routes/leave-requests.js"]),
    "dom:data": ("Dữ liệu", ["server/db.js", "scripts/seed.mjs", "db/schema.sql", "db/seed.sql"]),
}
STORES = {"users": "ds:users", "leave_requests": "ds:leave_requests"}
KIND = {"client/src/App.jsx": "screen"}
DESC = {
 "client/src/main.jsx": "Điểm vào của giao diện: gắn thành phần App vào phần tử root của trang và nạp tệp styles.css. Không chứa nghiệp vụ. Nó chỉ gọi App.jsx, và trình duyệt tải nó qua client/index.html.",
 "client/src/App.jsx": "Màn hình duy nhất: người dùng chọn một tài khoản, xem danh sách đơn, lọc theo trạng thái, tạo đơn mới, và quản lý bấm duyệt hoặc từ chối. Mọi thao tác đi qua hàm callApi, gắn header X-User-Id rồi gọi các đường dẫn /api của server. Thông báo lỗi lấy từ phản hồi của API.",
 "server/index.js": "Điểm vào của server: mở DB bằng openDb, nạp lại dữ liệu mẫu khi có cờ --seed, rồi cho createApp lắng nghe ở cổng 3001 hoặc giá trị biến PORT. Nó gọi server/app.js và server/db.js; Playwright khởi động nó cho E2E.",
 "server/app.js": "Dựng ứng dụng Express: /api/users liệt kê người dùng, /api/login chọn một người dùng, và một middleware đọc header X-User-Id để gắn req.user cho các route còn lại. Nó cũng phục vụ /api/me và gắn router đơn nghỉ phép. Nó đọc bảng users và được index.js gọi.",
 "server/routes/leave-requests.js": "Chứa toàn bộ nghiệp vụ đơn nghỉ: liệt kê đơn (quản lý thấy tất cả, nhân viên thấy của mình), tạo đơn với kiểm tra ngày, trùng ngày và số dư phép, duyệt đơn trong một giao dịch trừ số dư, và từ chối đơn. Nó đọc và ghi bảng leave_requests, đọc và cập nhật bảng users, và được app.js gắn vào /api/leave-requests.",
 "server/db.js": "Mở kết nối SQLite bằng node:sqlite tại DB_PATH hoặc db/nghi-phep.db, và cung cấp resetDb để chạy schema.sql rồi seed.sql. Được index.js và scripts/seed.mjs gọi.",
 "scripts/seed.mjs": "Lệnh npm run seed: mở DB, gọi resetDb để xoá và nạp lại dữ liệu mẫu, đóng DB rồi in đường dẫn DB đã nạp. Nó gọi server/db.js.",
 "db/schema.sql": "Xoá và tạo lại hai bảng users và leave_requests, với ràng buộc vai trò employee hoặc manager và trạng thái pending, approved hoặc rejected. Được db.js đọc trong resetDb.",
 "db/seed.sql": "Dữ liệu mẫu: ba người dùng (hai nhân viên, một quản lý) và bốn đơn nghỉ ở các trạng thái khác nhau. Được db.js đọc sau schema.sql trong resetDb.",
 "ds:users": "Bảng users: id, tên, vai trò và số ngày phép còn lại. app.js đọc nó để đăng nhập và xác thực header, leave-requests.js đọc và trừ số dư khi duyệt.",
 "ds:leave_requests": "Bảng leave_requests: người nộp, khoảng ngày, số ngày, lý do, trạng thái, người và thời điểm quyết định. leave-requests.js là nơi duy nhất đọc và ghi bảng này.",
}

def loc(p):
    return sum(1 for _ in open(os.path.join(ROOT, p), encoding="utf8"))

leaves, byfile = {}, {}
children = []
for did, (dname, files) in DOMAINS.items():
    kids = []
    for f in files:
        lang = {"js": "javascript", "jsx": "javascript", "mjs": "javascript", "sql": "sql"}[f.rsplit(".", 1)[1]]
        n = {"id": f, "name": f.split("/")[-1], "kind": KIND.get(f, "module"), "language": lang, "loc": loc(f), "file": f, "description": DESC[f]}
        kids.append(n); byfile[f] = n
    if did == "dom:data":
        for t, i in STORES.items():
            kids.append({"id": i, "name": t, "kind": "datastore", "description": DESC[i]})
    children.append({"id": did, "name": dname, "kind": "domain", "children": kids})

edges = []
def add(s, t, k):
    if not any(e["source"] == s and e["target"] == t and e["kind"] == k for e in edges):
        edges.append({"source": s, "target": t, "kind": k})

for f in byfile:
    if f.endswith(".sql"):
        continue
    src = open(os.path.join(ROOT, f), encoding="utf8").read()
    for m in re.finditer(r"from\s+'(\.[^']+)'", src):
        t = os.path.normpath(os.path.join(os.path.dirname(f), m.group(1))).replace("\\", "/")
        if t in byfile:
            add(f, t, "call")
    for m in re.finditer(r"(?:readFileSync\(resolve\(rootDir, 'db', '(\w+\.sql)')", src):
        add(f, "db/" + m.group(1), "read")
    for m in re.finditer(r"db\s*\.prepare\(\s*((?:[`'][^;]*?[`'](?:\s*\+\s*)?)+)", src, re.S):
        pass
    # bảng được đọc/ghi: xét từng lệnh SQL
    for m in re.finditer(r"(SELECT|INSERT INTO|UPDATE|JOIN|FROM)\s+(\w+)", src):
        kw, tb = m.groups()
        if tb in STORES:
            add(f, STORES[tb], "write" if kw in ("INSERT INTO", "UPDATE") else "read")

# api từ giao diện (đường dẫn fetch) -> dispatch tới app.js và router
add("client/src/App.jsx", "server/app.js", "dispatch")
add("client/src/App.jsx", "server/routes/leave-requests.js", "dispatch")
# index.js gọi createApp (app.js) và db.js đã bắt bởi import; DB bởi resetDb
# lẽ ra seed.sql/schema.sql tạo bảng:
add("db/schema.sql", "ds:users", "write"); add("db/schema.sql", "ds:leave_requests", "write")
add("db/seed.sql", "ds:users", "write"); add("db/seed.sql", "ds:leave_requests", "write")

inbound = {e["target"] for e in edges}
entry = ["client/src/main.jsx", "server/index.js", "scripts/seed.mjs"]
dead = [f for f in byfile if f not in inbound and f not in entry]

topo = {
 "system": "nghi-phep",
 "root": {"id": "sys", "name": "nghi-phep", "kind": "system", "children": children},
 "edges": edges, "entryPoints": entry, "deadEnds": dead,
 "observations": [
  "Toàn bộ nghiệp vụ và SQL nằm trong server/routes/leave-requests.js; không có tầng service, nên mọi thay đổi quy tắc đều chạm tệp này.",
  "Bảng leave_requests chỉ có một nơi ghi duy nhất (leave-requests.js); bảng users có hai nơi đọc (app.js, leave-requests.js) và một nơi ghi (trừ số dư khi duyệt).",
  "Đăng nhập là middleware đọc header X-User-Id trong server/app.js; mọi route dưới /api (trừ /api/users, /api/login) phụ thuộc vào req.user của nó.",
  "Giao diện gọi API bằng đường dẫn chuỗi trong App.jsx (callApi), nên cạnh giao diện tới server là cạnh dispatch, không bắt được bằng import.",
  "Không có tham chiếu động chưa phân giải: không có reflection hay tên module dựng bằng chuỗi.",
 ],
 "flows": [
  {"name": "Nhân viên gửi đơn nghỉ", "persona": "Nhân viên", "description": "Một nhân viên chọn tài khoản, nhập ngày nghỉ và gửi đơn chờ duyệt.",
   "steps": [
    {"label": "Chọn tài khoản đăng nhập", "nodes": ["client/src/App.jsx", "server/app.js", "ds:users"]},
    {"label": "Nhập ngày nghỉ và lý do, bấm gửi", "nodes": ["client/src/App.jsx"]},
    {"label": "Hệ thống kiểm tra ngày, trùng ngày, số dư phép", "nodes": ["server/routes/leave-requests.js", "ds:leave_requests", "ds:users"]},
    {"label": "Đơn được lưu ở trạng thái chờ duyệt", "nodes": ["server/routes/leave-requests.js", "ds:leave_requests"]}]},
  {"name": "Quản lý duyệt đơn", "persona": "Quản lý", "description": "Quản lý xem đơn chờ duyệt rồi duyệt, số ngày phép của nhân viên bị trừ.",
   "steps": [
    {"label": "Quản lý đăng nhập và lọc đơn chờ duyệt", "nodes": ["client/src/App.jsx", "server/app.js", "server/routes/leave-requests.js"]},
    {"label": "Bấm duyệt đơn", "nodes": ["client/src/App.jsx", "server/routes/leave-requests.js"]},
    {"label": "Trừ số ngày phép và ghi người duyệt trong một giao dịch", "nodes": ["server/routes/leave-requests.js", "ds:users", "ds:leave_requests"]}]},
  {"name": "Nạp lại dữ liệu mẫu", "persona": "Người vận hành", "description": "Người vận hành đưa dữ liệu về trạng thái mẫu để kiểm thử.",
   "steps": [
    {"label": "Chạy npm run seed", "nodes": ["scripts/seed.mjs", "server/db.js"]},
    {"label": "Xoá, tạo lại bảng và nạp dữ liệu mẫu", "nodes": ["db/schema.sql", "db/seed.sql", "ds:users", "ds:leave_requests"]}]},
 ],
}
ids = {n["id"] for d in children for n in d["children"]}
assert all(e["source"] in ids and e["target"] in ids for e in edges), "cạnh trỏ ngoài cây"
json.dump(topo, open(f"{OUT}/topology.json", "w", encoding="utf8"), ensure_ascii=False, indent=1)
print(f"nodes={len(ids)} edges={len(edges)} entry={entry} deadEnds={dead}")
for e in edges: print(f'  {e["kind"]:8} {e["source"]} -> {e["target"]}')
