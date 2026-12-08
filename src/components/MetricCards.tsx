import { TrendingUp, TrendingDown, MoreHorizontal } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { metricsData } from '@/data/dashboardData';
import { useCountUp } from '@/hooks/useCountUp';
import { useInView } from '@/hooks/useInView';

function Sparkline({
  data,
  color,
  isInView,
}: {
  data: number[];
  color: string;
  isInView: boolean;
}) {
  const chartData = data.map((value, index) => ({ index, value }));

  return (
    <div className="w-20 h-8">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <Line
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={2}
            dot={false}
            animationDuration={isInView ? 800 : 0}
            animationBegin={isInView ? 500 : 0}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

function MetricCard({
  metric,
  index,
  isInView,
}: {
  metric: (typeof metricsData)[0];
  index: number;
  isInView: boolean;
}) {
  const numericValue = parseFloat(metric.value.replace(/[^0-9.]/g, ''));
  const isCurrency = metric.value.startsWith('$');
  const countValue = useCountUp(
    Math.round(numericValue),
    1500,
    800,
    isInView
  );

  const formatValue = () => {
    if (isCurrency) {
      return `$${countValue.toLocaleString()}.89`;
    }
    return countValue.toLocaleString();
  };

  return (
    <div
      className="bg-[#1e293b] border border-[#334155] rounded-2xl p-6 opacity-0 animate-slideUp group hover:border-[#475569] hover:shadow-[0_8px_12px_-1px_rgba(0,0,0,0.2)] transition-all duration-200"
      style={{
        animationDelay: `${400 + index * 100}ms`,
        animationFillMode: 'forwards',
      }}
    >
      <div className="flex items-start justify-between mb-4">
        <span className="text-sm font-medium text-[#94a3b8]">{metric.title}</span>
        <button className="text-[#64748b] hover:text-[#94a3b8] transition-colors duration-150">
          <MoreHorizontal size={16} />
        </button>
      </div>

      <div className="flex items-end justify-between">
        <div>
          <p className="text-3xl font-bold text-[#f1f5f9] tabular-nums">
            {formatValue()}
          </p>
          <div className="flex items-center gap-1 mt-2">
            {metric.changeType === 'positive' ? (
              <>
                <TrendingUp size={14} className="text-[#22c55e]" />
                <span className="text-xs font-semibold text-[#22c55e] bg-[#22c55e]/10 px-2 py-0.5 rounded-full">
                  {metric.change}
                </span>
              </>
            ) : (
              <>
                <TrendingDown size={14} className="text-[#ef4444]" />
                <span className="text-xs font-semibold text-[#ef4444] bg-[#ef4444]/10 px-2 py-0.5 rounded-full">
                  {metric.change}
                </span>
              </>
            )}
          </div>
        </div>

        <Sparkline
          data={metric.sparklineData}
          color={metric.sparklineColor}
          isInView={isInView}
        />
      </div>
    </div>
  );
}

export function MetricCards() {
  const [ref, isInView] = useInView({ once: true });

  return (
    <div
      ref={ref}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-6"
    >
      {metricsData.map((metric, index) => (
        <MetricCard
          key={metric.title}
          metric={metric}
          index={index}
          isInView={isInView}
        />
      ))}
    </div>
  );
}
