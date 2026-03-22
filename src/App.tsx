import React, { useEffect, useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Activity, 
  Globe, 
  BarChart3, 
  Clock, 
  RefreshCw,
  AlertCircle,
  ChevronRight,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Link2,
  Zap
} from 'lucide-react';
import { 
  fetchEconomicData, 
  EconomicData, 
  EconomicIndicator,
  Correlation
} from './services/economicService';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const IndicatorCard = ({ indicator, icon: Icon }: { indicator: EconomicIndicator, icon?: any, key?: React.Key }) => {
  const isUp = indicator.trend === 'up';
  const isDown = indicator.trend === 'down';

  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 group">
      <div className="flex justify-between items-start mb-4">
        <div className="p-2 bg-slate-50 rounded-lg group-hover:bg-blue-50 transition-colors">
          {Icon ? <Icon className="w-5 h-5 text-slate-600 group-hover:text-blue-600" /> : <Activity className="w-5 h-5 text-slate-600" />}
        </div>
        <div className={cn(
          "flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full",
          isUp ? "bg-emerald-50 text-emerald-600" : 
          isDown ? "bg-rose-50 text-rose-600" : 
          "bg-slate-50 text-slate-600"
        )}>
          {isUp ? <ArrowUpRight className="w-3 h-3" /> : isDown ? <ArrowDownRight className="w-3 h-3" /> : <Minus className="w-3 h-3" />}
          {indicator.changePercent}
        </div>
      </div>
      
      <div>
        <p className="text-sm font-medium text-slate-500 mb-1">{indicator.name}</p>
        <div className="flex items-baseline gap-2">
          <h3 className="text-2xl font-bold text-slate-900 font-mono tracking-tight">{indicator.value}</h3>
          <span className="text-xs text-slate-400 font-medium">{indicator.unit}</span>
        </div>
        <p className={cn(
          "text-xs mt-2 font-medium",
          isUp ? "text-emerald-600" : isDown ? "text-rose-600" : "text-slate-400"
        )}>
          {indicator.change} {isUp ? 'gain' : isDown ? 'loss' : 'change'}
        </p>
        <p className="text-[10px] text-slate-400 mt-1 flex items-center justify-between">
          <span className="flex items-center gap-1"><Clock className="w-2.5 h-2.5" /> {indicator.lastUpdated}</span>
          <span className="font-semibold uppercase tracking-tighter opacity-70">{indicator.source}</span>
        </p>
      </div>
    </div>
  );
};

const CorrelationCard = ({ correlation }: { correlation: Correlation, key?: React.Key }) => {
  const strengthColors = {
    strong: "bg-blue-100 text-blue-700 border-blue-200",
    moderate: "bg-amber-100 text-amber-700 border-amber-200",
    weak: "bg-slate-100 text-slate-700 border-slate-200"
  };

  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="flex -space-x-2">
            <div className="w-8 h-8 rounded-full bg-slate-900 border-2 border-white flex items-center justify-center text-[10px] font-bold text-white uppercase">
              {correlation.assetA.substring(0, 2)}
            </div>
            <div className="w-8 h-8 rounded-full bg-blue-600 border-2 border-white flex items-center justify-center text-[10px] font-bold text-white uppercase">
              {correlation.assetB.substring(0, 2)}
            </div>
          </div>
          <span className="text-xs font-bold text-slate-400"><Link2 className="w-3 h-3" /></span>
        </div>
        <span className={cn(
          "text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border",
          strengthColors[correlation.strength]
        )}>
          {correlation.strength}
        </span>
      </div>
      <h4 className="text-sm font-bold text-slate-900 mb-1">{correlation.assetA} & {correlation.assetB}</h4>
      <p className="text-xs font-semibold text-blue-600 mb-2">{correlation.relationship}</p>
      <p className="text-xs text-slate-500 leading-relaxed italic">
        "{correlation.impact}"
      </p>
    </div>
  );
};

const SectionHeader = ({ title, icon: Icon }: { title: string, icon: any }) => (
  <div className="flex items-center gap-2 mb-6 mt-8 first:mt-0">
    <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
      <Icon className="w-4 h-4" />
    </div>
    <h2 className="text-lg font-bold text-slate-900 tracking-tight">{title}</h2>
    <div className="h-px flex-1 bg-slate-200 ml-4"></div>
  </div>
);

export default function App() {
  const [data, setData] = useState<EconomicData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastRefreshed, setLastRefreshed] = useState<Date>(new Date());

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchEconomicData();
      setData(result);
      setLastRefreshed(new Date());
    } catch (err) {
      setError("Failed to fetch real-time economic data. Please try again later.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  if (loading && !data) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-4">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
          <Globe className="w-6 h-6 text-blue-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
        </div>
        <h2 className="mt-6 text-xl font-bold text-slate-900">Analyzing Global Markets</h2>
        <p className="mt-2 text-slate-500 text-center max-w-xs">
          Fetching real-time data from global exchanges and economic reports...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Top Navigation */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 px-4 md:px-8 py-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-white shadow-lg shadow-slate-200">
              <BarChart3 className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">Economic Pulse</h1>
              <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                <span className="flex items-center gap-1">
                  <Globe className="w-3 h-3" /> Global Dashboard
                </span>
                <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" /> Updated {lastRefreshed.toLocaleTimeString()}
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={loadData}
              disabled={loading}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors disabled:opacity-50"
            >
              <RefreshCw className={cn("w-4 h-4", loading && "animate-spin")} />
              Refresh Data
            </button>
            <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-emerald-50 border border-emerald-100 rounded-xl">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">Live Feed Active</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 md:px-8 pt-8">
        {error && (
          <div className="mb-8 p-4 bg-rose-50 border border-rose-100 rounded-2xl flex items-start gap-3 text-rose-700">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Data Sync Error</p>
              <p className="text-sm opacity-90">{error}</p>
            </div>
          </div>
        )}

        {/* Market Summary */}
        <div className="mb-10 bg-slate-900 rounded-3xl p-6 md:p-8 text-white relative overflow-hidden shadow-2xl shadow-slate-200">
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <span className="px-2 py-1 bg-blue-500/20 text-blue-300 text-[10px] font-bold uppercase tracking-widest rounded border border-blue-500/30">
                AI Market Analysis
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold mb-4 leading-tight">
              Global Economic Outlook
            </h2>
            <p className="text-slate-300 text-lg leading-relaxed max-w-3xl">
              {data?.summary || "Analyzing current market conditions and economic indicators..."}
            </p>
          </div>
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 blur-[100px] -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-600/10 blur-[100px] -ml-32 -mb-32"></div>
        </div>

        {/* Markets Section */}
        <SectionHeader title="Equity Markets" icon={TrendingUp} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-12">
          {data?.markets.map((m, i) => (
            <IndicatorCard key={m.name} indicator={m} />
          ))}
        </div>

        {/* Commodities Section */}
        <SectionHeader title="Commodities & Metals" icon={Activity} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {data?.commodities.map((c) => (
            <IndicatorCard key={c.name} indicator={c} />
          ))}
          {data?.goldSilverRatio && (
            <IndicatorCard key={data.goldSilverRatio.name} indicator={data.goldSilverRatio} />
          )}
        </div>

        {/* Rates & Inflation Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          <div>
            <SectionHeader title="Interest Rates & Bonds" icon={Activity} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {data?.rates.map((r) => (
                <IndicatorCard key={r.name} indicator={r} />
              ))}
            </div>
          </div>
          <div>
            <SectionHeader title="Inflation Indicators" icon={TrendingUp} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {data?.inflation.map((inf) => (
                <IndicatorCard key={inf.name} indicator={inf} />
              ))}
            </div>
          </div>
        </div>

        {/* Correlations Section */}
        <SectionHeader title="Market Correlations & Interdependencies" icon={Zap} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {data?.correlations.map((corr, i) => (
            <CorrelationCard key={i} correlation={corr} />
          ))}
        </div>

        {/* Footer Info */}
        <footer className="mt-20 pt-8 border-t border-slate-200 text-center">
          <p className="text-sm text-slate-400">
            Data provided via Google Search grounding. Values are indicative and may have a slight delay.
          </p>
          <p className="text-xs text-slate-400 mt-2">
            © 2026 Global Economic Pulse • Real-time Financial Intelligence
          </p>
        </footer>
      </main>

      {/* Mobile Bottom Bar (Optional) */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 md:hidden flex justify-between items-center z-50">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">System Online</span>
        </div>
        <button 
          onClick={loadData}
          className="p-2 bg-slate-900 text-white rounded-lg"
        >
          <RefreshCw className={cn("w-4 h-4", loading && "animate-spin")} />
        </button>
      </div>
    </div>
  );
}
