import { AppPath, FOUNDATION_INFO, NAV_ITEMS } from '../data/foundationData';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onNavigateHomeSection: (sectionId: string) => void;
  onNavigatePath: (path: AppPath) => void;
}

export function Footer({
  onNavigateHomeSection,
  onNavigatePath,
}: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1E4728] text-white border-t-2 border-[#C9A227]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Foundation Identity */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <BrandMark className="w-11 h-11 shrink-0" inverted />
              <span className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-white">
                {FOUNDATION_INFO.name}
              </span>
            </div>
            <p className="mt-4 text-sm text-white/80 leading-relaxed max-w-md">
              Lembaga sosial, kemanusiaan, pendidikan, dan keagamaan di
              Kabupaten Garut, Jawa Barat.
            </p>
            <p className="mt-4 text-xs text-[#E8D595] tabular-nums">
              Akta Pendirian {FOUNDATION_INFO.aktaNomor} ·{' '}
              {FOUNDATION_INFO.aktaTanggal}
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-wider text-[#E8D595]">
              Navigasi
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.sectionId}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateHomeSection(item.sectionId);
                    }}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Privacy & Account Deletion Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-[#E8D595]">
              Privasi &amp; Data Aplikasi
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="/privacy/piindung"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePath('/privacy/piindung');
                  }}
                  className="text-white/80 hover:text-white transition-colors"
                >
                  Kebijakan Privasi PIINDUNG
                </a>
              </li>
              <li>
                <a
                  href="/privacy/gorut"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePath('/privacy/gorut');
                  }}
                  className="text-white/80 hover:text-white transition-colors"
                >
                  Kebijakan Privasi GORUT
                </a>
              </li>
              <li>
                <a
                  href="/delete-account/piindung"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePath('/delete-account/piindung');
                  }}
                  className="text-white/80 hover:text-white transition-colors"
                >
                  Hapus Akun PIINDUNG
                </a>
              </li>
              <li>
                <a
                  href="/delete-account/gorut"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePath('/delete-account/gorut');
                  }}
                  className="text-white/80 hover:text-white transition-colors"
                >
                  Hapus Akun GORUT
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-[#E8D595]">
              Kontak Resmi
            </h3>
            <address className="not-italic mt-4 space-y-2.5 text-sm text-white/80 leading-relaxed">
              <p>{FOUNDATION_INFO.address}</p>
              <p className="tabular-nums">
                Telepon:{' '}
                <a
                  href={FOUNDATION_INFO.phoneHref}
                  className="text-white hover:underline"
                >
                  {FOUNDATION_INFO.phoneDisplay}
                </a>
              </p>
              <p className="break-words">
                Email:{' '}
                <a
                  href={`mailto:${FOUNDATION_INFO.email}`}
                  className="text-white hover:underline"
                >
                  {FOUNDATION_INFO.email}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-white/70">
          <p>
            &copy; {currentYear} {FOUNDATION_INFO.name}. Seluruh hak cipta
            dilindungi.
          </p>
          <p>{FOUNDATION_INFO.domisili}</p>
        </div>
      </div>
    </footer>
  );
}
