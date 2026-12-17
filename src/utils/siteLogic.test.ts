import test from 'node:test';
import assert from 'node:assert/strict';
import {
  parseRoute,
  getPageSeoMeta,
  formatIndonesianPhoneToWa,
  buildWhatsAppUrl,
  buildMailtoUrl,
  formatLegalitasSummary,
  buildContactDraftMessage,
  buildDeleteAccountDraftMessage,
  validateContactForm,
  validateDeleteAccountForm,
} from './siteLogic';

test('parseRoute resolves home, privacy, and delete-account routes accurately', () => {
  assert.equal(parseRoute('/'), 'home');
  assert.equal(parseRoute(''), 'home');
  assert.equal(parseRoute('/privacy/piindung'), 'privacy-piindung');
  assert.equal(parseRoute('/privacy/piindung/'), 'privacy-piindung');
  assert.equal(parseRoute('/PRIVACY/GORUT'), 'privacy-gorut');
  assert.equal(parseRoute('/delete-account/piindung'), 'delete-account-piindung');
  assert.equal(parseRoute('/delete-account/gorut/'), 'delete-account-gorut');
  assert.equal(parseRoute('/unknown-path'), 'home');
});

test('getPageSeoMeta returns distinct Indonesian SEO metadata and canonical URLs per route', () => {
  const homeMeta = getPageSeoMeta('home');
  const piindungMeta = getPageSeoMeta('privacy-piindung');
  const gorutMeta = getPageSeoMeta('privacy-gorut');
  const delPiindung = getPageSeoMeta('delete-account-piindung');
  const delGorut = getPageSeoMeta('delete-account-gorut');

  assert.equal(homeMeta.canonicalUrl, 'https://daaruttaqwa.web.id/');
  assert.equal(
    piindungMeta.canonicalUrl,
    'https://daaruttaqwa.web.id/privacy/piindung'
  );
  assert.equal(
    gorutMeta.canonicalUrl,
    'https://daaruttaqwa.web.id/privacy/gorut'
  );
  assert.equal(
    delPiindung.canonicalUrl,
    'https://daaruttaqwa.web.id/delete-account/piindung'
  );
  assert.equal(
    delGorut.canonicalUrl,
    'https://daaruttaqwa.web.id/delete-account/gorut'
  );

  assert.match(piindungMeta.title, /Kebijakan Privasi PIINDUNG/);
  assert.match(gorutMeta.title, /Kebijakan Privasi GORUT/);
  assert.match(delPiindung.title, /Penghapusan Akun PIINDUNG/);
  assert.match(delGorut.title, /Penghapusan Akun GORUT/);
});

test('formatIndonesianPhoneToWa, buildWhatsAppUrl, and buildMailtoUrl format links safely', () => {
  assert.equal(formatIndonesianPhoneToWa('081461230523'), '6281461230523');
  assert.equal(formatIndonesianPhoneToWa('+62 814-6123-0523'), '6281461230523');

  const waUrl = buildWhatsAppUrl(
    '081461230523',
    'Assalamualaikum Yayasan Daarut Taqwa Ngamplang'
  );
  assert.equal(
    waUrl,
    'https://wa.me/6281461230523?text=Assalamualaikum%20Yayasan%20Daarut%20Taqwa%20Ngamplang'
  );

  const mailtoUrl = buildMailtoUrl(
    'yayasandaaruttaqwangamplang@gmail.com',
    'Permintaan Hapus Akun',
    'Halo pengurus'
  );
  assert.equal(
    mailtoUrl,
    'mailto:yayasandaaruttaqwangamplang@gmail.com?subject=Permintaan%20Hapus%20Akun&body=Halo%20pengurus'
  );
});

test('formatLegalitasSummary includes exact legal details and production domain', () => {
  const summary = formatLegalitasSummary();
  assert.match(summary, /Yayasan Daarut Taqwa Ngamplang/);
  assert.match(summary, /Nomor 43/);
  assert.match(summary, /08 Desember 2022/);
  assert.match(summary, /Heri Hendriyana, S\.H\., M\.H\./);
  assert.match(summary, /Garut, Jawa Barat/);
  assert.match(summary, /https:\/\/daaruttaqwa\.web\.id/);
});

test('validateContactForm catches invalid fields and buildContactDraftMessage formats text', () => {
  const emptyResult = validateContactForm({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  assert.equal(emptyResult.isValid, false);
  assert.equal(Object.keys(emptyResult.errors).length, 4);

  const validInput = {
    name: 'Ahmad Fauzi',
    email: 'ahmad@example.com',
    subject: 'Informasi Program Pendidikan',
    message:
      'Assalamualaikum, saya ingin menanyakan informasi program pembinaan yayasan.',
  };
  assert.equal(validateContactForm(validInput).isValid, true);

  const draft = buildContactDraftMessage(validInput);
  assert.match(draft, /Ahmad Fauzi/);
  assert.match(draft, /Informasi Program Pendidikan/);
});

test('validateDeleteAccountForm enforces required identity and acknowledgement', () => {
  const emptyResult = validateDeleteAccountForm({
    fullName: '',
    accountIdentifier: '',
    reason: '',
    acknowledged: false,
  });
  assert.equal(emptyResult.isValid, false);
  assert.ok(emptyResult.errors.fullName);
  assert.ok(emptyResult.errors.accountIdentifier);
  assert.ok(emptyResult.errors.acknowledged);

  const validInput = {
    fullName: 'Siti Rahma',
    accountIdentifier: 'siti@example.com',
    reason: 'Tidak lagi menggunakan aplikasi',
    acknowledged: true,
  };
  assert.equal(validateDeleteAccountForm(validInput).isValid, true);

  const draft = buildDeleteAccountDraftMessage('PIINDUNG', validInput);
  assert.match(draft, /PIINDUNG/);
  assert.match(draft, /Siti Rahma/);
  assert.match(draft, /siti@example\.com/);
});
