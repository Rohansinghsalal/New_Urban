import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="w-full bg-brand-light-gray">
      <div className="max-w-[1280px] mx-auto px-[84px] py-[21px]">
        <div className="flex justify-between items-center">
          {/* Social Icons */}
          <div className="flex items-center gap-6">
            {/* Facebook Icon */}
            <div className="w-8 h-8 rounded-full bg-brand-gray flex items-center justify-center">
              <div className="w-4 h-4 bg-white rounded-sm"></div>
            </div>

            {/* LinkedIn Icon */}
            <div className="w-8 h-8 rounded-full bg-brand-gray flex items-center justify-center">
              <div className="w-4 h-4 bg-white rounded-sm flex items-center justify-center">
                <div className="text-xs text-brand-gray font-bold">in</div>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          <div className="flex items-center gap-8">
            <Link
              to="#"
              className="text-sm text-brand-footer-gray font-mada hover:text-brand-red transition-colors"
            >
              Careers
            </Link>
            <div className="w-[1px] h-4 bg-brand-red"></div>
            <Link
              to="#"
              className="text-sm text-brand-footer-gray font-mada hover:text-brand-red transition-colors"
            >
              Contact
            </Link>
            <div className="w-[1px] h-4 bg-brand-red"></div>
            <Link
              to="#"
              className="text-sm text-brand-footer-gray font-mada hover:text-brand-red transition-colors"
            >
              Terms and Conditions
            </Link>
            <div className="w-[1px] h-4 bg-brand-red"></div>
            <Link
              to="#"
              className="text-sm text-brand-footer-gray font-mada hover:text-brand-red transition-colors"
            >
              CEPT university
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
