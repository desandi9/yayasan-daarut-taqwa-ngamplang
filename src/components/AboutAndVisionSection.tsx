import { FOUNDATION_INFO, MEDIA_ASSETS } from '../data/foundationData';
import { ResilientImage } from './ResilientImage';

export function AboutAndVisionSection() {
  return (
    <>
      {/* Section 3: Tentang Yayasan */}
      <section
        id="tentang"
        className="scroll-mt-16 bg-white py-16 lg:py-24 border-b border-[#D8E5DB]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <figure>
                <div className="overflow-hidden rounded-lg border border-[#D8E5DB] bg-[#EAF4EC] aspect-[4/3]">
                  <ResilientImage
                    src={MEDIA_ASSETS.aboutLearning}
                    alt="Ilustrasi visual ruang belajar dan kegiatan pembinaan keilmuan"
                    fallbackTitle="Pembinaan & Pendidikan"
                    aspectClassName="aspect-[4/3]"
                  />
                </div>
                <figcaption className="mt-2.5 text-xs text-[#4A5B50]">
                  Ilustrasi visual — representasi ruang pembinaan ilmu dan
                  pendampingan masyarakat berbasis nilai keislaman.
                </figcaption>
              </figure>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2">
              <p className="text-xs font-semibold tracking-wider text-[#4D8B57] mb-3">
                Tentang Yayasan
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#17211A] leading-tight">
                Mengabdi dengan Amanah untuk Kebermanfaatan Umat
              </h2>

              <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#17211A]/90 max-w-prose">
                {FOUNDATION_INFO.aboutLead}
              </p>

              <p className="mt-4 text-base leading-relaxed text-[#4A5B50] max-w-prose">
                {FOUNDATION_INFO.aboutSupporting}
              </p>

              <div className="mt-8 pt-6 border-t border-[#D8E5DB] grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <p className="font-serif text-lg font-semibold text-[#2F6B3D]">
                    Amanah
                  </p>
                  <p className="mt-1 text-sm text-[#4A5B50] leading-relaxed">
                    Tata kelola transparan dan dapat dipertanggungjawabkan.
                  </p>
                </div>
                <div>
                  <p className="font-serif text-lg font-semibold text-[#2F6B3D]">
                    Profesional
                  </p>
                  <p className="mt-1 text-sm text-[#4A5B50] leading-relaxed">
                    Program terstruktur didukung administrasi dan layanan modern.
                  </p>
                </div>
                <div>
                  <p className="font-serif text-lg font-semibold text-[#2F6B3D]">
                    Berkelanjutan
                  </p>
                  <p className="mt-1 text-sm text-[#4A5B50] leading-relaxed">
                    Berorientasi pada pemberdayaan masyarakat jangka panjang.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Visi dan Misi */}
      <section
        id="visi-misi"
        className="scroll-mt-16 bg-[#EAF4EC]/55 py-16 lg:py-24 border-b border-[#D8E5DB]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#4D8B57] mb-3">
              Arah &amp; Komitmen Lembaga
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#17211A] leading-tight">
              Visi dan Misi
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Visi Editorial Panel */}
            <div className="lg:col-span-5 bg-[#2F6B3D] text-white rounded-lg p-8 sm:p-10 islamic-lattice-subtle">
              <p className="text-xs font-semibold tracking-wider text-[#E8D595]">
                Visi Yayasan
              </p>
              <div
                className="w-12 h-px bg-[#C9A227] my-5"
                aria-hidden="true"
              />
              <blockquote className="font-serif text-xl sm:text-2xl leading-relaxed font-medium text-white">
                &ldquo;{FOUNDATION_INFO.visi}&rdquo;
              </blockquote>
              <div
                className="w-full h-px bg-white/15 mt-8 mb-4"
                aria-hidden="true"
              />
              <p className="text-xs text-white/80">
                {FOUNDATION_INFO.name} · {FOUNDATION_INFO.domisili}
              </p>
            </div>

            {/* Misi Editorial Numbered List */}
            <div className="lg:col-span-7 bg-white rounded-lg border border-[#D8E5DB] p-6 sm:p-8 lg:p-10">
              <div className="flex items-baseline justify-between pb-4 border-b border-[#D8E5DB]">
                <h3 className="font-serif text-2xl font-semibold text-[#17211A]">
                  Misi Yayasan
                </h3>
                <span className="text-xs font-medium text-[#4A5B50] tabular-nums">
                  5 Pilar Pengabdian
                </span>
              </div>

              <ol className="divide-y divide-[#EAF4EC]">
                {FOUNDATION_INFO.misi.map((item, idx) => (
                  <li
                    key={item}
                    className="py-4 sm:py-5 flex items-start gap-4 sm:gap-5"
                  >
                    <span className="font-serif text-lg font-semibold text-[#8C6E12] tabular-nums shrink-0 w-7">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <p className="text-sm sm:text-base text-[#17211A] leading-relaxed">
                      {item}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
