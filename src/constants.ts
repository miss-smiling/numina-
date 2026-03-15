import { StockData, MarketIndex, EventItem, SectorMomentum } from './types';

export const INITIAL_STOCKS: Record<string, StockData> = {
  AAPL: {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    price: 182.63,
    change: 1.25,
    changePercent: 0.69,
    high: 183.12,
    low: 181.45,
    volume: '52.4M',
    marketCap: '2.85T',
    history: Array.from({ length: 20 }, (_, i) => ({
      time: `${10 + Math.floor(i / 2)}:${(i % 2) * 30}`,
      price: 180 + Math.random() * 5,
    })),
  },
  TSLA: {
    symbol: 'TSLA',
    name: 'Tesla, Inc.',
    price: 193.57,
    change: -2.45,
    changePercent: -1.25,
    high: 198.20,
    low: 191.10,
    volume: '112.1M',
    marketCap: '615.4B',
    history: Array.from({ length: 20 }, (_, i) => ({
      time: `${10 + Math.floor(i / 2)}:${(i % 2) * 30}`,
      price: 190 + Math.random() * 10,
    })),
  },
  MSFT: {
    symbol: 'MSFT',
    name: 'Microsoft Corp.',
    price: 406.32,
    change: 3.12,
    changePercent: 0.77,
    high: 408.50,
    low: 403.20,
    volume: '22.8M',
    marketCap: '3.02T',
    history: Array.from({ length: 20 }, (_, i) => ({
      time: `${10 + Math.floor(i / 2)}:${(i % 2) * 30}`,
      price: 400 + Math.random() * 15,
    })),
  },
  AMZN: {
    symbol: 'AMZN',
    name: 'Amazon.com, Inc.',
    price: 174.42,
    change: 0.85,
    changePercent: 0.49,
    high: 175.10,
    low: 173.20,
    volume: '38.2M',
    marketCap: '1.81T',
    history: Array.from({ length: 20 }, (_, i) => ({
      time: `${10 + Math.floor(i / 2)}:${(i % 2) * 30}`,
      price: 170 + Math.random() * 8,
    })),
  },
  NVDA: {
    symbol: 'NVDA',
    name: 'NVIDIA Corporation',
    price: 726.13,
    change: 15.42,
    changePercent: 2.17,
    high: 730.00,
    low: 710.50,
    volume: '45.6M',
    marketCap: '1.79T',
    history: Array.from({ length: 20 }, (_, i) => ({
      time: `${10 + Math.floor(i / 2)}:${(i % 2) * 30}`,
      price: 700 + Math.random() * 40,
    })),
  },
};

export const MARKET_INDICES: MarketIndex[] = [
  { name: 'S&P 500', value: 5026.61, change: 24.15, changePercent: 0.48 },
  { name: 'NASDAQ', value: 15990.66, change: 147.77, changePercent: 0.93 },
  { name: 'DOW J', value: 38627.99, change: -54.64, changePercent: -0.14 },
  { name: 'VIX', value: 14.03, change: 0.15, changePercent: 1.08 },
];

export const MOCK_EVENTS: EventItem[] = [
  { id: '1', time: '14:22:05', type: 'news', content: 'Fed signals potential rate hold in Q2', impact: 'high' },
  { id: '2', time: '14:20:12', type: 'signal', content: 'Bullish divergence detected on NVDA 15m', impact: 'medium' },
  { id: '3', time: '14:18:45', type: 'alert', content: 'Unusual options activity in TSLA calls', impact: 'high' },
  { id: '4', time: '14:15:30', type: 'news', content: 'Retail sales data exceeds analyst expectations', impact: 'medium' },
  { id: '5', time: '14:12:10', type: 'signal', content: 'RSI oversold on AAPL daily chart', impact: 'low' },
];

export const SECTOR_MOMENTUM: SectorMomentum[] = [
  { name: 'Tech', value: 85, color: '#8b5cf6' },
  { name: 'Energy', value: 45, color: '#f59e0b' },
  { name: 'Finance', value: 62, color: '#10b981' },
  { name: 'Health', value: 38, color: '#ef4444' },
  { name: 'Retail', value: 55, color: '#3b82f6' },
];
