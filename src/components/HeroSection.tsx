import { ArrowRight } from 'lucide-react';
import { FOUNDATION_INFO, MEDIA_ASSETS } from '../data/foundationData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onNavigateSection: (sectionId: string) => void;
}

export function HeroSection({ onNavigateSection }: HeroSectionProps) {
  return (
    <section
      id="beranda"
      className="relative bg-white border-b border-[#D8E5DB]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12 lg:pt-20 lg:pb-16">
        {/* Balanced 2-Column Institutional Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-medium text-[#4D8B57] tracking-wide mb-4">
              Lembaga Resmi{' '}
              <span aria-hidden="true" className="text-[#C9A227] mx-1.5">
                ·
              </span>{' '}
              Cikajang, Garut, Jawa Barat
            </p>

            <h1 className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.12] font-semibold text-[#17211A] tracking-tight">
              {FOUNDATION_INFO.name}
            </h1>

            <div
              className="w-16 h-0.5 bg-[#C9A227] mt-6 mb-6"
              aria-hidden="true"
            />

            <p className="text-base sm:text-lg leading-relaxed text-[#4A5B50] max-w-xl">
              {FOUNDATION_INFO.heroSubtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 mt-8">
              <a
                href="#tentang"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection('tentang');
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#2F6B3D] hover:bg-[#255530] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F6B3D]"
              >
                Tentang Kami
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#kontak"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection('kontak');
                }}
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[#2F6B3D] bg-white border border-[#2F6B3D]/40 hover:border-[#2F6B3D] hover:bg-[#EAF4EC]/60 rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F6B3D]"
              >
                Hubungi Kami
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="h-full flex flex-col">
              <div className="relative overflow-hidden rounded-lg border border-[#D8E5DB] bg-[#EAF4EC] flex-1 min-h-[260px] sm:min-h-[340px]">
                <ResilientImage
                  src={MEDIA_ASSETS.heroCampus}
                  alt="Ilustrasi visual lingkungan pembinaan dan kegiatan sosial bernuansa dataran tinggi Garut, Jawa Barat"
                  fallbackTitle="Yayasan Daarut Taqwa Ngamplang"
                  loading="eager"
                  className="w-full h-full lg:absolute lg:inset-0 object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-[#C9A227]"
                  aria-hidden="true"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-[#4A5B50]">
                Ilustrasi visual — gambaran suasana lingkungan pembinaan dan
                pelayanan masyarakat di Kecamatan Cikajang, Kabupaten Garut.
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-Width Institutional Provenance Strip */}
        <div className="mt-12 lg:mt-16 pt-8 border-t border-[#D8E5DB] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <div>
            <p className="text-xs font-medium text-[#4A5B50]">Akta Pendirian</p>
            <p className="mt-1 text-sm sm:text-base font-semibold text-[#17211A] tabular-nums">
              {FOUNDATION_INFO.aktaNomor}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#4A5B50]">Tanggal Berdiri</p>
            <p className="mt-1 text-sm sm:text-base font-semibold text-[#17211A] tabular-nums">
              {FOUNDATION_INFO.aktaTanggal}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#4A5B50]">Domisili Resmi</p>
            <p className="mt-1 text-sm sm:text-base font-semibold text-[#17211A]">
              {FOUNDATION_INFO.domisili}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#4A5B50]">
              Otorisasi Publikasi
            </p>
            <p className="mt-1 text-sm sm:text-base font-semibold text-[#2F6B3D]">
              PIINDUNG &amp; GORUT
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
