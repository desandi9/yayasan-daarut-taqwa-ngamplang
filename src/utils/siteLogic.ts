import {
  FOUNDATION_INFO,
  LEGALITAS_ITEMS,
  SITE_URL,
} from '../data/foundationData';

export type AppRoute =
  | 'home'
  | 'privacy-piindung'
  | 'privacy-gorut'
  | 'delete-account-piindung'
  | 'delete-account-gorut';

export interface PageSeoMeta {
  title: string;
  description: string;
  canonicalUrl: string;
}

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactFormValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof ContactFormValues, string>>;
}

export interface DeleteAccountFormValues {
  fullName: string;
  accountIdentifier: string;
  reason: string;
  acknowledged: boolean;
}

export interface DeleteAccountValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof DeleteAccountFormValues, string>>;
}

export function parseRoute(pathname: string): AppRoute {
  const normalized = pathname.replace(/\/+$/, '').toLowerCase() || '/';
  if (normalized === '/privacy/piindung') {
    return 'privacy-piindung';
  }
  if (normalized === '/privacy/gorut') {
    return 'privacy-gorut';
  }
  if (normalized === '/delete-account/piindung') {
    return 'delete-account-piindung';
  }
  if (normalized === '/delete-account/gorut') {
    return 'delete-account-gorut';
  }
  return 'home';
}

export function getPageSeoMeta(route: AppRoute): PageSeoMeta {
  switch (route) {
    case 'privacy-piindung':
      return {
        title: 'Kebijakan Privasi PIINDUNG — Yayasan Daarut Taqwa Ngamplang',
        description:
          'Kebijakan Privasi resmi aplikasi PIINDUNG yang dipublikasikan melalui otorisasi Yayasan Daarut Taqwa Ngamplang, Garut, Jawa Barat.',
        canonicalUrl: `${SITE_URL}/privacy/piindung`,
      };
    case 'privacy-gorut':
      return {
        title: 'Kebijakan Privasi GORUT — Yayasan Daarut Taqwa Ngamplang',
        description:
          'Kebijakan Privasi resmi aplikasi GORUT yang dipublikasikan melalui otorisasi Yayasan Daarut Taqwa Ngamplang, Garut, Jawa Barat.',
        canonicalUrl: `${SITE_URL}/privacy/gorut`,
      };
    case 'delete-account-piindung':
      return {
        title:
          'Permintaan Penghapusan Akun PIINDUNG — Yayasan Daarut Taqwa Ngamplang',
        description:
          'Panduan dan saluran aktif permintaan penghapusan akun aplikasi PIINDUNG melalui layanan resmi Yayasan Daarut Taqwa Ngamplang.',
        canonicalUrl: `${SITE_URL}/delete-account/piindung`,
      };
    case 'delete-account-gorut':
      return {
        title:
          'Permintaan Penghapusan Akun GORUT — Yayasan Daarut Taqwa Ngamplang',
        description:
          'Panduan dan saluran aktif permintaan penghapusan akun aplikasi GORUT melalui layanan resmi Yayasan Daarut Taqwa Ngamplang.',
        canonicalUrl: `${SITE_URL}/delete-account/gorut`,
      };
    case 'home':
    default:
      return {
        title:
          'Yayasan Daarut Taqwa Ngamplang — Pendidikan, Sosial, Kemanusiaan & Keagamaan',
        description:
          'Website resmi Yayasan Daarut Taqwa Ngamplang di Cikajang, Garut, Jawa Barat. Lembaga sosial, kemanusiaan, pendidikan, dan keagamaan berdasarkan Akta Pendirian Nomor 43 tanggal 08 Desember 2022.',
        canonicalUrl: `${SITE_URL}/`,
      };
  }
}

export function formatIndonesianPhoneToWa(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.startsWith('0')) {
    return `62${digits.slice(1)}`;
  }
  if (digits.startsWith('62')) {
    return digits;
  }
  return digits;
}

export function buildWhatsAppUrl(phone: string, message?: string): string {
  const waNumber = formatIndonesianPhoneToWa(phone);
  if (!message || !message.trim()) {
    return `https://wa.me/${waNumber}`;
  }
  return `https://wa.me/${waNumber}?text=${encodeURIComponent(message.trim())}`;
}

export function buildMailtoUrl(
  email: string,
  subject: string,
  body: string
): string {
  return `mailto:${email}?subject=${encodeURIComponent(
    subject.trim()
  )}&body=${encodeURIComponent(body.trim())}`;
}

export function formatLegalitasSummary(): string {
  const lines = [
    `LEGALITAS RESMI — ${FOUNDATION_INFO.name.toUpperCase()}`,
    ...LEGALITAS_ITEMS.map((item) => `${item.label}: ${item.value}`),
    `Alamat: ${FOUNDATION_INFO.address}`,
    `Kontak: ${FOUNDATION_INFO.phoneDisplay} | ${FOUNDATION_INFO.email}`,
    `Website: ${SITE_URL}`,
  ];
  return lines.join('\n');
}

export function buildContactDraftMessage(values: ContactFormValues): string {
  return [
    `Assalamualaikum pengurus ${FOUNDATION_INFO.name},`,
    '',
    `Nama: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    `Perihal: ${values.subject.trim()}`,
    '',
    values.message.trim(),
  ].join('\n');
}

export function buildDeleteAccountDraftMessage(
  appName: string,
  values: DeleteAccountFormValues
): string {
  const lines = [
    `Yth. Pengurus ${FOUNDATION_INFO.name} & Tim Pengelola Aplikasi ${appName},`,
    '',
    `Dengan ini saya mengajukan permintaan penghapusan akun untuk aplikasi ${appName}:`,
    `Nama Lengkap: ${values.fullName.trim()}`,
    `Email / Nomor Terdaftar: ${values.accountIdentifier.trim()}`,
  ];

  if (values.reason.trim()) {
    lines.push(`Catatan / Alasan: ${values.reason.trim()}`);
  }

  lines.push(
    '',
    'Saya memahami bahwa permintaan ini akan diverifikasi melalui saluran layanan resmi dan diproses bersama tim pengelola aplikasi terkait.',
    'Terima kasih.'
  );

  return lines.join('\n');
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(
  values: ContactFormValues
): ContactFormValidationResult {
  const errors: Partial<Record<keyof ContactFormValues, string>> = {};

  if (!values.name.trim()) {
    errors.name = 'Nama lengkap wajib diisi.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Nama lengkap minimal terdiri dari 2 karakter.';
  }

  if (!values.email.trim()) {
    errors.email = 'Alamat email wajib diisi.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Format alamat email tidak valid.';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Perihal pesan wajib diisi.';
  }

  if (!values.message.trim()) {
    errors.message = 'Isi pesan wajib ditulis.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Isi pesan minimal 10 karakter agar dapat ditindaklanjuti.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateDeleteAccountForm(
  values: DeleteAccountFormValues
): DeleteAccountValidationResult {
  const errors: Partial<Record<keyof DeleteAccountFormValues, string>> = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Nama lengkap pemohon wajib diisi.';
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = 'Nama lengkap minimal terdiri dari 2 karakter.';
  }

  if (!values.accountIdentifier.trim()) {
    errors.accountIdentifier =
      'Email atau nomor telepon akun yang terdaftar wajib diisi.';
  } else if (values.accountIdentifier.trim().length < 5) {
    errors.accountIdentifier =
      'Masukkan email atau nomor akun terdaftar yang lengkap.';
  }

  if (!values.acknowledged) {
    errors.acknowledged =
      'Centang pernyataan pemahaman sebelum menyusun permintaan penghapusan akun.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
