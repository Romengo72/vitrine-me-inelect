import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { categoryData } from '@/data/dashboardData';
import { useInView } from '@/hooks/useInView';

function renderCustomLabel({
  cx,
  cy,
}: {
  cx: number;
  cy: number;
}) {
  return (
    <text x={cx} y={cy} textAnchor="middle" dominantBaseline="central">
      <tspan x={cx} y={cy - 8} fill="#94a3b8" fontSize="14">
        Total
      </tspan>
      <tspan x={cx} y={cy + 14} fill="#f1f5f9" fontSize="22" fontWeight="700">
        $12.5k
      </tspan>
    </text>
  );
}

export function CategoryChart() {
  const [ref, isInView] = useInView({ once: true });

  return (
    <div
      ref={ref}
      className="bg-[#1e293b] border border-[#334155] rounded-2xl p-6 opacity-0 animate-slideUp hover:border-[#475569] hover:shadow-[0_8px_12px_-1px_rgba(0,0,0,0.2)] transition-all duration-200"
      style={{ animationDelay: '1800ms', animationFillMode: 'forwards' }}
    >
      <h3 className="text-base font-semibold text-[#f1f5f9] mb-4">
        Sales by Category
      </h3>

      <div className="h-[240px] relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={categoryData}
              cx="50%"
              cy="50%"
              innerRadius="60%"
              outerRadius="85%"
              paddingAngle={3}
              dataKey="value"
              animationDuration={isInView ? 1000 : 0}
              animationBegin={isInView ? 1800 : 0}
              label={renderCustomLabel}
              labelLine={false}
              cornerRadius={4}
            >
              {categoryData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.color}
                  stroke="transparent"
                />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center justify-center gap-4 mt-4">
        {categoryData.map((cat) => (
          <div key={cat.name} className="flex items-center gap-2">
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: cat.color }}
            />
            <span className="text-xs text-[#94a3b8]">{cat.name}</span>
            <span className="text-xs font-semibold text-[#f1f5f9]">
              {cat.value}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
