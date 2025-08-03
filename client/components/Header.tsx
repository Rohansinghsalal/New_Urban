import { Search } from "lucide-react";

export function Header() {
  return (
    <header className="w-full h-[75px] bg-white shadow-[0_2px_7px_rgba(0,0,0,0.08)]">
      <div className="max-w-[1280px] mx-auto px-[84px] h-full">
        <div className="flex items-center gap-[77px] h-full">
          {/* Logo */}
          <div className="w-[285px] h-[49px] flex items-center">
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2Fb584c0acca434ac68aa7f53fafe7d24b%2F24a5f40b410841b184cfcce3502b684f?format=webp&width=800"
              alt="CUPDF - CEPT University Logo"
              className="h-full w-auto object-contain"
            />
          </div>

          {/* Navigation */}
          <nav className="flex-1">
            <div className="flex items-center gap-[59px]">
              <a
                href="#"
                className="text-sm text-brand-black font-mada hover:text-brand-red transition-colors"
              >
                About Us
              </a>
              <a
                href="#"
                className="text-sm text-brand-black font-mada hover:text-brand-red transition-colors"
              >
                Publications
              </a>
              <div className="relative">
                <a
                  href="#"
                  className="text-sm text-brand-black font-mada hover:text-brand-red transition-colors"
                >
                  Resources
                </a>
                <div className="absolute top-[19px] left-0 w-[60px] h-[2px] bg-brand-red"></div>
              </div>
              <a
                href="#"
                className="text-sm text-brand-black font-mada hover:text-brand-red transition-colors"
              >
                Ideas For Indian Cities
              </a>
              <a
                href="#"
                className="text-sm text-brand-black font-mada hover:text-brand-red transition-colors"
              >
                Training and Events
              </a>
            </div>
          </nav>

          {/* Search Icon */}
          <div className="flex items-center">
            <Search className="w-5 h-5 text-black cursor-pointer hover:text-brand-red transition-colors" />
          </div>
        </div>
      </div>

      {/* Red divider line */}
      <div className="w-full h-[1px] bg-brand-red"></div>
    </header>
  );
}
