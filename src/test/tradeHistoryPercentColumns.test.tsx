import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

const mocks = vi.hoisted(() => ({
  useAuth: vi.fn(),
  from: vi.fn(),
  rpc: vi.fn(),
}));

vi.mock('@/hooks/useAuth', () => ({ useAuth: mocks.useAuth }));
vi.mock('@/integrations/supabase/client', () => ({
  supabase: { from: mocks.from, rpc: mocks.rpc },
}));

import { PaperTradeHistory } from '@/components/arbitrage/PaperTradeHistory';
import TradeHistory from '@/pages/TradeHistory';

const paperTrade = {
  id: 'paper-trade-1',
  base_symbol: 'ETH',
  quote_symbol: 'USDT',
  intermediate_symbol: 'BTC',
  status: 'completed',
  start_amount: 255,
  final_amount: 256.4202054,
  expected_profit: 1.41892698,
  actual_profit: 1.4202054,
  started_at: '2026-12-11T15:54:12.735Z',
  completed_at: '2026-12-11T15:54:12.735Z',
  completed_steps: 3,
  total_steps: 3,
  execution_details: { is_paper_trade: true },
  opportunity_id: 'opportunity-1',
  exchanges: 'gate / gate / gate',
};

const liveTrade = {
  ...paperTrade,
  id: 'live-trade-1',
  user_id: 'user-1',
  execution_details: { mode: 'live', exchange1: 'binance' },
};

describe('trade history percentage columns', () => {
  beforeEach(() => {
    mocks.useAuth.mockReturnValue({
      user: { id: 'user-1' },
      loading: false,
      signOut: vi.fn(),
    });
    mocks.rpc.mockResolvedValue({
      data: [{ ...paperTrade, total_count: 1 }],
      error: null,
    });
    mocks.from.mockImplementation(() => {
      const query: Record<string, unknown> = {};
      query.select = vi.fn(() => query);
      query.eq = vi.fn(() => query);
      query.order = vi.fn(async () => ({ data: [liveTrade], error: null }));
      return query;
    });
  });

  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  it('shows realized return in the paper trade history', async () => {
    render(<PaperTradeHistory />);

    expect(await screen.findByRole('columnheader', { name: 'Trade %' })).toBeInTheDocument();
    expect(await screen.findByText('+0.56%', { exact: true })).toBeInTheDocument();
  });

  it('shows realized return in the real trade history', async () => {
    render(
      <MemoryRouter>
        <TradeHistory />
      </MemoryRouter>,
    );

    expect(await screen.findByRole('columnheader', { name: 'Trade %' })).toBeInTheDocument();
    expect(await screen.findByText('+0.56%', { exact: true })).toBeInTheDocument();
  });
});