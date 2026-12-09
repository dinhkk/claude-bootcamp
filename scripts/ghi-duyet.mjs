#!/usr/bin/env node
// Cổng duyệt của chuỗi bàn giao: xem cổng đang chờ, ghi quyết định của người duyệt.
// Dùng (chạy từ gốc repo):
//   node scripts/ghi-duyet.mjs xem [mã]                  in bảng trạng thái và cổng đang chờ
//   node scripts/ghi-duyet.mjs ghi logs/duyet-input.json  sửa khối trạng thái của file và ghi sổ
// Sổ: docs/nhat-ky-duyet.md. Script không gọi mô hình và không chạy lệnh git ghi.
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const GOC = dirname(dirname(fileURLToPath(import.meta.url))); // script nằm ở <gốc repo>/scripts/
const THU_MUC_VIEC = join(GOC, 'docs', 'changes');
const SO = join(GOC, 'docs', 'nhat-ky-duyet.md');

// 8 bước của chuỗi bàn giao: file bàn giao và vai duyệt của từng cổng.
const CONG = [
  { buoc: 1, ten: 'Tài liệu khách hàng', file: 'khach-hang/README.md', vai: 'BA/BrSE' },
  { buoc: 2, ten: 'Bảng câu hỏi làm rõ', file: 'intent.md', vai: 'BA/BrSE' },
  { buoc: 3, ten: 'User Story, AC', file: 'spec.md', phan: 'A', vai: 'BA/BrSE, PM' },
  { buoc: 4, ten: 'Thiết kế, API contract', file: 'spec.md', phan: 'B', vai: 'Tech Lead' },
  { buoc: 5, ten: 'Kế hoạch code', file: 'plan.md', vai: 'Developer' },
  { buoc: 6, ten: 'Test', file: 'test-report.md', vai: 'Tester/QA' },
  { buoc: 7, ten: 'Hồ sơ review', file: 'review.md', vai: 'Code owner' },
  { buoc: 8, ten: 'Release note', file: 'release-note.md', vai: 'PM' },
];
const DA_QUA = new Set(['Đã duyệt', 'Đã duyệt (mẫu)']);
const COT_LICH_SU = ['Ngày giờ', 'Mã', 'Cổng', 'File, phần', 'Người duyệt (tên, vai)', 'Kết luận rà của Claude', 'Quyết định', 'Lý do, bằng chứng', 'Dấu nội dung'];
const DONG_TRANG_THAI = /^Trạng thái:\s*(.*)$/;
const DONG_PHU = /^(Người duyệt|Ngày duyệt):/;
const TIEU_DE_PHAN_B = /^## Phần B\b/;

function dung(thongBao) {
  console.error(`DỪNG: ${thongBao}`);
  process.exit(1);
}

function chuanMa(ma) {
  const khop = String(ma).trim().toUpperCase().match(/^([A-Z]+)-?(\d+)$/);
  return khop ? `${khop[1]}-${khop[2].padStart(2, '0')}` : String(ma).trim();
}

function cacMaDangMo() {
  if (!existsSync(THU_MUC_VIEC)) return [];
  return readdirSync(THU_MUC_VIEC)
    .filter((ten) => ten !== 'archive' && statSync(join(THU_MUC_VIEC, ten)).isDirectory())
    .sort();
}

function docDong(duongDan) {
  return readFileSync(duongDan, 'utf8').replace(/\r\n/g, '\n').split('\n');
}

function khoa(cong) {
  return cong.phan ? `${cong.file} phần ${cong.phan}` : cong.file;
}

// Vùng dòng [dau, cuoi) của một cổng trong file. spec.md chia 2 vùng ở tiêu đề "## Phần B".
// Khi Tech Lead chưa viết phần B, file chưa có tiêu đề đó: cả file là phần A.
function vungCuaCong(cong, dong) {
  if (!cong.phan) return [0, dong.length];
  const viTriB = dong.findIndex((d) => TIEU_DE_PHAN_B.test(d));
  if (viTriB < 0) {
    if (cong.phan === 'A') return [0, dong.length];
    dung(`${cong.file} chưa có tiêu đề "## Phần B". Tech Lead viết phần B dưới tiêu đề này rồi chạy lại.`);
  }
  return cong.phan === 'A' ? [0, viTriB] : [viTriB, dong.length];
}

// Khối trạng thái: dòng "Trạng thái:" và các dòng "Người duyệt:", "Ngày duyệt:" liền sau.
function timKhoi(cong, dong) {
  const [dau, cuoi] = vungCuaCong(cong, dong);
  const viTri = [];
  for (let i = dau; i < cuoi; i += 1) if (DONG_TRANG_THAI.test(dong[i])) viTri.push(i);
  if (viTri.length > 1) {
    dung(`${khoa(cong)} có ${viTri.length} dòng "Trạng thái:" (dòng ${viTri.map((v) => v + 1).join(', ')}). Giữ 1 khối rồi chạy lại.`);
  }
  if (viTri.length === 0) return { dau, cuoi, batDau: -1, ketThuc: -1, trangThai: '', nguoiDuyet: '' };
  let ketThuc = viTri[0] + 1;
  let nguoiDuyet = '';
  while (ketThuc < cuoi && DONG_PHU.test(dong[ketThuc])) {
    if (dong[ketThuc].startsWith('Người duyệt:')) nguoiDuyet = dong[ketThuc].slice('Người duyệt:'.length).trim();
    ketThuc += 1;
  }
  return { dau, cuoi, batDau: viTri[0], ketThuc, trangThai: dong[viTri[0]].match(DONG_TRANG_THAI)[1].trim(), nguoiDuyet };
}

function bam(vanBan) {
  return createHash('sha1').update(vanBan).digest('hex').slice(0, 7);
}

// Dấu nội dung: mã băm của phần được duyệt, bỏ khối trạng thái. Bước 1 băm mọi file trong khach-hang/.
function dauNoiDung(thuMuc, cong) {
  const duongDan = join(thuMuc, cong.file);
  const dong = docDong(duongDan);
  const khoi = timKhoi(cong, dong);
  const than = dong
    .filter((_, i) => i >= khoi.dau && i < khoi.cuoi && !(i >= khoi.batDau && i < khoi.ketThuc))
    .map((d) => d.trimEnd())
    .join('\n')
    .trim();
  if (cong.buoc !== 1) return bam(than);
  const thuMucKhach = dirname(duongDan);
  const khac = readdirSync(thuMucKhach)
    .filter((ten) => ten !== 'README.md' && statSync(join(thuMucKhach, ten)).isFile())
    .sort()
    .map((ten) => `${ten}\n${docDong(join(thuMucKhach, ten)).map((d) => d.trimEnd()).join('\n').trim()}`);
  return bam([than, ...khac].join('\n---\n'));
}

function o(giaTri) {
  return String(giaTri ?? '').replace(/\r?\n/g, ' ').replace(/\|/g, '/').trim();
}

function docLichSu() {
  if (!existsSync(SO)) return [];
  const dong = docDong(SO);
  const batDau = dong.findIndex((d) => d.startsWith('## Lịch sử'));
  if (batDau < 0) return [];
  return dong
    .slice(batDau + 1)
    .filter((d) => d.startsWith('|') && !d.startsWith('|---') && !d.startsWith(`| ${COT_LICH_SU[0]}`))
    .map((d) => d.split('|').slice(1, -1).map((cot) => cot.trim()))
    .filter((cot) => cot.length === COT_LICH_SU.length)
    .map(([gio, ma, buoc, fileP, nguoi, ketLuan, quyetDinh, lyDo, dau]) => ({ gio, ma, buoc, fileP, nguoi, ketLuan, quyetDinh, lyDo, dau }));
}

function dongCuoi(lichSu, ma, cong) {
  return lichSu.filter((d) => d.ma === ma && d.fileP === khoa(cong)).at(-1);
}

function cacCongCuaMa(ma) {
  const thuMuc = join(THU_MUC_VIEC, ma);
  const coFile = (cong) => existsSync(join(thuMuc, cong.file));
  // Mã T (việc nhỏ nội bộ): chỉ xét file đang có. Mã khác: đủ bước 2 đến 8; bước 1 khi có khach-hang/.
  if (/^T-/.test(ma)) return CONG.filter(coFile);
  return CONG.filter((cong) => cong.buoc !== 1 || existsSync(join(thuMuc, 'khach-hang')));
}

function trangThaiCuaMa(ma, lichSu) {
  const thuMuc = join(THU_MUC_VIEC, ma);
  return cacCongCuaMa(ma).map((cong) => {
    if (!existsSync(join(thuMuc, cong.file))) return { cong, trangThai: 'Chưa có file', nguoi: '', gio: '', dau: '' };
    // spec.md chưa có tiêu đề phần B: Tech Lead chưa viết phần B, coi như chưa có file của cổng này.
    if (cong.phan === 'B' && !docDong(join(thuMuc, cong.file)).some((d) => TIEU_DE_PHAN_B.test(d))) {
      return { cong, trangThai: 'Chưa có file', nguoi: '', gio: '', dau: '' };
    }
    const khoi = timKhoi(cong, docDong(join(thuMuc, cong.file)));
    const dau = dauNoiDung(thuMuc, cong);
    const cuoi = dongCuoi(lichSu, ma, cong);
    let trangThai = 'Chờ duyệt';
    if (cuoi?.quyetDinh === 'Hết hiệu lực' && khoi.trangThai !== 'Đã duyệt') {
      trangThai = 'Chờ duyệt'; // đã hạ về Nháp, chờ duyệt lại
    } else if (khoi.trangThai === 'Đã duyệt') {
      // File ghi người duyệt khác với sổ: file do khoá phát đè lên (zip phủ, zip cứu), coi là hồ sơ mẫu.
      if (!cuoi || (cuoi.dau !== dau && cuoi.nguoi !== khoi.nguoiDuyet)) trangThai = 'Đã duyệt (mẫu)';
      else if (cuoi.dau !== dau) trangThai = 'Hết hiệu lực';
      else if (cuoi.quyetDinh === 'Mẫu') trangThai = 'Đã duyệt (mẫu)';
      else trangThai = cuoi.quyetDinh === 'Duyệt' ? 'Đã duyệt' : 'Hết hiệu lực';
    } else if (cuoi?.quyetDinh === 'Duyệt') {
      trangThai = cuoi.dau === dau ? 'Chờ duyệt' : 'Hết hiệu lực';
    } else if (khoi.trangThai === 'Cần sửa') {
      trangThai = 'Cần sửa';
    }
    const laMau = trangThai === 'Đã duyệt (mẫu)';
    return { cong, trangThai, nguoi: laMau ? khoi.nguoiDuyet : cuoi?.nguoi ?? '', gio: laMau ? '' : cuoi?.gio ?? '', dau, chuaCoDong: laMau && cuoi?.dau !== dau };
  });
}

function bangTrangThai(lichSu) {
  const dong = ['| Mã | Cổng (bước) | File, phần | Trạng thái | Người duyệt (tên, vai) | Ngày giờ |', '|---|---|---|---|---|---|'];
  for (const ma of cacMaDangMo()) {
    for (const muc of trangThaiCuaMa(ma, lichSu)) {
      dong.push(`| ${ma} | ${muc.cong.buoc}. ${muc.cong.ten} | ${khoa(muc.cong)} | ${muc.trangThai} | ${o(muc.nguoi)} | ${muc.gio} |`);
    }
  }
  return dong;
}

function ghiSo(lichSu) {
  const noiDung = [
    '# Sổ nhật ký duyệt',
    '',
    'File này do `scripts/ghi-duyet.mjs` ghi khi Anh/Chị dùng lệnh `/duyet`. Không sửa tay.',
    'Sổ dạng file hợp với người làm một mình. Dự án nhiều người để trạng thái duyệt ở Jira hoặc merge request.',
    '',
    '## Trạng thái hiện tại',
    '',
    ...bangTrangThai(lichSu),
    '',
    '## Lịch sử',
    '',
    `| ${COT_LICH_SU.join(' | ')} |`,
    `|${COT_LICH_SU.map(() => '---').join('|')}|`,
    ...lichSu.map((d) => `| ${[d.gio, d.ma, d.buoc, d.fileP, d.nguoi, d.ketLuan, d.quyetDinh, d.lyDo, d.dau].map(o).join(' | ')} |`),
    '',
  ];
  mkdirSync(dirname(SO), { recursive: true });
  writeFileSync(SO, noiDung.join('\n'), 'utf8');
}

function hai(so) {
  return String(so).padStart(2, '0');
}

function bayGio() {
  const d = new Date();
  return { ngay: `${hai(d.getDate())}/${hai(d.getMonth() + 1)}/${d.getFullYear()}`, gio: `${hai(d.getHours())}:${hai(d.getMinutes())}` };
}

function tenNguoiDuyet() {
  const kq = spawnSync('git', ['config', 'user.name'], { cwd: GOC, encoding: 'utf8' });
  const ten = kq.status === 0 ? kq.stdout.trim() : '';
  if (!ten) dung('Chưa có tên người duyệt. Chạy: git config user.name "<họ tên>" rồi chạy lại.');
  return ten;
}

function suaKhoi(duongDan, cong, trangThai, nguoiDuyet, ngay) {
  const dong = docDong(duongDan);
  const khoi = timKhoi(cong, dong);
  const moi = [`Trạng thái: ${trangThai}`, `Người duyệt: ${nguoiDuyet}`, `Ngày duyệt: ${ngay}`];
  if (khoi.batDau >= 0) {
    dong.splice(khoi.batDau, khoi.ketThuc - khoi.batDau, ...moi);
  } else if (cong.phan === 'B') {
    dong.splice(khoi.dau + 1, 0, ...moi); // ngay dưới tiêu đề "## Phần B"; không chèn dòng trống, để dấu nội dung không đổi
  } else {
    dong.splice(0, 0, ...moi, '');
  }
  writeFileSync(duongDan, dong.join('\n'), 'utf8');
}

function chonMa(thamSo) {
  const dangMo = cacMaDangMo();
  if (thamSo) {
    const ma = chuanMa(thamSo);
    if (!dangMo.includes(ma)) dung(`Không có thư mục docs/changes/${ma}/. Mã đang mở: ${dangMo.join(', ') || '(không có)'}.`);
    return ma;
  }
  if (dangMo.length === 1) return dangMo[0];
  dung(dangMo.length === 0 ? 'docs/changes/ chưa có mã nào đang mở.' : `Có ${dangMo.length} mã đang mở: ${dangMo.join(', ')}. Chạy lại kèm mã, ví dụ: /duyet ${dangMo[0]}.`);
  return '';
}

// Cổng đã duyệt mà nội dung đổi: hạ khối trạng thái về Nháp và ghi sự kiện vào sổ,
// để bước sau không đọc nhầm một file còn ghi "Đã duyệt".
function haCongHetHieuLuc(ma, ten) {
  const lichSu = docLichSu();
  const het = trangThaiCuaMa(ma, lichSu).filter((muc) => muc.trangThai === 'Hết hiệu lực');
  if (het.length === 0) return;
  const { ngay, gio } = bayGio();
  for (const muc of het) {
    lichSu.push({ gio: `${ngay} ${gio}`, ma, nguoi: `${ten} (${muc.cong.vai})`, buoc: muc.cong.buoc, fileP: khoa(muc.cong), ketLuan: '', quyetDinh: 'Hết hiệu lực', lyDo: 'Nội dung đổi sau lần duyệt trước', dau: muc.dau });
  }
  ghiSo(lichSu);
  for (const muc of het) suaKhoi(join(THU_MUC_VIEC, ma, muc.cong.file), muc.cong, 'Nháp', '(chưa có)', '(chưa có)');
  ghiSo(docLichSu());
  console.log(`HẾT HIỆU LỰC (nội dung đổi sau khi duyệt, đã đưa về Nháp): ${het.map((muc) => khoa(muc.cong)).join(', ')}
`);
}

function xem(thamSo) {
  const ma = chonMa(thamSo);
  haCongHetHieuLuc(ma, tenNguoiDuyet());
  const lichSu = docLichSu();
  const cacMuc = trangThaiCuaMa(ma, lichSu);
  console.log(`Mã: ${ma}`);
  for (const muc of cacMuc) {
    console.log(`  ${muc.cong.buoc}. ${muc.cong.ten} | ${khoa(muc.cong)} | ${muc.trangThai}${muc.nguoi ? ` | ${muc.nguoi}` : ''}`);
  }
  const cho = cacMuc.find((muc) => !DA_QUA.has(muc.trangThai));
  if (!cho) {
    console.log('\nKẾT QUẢ: mọi cổng của mã này đã duyệt. Không còn cổng chờ.');
    return;
  }
  if (cho.trangThai === 'Chưa có file') {
    console.log(`\nKẾT QUẢ: chưa có file docs/changes/${ma}/${cho.cong.file} của bước ${cho.cong.buoc} (${cho.cong.ten}). Làm bước này trước; các cổng sau chưa mở.`);
    return;
  }
  const cuoi = dongCuoi(lichSu, ma, cho.cong);
  const sau = cacMuc.filter((muc) => muc.cong.buoc > cho.cong.buoc && DA_QUA.has(muc.trangThai)).map((muc) => khoa(muc.cong));
  console.log('\nCỔNG ĐANG CHỜ:');
  console.log(JSON.stringify({
    ma,
    buoc: cho.cong.buoc,
    ten: cho.cong.ten,
    file: `docs/changes/${ma}/${cho.cong.file}`,
    phan: cho.cong.phan ?? '',
    vai_duyet: cho.cong.vai,
    trang_thai: cho.trangThai,
    dau_noi_dung: cho.dau,
    lan_truoc: cuoi ? `${cuoi.gio} | ${cuoi.quyetDinh} | ${cuoi.lyDo}` : '',
    cong_sau_dang_duyet: sau,
  }, null, 2));
}

function ghi(duongDanJson) {
  if (!duongDanJson || !existsSync(duongDanJson)) dung('Thiếu file đầu vào. Dùng: node scripts/ghi-duyet.mjs ghi logs/duyet-input.json');
  let vao;
  try {
    vao = JSON.parse(readFileSync(duongDanJson, 'utf8').replace(/^\uFEFF/, ''));
  } catch (loi) {
    dung(`File ${duongDanJson} không phải JSON hợp lệ: ${loi.message}`);
  }
  const ma = chonMa(vao.ma);
  const quyetDinh = vao.quyet_dinh;
  if (!['Duyệt', 'Trả về'].includes(quyetDinh)) dung('quyet_dinh phải là "Duyệt" hoặc "Trả về".');
  if (quyetDinh === 'Trả về' && !o(vao.ly_do)) dung('Trả về thì phải có ly_do.');
  if (quyetDinh === 'Duyệt' && !o(vao.bang_chung)) dung('Duyệt thì phải có bang_chung (mã AC, file:dòng hoặc output lệnh).');

  const lichSu = docLichSu();
  const cacMuc = trangThaiCuaMa(ma, lichSu);
  const cho = cacMuc.find((muc) => !DA_QUA.has(muc.trangThai));
  if (!cho) dung(`Mọi cổng của ${ma} đã duyệt.`);
  if (cho.trangThai === 'Chưa có file') dung(`Chưa có file ${cho.cong.file} của bước ${cho.cong.buoc}.`);
  const tenFile = String(vao.file ?? '').replace(/\\/g, '/').replace(new RegExp(`^docs/changes/${ma}/`), '');
  if (tenFile !== cho.cong.file || String(vao.phan ?? '') !== (cho.cong.phan ?? '')) {
    dung(`Cổng đang chờ của ${ma} là bước ${cho.cong.buoc}: ${khoa(cho.cong)}. Đầu vào lại ghi "${tenFile}${vao.phan ? ` phần ${vao.phan}` : ''}".`);
  }
  if (vao.dau_noi_dung !== cho.dau) {
    dung(`Nội dung ${khoa(cho.cong)} đã đổi từ lúc xem (dấu lúc xem ${vao.dau_noi_dung}, hiện tại ${cho.dau}). Chạy lại /duyet để rà bản mới.`);
  }

  const { ngay, gio } = bayGio();
  const ten = tenNguoiDuyet();
  const nguoi = `${ten} (${cho.cong.vai})`;
  const chung = { gio: `${ngay} ${gio}`, ma, nguoi };
  for (const muc of cacMuc.filter((m) => m.trangThai === 'Đã duyệt (mẫu)' && m.chuaCoDong)) {
    lichSu.push({ gio: chung.gio, ma, nguoi: muc.nguoi, buoc: muc.cong.buoc, fileP: khoa(muc.cong), ketLuan: '', quyetDinh: 'Mẫu', lyDo: 'Hồ sơ mẫu của khoá, đã duyệt sẵn', dau: muc.dau });
  }
  const cuoi = dongCuoi(lichSu, ma, cho.cong);
  const daGhi = cuoi && cuoi.quyetDinh === quyetDinh && cuoi.dau === cho.dau; // chạy lại sau lỗi giữa chừng: không nối dòng trùng
  if (!daGhi) {
    if (cho.trangThai === 'Hết hiệu lực') {
      lichSu.push({ ...chung, buoc: cho.cong.buoc, fileP: khoa(cho.cong), ketLuan: '', quyetDinh: 'Hết hiệu lực', lyDo: 'Nội dung đổi sau lần duyệt trước', dau: cho.dau });
    }
    const lyDo = [o(vao.ly_do).replace(/\.+$/, ''), o(vao.bang_chung) && `Bằng chứng: ${o(vao.bang_chung)}`].filter(Boolean).join('. ');
    lichSu.push({ ...chung, buoc: cho.cong.buoc, fileP: khoa(cho.cong), ketLuan: o(vao.ket_luan_ra), quyetDinh, lyDo, dau: cho.dau });
  }

  // Cổng sau mà người duyệt chọn mở lại: hạ về Nháp và ghi vào lịch sử.
  const moLai = [];
  for (const muc of Array.isArray(vao.mo_lai) ? vao.mo_lai : []) {
    const dich = cacMuc.find((m) => m.cong.file === muc.file && (m.cong.phan ?? '') === String(muc.phan ?? '') && m.cong.buoc > cho.cong.buoc);
    if (!dich || !DA_QUA.has(dich.trangThai)) continue;
    lichSu.push({ ...chung, nguoi: `${ten} (${dich.cong.vai})`, buoc: dich.cong.buoc, fileP: khoa(dich.cong), ketLuan: '', quyetDinh: 'Mở lại', lyDo: `Do ${khoa(cho.cong)} ${quyetDinh === 'Duyệt' ? 'đổi nội dung' : 'bị trả về'}`, dau: dich.dau });
    moLai.push(dich);
  }

  ghiSo(lichSu); // ghi sổ trước, file sau: nếu lỗi giữa chừng thì chạy lại sẽ sửa nốt file
  const thuMuc = join(THU_MUC_VIEC, ma);
  suaKhoi(join(thuMuc, cho.cong.file), cho.cong, quyetDinh === 'Duyệt' ? 'Đã duyệt' : 'Cần sửa', nguoi, ngay);
  for (const dich of moLai) suaKhoi(join(thuMuc, dich.cong.file), dich.cong, 'Nháp', '(chưa có)', '(chưa có)');
  ghiSo(docLichSu()); // dựng lại bảng Trạng thái hiện tại theo file vừa sửa

  const ketQua = quyetDinh === 'Duyệt' ? 'Đã duyệt' : 'Cần sửa';
  console.log(`ĐÃ GHI: ${ma} | bước ${cho.cong.buoc} | ${khoa(cho.cong)} | ${ketQua} | ${nguoi}${moLai.length ? ` | mở lại: ${moLai.map((m) => khoa(m.cong)).join(', ')}` : ''}`);
  console.log('Sổ: docs/nhat-ky-duyet.md');
}

const [lenh, thamSo] = process.argv.slice(2);
if (lenh === 'xem') xem(thamSo);
else if (lenh === 'ghi') ghi(thamSo);
else dung('Dùng: node scripts/ghi-duyet.mjs xem [mã] | ghi logs/duyet-input.json');
