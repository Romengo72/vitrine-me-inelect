export function Footer() {
  return (
    <footer className="mt-8 pt-6 border-t border-[#334155]">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs text-[#64748b]">
          <span className="font-semibold text-[#94a3b8]">ShopHub</span>
          <span>Admin Dashboard</span>
        </div>
        <div className="flex items-center gap-4">
          <a
            href="#"
            className="text-xs text-[#64748b] hover:text-[#94a3b8] transition-colors duration-150"
          >
            Privacy
          </a>
          <a
            href="#"
            className="text-xs text-[#64748b] hover:text-[#94a3b8] transition-colors duration-150"
          >
            Terms
          </a>
          <a
            href="#"
            className="text-xs text-[#64748b] hover:text-[#94a3b8] transition-colors duration-150"
          >
            Support
          </a>
          <a 
  href="https://www.me-inelect-online.cm" 
  target="_blank" 
  rel="noopener noreferrer"
  className="..."
>
  ← ME INELECT
</a>
        </div>
        <p className="text-xs text-[#64748b]">2024 All rights reserved</p>
      </div>
    </footer>
  );
}
