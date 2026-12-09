// Hàm quy tắc nghỉ phép (CR-02). File này chỉ chứa quy tắc: không đọc DB, không dùng Express,
// không gọi new Date() lấy giờ hiện tại. Ngày và giờ đến qua tham số.

const DAY_MS = 86400000;

// Mỗi đơn nghỉ có tối đa 5 ngày làm việc (BR-04).
export const MAX_LEAVE_DAYS = 5;

// Đơn của nhân viên PHẢI nộp trước ngày bắt đầu ít nhất 3 ngày làm việc (BR-05).
export const MIN_NOTICE_WORKING_DAYS = 3;

const VIETNAM_OFFSET_MS = 7 * 60 * 60 * 1000;

// Đúng khi date (YYYY-MM-DD) là thứ Hai đến thứ Sáu và không thuộc holidays (Set chuỗi YYYY-MM-DD).
export function isWorkingDay(date, holidays) {
  const weekday = new Date(Date.parse(date + 'T00:00:00Z')).getUTCDay();
  return weekday !== 0 && weekday !== 6 && !holidays.has(date);
}

// Số ngày nghỉ = số ngày làm việc từ startDate đến endDate, tính cả hai đầu.
export function countLeaveDays(startDate, endDate, holidays = new Set()) {
  const start = Date.parse(startDate + 'T00:00:00Z');
  const end = Date.parse(endDate + 'T00:00:00Z');
  let days = 0;
  for (let time = start; time <= end; time += DAY_MS) {
    if (isWorkingDay(new Date(time).toISOString().slice(0, 10), holidays)) {
      days += 1;
    }
  }
  return days;
}

// Đúng khi số ngày làm việc của đơn vượt giới hạn của một đơn. Hai đơn nối tiếp không cộng dồn.
export function exceedsMaxDays(days) {
  return days > MAX_LEAVE_DAYS;
}

// Ngày YYYY-MM-DD cách date đúng count ngày (count âm là lùi lại).
function addDays(date, count) {
  return new Date(Date.parse(date + 'T00:00:00Z') + count * DAY_MS).toISOString().slice(0, 10);
}

// Đếm ngày làm việc nằm giữa hai ngày, không gồm hai đầu. Bằng 0 khi không có ngày nào nằm giữa.
export function countWorkingDaysBetween(submitDate, startDate, holidays) {
  return countLeaveDays(addDays(submitDate, 1), addDays(startDate, -1), holidays);
}

// Quản lý nộp đơn cho chính mình không phải theo hạn nộp (BR-07).
export function isNoticeExempt(role) {
  return role === 'manager';
}

// Trả về null khi đạt hạn nộp.
// 'start-before-today': quản lý chọn ngày bắt đầu trước ngày nộp.
// 'too-late': nhân viên nộp khi giữa ngày nộp và ngày bắt đầu có dưới 3 ngày làm việc.
export function checkNotice({ role, today, startDate, holidays }) {
  if (isNoticeExempt(role)) {
    return startDate < today ? 'start-before-today' : null;
  }
  const noticeDays = countWorkingDaysBetween(today, startDate, holidays);
  return noticeDays < MIN_NOTICE_WORKING_DAYS ? 'too-late' : null;
}

// Ngày YYYY-MM-DD theo giờ Việt Nam (UTC+7) của now (đối tượng Date). Chỉ xét ngày, không có giờ cắt.
export function todayInVietnam(now) {
  return new Date(now.getTime() + VIETNAM_OFFSET_MS).toISOString().slice(0, 10);
}
