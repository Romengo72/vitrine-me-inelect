import { recentOrders } from '@/data/dashboardData';
import { useInView } from '@/hooks/useInView';

function StatusBadge({ status }: { status: string }) {
  const styles = {
    Completed: 'bg-[#22c55e]/10 text-[#22c55e] border-[#22c55e]/20',
    Pending: 'bg-[#f59e0b]/10 text-[#f59e0b] border-[#f59e0b]/20',
    Cancelled: 'bg-[#ef4444]/10 text-[#ef4444] border-[#ef4444]/20',
  };

  return (
    <span
      className={`inline-block px-2.5 py-1 text-xs font-medium rounded-full border ${styles[status as keyof typeof styles]} hover:opacity-80 transition-opacity duration-150`}
    >
      {status}
    </span>
  );
}

export function RecentOrders() {
  const [ref, isInView] = useInView({ once: true });

  return (
    <div
      ref={ref}
      className="bg-[#1e293b] border border-[#334155] rounded-2xl p-6 opacity-0 animate-slideUp hover:border-[#475569] hover:shadow-[0_8px_12px_-1px_rgba(0,0,0,0.2)] transition-all duration-200"
      style={{ animationDelay: '1600ms', animationFillMode: 'forwards' }}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-[#f1f5f9]">
          Recent Orders
        </h3>
        <button className="text-sm text-[#3b82f6] hover:text-[#60a5fa] transition-colors duration-150">
          View All
        </button>
      </div>

      <div className="overflow-x-auto -mx-2">
        <table className="w-full min-w-[500px]">
          <thead>
            <tr className="border-b border-[#334155]">
              {['Order ID', 'Product', 'Customer', 'Date', 'Amount', 'Status'].map(
                (header) => (
                  <th
                    key={header}
                    className="text-left px-3 py-3 text-xs font-semibold text-[#64748b] uppercase tracking-wider"
                  >
                    {header}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {recentOrders.map((order, index) => (
              <tr
                key={order.id}
                className="border-b border-[#0f172a] last:border-b-0 hover:bg-[#1e293b]/80 transition-colors duration-150"
                style={{
                  opacity: isInView ? 1 : 0,
                  transform: isInView ? 'translateY(0)' : 'translateY(10px)',
                  transition: `all 0.4s cubic-bezier(0.16, 1, 0.3, 1) ${1600 + index * 100}ms`,
                }}
              >
                <td className="px-3 py-3 text-sm font-medium text-[#3b82f6]">
                  {order.id}
                </td>
                <td className="px-3 py-3 text-sm text-[#f1f5f9]">
                  {order.product}
                </td>
                <td className="px-3 py-3 text-sm text-[#94a3b8]">
                  {order.customer}
                </td>
                <td className="px-3 py-3 text-sm text-[#94a3b8]">
                  {order.date}
                </td>
                <td className="px-3 py-3 text-sm font-medium text-[#f1f5f9] tabular-nums">
                  {order.amount}
                </td>
                <td className="px-3 py-3">
                  <StatusBadge status={order.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-[#334155]">
        <span className="text-xs text-[#64748b]">Showing 1-5 of 50</span>
        <div className="flex items-center gap-2">
          <button className="w-8 h-8 rounded-lg border border-[#334155] flex items-center justify-center text-[#64748b] hover:text-[#94a3b8] hover:border-[#475569] transition-all duration-150 disabled:opacity-50">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <button className="w-8 h-8 rounded-lg border border-[#334155] flex items-center justify-center text-[#64748b] hover:text-[#94a3b8] hover:border-[#475569] transition-all duration-150">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
