import { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { revenueData } from '@/data/dashboardData';
import { useInView } from '@/hooks/useInView';

const timePeriods = ['12 months', '30 days', '7 days'] as const;

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
}) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#0f172a] border border-[#334155] rounded-lg px-3 py-2 shadow-lg">
        <p className="text-xs text-[#64748b]">{label}</p>
        <p className="text-sm font-semibold text-[#f1f5f9]">
          ${payload[0].value.toLocaleString()}
        </p>
      </div>
    );
  }
  return null;
}

export function RevenueChart() {
  const [activePeriod, setActivePeriod] =
    useState<(typeof timePeriods)[number]>('12 months');
  const [ref, isInView] = useInView({ once: true });

  return (
    <div
      ref={ref}
      className="bg-[#1e293b] border border-[#334155] rounded-2xl p-6 opacity-0 animate-slideUp hover:border-[#475569] hover:shadow-[0_8px_12px_-1px_rgba(0,0,0,0.2)] transition-all duration-200"
      style={{ animationDelay: '1200ms', animationFillMode: 'forwards' }}
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-base font-semibold text-[#f1f5f9]">
          Revenue Overview
        </h3>
        <div className="flex items-center gap-1">
          {timePeriods.map((period) => (
            <button
              key={period}
              onClick={() => setActivePeriod(period)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-150 ${
                activePeriod === period
                  ? 'bg-[#3b82f6] text-white'
                  : 'text-[#64748b] border border-[#334155] hover:border-[#475569] hover:text-[#94a3b8]'
              }`}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      <div className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={revenueData}
            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#334155"
              vertical={false}
            />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 12 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 12 }}
              tickFormatter={(value: number) => `$${(value / 1000).toFixed(0)}k`}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(59, 130, 246, 0.05)' }} />
            <Bar
              dataKey="revenue"
              fill="#3b82f6"
              radius={[4, 4, 0, 0]}
              maxBarSize={40}
              animationDuration={isInView ? 800 : 0}
              animationBegin={isInView ? 1800 : 0}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
