import {
  AlertCircle,
  ArrowLeft,
  ArrowUpRight,
  Printer,
  UserX,
} from 'lucide-react';
import {
  AppPath,
  AppSlugId,
  FOUNDATION_INFO,
  PRIVACY_POLICIES,
  PrivacyPolicyDocument,
} from '../data/foundationData';

interface PrivacyPolicyPageProps {
  appId: AppSlugId;
  onNavigateHome: () => void;
  onNavigatePath: (path: AppPath) => void;
}

export function PrivacyPolicyPage({
  appId,
  onNavigateHome,
  onNavigatePath,
}: PrivacyPolicyPageProps) {
  const doc: PrivacyPolicyDocument = PRIVACY_POLICIES[appId];
  const siblingId: AppSlugId = appId === 'piindung' ? 'gorut' : 'piindung';
  const siblingDoc = PRIVACY_POLICIES[siblingId];

  return (
    <main className="bg-white min-h-[75vh]">
      {/* Top Institutional Document Header */}
      <div className="bg-[#EAF4EC]/60 border-b border-[#D8E5DB]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-[#4A5B50] mb-6"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome();
              }}
              className="hover:text-[#2F6B3D] transition-colors"
            >
              Beranda
            </a>
            <span aria-hidden="true">/</span>
            <span>Kebijakan Privasi</span>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#17211A]">{doc.appName}</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold tracking-wider text-[#4D8B57]">
                Dokumen Kebijakan Privasi · {FOUNDATION_INFO.name}
              </p>
              <h1 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#17211A] leading-tight">
                Kebijakan Privasi {doc.appName}
              </h1>
              <p className="mt-4 text-sm sm:text-base text-[#4A5B50] leading-relaxed">
                {doc.summary}
              </p>
              <p className="mt-4 text-xs text-[#4A5B50] tabular-nums">
                Pembaruan dokumen: {doc.lastUpdated} · Bagian teknis tertentu
                ditandai untuk konfirmasi tim pengembang {doc.appName}.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0 no-print">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#17211A] bg-white border border-[#D8E5DB] hover:border-[#2F6B3D] rounded-md transition-colors whitespace-nowrap"
              >
                <Printer className="w-4 h-4 text-[#2F6B3D]" aria-hidden="true" />
                Cetak Dokumen
              </button>
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateHome();
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#2F6B3D] hover:bg-[#255530] rounded-md transition-colors whitespace-nowrap"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                Kembali ke Beranda
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Document Reading Canvas + Sticky TOC */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Sticky Table of Contents */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 no-print">
            <div className="rounded-lg border border-[#D8E5DB] bg-[#F7FAF8] p-6">
              <p className="text-xs font-semibold tracking-wider text-[#4D8B57]">
                Daftar Isi Dokumen
              </p>
              <ol className="mt-4 space-y-2.5">
                {doc.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="flex items-baseline gap-2.5 text-sm text-[#4A5B50] hover:text-[#2F6B3D] transition-colors leading-snug"
                    >
                      <span className="font-serif text-xs font-semibold text-[#8C6E12] tabular-nums shrink-0">
                        {section.number}.
                      </span>
                      <span>{section.title}</span>
                    </a>
                  </li>
                ))}
              </ol>

              <div className="mt-6 pt-5 border-t border-[#D8E5DB] space-y-3">
                <div>
                  <p className="text-xs font-medium text-[#4A5B50]">
                    Layanan Penghapusan Akun
                  </p>
                  <a
                    href={doc.deleteAccountSlug}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigatePath(doc.deleteAccountSlug);
                    }}
                    className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2F6B3D] hover:underline"
                  >
                    <UserX className="w-4 h-4" aria-hidden="true" />
                    Hapus Akun {doc.appName}
                  </a>
                </div>

                <div className="pt-3 border-t border-[#D8E5DB]">
                  <p className="text-xs font-medium text-[#4A5B50]">
                    Kebijakan Aplikasi Lainnya
                  </p>
                  <a
                    href={siblingDoc.slug}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigatePath(siblingDoc.slug);
                    }}
                    className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2F6B3D] hover:underline"
                  >
                    Kebijakan Privasi {siblingDoc.appName}
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Legal Document Prose */}
          <article className="lg:col-span-8 max-w-prose">
            <div>
              {doc.sections.map((section, index) => (
                <section
                  key={section.id}
                  id={section.id}
                  className={
                    index === 0
                      ? 'scroll-mt-24'
                      : 'mt-10 pt-10 border-t border-[#D8E5DB] scroll-mt-24'
                  }
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-serif text-lg font-semibold text-[#8C6E12] tabular-nums">
                      {section.number}.
                    </span>
                    <h2 className="font-serif text-2xl font-semibold text-[#17211A]">
                      {section.title}
                    </h2>
                  </div>

                  <div className="mt-4 space-y-3.5 text-sm sm:text-base text-[#17211A]/90 leading-relaxed">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>

                  {section.developerConfirmationNote && (
                    <div className="mt-5 rounded-md bg-[#FBF8EE] border border-[#C9A227]/45 p-4 flex items-start gap-3">
                      <AlertCircle
                        className="w-4 h-4 text-[#8C6E12] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <div className="text-xs sm:text-sm text-[#4A5B50] leading-relaxed">
                        <p className="font-semibold text-[#17211A] mb-1">
                          Catatan Verifikasi Pengembang
                        </p>
                        <p>{section.developerConfirmationNote}</p>
                      </div>
                    </div>
                  )}

                  {section.id === 'hak-pengguna' && (
                    <div className="mt-5 no-print">
                      <a
                        href={doc.deleteAccountSlug}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigatePath(doc.deleteAccountSlug);
                        }}
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#2F6B3D] bg-[#EAF4EC]/70 border border-[#2F6B3D]/35 hover:bg-[#2F6B3D] hover:text-white rounded-md transition-colors whitespace-nowrap"
                      >
                        <UserX className="w-4 h-4" aria-hidden="true" />
                        Buka Halaman Permintaan Penghapusan Akun {doc.appName}
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    </div>
                  )}

                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="mt-4 space-y-2.5 text-sm sm:text-base text-[#17211A]/90 leading-relaxed">
                      {section.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-3">
                          <span
                            className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#2F6B3D] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>
          </article>
        </div>
      </div>
    </main>
  );
}
