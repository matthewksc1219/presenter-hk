/* Node tests for core logic + Bible data integrity. */
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const Core = require('../core.js');
let passed = 0;
function check(name, fn) { fn(); passed++; console.log('ok -', name); }

check('chunkLines respects lines-per-slide and paragraphs', () => {
  assert.deepStrictEqual(Core.chunkLines('a\nb\nc\nd\ne', 4), [['a','b','c','d'],['e']]);
  assert.deepStrictEqual(Core.chunkLines('a\nb\n\nc', 4), [['a','b'],['c']]);
  assert.deepStrictEqual(Core.chunkLines('a\nb\n\nc', 0), [['a','b','c']]); // All
  assert.deepStrictEqual(Core.chunkLines('', 4), []);
});
check('chunkVerses', () => {
  const v = [1,2,3,4,5].map(n => ({n, text:'v'+n}));
  assert.strictEqual(Core.chunkVerses(v, 2).length, 3);
  assert.strictEqual(Core.chunkVerses(v, 1).length, 5);
});
check('defaults match original screenshots', () => {
  const s = Core.defaultSettings();
  assert.strictEqual(s.font, 'Helvetica');
  assert.strictEqual(s.size, 40);
  assert.strictEqual(s.textColor, '#ffff00');
  assert.strictEqual(s.align, 'center');
  assert.strictEqual(s.linesPerSlide, 4);
  assert.strictEqual(s.showTitle, 'never');
  assert.strictEqual(s.versesPerSlide, 2);
  assert.strictEqual(s.shadow, 0);
});
check('buildSlides show-title modes', () => {
  const f = [{id:'1',type:'text',title:'Song',body:'l1\nl2\nl3\nl4\nl5'}];
  const s = Core.defaultSettings();
  assert.deepStrictEqual(Core.buildSlides(f, s).map(x => x.footer), ['', '']);
  s.showTitle = 'first';
  assert.deepStrictEqual(Core.buildSlides(f, s).map(x => x.footer), ['Song', '']);
  s.showTitle = 'always';
  assert.deepStrictEqual(Core.buildSlides(f, s).map(x => x.footer), ['Song', 'Song']);
});
check('buildSlides bible/blank/black/image/pptx', () => {
  const s = Core.defaultSettings();
  const files = [
    {id:'b',type:'bible',title:'John 3:16-17',translation:'WEB',bookName:'John',chapter:3,
     verses:[{n:16,text:'a'},{n:17,text:'b'},{n:18,text:'c'}]},
    {id:'k',type:'black',title:'Black Slide'},
    {id:'n',type:'blank',title:'Blank Slide'},
    {id:'i',type:'image',title:'Photo',dataUrl:'data:x'},
    {id:'p',type:'pptx',title:'Deck',slides:[{texts:['hi'],image:null},{texts:[],image:'data:y'}]}
  ];
  const slides = Core.buildSlides(files, s);
  assert.strictEqual(slides.length, 2 + 1 + 1 + 1 + 2);
  assert.strictEqual(slides[0].footer, 'John 3:16-17 (WEB)');
  assert.strictEqual(slides[2].kind, 'black');
  assert.strictEqual(slides[4].kind, 'image'); assert.strictEqual(slides[6].kind, 'image');
});
check('zipStore produces valid zip structure', () => {
  const zip = Core.zipStore([{name:'a.txt', data:new TextEncoder().encode('hello')}]);
  const dv = new DataView(zip.buffer, zip.byteOffset, zip.byteLength);
  assert.strictEqual(dv.getUint32(0, true), 0x04034b50);
  assert.strictEqual(dv.getUint32(zip.length - 22, true), 0x06054b50);
  assert.strictEqual(Core.crc32(new TextEncoder().encode('123456789')), 0xCBF43926);
});
check('safeFilename', () => {
  assert.strictEqual(Core.safeFilename('a/b:c'), 'a-b-c');
  assert.strictEqual(Core.safeFilename(''), 'presentation');
});

/* Bible data integrity: 66 books x 3 translations, known verse totals */
const root = path.join(__dirname, '..');
const indexSrc = fs.readFileSync(path.join(root, 'bible/index.js'), 'utf8');
const BIBLE_INDEX = JSON.parse(indexSrc.slice(indexSrc.indexOf('=') + 1, -2));
check('bible index: 66 books, verse totals', () => {
  assert.strictEqual(BIBLE_INDEX.books.length, 66);
  assert.strictEqual(BIBLE_INDEX.translations.ASV.totalVerses, 31086);
  assert.strictEqual(BIBLE_INDEX.translations.KJV.totalVerses, 31102);
  assert.strictEqual(BIBLE_INDEX.translations.WEB.totalVerses, 31098);
  assert.strictEqual(BIBLE_INDEX.translations.CUVT.totalVerses, 31103);
  assert.strictEqual(BIBLE_INDEX.translations.CUVS.totalVerses, 31103);
});
function loadBook(tr, code) {
  const src = fs.readFileSync(path.join(root, 'bible', tr, code + '.js'), 'utf8');
  return JSON.parse(src.slice(src.indexOf(',[') + 1, src.lastIndexOf(');')));
}
check('bible full text spot checks', () => {
  for (const tr of ['ASV', 'KJV', 'WEB']) {
    assert.strictEqual(fs.readdirSync(path.join(root, 'bible', tr)).length, 66, tr + ' book files');
    const gen = loadBook(tr, 'GEN');
    assert.strictEqual(gen.length, 50, tr + ' Genesis chapters');
    assert.ok(/beginning,? God created/i.test(gen[0][0]), tr + ' Gen 1:1');
    const psa = loadBook(tr, 'PSA');
    assert.strictEqual(psa.length, 150, tr + ' Psalms chapters');
    assert.ok(/shepherd/i.test(psa[22][0]), tr + ' Ps 23:1');
    const rev = loadBook(tr, 'REV');
    assert.strictEqual(rev.length, 22, tr + ' Revelation chapters');
    assert.ok(rev[21][20].length > 10, tr + ' Rev 22:21 present (end of Bible)');
    const jhn = loadBook(tr, 'JHN');
    assert.ok(/loved the world/i.test(jhn[2][15]), tr + ' John 3:16');
  }
});
check('chinese union version full text spot checks', () => {
  for (const tr of ['CUVT', 'CUVS']) {
    assert.strictEqual(fs.readdirSync(path.join(root, 'bible', tr)).length, 66, tr + ' book files');
    const gen = loadBook(tr, 'GEN');
    assert.strictEqual(gen.length, 50, tr + ' Genesis chapters');
    assert.ok(gen[0][0].includes(tr === 'CUVT' ? '起初' : '起初'), tr + ' Gen 1:1');
    assert.ok(gen[0][0].includes(tr === 'CUVT' ? '創造天地' : '创造天地'), tr + ' Gen 1:1 trad/simp');
    const psa = loadBook(tr, 'PSA');
    assert.strictEqual(psa.length, 150, tr + ' Psalms chapters');
    assert.ok(psa[22][0].includes(tr === 'CUVT' ? '耶和華是我的牧者' : '耶和华是我的牧者'), tr + ' Ps 23:1');
    assert.strictEqual(psa[22].length, 6, tr + ' Ps 23 verses');
    const jhn = loadBook(tr, 'JHN');
    assert.ok(jhn[2][15].includes(tr === 'CUVT' ? '神愛世人' : '神爱世人'), tr + ' John 3:16');
    const rev = loadBook(tr, 'REV');
    assert.strictEqual(rev.length, 22, tr + ' Revelation chapters');
    assert.ok(rev[21][20].includes(tr === 'CUVT' ? '阿們' : '阿们'), tr + ' Rev 22:21');
    let total = 0, empty = 0;
    for (const code of BIBLE_INDEX.books.map(b => b.code)) {
      for (const ch of loadBook(tr, code)) for (const v of ch) { total++; if (!v.trim()) empty++; }
    }
    assert.strictEqual(total, 31103, tr + ' total verses');
    assert.strictEqual(empty, 0, tr + ' no empty verses');
  }
});
check('no external URLs / ads / tracking in app code', () => {
  for (const f of ['index.html', 'app.js', 'core.js', 'style.css', 'sw.js']) {
    const src = fs.readFileSync(path.join(root, f), 'utf8');
    assert.ok(!/https?:\/\//.test(src), f + ' must not reference external URLs');
    assert.ok(!/adsense|googletagmanager|analytics/i.test(src), f + ' tracking');
  }
});

check('pairing code + remote command whitelist (v1.2.0)', () => {
  const bytes = new Uint8Array(24).map((_, i) => i * 37 + 11);
  const code = Core.pairingCodeFromBytes(bytes, 12);
  assert.strictEqual(code.length, 12);
  assert.ok(Core.isValidPairingCode(code));
  assert.ok(Core.isValidPairingCode(code.toLowerCase().replace(/(.{4})/g, '$1 ')));
  assert.ok(!Core.isValidPairingCode('SHORT'));
  assert.ok(!Core.isValidPairingCode('OOOOOOOOOOOO')); // O not in alphabet
  assert.strictEqual(Core.clampSlideIndex(-3, 5), 0);
  assert.strictEqual(Core.clampSlideIndex(99, 5), 4);
  assert.strictEqual(Core.clampSlideIndex(2, 0), 0);
  assert.ok(Core.isRemoteCommand({type:'cmd',cmd:'next'}));
  assert.ok(Core.isRemoteCommand({type:'cmd',cmd:'goto',idx:3}));
  assert.ok(!Core.isRemoteCommand({type:'cmd',cmd:'deleteFile'}));
  assert.ok(!Core.isRemoteCommand({type:'cmd',cmd:'export'}));
  assert.ok(!Core.isRemoteCommand({type:'state',cmd:'next'}));
  assert.ok(!Core.isRemoteCommand(null));
});
check('v1.2.0 split/remote wiring present, vendor libs local', () => {
  const app = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
  const idx = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
  assert.ok(app.includes("VERSION = '1.3.0'"));
  assert.ok(sw.includes('presenter-replica-v1.3.0'));
  assert.ok(app.includes('BroadcastChannel'));
  assert.ok(app.includes('presenter-hk-'));
  assert.ok(idx.includes('vendor/peerjs.min.js') && idx.includes('vendor/qrcode.js'));
  for (const f of ['vendor/peerjs.min.js', 'vendor/qrcode.js', 'vendor/peerjs-LICENSE.txt']) {
    assert.ok(fs.statSync(path.join(root, f)).size > 500, f);
  }
  // trilingual split/remote strings
  for (const k of ['splitScreen','phoneRemote','splitHelp','remoteHelp','remoteNote']) {
    assert.strictEqual(app.split(k + ':').length - 1, 3, k + ' x3 languages');
  }
});

check('v1.3 parseRef Chinese/English/abbrev', () => {
  assert.deepStrictEqual(Core.parseRef('約3:16'), {book:'JHN',chapter:3,verse:16,endVerse:16});
  assert.deepStrictEqual(Core.parseRef('John 3:16-18'), {book:'JHN',chapter:3,verse:16,endVerse:18});
  assert.deepStrictEqual(Core.parseRef('1 John 2:3'), {book:'1JN',chapter:2,verse:3,endVerse:3});
  assert.strictEqual(Core.parseRef('詩23').book, 'PSA');
  assert.strictEqual(Core.parseRef('約翰福音3章16節').verse, 16);
  assert.strictEqual(Core.parseRef('nonsense'), null);
});
check('v1.3 search Traditional/Simplified cross-match', () => {
  assert.ok(Core.verseMatches('神愛世人，甚至將他的獨生子賜給他們', '爱世人'));
  assert.ok(Core.verseMatches('神爱世人', '愛世'));
  assert.ok(!Core.verseMatches('神愛世人', '恨世'));
});
check('v1.3 custom translation txt/csv/json/usfm + report', () => {
  let r = Core.parseCustomTranslation('創世記 1:1 起初神創造天地\nGEN 1:2 text\nbad line\n創世記 1:1 duplicate');
  assert.strictEqual(r.format, 'txt');
  assert.strictEqual(r.report.ok, 3);
  assert.strictEqual(r.report.duplicates, 1);
  assert.strictEqual(r.report.unrecognized, 1);
  r = Core.parseCustomTranslation('book,chapter,verse,text\nGEN,1,1,"hello, world"');
  assert.strictEqual(r.format, 'csv');
  assert.strictEqual(r.verses.GEN[1][1], 'hello, world');
  assert.strictEqual(r.report.unrecognized, 0);
  r = Core.parseCustomTranslation(JSON.stringify([{book:'JHN',chapter:3,verse:16,text:'x'}]));
  assert.strictEqual(r.format, 'json'); assert.strictEqual(r.report.ok, 1);
  r = Core.parseCustomTranslation('{"GEN":{"1":{"1":"nested"}}}');
  assert.strictEqual(r.verses.GEN[1][1], 'nested');
  r = Core.parseCustomTranslation('\\id GEN\n\\c 1\n\\v 1 in the beginning\n\\v 2 second');
  assert.strictEqual(r.format, 'usfm'); assert.strictEqual(r.report.ok, 2);
  const books = Core.materializeCustom(r.verses, {GEN:[31,25]});
  assert.strictEqual(books.GEN[0].length, 31);
  assert.strictEqual(books.GEN[0][2], ''); // missing verse honest empty
  assert.deepStrictEqual(Core.customCounts(books).GEN, [31,25]);
});

console.log('\n' + passed + ' tests passed');
