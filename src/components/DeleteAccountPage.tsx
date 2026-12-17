import { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  FileEdit,
  FileText,
  Mail,
  MessageCircle,
} from 'lucide-react';
import {
  AppPath,
  AppSlugId,
  DELETE_ACCOUNT_DOCS,
  FOUNDATION_INFO,
} from '../data/foundationData';
import {
  buildDeleteAccountDraftMessage,
  buildMailtoUrl,
  buildWhatsAppUrl,
  DeleteAccountFormValues,
  validateDeleteAccountForm,
} from '../utils/siteLogic';

interface DeleteAccountPageProps {
  appId: AppSlugId;
  onNavigateHome: () => void;
  onNavigatePath: (path: AppPath) => void;
}

const INITIAL_DELETE_FORM: DeleteAccountFormValues = {
  fullName: '',
  accountIdentifier: '',
  reason: '',
  acknowledged: false,
};

export function DeleteAccountPage({
  appId,
  onNavigateHome,
  onNavigatePath,
}: DeleteAccountPageProps) {
  const doc = DELETE_ACCOUNT_DOCS[appId];
  const siblingId: AppSlugId = appId === 'piindung' ? 'gorut' : 'piindung';
  const siblingDoc = DELETE_ACCOUNT_DOCS[siblingId];

  const [values, setValues] =
    useState<DeleteAccountFormValues>(INITIAL_DELETE_FORM);
  const [errors, setErrors] = useState<
    Partial<Record<keyof DeleteAccountFormValues, string>>
  >({});
  const [draftValues, setDraftValues] =
    useState<DeleteAccountFormValues | null>(null);
  const [copied, setCopied] = useState(false);

  const handleFieldChange = <K extends keyof DeleteAccountFormValues>(
    field: K,
    value: DeleteAccountFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateDeleteAccountForm(values);
    if (!result.isValid) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    setDraftValues({
      fullName: values.fullName.trim(),
      accountIdentifier: values.accountIdentifier.trim(),
      reason: values.reason.trim(),
      acknowledged: values.acknowledged,
    });
  };

  const draftText = draftValues
    ? buildDeleteAccountDraftMessage(doc.appName, draftValues)
    : '';

  const directEmailUrl = buildMailtoUrl(
    FOUNDATION_INFO.email,
    `Permintaan Penghapusan Akun ${doc.appName}`,
    draftText ||
      `Yth. Pengurus ${FOUNDATION_INFO.name} & Tim Pengelola Aplikasi ${doc.appName},\n\nSaya mengajukan permintaan penghapusan akun terdaftar pada aplikasi ${doc.appName}.\nNama Lengkap: \nEmail / Nomor Terdaftar: \n\nTerima kasih.`
  );

  const directWaUrl = buildWhatsAppUrl(
    FOUNDATION_INFO.phoneDisplay,
    draftText ||
      `Assalamualaikum pengurus ${FOUNDATION_INFO.name}, saya ingin mengajukan permintaan penghapusan akun untuk aplikasi ${doc.appName}.`
  );

  const handleCopyDraft = async () => {
    if (!draftText) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(draftText);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    }
  };

  return (
    <main className="bg-white min-h-[75vh]">
      {/* Header Band */}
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
            <span>Penghapusan Akun</span>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#17211A]">{doc.appName}</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold tracking-wider text-[#4D8B57]">
                Layanan Data &amp; Privasi · {FOUNDATION_INFO.name}
              </p>
              <h1 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#17211A] leading-tight">
                Permintaan Penghapusan Akun {doc.appName}
              </h1>
              <p className="mt-4 text-sm sm:text-base text-[#4A5B50] leading-relaxed">
                {doc.summary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0 no-print">
              <a
                href={doc.privacySlug}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePath(doc.privacySlug);
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#17211A] bg-white border border-[#D8E5DB] hover:border-[#2F6B3D] rounded-md transition-colors whitespace-nowrap"
              >
                <FileText
                  className="w-4 h-4 text-[#2F6B3D]"
                  aria-hidden="true"
                />
                Kebijakan Privasi {doc.appName}
              </a>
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

      {/* Content Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Official Channels & Steps */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-lg border border-[#D8E5DB] bg-[#F7FAF8] p-6 sm:p-7">
              <h2 className="font-serif text-xl font-semibold text-[#17211A]">
                Alur Pengajuan Resmi
              </h2>
              <ol className="mt-4 space-y-4">
                {doc.steps.map((step, idx) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="font-serif text-sm font-semibold text-[#8C6E12] tabular-nums shrink-0 mt-0.5">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <p className="text-sm text-[#17211A]/90 leading-relaxed">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>

              <div className="mt-6 pt-5 border-t border-[#D8E5DB] space-y-3">
                <p className="text-xs font-semibold text-[#4A5B50]">
                  Saluran Layanan Aktif Yayasan
                </p>
                <div className="space-y-2 text-sm">
                  <p className="break-words">
                    <span className="text-[#4A5B50]">Email Resmi: </span>
                    <a
                      href={directEmailUrl}
                      className="font-semibold text-[#2F6B3D] hover:underline"
                    >
                      {FOUNDATION_INFO.email}
                    </a>
                  </p>
                  <p className="tabular-nums">
                    <span className="text-[#4A5B50]">WhatsApp Resmi: </span>
                    <a
                      href={directWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#2F6B3D] hover:underline"
                    >
                      {FOUNDATION_INFO.phoneDisplay}
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-md bg-[#FBF8EE] border border-[#C9A227]/45 p-5 flex items-start gap-3">
              <AlertCircle
                className="w-4 h-4 text-[#8C6E12] mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div className="text-xs sm:text-sm text-[#4A5B50] leading-relaxed">
                <p className="font-semibold text-[#17211A] mb-1">
                  Catatan Verifikasi Pengembang
                </p>
                <p>{doc.developerConfirmationNote}</p>
              </div>
            </div>

            <div className="rounded-lg border border-[#D8E5DB] bg-white p-5">
              <p className="text-xs font-medium text-[#4A5B50]">
                Layanan Aplikasi Lainnya
              </p>
              <a
                href={siblingDoc.slug}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePath(siblingDoc.slug);
                }}
                className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2F6B3D] hover:underline"
              >
                Permintaan Penghapusan Akun {siblingDoc.appName}
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: Validated Honest Draft Composer */}
          <div className="lg:col-span-7 bg-white rounded-lg border border-[#D8E5DB] p-6 sm:p-8 lg:p-10">
            <h2 className="font-serif text-2xl font-semibold text-[#17211A]">
              Susun Permintaan Penghapusan Akun
            </h2>
            <p className="mt-2 text-sm text-[#4A5B50] leading-relaxed">
              Isi identitas akun Anda di bawah ini untuk menyusun format
              permintaan resmi, kemudian kirimkan langsung ke email atau
              WhatsApp resmi yayasan agar dapat ditindaklanjuti.
            </p>

            {draftValues ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 rounded-md bg-[#FBF8EE] border border-[#C9A227]/50 p-6"
              >
                <div className="flex items-start gap-3">
                  <FileEdit
                    className="w-5 h-5 text-[#8C6E12] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-base font-semibold text-[#17211A]">
                      Draf Permintaan Siap — Belum Terkirim Otomatis
                    </h3>
                    <p className="mt-1 text-sm text-[#4A5B50] leading-relaxed">
                      Permintaan penghapusan akun {doc.appName} atas nama{' '}
                      <strong className="font-semibold text-[#17211A]">
                        {draftValues.fullName}
                      </strong>{' '}
                      belum diproses secara otomatis. Klik tombol di bawah ini
                      untuk mengirimkan permintaan melalui Email atau WhatsApp
                      resmi yayasan.
                    </p>
                  </div>
                </div>

                <div className="mt-4 rounded-md bg-white border border-[#D8E5DB] p-4">
                  <p className="text-xs font-semibold text-[#4A5B50] mb-2">
                    Pratinjau Teks Permintaan
                  </p>
                  <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-[#17211A] leading-relaxed">
                    {draftText}
                  </pre>
                </div>

                <div className="mt-5 pt-5 border-t border-[#D8E5DB] flex flex-wrap items-center gap-3">
                  <a
                    href={directEmailUrl}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#2F6B3D] hover:bg-[#255530] rounded-md transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    Kirim via Email Resmi
                  </a>
                  <a
                    href={directWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#2F6B3D] bg-white border border-[#2F6B3D]/40 hover:border-[#2F6B3D] rounded-md transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    Kirim via WhatsApp Resmi
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-sm font-medium text-[#17211A] bg-white border border-[#D8E5DB] hover:border-[#2F6B3D] rounded-md transition-colors whitespace-nowrap"
                  >
                    {copied ? (
                      <>
                        <Check
                          className="w-4 h-4 text-[#2F6B3D]"
                          aria-hidden="true"
                        />
                        Teks Disalin
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        Salin Teks
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDraftValues(null)}
                    className="px-3 py-2.5 text-sm font-medium text-[#4A5B50] hover:text-[#17211A] transition-colors whitespace-nowrap"
                  >
                    Ubah Data
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-6 space-y-5"
              >
                <div>
                  <label
                    htmlFor="delete-full-name"
                    className="block text-sm font-medium text-[#17211A] mb-1.5"
                  >
                    Nama Lengkap Pemohon
                  </label>
                  <input
                    id="delete-full-name"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    value={values.fullName}
                    onChange={(e) =>
                      handleFieldChange('fullName', e.target.value)
                    }
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={
                      errors.fullName ? 'delete-full-name-error' : undefined
                    }
                    placeholder="Masukkan nama lengkap pemilik akun"
                    className={`w-full px-3.5 py-2.5 text-sm rounded-md bg-white border ${
                      errors.fullName
                        ? 'border-red-600 focus:border-red-600'
                        : 'border-[#D8E5DB] focus:border-[#2F6B3D]'
                    } text-[#17211A] placeholder:text-[#4A5B50]/60 focus:outline-none focus:ring-2 focus:ring-[#2F6B3D]/20`}
                  />
                  {errors.fullName && (
                    <p
                      id="delete-full-name-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-red-700"
                    >
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="delete-account-id"
                    className="block text-sm font-medium text-[#17211A] mb-1.5"
                  >
                    Email atau Nomor Telepon Terdaftar di {doc.appName}
                  </label>
                  <input
                    id="delete-account-id"
                    name="accountIdentifier"
                    type="text"
                    value={values.accountIdentifier}
                    onChange={(e) =>
                      handleFieldChange('accountIdentifier', e.target.value)
                    }
                    aria-invalid={Boolean(errors.accountIdentifier)}
                    aria-describedby={
                      errors.accountIdentifier
                        ? 'delete-account-id-error'
                        : undefined
                    }
                    placeholder="Contoh: nama@email.com atau 08xxxxxxxxxx"
                    className={`w-full px-3.5 py-2.5 text-sm rounded-md bg-white border ${
                      errors.accountIdentifier
                        ? 'border-red-600 focus:border-red-600'
                        : 'border-[#D8E5DB] focus:border-[#2F6B3D]'
                    } text-[#17211A] placeholder:text-[#4A5B50]/60 focus:outline-none focus:ring-2 focus:ring-[#2F6B3D]/20`}
                  />
                  {errors.accountIdentifier && (
                    <p
                      id="delete-account-id-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-red-700"
                    >
                      {errors.accountIdentifier}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="delete-reason"
                    className="block text-sm font-medium text-[#17211A] mb-1.5"
                  >
                    Alasan / Catatan Tambahan (Opsional)
                  </label>
                  <textarea
                    id="delete-reason"
                    name="reason"
                    rows={3}
                    value={values.reason}
                    onChange={(e) =>
                      handleFieldChange('reason', e.target.value)
                    }
                    placeholder="Tuliskan keterangan tambahan bila diperlukan..."
                    className="w-full px-3.5 py-2.5 text-sm rounded-md bg-white border border-[#D8E5DB] focus:border-[#2F6B3D] text-[#17211A] placeholder:text-[#4A5B50]/60 focus:outline-none focus:ring-2 focus:ring-[#2F6B3D]/20 resize-y"
                  />
                </div>

                <div>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      id="delete-acknowledged"
                      type="checkbox"
                      checked={values.acknowledged}
                      onChange={(e) =>
                        handleFieldChange('acknowledged', e.target.checked)
                      }
                      aria-invalid={Boolean(errors.acknowledged)}
                      aria-describedby={
                        errors.acknowledged
                          ? 'delete-acknowledged-error'
                          : undefined
                      }
                      className="mt-1 w-4 h-4 rounded border-[#D8E5DB] text-[#2F6B3D] focus:ring-[#2F6B3D]"
                    />
                    <span className="text-xs sm:text-sm text-[#4A5B50] leading-relaxed">
                      Saya memahami bahwa formulir ini hanya menyusun draf
                      permintaan, dan penghapusan akun akan diverifikasi setelah
                      saya mengirimkannya melalui Email atau WhatsApp resmi
                      yayasan.
                    </span>
                  </label>
                  {errors.acknowledged && (
                    <p
                      id="delete-acknowledged-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-red-700"
                    >
                      {errors.acknowledged}
                    </p>
                  )}
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#2F6B3D] hover:bg-[#255530] rounded-md transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F6B3D]"
                  >
                    <FileEdit className="w-4 h-4" aria-hidden="true" />
                    Susun Draf Permintaan Hapus Akun
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
