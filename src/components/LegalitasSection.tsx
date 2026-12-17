import { useState } from 'react';
import { Check, Copy, ShieldCheck } from 'lucide-react';
import { FOUNDATION_INFO, LEGALITAS_ITEMS } from '../data/foundationData';
import { formatLegalitasSummary } from '../utils/siteLogic';
import { BrandMark } from './BrandMark';

export function LegalitasSection() {
  const [copied, setCopied] = useState(false);

  const handleCopySummary = async () => {
    const summary = formatLegalitasSummary();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(summary);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    }
  };

  return (
    <section
      id="legalitas"
      className="scroll-mt-16 bg-[#EAF4EC]/50 py-16 lg:py-24 border-b border-[#D8E5DB]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Institutional Transparency Introduction */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider text-[#4D8B57] mb-3">
              Legalitas &amp; Kepatuhan Organisasi
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#17211A] leading-tight">
              Identitas Hukum Resmi Yayasan
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#4A5B50] leading-relaxed">
              Sebagai bentuk komitmen terhadap keterbukaan informasi publik,
              kepercayaan mitra, serta pemenuhan verifikasi organisasi resmi
              (termasuk verifikasi akun pengembang Google Play Console), berikut
              adalah data pendirian resmi {FOUNDATION_INFO.name}.
            </p>

            <div className="mt-8 pt-6 border-t border-[#D8E5DB]">
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#2F6B3D] bg-white border border-[#2F6B3D]/35 hover:border-[#2F6B3D] hover:bg-[#EAF4EC]/50 rounded-md transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F6B3D]"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#2F6B3D]" aria-hidden="true" />
                    Ringkasan Legalitas Disalin
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    Salin Ringkasan Legalitas
                  </>
                )}
              </button>
              <p className="mt-2.5 text-xs text-[#4A5B50]" aria-live="polite">
                {copied
                  ? 'Data legalitas resmi yayasan siap ditempel untuk keperluan administrasi atau verifikasi.'
                  : 'Gunakan data ini sebagai referensi resmi administrasi dan verifikasi lembaga.'}
              </p>
            </div>
          </div>

          {/* Formal Archival Legalitas Sheet */}
          <div className="lg:col-span-7 bg-white rounded-lg border border-[#D8E5DB] overflow-hidden">
            <div className="h-1 bg-[#C9A227]" aria-hidden="true" />

            <div className="p-6 sm:p-8 lg:p-10">
              <div className="flex items-center justify-between gap-4 pb-6 border-b border-[#D8E5DB]">
                <div className="flex items-center gap-3.5">
                  <BrandMark className="w-12 h-12 shrink-0" />
                  <div>
                    <p className="font-serif text-lg font-semibold text-[#17211A]">
                      Catatan Legalitas Lembaga
                    </p>
                    <p className="text-xs text-[#4A5B50]">
                      Dokumen Pendirian Resmi Yayasan
                    </p>
                  </div>
                </div>
                <ShieldCheck
                  className="w-6 h-6 text-[#2F6B3D] shrink-0"
                  aria-hidden="true"
                />
              </div>

              <dl className="divide-y divide-[#EAF4EC]">
                {LEGALITAS_ITEMS.map((item) => (
                  <div
                    key={item.label}
                    className="py-4 sm:py-5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline"
                  >
                    <dt className="sm:col-span-4 text-sm font-medium text-[#4A5B50]">
                      {item.label}
                    </dt>
                    <dd
                      className={`sm:col-span-8 text-base font-semibold text-[#17211A] ${
                        item.tabular ? 'tabular-nums' : ''
                      }`}
                    >
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 pt-5 border-t border-[#D8E5DB] text-xs text-[#4A5B50] leading-relaxed">
                Data di atas merujuk pada akta pendirian resmi{' '}
                <strong className="font-semibold text-[#17211A]">
                  {FOUNDATION_INFO.name}
                </strong>
                . Untuk layanan digital yang dipublikasikan melalui otorisasi
                yayasan, yayasan menyediakan identitas organisasi penerbit dan
                saluran komunikasi resmi sesuai pembagian tanggung jawab dengan
                tim pengembang aplikasi terkait.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
