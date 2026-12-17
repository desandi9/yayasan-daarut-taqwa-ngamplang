import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { FOUNDATION_INFO, NAV_ITEMS } from '../data/foundationData';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  onNavigateHomeSection: (sectionId: string) => void;
}

export function Navbar({ onNavigateHomeSection }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigateHomeSection(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#D8E5DB]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/#beranda"
          onClick={(e) => handleLinkClick(e, 'beranda')}
          className="flex items-center gap-2.5 text-[#17211A] hover:text-[#2F6B3D] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F6B3D]"
        >
          <BrandMark className="w-9 h-9 shrink-0" />
          <span className="font-serif text-[15px] sm:text-lg font-semibold tracking-tight">
            {FOUNDATION_INFO.name}
          </span>
        </a>

        {/* Zone 2: Primary Text Navigation */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden lg:flex items-center gap-6"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.sectionId}
              href={item.href}
              onClick={(e) => handleLinkClick(e, item.sectionId)}
              className="text-sm font-medium text-[#4A5B50] hover:text-[#2F6B3D] py-1 border-b-2 border-transparent hover:border-[#C9A227] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F6B3D]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/#kontak"
            onClick={(e) => handleLinkClick(e, 'kontak')}
            className="hidden lg:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#2F6B3D] hover:bg-[#255530] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F6B3D]"
          >
            Hubungi Kami
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={
              mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'
            }
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#17211A] hover:bg-[#EAF4EC] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F6B3D]"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Navigasi Seluler"
          className="lg:hidden bg-white border-t border-[#D8E5DB] px-4 pt-3 pb-5"
        >
          <div className="flex flex-col divide-y divide-[#EAF4EC]">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.sectionId}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.sectionId)}
                className="py-3 text-base font-medium text-[#17211A] hover:text-[#2F6B3D] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="pt-4 mt-2 border-t border-[#D8E5DB]">
            <a
              href="/#kontak"
              onClick={(e) => handleLinkClick(e, 'kontak')}
              className="flex items-center justify-center w-full py-3 px-4 text-sm font-medium text-white bg-[#2F6B3D] hover:bg-[#255530] rounded-md transition-colors"
            >
              Hubungi Kami
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
