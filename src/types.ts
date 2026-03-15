export interface StockData {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  high: number;
  low: number;
  volume: string;
  marketCap: string;
  history: { time: string; price: number }[];
}

export interface MarketIndex {
  name: string;
  value: number;
  change: number;
  changePercent: number;
}

export interface EventItem {
  id: string;
  time: string;
  type: 'news' | 'signal' | 'alert';
  content: string;
  impact: 'high' | 'medium' | 'low';
}

export interface SectorMomentum {
  name: string;
  value: number;
  color: string;
}
