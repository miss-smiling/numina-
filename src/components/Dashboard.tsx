import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'motion/react';
import { 
  Search, 
  TrendingUp, 
  TrendingDown, 
  Activity, 
  Zap, 
  Globe, 
  BarChart3, 
  AlertCircle,
  Clock,
  Maximize2
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { INITIAL_STOCKS, MARKET_INDICES, MOCK_EVENTS, SECTOR_MOMENTUM } from '../constants';
import { StockData } from '../types';
import { NuminaLogo } from './Logo';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const Dashboard: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentStock, setCurrentStock] = useState<StockData>(INITIAL_STOCKS.AAPL);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const symbol = searchQuery.toUpperCase();
    if (INITIAL_STOCKS[symbol]) {
      setCurrentStock(INITIAL_STOCKS[symbol]);
    } else {
      // Simulate finding a new stock if not in initial list
      const mockNewStock: StockData = {
        symbol: symbol || 'CUSTOM',
        name: `${symbol} Industries`,
        price: 100 + Math.random() * 500,
        change: (Math.random() - 0.5) * 10,
        changePercent: (Math.random() - 0.5) * 5,
        high: 150,
        low: 90,
        volume: '10.5M',
        marketCap: '150.2B',
        history: Array.from({ length: 20 }, (_, i) => ({
          time: `${10 + Math.floor(i / 2)}:${(i % 2) * 30}`,
          price: 100 + Math.random() * 50,
        })),
      };
      setCurrentStock(mockNewStock);
    }
    setSearchQuery('');
  };

  return (
    <div className="h-screen flex flex-col bg-terminal-bg text-zinc-400 overflow-hidden">
      {/* Top Navigation */}
      <header className="h-14 border-b border-terminal-border flex items-center justify-between px-6 bg-zinc-950/50 backdrop-blur-md z-10">
        <div className="flex items-center gap-4">
          <NuminaLogo className="w-6 h-6" glow={false} />
          <div className="flex flex-col">
            <span className="text-white font-bold tracking-tighter text-lg leading-none">NUMINA</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-medium">Intelligence Terminal</span>
          </div>
        </div>

        <form onSubmit={handleSearch} className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-numina-purple transition-colors" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="SEARCH TICKER / COMPANY..."
            className="bg-zinc-900/50 border border-terminal-border rounded-full py-1.5 pl-10 pr-4 text-xs w-64 focus:outline-none focus:border-numina-purple/50 focus:ring-1 focus:ring-numina-purple/20 transition-all placeholder:text-zinc-600 text-white font-mono"
          />
        </form>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Live Stream Active</span>
          </div>
          <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest border-l border-terminal-border pl-6">
            {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </div>
        </div>
      </header>

      {/* Main Content Grid */}
      <main className="flex-1 p-4 grid grid-cols-12 grid-rows-6 gap-4 overflow-hidden">
        
        {/* Global Market Overview (Top Left) */}
        <section className="col-span-3 row-span-2 panel-container panel-glow">
          <div className="panel-header">
            <div className="panel-title"><Globe className="w-3 h-3" /> Global Market Overview</div>
            <Maximize2 className="w-3 h-3 text-zinc-600 cursor-pointer hover:text-zinc-400" />
          </div>
          <div className="p-4 space-y-4">
            {MARKET_INDICES.map((index) => (
              <div key={index.name} className="flex items-center justify-between group cursor-default">
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-zinc-500">{index.name}</span>
                  <span className="text-sm font-bold text-white tabular-nums">{index.value.toLocaleString()}</span>
                </div>
                <div className={cn(
                  "flex flex-col items-end text-xs font-bold",
                  index.change >= 0 ? "text-emerald-500" : "text-rose-500"
                )}>
                  <span>{index.change >= 0 ? '+' : ''}{index.change.toFixed(2)}</span>
                  <span className="opacity-70">{index.changePercent.toFixed(2)}%</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Primary Stock Chart (Center) */}
        <section className="col-span-6 row-span-4 panel-container panel-glow">
          <div className="panel-header">
            <div className="panel-title">
              <BarChart3 className="w-3 h-3" /> 
              Primary Stock Chart: <span className="text-white">{currentStock.symbol}</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex bg-zinc-900 rounded p-0.5">
                {['1D', '1W', '1M', '1Y'].map(t => (
                  <button key={t} className={cn(
                    "px-2 py-0.5 text-[10px] font-bold rounded",
                    t === '1D' ? "bg-zinc-800 text-white" : "text-zinc-500 hover:text-zinc-300"
                  )}>{t}</button>
                ))}
              </div>
            </div>
          </div>
          <div className="p-6 h-full flex flex-col">
            <div className="flex items-end justify-between mb-6">
              <div className="flex flex-col">
                <h2 className="text-3xl font-bold text-white tracking-tight">{currentStock.price.toFixed(2)}</h2>
                <div className={cn(
                  "flex items-center gap-2 text-sm font-bold",
                  currentStock.change >= 0 ? "text-emerald-500" : "text-rose-500"
                )}>
                  {currentStock.change >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  <span>{currentStock.change >= 0 ? '+' : ''}{currentStock.change.toFixed(2)} ({currentStock.changePercent.toFixed(2)}%)</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-x-8 gap-y-1 text-[10px] font-bold uppercase tracking-wider">
                <div className="flex justify-between gap-4"><span className="text-zinc-600">High</span> <span className="text-zinc-300">{currentStock.high.toFixed(2)}</span></div>
                <div className="flex justify-between gap-4"><span className="text-zinc-600">Vol</span> <span className="text-zinc-300">{currentStock.volume}</span></div>
                <div className="flex justify-between gap-4"><span className="text-zinc-600">Low</span> <span className="text-zinc-300">{currentStock.low.toFixed(2)}</span></div>
                <div className="flex justify-between gap-4"><span className="text-zinc-600">Cap</span> <span className="text-zinc-300">{currentStock.marketCap}</span></div>
              </div>
            </div>
            
            <div className="flex-1 min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={currentStock.history}>
                  <defs>
                    <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                  <XAxis 
                    dataKey="time" 
                    stroke="#52525b" 
                    fontSize={10} 
                    tickLine={false} 
                    axisLine={false} 
                    minTickGap={30}
                  />
                  <YAxis 
                    stroke="#52525b" 
                    fontSize={10} 
                    tickLine={false} 
                    axisLine={false} 
                    domain={['auto', 'auto']}
                    tickFormatter={(val) => `$${val}`}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '8px', fontSize: '12px' }}
                    itemStyle={{ color: '#8b5cf6' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="price" 
                    stroke="#8b5cf6" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#colorPrice)" 
                    animationDuration={1500}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        {/* Signal Analytics (Top Right) */}
        <section className="col-span-3 row-span-3 panel-container panel-glow">
          <div className="panel-header">
            <div className="panel-title"><Zap className="w-3 h-3" /> Signal Analytics</div>
          </div>
          <div className="p-4 space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest mb-1">
                <span>Sentiment Score</span>
                <span className="text-numina-purple">78/100</span>
              </div>
              <div className="h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '78%' }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="h-full bg-numina-purple shadow-[0_0_8px_#8b5cf6]" 
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-zinc-900/50 p-3 rounded-lg border border-terminal-border">
                <span className="text-[10px] font-bold text-zinc-600 uppercase block mb-1">Buy Pressure</span>
                <span className="text-lg font-bold text-emerald-500">64.2%</span>
              </div>
              <div className="bg-zinc-900/50 p-3 rounded-lg border border-terminal-border">
                <span className="text-[10px] font-bold text-zinc-600 uppercase block mb-1">Volatility</span>
                <span className="text-lg font-bold text-amber-500">Med-High</span>
              </div>
            </div>

            <div className="space-y-3">
              <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Active Indicators</span>
              <div className="space-y-2">
                {[
                  { name: 'RSI (14)', val: '58.4', status: 'Neutral' },
                  { name: 'MACD', val: 'Bullish', status: 'Positive' },
                  { name: 'EMA (200)', val: 'Above', status: 'Positive' }
                ].map(ind => (
                  <div key={ind.name} className="flex items-center justify-between text-xs">
                    <span className="text-zinc-400">{ind.name}</span>
                    <span className="text-zinc-600">{ind.val}</span>
                    <span className={cn(
                      "font-bold",
                      ind.status === 'Positive' ? "text-emerald-500" : "text-zinc-500"
                    )}>{ind.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Sector Momentum Radar (Bottom Left) */}
        <section className="col-span-3 row-span-4 panel-container panel-glow">
          <div className="panel-header">
            <div className="panel-title"><Activity className="w-3 h-3" /> Sector Momentum Radar</div>
          </div>
          <div className="p-4 h-full flex flex-col">
            <div className="flex-1 min-h-0 relative">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={SECTOR_MOMENTUM} layout="vertical" margin={{ left: -20, right: 20 }}>
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip 
                    cursor={{ fill: 'rgba(39, 39, 42, 0.5)' }}
                    contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '8px', fontSize: '10px' }}
                  />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={12}>
                    {SECTOR_MOMENTUM.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
              
              {/* Radar pulse effect overlay */}
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden opacity-10">
                <motion.div
                  animate={{ scale: [1, 2], opacity: [0.5, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeOut" }}
                  className="w-32 h-32 border-2 border-numina-purple rounded-full"
                />
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-terminal-border">
              <div className="flex items-center justify-between text-[10px] font-bold text-zinc-600 uppercase mb-2">
                <span>Top Sector</span>
                <span className="text-numina-purple">Technology</span>
              </div>
              <p className="text-[10px] leading-relaxed text-zinc-500">
                AI and Semiconductor demand continues to drive tech outperformance across all major indices.
              </p>
            </div>
          </div>
        </section>

        {/* Volatility Gauge (Bottom Center) */}
        <section className="col-span-3 row-span-2 panel-container panel-glow">
          <div className="panel-header">
            <div className="panel-title"><TrendingUp className="w-3 h-3" /> Volatility Gauge</div>
          </div>
          <div className="p-4 flex flex-col items-center justify-center h-full">
            <div className="relative w-32 h-16 overflow-hidden">
              <div className="absolute inset-0 border-[12px] border-zinc-900 rounded-t-full" />
              <motion.div 
                initial={{ rotate: -90 }}
                animate={{ rotate: 30 }}
                transition={{ duration: 2, ease: "backOut" }}
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-14 bg-numina-purple origin-bottom rounded-full shadow-[0_0_10px_#8b5cf6]"
              />
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-zinc-950 border-2 border-numina-purple rounded-full" />
            </div>
            <div className="mt-4 text-center">
              <span className="text-2xl font-bold text-white">14.03</span>
              <span className="block text-[10px] font-bold text-zinc-600 uppercase tracking-widest">VIX Index</span>
            </div>
          </div>
        </section>

        {/* Live Event Stream (Bottom Right) */}
        <section className="col-span-6 row-span-2 panel-container panel-glow">
          <div className="panel-header">
            <div className="panel-title"><Clock className="w-3 h-3" /> Live Event Stream</div>
            <div className="text-[10px] font-bold text-emerald-500 animate-pulse">SYSTEM ONLINE</div>
          </div>
          <div className="p-2 overflow-y-auto h-full space-y-1">
            {MOCK_EVENTS.map((event, i) => (
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                key={event.id} 
                className="flex items-start gap-3 p-2 hover:bg-zinc-900/50 rounded transition-colors group"
              >
                <span className="text-[10px] font-mono text-zinc-600 mt-0.5">{event.time}</span>
                <div className={cn(
                  "w-1 h-4 rounded-full mt-0.5",
                  event.type === 'news' ? "bg-blue-500" : event.type === 'signal' ? "bg-numina-purple" : "bg-rose-500"
                )} />
                <div className="flex-1">
                  <p className="text-xs text-zinc-300 group-hover:text-white transition-colors">{event.content}</p>
                </div>
                <span className={cn(
                  "text-[8px] font-bold uppercase px-1.5 py-0.5 rounded border",
                  event.impact === 'high' ? "border-rose-500/30 text-rose-500 bg-rose-500/5" : "border-zinc-700 text-zinc-500"
                )}>
                  {event.impact}
                </span>
              </motion.div>
            ))}
          </div>
        </section>

      </main>

      {/* Footer Status Bar */}
      <footer className="h-8 border-t border-terminal-border bg-zinc-950 flex items-center justify-between px-6 text-[10px] font-bold uppercase tracking-widest text-zinc-600">
        <div className="flex gap-6">
          <div className="flex items-center gap-2">
            <span className="text-zinc-700">CPU</span>
            <span className="text-emerald-500/70">12%</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-zinc-700">MEM</span>
            <span className="text-emerald-500/70">2.4GB</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-zinc-700">LATENCY</span>
            <span className="text-emerald-500/70">14MS</span>
          </div>
        </div>
        <div className="flex gap-6">
          <span className="hover:text-numina-purple cursor-pointer transition-colors">API STATUS: OPTIMAL</span>
          <span className="hover:text-numina-purple cursor-pointer transition-colors">ENCRYPTION: AES-256</span>
          <span className="text-zinc-800">V1.0.4-STABLE</span>
        </div>
      </footer>
    </div>
  );
};
