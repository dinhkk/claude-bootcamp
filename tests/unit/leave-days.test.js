import { describe, it, expect } from 'vitest';
import { countLeaveDays } from '../../server/leave-rules.js';
import { isValidDateString } from '../../server/routes/leave-requests.js';

describe('countLeaveDays', () => {
  // Giữ nguyên sau CR-02: các khoảng này chỉ có ngày làm việc (thứ Hai là 2026-11-09).
  it('tính 1 ngày khi ngày bắt đầu bằng ngày kết thúc', () => {
    expect(countLeaveDays('2026-11-09', '2026-11-09')).toBe(1);
  });

  it('tính cả hai đầu của khoảng ngày', () => {
    expect(countLeaveDays('2026-11-09', '2026-11-11')).toBe(3);
  });

  // Đổi theo CR-02 (AC-01): thứ Sáu 2026-01-30 đến thứ Hai 2026-02-02 trước CR-02 là 4 ngày lịch;
  // từ CR-02 là 2 ngày làm việc (thứ Bảy, Chủ nhật không tính).
  it('chỉ tính ngày làm việc khi khoảng ngày qua cuối tuần và cuối tháng', () => {
    expect(countLeaveDays('2026-01-30', '2026-02-02')).toBe(2);
  });
});

describe('isValidDateString', () => {
  it('nhận ngày đúng định dạng YYYY-MM-DD', () => {
    expect(isValidDateString('2026-11-09')).toBe(true);
  });

  it('từ chối ngày không tồn tại', () => {
    expect(isValidDateString('2026-02-30')).toBe(false);
  });
});
