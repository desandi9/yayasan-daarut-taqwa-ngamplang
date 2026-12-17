import { useState } from 'react';
import {
  Check,
  Copy,
  FileEdit,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { FOUNDATION_INFO } from '../data/foundationData';
import {
  buildContactDraftMessage,
  buildMailtoUrl,
  buildWhatsAppUrl,
  ContactFormValues,
  validateContactForm,
} from '../utils/siteLogic';

const INITIAL_FORM: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection() {
  const [formValues, setFormValues] = useState<ContactFormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactFormValues, string>>
  >({});
  const [draftRecord, setDraftRecord] = useState<ContactFormValues | null>(
    null
  );
  const [copiedDraft, setCopiedDraft] = useState(false);

  const generalWaUrl = buildWhatsAppUrl(
    FOUNDATION_INFO.phoneDisplay,
    `Assalamualaikum pengurus ${FOUNDATION_INFO.name}, saya ingin menghubungi yayasan terkait informasi lembaga.`
  );

  const handleFieldChange = (
    field: keyof ContactFormValues,
    value: string
  ) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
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
    const result = validateContactForm(formValues);
    if (!result.isValid) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    setDraftRecord({
      name: formValues.name.trim(),
      email: formValues.email.trim(),
      subject: formValues.subject.trim(),
      message: formValues.message.trim(),
    });
  };

  const draftText = draftRecord ? buildContactDraftMessage(draftRecord) : '';

  const composedWaUrl = draftRecord
    ? buildWhatsAppUrl(FOUNDATION_INFO.phoneDisplay, draftText)
    : generalWaUrl;

  const composedMailtoUrl = draftRecord
    ? buildMailtoUrl(
        FOUNDATION_INFO.email,
        `[${draftRecord.subject}] — ${draftRecord.name}`,
        draftText
      )
    : `mailto:${FOUNDATION_INFO.email}`;

  const handleCopyDraft = async () => {
    if (!draftText) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(draftText);
      }
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 3000);
    } catch {
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 3000);
    }
  };

  const handleResetForm = () => {
    setDraftRecord(null);
    setFormValues(INITIAL_FORM);
    setErrors({});
  };

  return (
    <section
      id="kontak"
      className="scroll-mt-16 bg-[#EAF4EC]/50 py-16 lg:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#4D8B57] mb-3">
            Kontak Resmi
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#17211A] leading-tight">
            Hubungi Pengurus Yayasan
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#4A5B50] leading-relaxed">
            Untuk korespondensi resmi, informasi lembaga, maupun komunikasi
            terkait publikasi aplikasi PIINDUNG dan GORUT, silakan hubungi kami
            melalui saluran resmi aktif di bawah ini.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Official Contact Directory */}
          <div className="lg:col-span-5 bg-white rounded-lg border border-[#D8E5DB] p-6 sm:p-8">
            <h3 className="font-serif text-xl font-semibold text-[#17211A] pb-4 border-b border-[#EAF4EC]">
              Informasi Sekretariat
            </h3>

            <dl className="divide-y divide-[#EAF4EC]">
              <div className="py-5 flex items-start gap-3.5">
                <MapPin
                  className="w-5 h-5 text-[#2F6B3D] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-xs font-semibold text-[#4A5B50]">
                    Alamat Sekretariat
                  </dt>
                  <dd className="mt-1 text-sm sm:text-base text-[#17211A] leading-relaxed">
                    {FOUNDATION_INFO.address}
                  </dd>
                </div>
              </div>

              <div className="py-5 flex items-start gap-3.5">
                <Phone
                  className="w-5 h-5 text-[#2F6B3D] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-xs font-semibold text-[#4A5B50]">
                    Telepon / WhatsApp
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={FOUNDATION_INFO.phoneHref}
                      className="text-sm sm:text-base font-semibold text-[#17211A] hover:text-[#2F6B3D] transition-colors tabular-nums"
                    >
                      {FOUNDATION_INFO.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="py-5 flex items-start gap-3.5">
                <Mail
                  className="w-5 h-5 text-[#2F6B3D] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <dt className="text-xs font-semibold text-[#4A5B50]">
                    Email Resmi
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${FOUNDATION_INFO.email}`}
                      className="text-sm font-semibold text-[#17211A] hover:text-[#2F6B3D] transition-colors break-words"
                    >
                      {FOUNDATION_INFO.email}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-6 pt-6 border-t border-[#D8E5DB]">
              <a
                href={generalWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 w-full px-5 py-3 text-sm font-semibold text-white bg-[#2F6B3D] hover:bg-[#255530] rounded-md transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F6B3D]"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Hubungi via WhatsApp
              </a>
              <p className="mt-2.5 text-xs text-[#4A5B50] text-center">
                Saluran komunikasi resmi pengurus Yayasan Daarut Taqwa
                Ngamplang.
              </p>
            </div>
          </div>

          {/* Honest Message Draft Composer */}
          <div className="lg:col-span-7 bg-white rounded-lg border border-[#D8E5DB] p-6 sm:p-8 lg:p-10">
            <h3 className="font-serif text-xl font-semibold text-[#17211A]">
              Susun Pesan Resmi
            </h3>
            <p className="mt-1.5 text-sm text-[#4A5B50]">
              Lengkapi formulir berikut untuk menyusun draf korespondensi, lalu
              kirimkan langsung melalui WhatsApp atau aplikasi Email Anda.
            </p>

            {draftRecord ? (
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
                    <h4 className="text-base font-semibold text-[#17211A]">
                      Draf Siap — Pesan Belum Terkirim
                    </h4>
                    <p className="mt-1 text-sm text-[#4A5B50] leading-relaxed">
                      Draf pesan atas nama{' '}
                      <strong className="font-semibold text-[#17211A]">
                        {draftRecord.name}
                      </strong>{' '}
                      dengan perihal{' '}
                      <strong className="font-semibold text-[#17211A]">
                        {draftRecord.subject}
                      </strong>{' '}
                      telah disusun. Website ini tidak mengirim pesan secara
                      otomatis—klik salah satu tombol di bawah ini untuk
                      mengirimkan pesan melalui saluran resmi yang Anda pilih.
                    </p>
                  </div>
                </div>

                <div className="mt-4 rounded-md bg-white border border-[#D8E5DB] p-4">
                  <p className="text-xs font-semibold text-[#4A5B50] mb-2">
                    Pratinjau Teks Pesan
                  </p>
                  <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-[#17211A] leading-relaxed">
                    {draftText}
                  </pre>
                </div>

                <div className="mt-5 pt-5 border-t border-[#D8E5DB] flex flex-wrap items-center gap-3">
                  <a
                    href={composedWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#2F6B3D] hover:bg-[#255530] rounded-md transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    Kirim via WhatsApp
                  </a>
                  <a
                    href={composedMailtoUrl}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#2F6B3D] bg-white border border-[#2F6B3D]/40 hover:border-[#2F6B3D] rounded-md transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    Kirim via Email
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-sm font-medium text-[#17211A] bg-white border border-[#D8E5DB] hover:border-[#2F6B3D] rounded-md transition-colors whitespace-nowrap"
                  >
                    {copiedDraft ? (
                      <>
                        <Check
                          className="w-4 h-4 text-[#2F6B3D]"
                          aria-hidden="true"
                        />
                        Draf Disalin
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
                    onClick={() => setDraftRecord(null)}
                    className="px-3 py-2.5 text-sm font-medium text-[#4A5B50] hover:text-[#17211A] transition-colors whitespace-nowrap"
                  >
                    Ubah Draf
                  </button>
                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="px-3 py-2.5 text-sm font-medium text-[#4A5B50] hover:text-[#17211A] transition-colors whitespace-nowrap"
                  >
                    Kosongkan
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-6 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#17211A] mb-1.5"
                    >
                      Nama Lengkap
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={formValues.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={
                        errors.name ? 'contact-name-error' : undefined
                      }
                      placeholder="Masukkan nama lengkap Anda"
                      className={`w-full px-3.5 py-2.5 text-sm rounded-md bg-white border ${
                        errors.name
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-[#D8E5DB] focus:border-[#2F6B3D]'
                      } text-[#17211A] placeholder:text-[#4A5B50]/60 focus:outline-none focus:ring-2 focus:ring-[#2F6B3D]/20`}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-red-700"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-[#17211A] mb-1.5"
                    >
                      Alamat Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={formValues.email}
                      onChange={(e) =>
                        handleFieldChange('email', e.target.value)
                      }
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? 'contact-email-error' : undefined
                      }
                      placeholder="nama@contoh.com"
                      className={`w-full px-3.5 py-2.5 text-sm rounded-md bg-white border ${
                        errors.email
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-[#D8E5DB] focus:border-[#2F6B3D]'
                      } text-[#17211A] placeholder:text-[#4A5B50]/60 focus:outline-none focus:ring-2 focus:ring-[#2F6B3D]/20`}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-red-700"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-medium text-[#17211A] mb-1.5"
                  >
                    Perihal
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={formValues.subject}
                    onChange={(e) =>
                      handleFieldChange('subject', e.target.value)
                    }
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={
                      errors.subject ? 'contact-subject-error' : undefined
                    }
                    placeholder="Contoh: Informasi Lembaga, Verifikasi, atau Layanan Aplikasi"
                    className={`w-full px-3.5 py-2.5 text-sm rounded-md bg-white border ${
                      errors.subject
                        ? 'border-red-600 focus:border-red-600'
                        : 'border-[#D8E5DB] focus:border-[#2F6B3D]'
                    } text-[#17211A] placeholder:text-[#4A5B50]/60 focus:outline-none focus:ring-2 focus:ring-[#2F6B3D]/20`}
                  />
                  {errors.subject && (
                    <p
                      id="contact-subject-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-red-700"
                    >
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[#17211A] mb-1.5"
                  >
                    Pesan
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={formValues.message}
                    onChange={(e) =>
                      handleFieldChange('message', e.target.value)
                    }
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? 'contact-message-error' : undefined
                    }
                    placeholder="Tuliskan pertanyaan atau maksud korespondensi Anda secara ringkas dan jelas..."
                    className={`w-full px-3.5 py-2.5 text-sm rounded-md bg-white border ${
                      errors.message
                        ? 'border-red-600 focus:border-red-600'
                        : 'border-[#D8E5DB] focus:border-[#2F6B3D]'
                    } text-[#17211A] placeholder:text-[#4A5B50]/60 focus:outline-none focus:ring-2 focus:ring-[#2F6B3D]/20 resize-y`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-red-700"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-1 space-y-2.5">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#2F6B3D] hover:bg-[#255530] rounded-md transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F6B3D]"
                  >
                    <FileEdit className="w-4 h-4" aria-hidden="true" />
                    Susun Draf Pesan
                  </button>
                  <p className="text-xs text-[#4A5B50] leading-relaxed">
                    Formulir ini menyiapkan draf pesan untuk Anda kirim sendiri
                    melalui WhatsApp atau aplikasi Email resmi—tidak menyimpan
                    atau mengirim data secara otomatis di server.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
