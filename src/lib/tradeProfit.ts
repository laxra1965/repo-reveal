export function calculateTradeReturnPercent(
  actualProfit: number | null | undefined,
  startAmount: number | null | undefined,
): number | null {
  if (
    actualProfit == null ||
    startAmount == null ||
    !Number.isFinite(actualProfit) ||
    !Number.isFinite(startAmount) ||
    startAmount <= 0
  ) {
    return null;
  }

  return (actualProfit / startAmount) * 100;
}