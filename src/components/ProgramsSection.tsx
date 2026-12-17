import { MEDIA_ASSETS, PROGRAMS } from '../data/foundationData';
import { ResilientImage } from './ResilientImage';

export function ProgramsSection() {
  return (
    <section
      id="program"
      className="scroll-mt-16 bg-white py-16 lg:py-24 border-b border-[#D8E5DB]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wider text-[#4D8B57] mb-3">
              Bidang Kegiatan Utama
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#17211A] leading-tight">
              Program dan Pelayanan Yayasan
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#4A5B50] leading-relaxed">
              Seluruh kegiatan yayasan dijalankan secara terarah dalam empat
              bidang pengabdian utama guna menghadirkan manfaat nyata dan
              berkelanjutan bagi masyarakat.
            </p>
          </div>
        </div>

        {/* 4 Requested Program Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROGRAMS.map((program) => (
            <article
              key={program.id}
              className="group bg-white rounded-lg border border-[#D8E5DB] hover:border-[#4D8B57] transition-colors p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#EAF4EC]">
                  <span className="font-serif text-xl font-semibold text-[#8C6E12] tabular-nums">
                    {program.index}
                  </span>
                  <span className="text-xs font-medium text-[#4A5B50]">
                    {program.subtitle}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-2xl font-semibold text-[#17211A] group-hover:text-[#2F6B3D] transition-colors">
                  {program.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base text-[#4A5B50] leading-relaxed">
                  {program.description}
                </p>
              </div>

              <ul className="mt-6 pt-5 border-t border-[#EAF4EC] space-y-2">
                {program.focusAreas.map((focus) => (
                  <li
                    key={focus}
                    className="flex items-start gap-2.5 text-sm text-[#17211A]/85"
                  >
                    <span
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-[#C9A227] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{focus}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Calm Editorial Visual Rest Strip */}
        <div className="mt-12 rounded-lg border border-[#D8E5DB] bg-[#F7FAF8] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <figure className="lg:col-span-5 flex flex-col bg-[#EAF4EC]">
            <div className="min-h-[220px] flex-1 relative">
              <ResilientImage
                src={MEDIA_ASSETS.programsCare}
                alt="Ilustrasi visual sarana pendidikan dan kepedulian sosial masyarakat"
                fallbackTitle="Pelayanan Masyarakat"
                className="w-full h-full lg:absolute lg:inset-0 object-cover"
              />
            </div>
            <figcaption className="px-4 py-2 text-[11px] text-[#4A5B50] bg-[#F7FAF8] border-t border-[#D8E5DB]">
              Ilustrasi visual — representasi sarana kegiatan sosial dan
              pendidikan.
            </figcaption>
          </figure>
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-wider text-[#4D8B57]">
              Prinsip Penyelenggaraan
            </p>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-[#17211A]">
              Amanah, Tertib Administrasi, dan Bermanfaat
            </h3>
            <p className="mt-3 text-sm sm:text-base text-[#4A5B50] leading-relaxed max-w-prose">
              Setiap bidang kegiatan sosial, kemanusiaan, pendidikan, dan
              keagamaan diarahkan untuk menjaga amanah masyarakat dengan tata
              kelola yang terbuka, profesional, dan sesuai kedudukan hukum
              yayasan di Garut, Jawa Barat.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
