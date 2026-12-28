import { describe, expect, it } from 'vitest';
import { calculateTradeReturnPercent } from '@/lib/tradeProfit';

describe('calculateTradeReturnPercent', () => {
  it('calculates realized return against the starting amount', () => {
    expect(calculateTradeReturnPercent(2, 100)).toBe(2);
  });

  it('preserves negative returns and a zero return', () => {
    expect(calculateTradeReturnPercent(-2, 100)).toBe(-2);
    expect(calculateTradeReturnPercent(0, 100)).toBe(0);
  });

  it('returns no percentage when profit or a positive starting amount is missing', () => {
    expect(calculateTradeReturnPercent(null, 100)).toBeNull();
    expect(calculateTradeReturnPercent(2, null)).toBeNull();
    expect(calculateTradeReturnPercent(2, 0)).toBeNull();
    expect(calculateTradeReturnPercent(2, -100)).toBeNull();
  });
});