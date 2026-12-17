import { ArrowUpRight, FileText, Smartphone, UserX } from 'lucide-react';
import { AppPath, DIGITAL_APPS, FOUNDATION_INFO } from '../data/foundationData';

interface DigitalAppsSectionProps {
  onNavigatePath: (path: AppPath) => void;
}

export function DigitalAppsSection({
  onNavigatePath,
}: DigitalAppsSectionProps) {
  return (
    <section
      id="aplikasi"
      className="scroll-mt-16 bg-white py-16 lg:py-24 border-b border-[#D8E5DB]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wider text-[#4D8B57] mb-3">
            Aplikasi &amp; Layanan Digital
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#17211A] leading-tight">
            Aplikasi dengan Otorisasi Publikasi Yayasan
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#4A5B50] leading-relaxed">
            {FOUNDATION_INFO.name} menyediakan identitas organisasi penerbit,
            tautan kebijakan privasi, serta saluran layanan informasi resmi bagi
            aplikasi digital yang dipublikasikan melalui otorisasi yayasan,
            dengan pembagian tanggung jawab teknis bersama tim pengembang
            masing-masing aplikasi.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {DIGITAL_APPS.map((app) => (
            <article
              key={app.id}
              className="bg-[#F7FAF8] rounded-lg border border-[#D8E5DB] p-7 sm:p-9 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-[#4D8B57]">
                      {app.category}
                    </p>
                    <h3 className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-[#17211A] tracking-tight">
                      {app.name}
                    </h3>
                  </div>
                  <div className="w-11 h-11 rounded-md bg-white border border-[#D8E5DB] flex items-center justify-center text-[#2F6B3D] shrink-0">
                    <Smartphone className="w-5 h-5" aria-hidden="true" />
                  </div>
                </div>

                <p className="mt-4 text-base text-[#17211A] leading-relaxed">
                  {app.description}
                </p>

                <p className="mt-3 text-sm text-[#4A5B50] leading-relaxed">
                  {app.authorizationNote}
                </p>

                <ul className="mt-6 pt-5 border-t border-[#D8E5DB] space-y-2.5">
                  {app.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#17211A]/85"
                    >
                      <span
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-[#2F6B3D] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-[#D8E5DB] space-y-3">
                <p className="text-xs text-[#4A5B50]">
                  Otorisasi Penerbit · {FOUNDATION_INFO.shortName}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={app.privacyPath}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigatePath(app.privacyPath);
                    }}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#2F6B3D] bg-white border border-[#2F6B3D]/40 hover:border-[#2F6B3D] hover:bg-[#2F6B3D] hover:text-white rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F6B3D]"
                  >
                    <FileText className="w-4 h-4" aria-hidden="true" />
                    Kebijakan Privasi {app.name}
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <a
                    href={app.deleteAccountPath}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigatePath(app.deleteAccountPath);
                    }}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-sm font-medium text-[#4A5B50] hover:text-[#2F6B3D] border border-transparent hover:border-[#D8E5DB] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F6B3D]"
                  >
                    <UserX className="w-4 h-4" aria-hidden="true" />
                    Penghapusan Akun
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
