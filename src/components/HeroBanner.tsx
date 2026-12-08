export function HeroBanner() {
  return (
    <div
      className="relative w-full h-[200px] rounded-2xl overflow-hidden mb-6 opacity-0 animate-fadeIn"
      style={{ animationDelay: '300ms', animationFillMode: 'forwards' }}
    >
      <img
        src="/hero-banner.jpg"
        alt="ShopHub Dashboard Hero"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0f172a]/80 via-[#0f172a]/40 to-transparent" />
      <div className="absolute inset-0 flex items-center px-8">
        <div>
          <h2 className="text-2xl font-bold text-[#f1f5f9] mb-1">
            ShopHub Analytics
          </h2>
          <p className="text-sm text-[#94a3b8] max-w-md">
            Track your store performance, monitor sales trends, and manage your
            inventory all in one place.
          </p>
        </div>
      </div>
    </div>
  );
}
