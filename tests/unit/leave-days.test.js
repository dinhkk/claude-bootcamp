import { describe, it, expect } from 'vitest';
import { countLeaveDays, isValidDateString } from '../../server/routes/leave-requests.js';

describe('countLeaveDays', () => {
  it('tính 1 ngày khi ngày bắt đầu bằng ngày kết thúc', () => {
    expect(countLeaveDays('2026-11-09', '2026-11-09')).toBe(1);
  });

  it('tính cả hai đầu của khoảng ngày', () => {
    expect(countLeaveDays('2026-11-09', '2026-11-11')).toBe(3);
  });

  it('tính đúng khi khoảng ngày qua cuối tháng', () => {
    expect(countLeaveDays('2026-01-30', '2026-02-02')).toBe(4);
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
