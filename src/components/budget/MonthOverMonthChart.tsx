import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, ReferenceLine } from "recharts";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface MonthOverMonthData {
  month: string;
  current: number;
  previous: number;
  change: number;
  percentChange: number;
}

interface MonthOverMonthChartProps {
  data: MonthOverMonthData[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    const isPositive = data.percentChange > 0;
    const isNeutral = data.percentChange === 0;
    
    return (
      <div className="glass-card rounded-lg p-4 shadow-lg border border-border/50 min-w-[180px]">
        <p className="text-muted-foreground text-sm font-medium mb-2">{label}</p>
        <div className="space-y-1">
          <div className="flex justify-between">
            <span className="text-muted-foreground text-sm">Current:</span>
            <span className="text-foreground font-semibold">${data.current.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground text-sm">Previous:</span>
            <span className="text-muted-foreground">${data.previous.toFixed(2)}</span>
          </div>
          <div className="border-t border-border/50 pt-1 mt-1">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground text-sm">Change:</span>
              <span className={`font-semibold flex items-center gap-1 ${
                isNeutral ? "text-muted-foreground" :
                isPositive ? "text-finclarity-warning" : "text-finclarity-success"
              }`}>
                {isNeutral ? <Minus className="w-3 h-3" /> :
                 isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {isPositive ? "+" : ""}{data.percentChange.toFixed(1)}%
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }
  return null;
};

export const MonthOverMonthChart = ({ data }: MonthOverMonthChartProps) => {
  if (data.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-muted-foreground">
        Need at least 2 months of data for comparison
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="space-y-4"
    >
      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-3">
        {data.slice(-3).map((item, idx) => {
          const isPositive = item.percentChange > 0;
          const isNeutral = item.percentChange === 0;
          return (
            <div key={idx} className="glass rounded-lg p-3 text-center">
              <p className="text-xs text-muted-foreground mb-1">{item.month}</p>
              <p className="text-lg font-display font-semibold text-foreground">${item.current.toFixed(0)}</p>
              <div className={`text-xs flex items-center justify-center gap-1 mt-1 ${
                isNeutral ? "text-muted-foreground" :
                isPositive ? "text-finclarity-warning" : "text-finclarity-success"
              }`}>
                {isNeutral ? <Minus className="w-3 h-3" /> :
                 isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {isPositive ? "+" : ""}{item.percentChange.toFixed(1)}%
              </div>
            </div>
          );
        })}
      </div>

      {/* Chart */}
      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.5} />
            <XAxis 
              dataKey="month" 
              stroke="hsl(var(--muted-foreground))"
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <YAxis 
              stroke="hsl(var(--muted-foreground))"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `$${value}`}
            />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine y={0} stroke="hsl(var(--border))" />
            <Bar dataKey="current" radius={[4, 4, 0, 0]} animationDuration={1200}>
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.percentChange > 0 
                    ? "hsl(var(--finclarity-warning))" 
                    : entry.percentChange < 0 
                      ? "hsl(var(--finclarity-success))" 
                      : "hsl(var(--primary))"
                  }
                  opacity={0.9}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};
