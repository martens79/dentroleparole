import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

function load(file) {
  const box = { exports: {}, Intl, Date };
  const source = fs.readFileSync(file, 'utf8');
  vm.runInNewContext(
    ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText,
    box,
  );
  return box.exports;
}
const plain = (value) => JSON.parse(JSON.stringify(value));
const read = (file) => fs.readFileSync(file, 'utf8');

const { certificates, sortedCertificates, formatPeriod } = load('src/data/certificates.ts');
const { socialProfiles } = load('src/data/social.ts');

test('social: i due profili richiesti, con URL e username esatti', () => {
  assert.deepEqual(plain(socialProfiles).map((p) => [p.id, p.handle, p.url]), [
    ['instagram', '@donatellatamburini82.editor', 'https://www.instagram.com/donatellatamburini82.editor/'],
    ['tiktok', '@donybooks82', 'https://www.tiktok.com/@donybooks82'],
  ]);
});

test('social: Contatti e footer usano la stessa fonte e link sicuri', () => {
  for (const file of ['src/components/SocialLinks.tsx', 'src/components/Footer.jsx']) {
    const source = read(file);
    assert.match(source, /socialProfiles\.map/, file);
    assert.match(source, /rel="noopener noreferrer"/, file);
    assert.doesNotMatch(source, /(instagram|tiktok)\.com/, file + ': URL duplicato');
  }
  assert.match(read('src/app/page.tsx'), /<SocialLinks \/>\s*<\/Section>/);
});

test('attestati: ordinati dal più recente, senza modificare la lista originale', () => {
  const before = plain(certificates).map((c) => c.id);
  const shuffled = [...certificates].reverse();
  assert.deepEqual(plain(sortedCertificates(shuffled)).map((c) => c.id), [
    'scuola-holden-laboratorio-editing-2025',
    'herzog-lavoro-editor-2024',
    'herzog-correttore-di-bozze-2024',
  ]);
  assert.deepEqual(plain(certificates).map((c) => c.id), before);
});

test('attestati: periodi in italiano', () => {
  assert.equal(formatPeriod('2025-05-20', '2025-07-22'), '20 maggio – 22 luglio 2025');
  assert.equal(formatPeriod('2024-11-07', '2024-12-20'), '7 novembre – 20 dicembre 2024');
  assert.equal(formatPeriod('2024-12-01', '2025-01-15'), '1 dicembre 2024 – 15 gennaio 2025');
});

test('attestati: id unici, date coerenti', () => {
  assert.equal(new Set(certificates.map((c) => c.id)).size, certificates.length);
  for (const c of certificates) {
    assert.match(c.startDate, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(c.startDate <= c.endDate, c.id);
  }
});

test('attestati: ogni attestato ha un’immagine esistente con dimensioni reali e testo alternativo', async (t) => {
  const { default: sharp } = await import('sharp');
  const missing = certificates.filter((c) => !c.image).map((c) => c.id);
  for (const c of certificates.filter((item) => item.image)) {
    const file = 'public' + c.image.src;
    assert.ok(fs.existsSync(file), file);
    const meta = await sharp(file).metadata();
    assert.deepEqual([c.image.width, c.image.height], [meta.width, meta.height], file);
    assert.ok(c.image.alt.length > 20, c.id);
  }
  if (missing.length) t.todo('immagini non ancora inserite: ' + missing.join(', '));
});

test('attestati Herzog: nelle copie pubblicate le aree delle firme sono coperte in tinta unita', async () => {
  const { default: sharp } = await import('sharp');
  const areas = [[382, 616, 666, 682], [700, 616, 1028, 682]];
  for (const c of certificates.filter((item) => item.institution === 'Agenzia Letteraria Herzog')) {
    const { data, info } = await sharp('public' + c.image.src).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    let visible = 0;
    for (const [left, top, right, bottom] of areas) {
      for (let y = top; y < bottom; y++) {
        for (let x = left; x < right; x++) {
          const i = (y * info.width + x) * info.channels;
          if (data[i] !== 188 || data[i + 1] !== 188 || data[i + 2] !== 193) visible++;
        }
      }
    }
    assert.equal(visible, 0, c.id);
    assert.match(c.image.alt, /firme sono oscurate/, c.id);
  }
});

test('menu, sitemap e metadati della pagina Attestati', () => {
  assert.equal(read('src/components/Header.tsx').split('href: "/attestati"').length, 2);
  assert.match(read('src/app/sitemap.ts'), /^ {2}"\/attestati",\r?$/m);
  const page = read('src/app/attestati/page.tsx');
  assert.match(page, /path: "\/attestati"/);
  assert.equal(page.split('<h1').length, 2, 'un solo h1');
  assert.doesNotMatch(page, /sanity/i);
});
