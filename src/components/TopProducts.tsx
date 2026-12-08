import { Package } from 'lucide-react';
import { topProducts } from '@/data/dashboardData';
import { useInView } from '@/hooks/useInView';

export function TopProducts() {
  const [ref, isInView] = useInView({ once: true });

  return (
    <div
      ref={ref}
      className="bg-[#1e293b] border border-[#334155] rounded-2xl p-6 opacity-0 animate-slideUp hover:border-[#475569] hover:shadow-[0_8px_12px_-1px_rgba(0,0,0,0.2)] transition-all duration-200"
      style={{ animationDelay: '1400ms', animationFillMode: 'forwards' }}
    >
      <h3 className="text-base font-semibold text-[#f1f5f9] mb-6">
        Top Products
      </h3>

      <div className="space-y-5">
        {topProducts.map((product, index) => (
          <div
            key={product.id}
            className="flex items-center gap-4 group cursor-pointer"
            style={{
              opacity: isInView ? 1 : 0,
              transform: isInView ? 'translateY(0)' : 'translateY(10px)',
              transition: `all 0.4s cubic-bezier(0.16, 1, 0.3, 1) ${1400 + index * 100}ms`,
            }}
          >
            {/* Product image placeholder */}
            <div className="w-10 h-10 rounded-lg bg-[#0f172a] flex items-center justify-center flex-shrink-0 border border-[#334155]">
              <Package size={16} className="text-[#64748b]" />
            </div>

            {/* Product info */}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-[#f1f5f9] truncate">
                {product.name}
              </p>
              <p className="text-xs text-[#64748b]">{product.category}</p>
            </div>

            {/* Sales count */}
            <span className="text-sm font-semibold text-[#f1f5f9] tabular-nums">
              {product.sold}
            </span>

            {/* Sales bar */}
            <div className="w-24 h-1 bg-[#0f172a] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-transform duration-200 group-hover:scale-x-[1.02]"
                style={{
                  width: `${product.barWidth}%`,
                  backgroundColor: product.barColor,
                  transform: isInView ? 'scaleX(1)' : 'scaleX(0)',
                  transformOrigin: 'left',
                  transition: `transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${1600 + index * 100}ms`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
