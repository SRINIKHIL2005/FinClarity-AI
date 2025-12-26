import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, Legend } from "recharts";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface CategoryTrendData {
  category: string;
  current: number;
  previous: number;
  change: number;
  percentChange: number;
  color: string;
}

interface CategoryTrendChartProps {
  data: CategoryTrendData[];
}

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    const isPositive = data.percentChange > 0;
    const isNeutral = data.percentChange === 0 || !isFinite(data.percentChange);
    
    return (
      <div className="glass-card rounded-lg p-4 shadow-lg border border-border/50 min-w-[200px]">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: data.color }} />
          <p className="text-foreground font-medium">{data.category}</p>
        </div>
        <div className="space-y-1">
          <div className="flex justify-between">
            <span className="text-muted-foreground text-sm">This period:</span>
            <span className="text-foreground font-semibold">${data.current.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground text-sm">Last period:</span>
            <span className="text-muted-foreground">${data.previous.toFixed(2)}</span>
          </div>
          <div className="border-t border-border/50 pt-1 mt-1">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground text-sm">Change:</span>
              <span className={`font-semibold flex items-center gap-1 ${
                isNeutral ? "text-muted-foreground" :
                isPositive ? "text-finclarity-warning" : "text-finclarity-success"
              }`}>
                {isNeutral ? (
                  <>
                    <Minus className="w-3 h-3" />
                    {data.previous === 0 ? "New" : "0%"}
                  </>
                ) : (
                  <>
                    {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {isPositive ? "+" : ""}{data.percentChange.toFixed(1)}%
                  </>
                )}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }
  return null;
};

const TrendIndicator = ({ percentChange }: { percentChange: number }) => {
  const isPositive = percentChange > 0;
  const isNeutral = percentChange === 0 || !isFinite(percentChange);
  
  return (
    <span className={`text-xs flex items-center gap-0.5 ${
      isNeutral ? "text-muted-foreground" :
      isPositive ? "text-finclarity-warning" : "text-finclarity-success"
    }`}>
      {isNeutral ? <Minus className="w-3 h-3" /> :
       isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
      {!isNeutral && <>{isPositive ? "+" : ""}{percentChange.toFixed(0)}%</>}
    </span>
  );
};

export const CategoryTrendChart = ({ data }: CategoryTrendChartProps) => {
  if (data.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-muted-foreground">
        Upload expenses to see category trends
      </div>
    );
  }

  const sortedData = [...data].sort((a, b) => b.current - a.current).slice(0, 6);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="space-y-4"
    >
      {/* Category Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
        {sortedData.slice(0, 6).map((item, idx) => (
          <div key={idx} className="glass rounded-lg p-2 flex items-center gap-2">
            <div className="w-2 h-8 rounded-full" style={{ backgroundColor: item.color }} />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-muted-foreground truncate">{item.category}</p>
              <div className="flex items-center justify-between gap-1">
                <span className="text-sm font-semibold text-foreground">${item.current.toFixed(0)}</span>
                <TrendIndicator percentChange={item.percentChange} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Horizontal Bar Chart */}
      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart 
            data={sortedData} 
            layout="vertical"
            margin={{ top: 5, right: 30, left: 60, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.5} horizontal={true} vertical={false} />
            <XAxis 
              type="number"
              stroke="hsl(var(--muted-foreground))"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `$${value}`}
            />
            <YAxis 
              type="category"
              dataKey="category"
              stroke="hsl(var(--muted-foreground))"
              fontSize={10}
              tickLine={false}
              axisLine={false}
              width={55}
              tick={{ fill: "hsl(var(--muted-foreground))" }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="current" radius={[0, 4, 4, 0]} animationDuration={1200}>
              {sortedData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} opacity={0.9} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};
