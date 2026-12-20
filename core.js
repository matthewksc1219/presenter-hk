/* Core logic — pure functions, shared by app and Node tests. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.PresenterCore = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function uid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
  }

  /* Split lyric/text body into slides of N lines.
     Blank line = paragraph break: never merge lines across paragraphs. */
  function chunkLines(body, linesPerSlide) {
    if (linesPerSlide === 0) { /* All */
      var all = String(body || '').replace(/\r\n?/g, '\n').split('\n')
        .map(function (l) { return l.trim(); }).filter(Boolean);
      return all.length ? [all] : [];
    }
    var n = Math.max(1, Math.min(20, linesPerSlide | 0 || 4));
    var paragraphs = String(body || '').replace(/\r\n?/g, '\n').split(/\n[ \t]*\n+/);
    var slides = [];
    paragraphs.forEach(function (para) {
      var lines = para.split('\n').map(function (l) { return l.trim(); }).filter(Boolean);
      for (var i = 0; i < lines.length; i += n) slides.push(lines.slice(i, i + n));
    });
    return slides;
  }

  /* verses: [{n, text}] -> slides of N verses. */
  function chunkVerses(verses, versesPerSlide) {
    var n = Math.max(1, Math.min(20, versesPerSlide | 0 || 2));
    var slides = [];
    for (var i = 0; i < verses.length; i += n) slides.push(verses.slice(i, i + n));
    return slides;
  }

  function translationLabel(tr) {
    return (tr === 'CUVT' || tr === 'CUVS') ? '和合本' : tr;
  }
  function verseRef(bookName, chapter, from, to) {
    return bookName + ' ' + chapter + ':' + from + (to > from ? '-' + to : '');
  }

  /* Flatten playlist files into display slides using global settings
     (Lines/Slide, Verses/Slide, Show Title — as in the original). */
  function buildSlides(files, settings) {
    settings = settings || defaultSettings();
    var slides = [];
    (files || []).forEach(function (item) {
      var title = itemTitle(item);
      function footer(isFirst) {
        if (settings.showTitle === 'always') return title;
        if (settings.showTitle === 'first' && isFirst) return title;
        return '';
      }
      if (item.type === 'text') {
        var chunks = chunkLines(item.body, settings.linesPerSlide);
        if (!chunks.length) chunks = [[title]];
        chunks.forEach(function (lines, i) {
          slides.push({ kind: 'text', lines: lines, footer: footer(i === 0), itemId: item.id });
        });
      } else if (item.type === 'bible') {
        var groups = chunkVerses(item.verses || [], settings.versesPerSlide);
        groups.forEach(function (g, i) {
          var ref = g.length && g[0].ref ? g[0].ref
            : verseRef(item.bookName, item.chapter, g[0].n, g[g.length - 1].n);
          slides.push({
            kind: 'text', itemId: item.id,
            lines: g.map(function (v) { return v.text; }),
            footer: footer(i === 0) || (ref + ' (' + translationLabel(item.translation) + ')')
          });
        });
      } else if (item.type === 'blank') {
        slides.push({ kind: 'blank', lines: [], footer: '', itemId: item.id });
      } else if (item.type === 'black') {
        slides.push({ kind: 'black', lines: [], footer: '', itemId: item.id });
      } else if (item.type === 'image') {
        slides.push({ kind: 'image', image: item.dataUrl, lines: [], footer: footer(true), itemId: item.id });
      } else if (item.type === 'pptx') {
        (item.slides || []).forEach(function (sl, i) {
          slides.push({ kind: sl.image && !sl.texts.length ? 'image' : 'text', image: sl.image || null,
                        lines: sl.texts || [], footer: footer(i === 0), itemId: item.id });
        });
      }
    });
    return slides;
  }

  /* Defaults match the original screenshots: Helvetica 40, yellow text,
     Center, Lines/Slide 4, Show Title Never, Verses/Slide 2, Shadow 0. */
  function defaultSettings() {
    return { font: 'Helvetica', size: 40, textColor: '#ffff00', align: 'center',
             linesPerSlide: 4, showTitle: 'never', versesPerSlide: 2,
             bgType: 'color', bgColor: '#000000', bgColor2: '#333333', bgImage: null,
             shadowColor: '#ffff00', shadow: 0,
             ratio: 'screen', safeMargin: true };
  }

  function itemTitle(item) {
    if (item.type === 'text') return item.title || 'Text';
    if (item.type === 'bible') return verseRef(item.bookName, item.chapter, item.from, item.to) + ' (' + translationLabel(item.translation) + ')';
    if (item.type === 'blank') return 'Blank Slide';
    if (item.type === 'black') return 'Black Slide';
    if (item.type === 'image') return item.title || 'Photo';
    if (item.type === 'pptx') return item.title || 'PowerPoint';
    return item.type;
  }


  function safeFilename(name) {
    return String(name || 'presentation').replace(/[\\/:*?"<>|]+/g, '-').trim() || 'presentation';
  }

  /* ---- store-only ZIP writer (for PNG export bundle) ---- */
  var CRC_TABLE = null;
  function crc32(bytes) {
    if (!CRC_TABLE) {
      CRC_TABLE = [];
      for (var n = 0; n < 256; n++) {
        var c = n;
        for (var k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
        CRC_TABLE[n] = c >>> 0;
      }
    }
    var crc = 0xFFFFFFFF;
    for (var i = 0; i < bytes.length; i++) crc = CRC_TABLE[(crc ^ bytes[i]) & 0xFF] ^ (crc >>> 8);
    return (crc ^ 0xFFFFFFFF) >>> 0;
  }

  function zipStore(files) { /* files: [{name, data:Uint8Array}] -> Uint8Array */
    var enc = new TextEncoder();
    var chunks = [], central = [], offset = 0;
    files.forEach(function (f) {
      var nameBytes = enc.encode(f.name);
      var crc = crc32(f.data);
      var local = new DataView(new ArrayBuffer(30));
      local.setUint32(0, 0x04034b50, true);
      local.setUint16(4, 20, true);
      local.setUint16(6, 0x0800, true); /* UTF-8 filename */
      local.setUint16(8, 0, true);      /* store */
      local.setUint32(14, crc, true);
      local.setUint32(18, f.data.length, true);
      local.setUint32(22, f.data.length, true);
      local.setUint16(26, nameBytes.length, true);
      chunks.push(new Uint8Array(local.buffer), nameBytes, f.data);

      var cen = new DataView(new ArrayBuffer(46));
      cen.setUint32(0, 0x02014b50, true);
      cen.setUint16(4, 20, true); cen.setUint16(6, 20, true);
      cen.setUint16(8, 0x0800, true);
      cen.setUint32(16, crc, true);
      cen.setUint32(20, f.data.length, true);
      cen.setUint32(24, f.data.length, true);
      cen.setUint16(28, nameBytes.length, true);
      cen.setUint32(42, offset, true);
      central.push(new Uint8Array(cen.buffer), nameBytes);
      offset += 30 + nameBytes.length + f.data.length;
    });
    var centralSize = central.reduce(function (a, c) { return a + c.length; }, 0);
    var end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true);
    end.setUint16(8, files.length, true);
    end.setUint16(10, files.length, true);
    end.setUint32(12, centralSize, true);
    end.setUint32(16, offset, true);
    var all = chunks.concat(central, [new Uint8Array(end.buffer)]);
    var total = all.reduce(function (a, c) { return a + c.length; }, 0);
    var out = new Uint8Array(total), pos = 0;
    all.forEach(function (c) { out.set(c, pos); pos += c.length; });
    return out;
  }

  /* ---- split-screen / phone-remote helpers (v1.2.0) ---- */
  var PAIR_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; /* 31 chars, no 0/O/1/I/L */
  function pairingCodeFromBytes(bytes, length) {
    var n = length || 12, out = '';
    for (var i = 0; i < n; i++) out += PAIR_ALPHABET[bytes[i % bytes.length] % PAIR_ALPHABET.length];
    return out;
  }
  function normalizePairingCode(code) {
    return String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  }
  function isValidPairingCode(code) {
    var c = normalizePairingCode(code);
    if (c.length !== 12) return false;
    for (var i = 0; i < c.length; i++) {
      if (PAIR_ALPHABET.indexOf(c[i]) < 0) return false;
    }
    return true;
  }
  function clampSlideIndex(idx, total) {
    if (!total || total < 1) return 0;
    idx = idx | 0;
    return Math.max(0, Math.min(total - 1, idx));
  }
  /* Remote may only drive playback — whitelist of commands. */
  function isRemoteCommand(msg) {
    if (!msg || msg.type !== 'cmd') return false;
    if (['next', 'prev', 'black', 'exit'].indexOf(msg.cmd) >= 0) return true;
    return msg.cmd === 'goto' && typeof msg.idx === 'number' && isFinite(msg.idx);
  }

  /* ---------- Bible study helpers (v1.3.0) ---------- */
  /* [code, English, zh-Hant, zh-Hans, short-Hant, short-Hans, abbrev] */
  var BOOKS = [["GEN", "Genesis", "創世記", "创世记", "創", "创", "Gen"], ["EXO", "Exodus", "出埃及記", "出埃及记", "出", "出", "Exod"], ["LEV", "Leviticus", "利未記", "利未记", "利", "利", "Lev"], ["NUM", "Numbers", "民數記", "民数记", "民", "民", "Num"], ["DEU", "Deuteronomy", "申命記", "申命记", "申", "申", "Deut"], ["JOS", "Joshua", "約書亞記", "约书亚记", "書", "书", "Josh"], ["JDG", "Judges", "士師記", "士师记", "士", "士", "Judg"], ["RUT", "Ruth", "路得記", "路得记", "得", "得", "Ruth"], ["1SA", "1 Samuel", "撒母耳記上", "撒母耳记上", "撒上", "撒上", "1Sam"], ["2SA", "2 Samuel", "撒母耳記下", "撒母耳记下", "撒下", "撒下", "2Sam"], ["1KI", "1 Kings", "列王紀上", "列王纪上", "王上", "王上", "1Kgs"], ["2KI", "2 Kings", "列王紀下", "列王纪下", "王下", "王下", "2Kgs"], ["1CH", "1 Chronicles", "歷代志上", "历代志上", "代上", "代上", "1Chr"], ["2CH", "2 Chronicles", "歷代志下", "历代志下", "代下", "代下", "2Chr"], ["EZR", "Ezra", "以斯拉記", "以斯拉记", "拉", "拉", "Ezra"], ["NEH", "Nehemiah", "尼希米記", "尼希米记", "尼", "尼", "Neh"], ["EST", "Esther", "以斯帖記", "以斯帖记", "斯", "斯", "Esth"], ["JOB", "Job", "約伯記", "约伯记", "伯", "伯", "Job"], ["PSA", "Psalms", "詩篇", "诗篇", "詩", "诗", "Ps"], ["PRO", "Proverbs", "箴言", "箴言", "箴", "箴", "Prov"], ["ECC", "Ecclesiastes", "傳道書", "传道书", "傳", "传", "Eccl"], ["SNG", "Song of Solomon", "雅歌", "雅歌", "歌", "歌", "Song"], ["ISA", "Isaiah", "以賽亞書", "以赛亚书", "賽", "赛", "Isa"], ["JER", "Jeremiah", "耶利米書", "耶利米书", "耶", "耶", "Jer"], ["LAM", "Lamentations", "耶利米哀歌", "耶利米哀歌", "哀", "哀", "Lam"], ["EZK", "Ezekiel", "以西結書", "以西结书", "結", "结", "Ezek"], ["DAN", "Daniel", "但以理書", "但以理书", "但", "但", "Dan"], ["HOS", "Hosea", "何西阿書", "何西阿书", "何", "何", "Hos"], ["JOL", "Joel", "約珥書", "约珥书", "珥", "珥", "Joel"], ["AMO", "Amos", "阿摩司書", "阿摩司书", "摩", "摩", "Amos"], ["OBA", "Obadiah", "俄巴底亞書", "俄巴底亚书", "俄", "俄", "Obad"], ["JON", "Jonah", "約拿書", "约拿书", "拿", "拿", "Jonah"], ["MIC", "Micah", "彌迦書", "弥迦书", "彌", "弥", "Mic"], ["NAM", "Nahum", "那鴻書", "那鸿书", "鴻", "鸿", "Nah"], ["HAB", "Habakkuk", "哈巴谷書", "哈巴谷书", "哈", "哈", "Hab"], ["ZEP", "Zephaniah", "西番雅書", "西番雅书", "番", "番", "Zeph"], ["HAG", "Haggai", "哈該書", "哈该书", "該", "该", "Hag"], ["ZEC", "Zechariah", "撒迦利亞書", "撒迦利亚书", "亞", "亚", "Zech"], ["MAL", "Malachi", "瑪拉基書", "玛拉基书", "瑪", "玛", "Mal"], ["MAT", "Matthew", "馬太福音", "马太福音", "太", "太", "Matt"], ["MRK", "Mark", "馬可福音", "马可福音", "可", "可", "Mark"], ["LUK", "Luke", "路加福音", "路加福音", "路", "路", "Luke"], ["JHN", "John", "約翰福音", "约翰福音", "約", "约", "John"], ["ACT", "Acts", "使徒行傳", "使徒行传", "徒", "徒", "Acts"], ["ROM", "Romans", "羅馬書", "罗马书", "羅", "罗", "Rom"], ["1CO", "1 Corinthians", "哥林多前書", "哥林多前书", "林前", "林前", "1Cor"], ["2CO", "2 Corinthians", "哥林多後書", "哥林多后书", "林後", "林后", "2Cor"], ["GAL", "Galatians", "加拉太書", "加拉太书", "加", "加", "Gal"], ["EPH", "Ephesians", "以弗所書", "以弗所书", "弗", "弗", "Eph"], ["PHP", "Philippians", "腓立比書", "腓立比书", "腓", "腓", "Phil"], ["COL", "Colossians", "歌羅西書", "歌罗西书", "西", "西", "Col"], ["1TH", "1 Thessalonians", "帖撒羅尼迦前書", "帖撒罗尼迦前书", "帖前", "帖前", "1Thess"], ["2TH", "2 Thessalonians", "帖撒羅尼迦後書", "帖撒罗尼迦后书", "帖後", "帖后", "2Thess"], ["1TI", "1 Timothy", "提摩太前書", "提摩太前书", "提前", "提前", "1Tim"], ["2TI", "2 Timothy", "提摩太後書", "提摩太后书", "提後", "提后", "2Tim"], ["TIT", "Titus", "提多書", "提多书", "多", "多", "Titus"], ["PHM", "Philemon", "腓利門書", "腓利门书", "門", "门", "Phlm"], ["HEB", "Hebrews", "希伯來書", "希伯来书", "來", "来", "Heb"], ["JAS", "James", "雅各書", "雅各书", "雅", "雅", "Jas"], ["1PE", "1 Peter", "彼得前書", "彼得前书", "彼前", "彼前", "1Pet"], ["2PE", "2 Peter", "彼得後書", "彼得后书", "彼後", "彼后", "2Pet"], ["1JN", "1 John", "約翰一書", "约翰一书", "約一", "约一", "1John"], ["2JN", "2 John", "約翰二書", "约翰二书", "約二", "约二", "2John"], ["3JN", "3 John", "約翰三書", "约翰三书", "約三", "约三", "3John"], ["JUD", "Jude", "猶大書", "犹大书", "猶", "犹", "Jude"], ["REV", "Revelation", "啟示錄", "启示录", "啟", "启", "Rev"]];

  var bookAlias = {};
  BOOKS.forEach(function (b) {
    [b[0], b[1], b[2], b[3], b[4], b[5], b[6]].forEach(function (a) {
      var k = String(a).toLowerCase().replace(/[\s.]/g, '');
      if (k && !bookAlias[k]) bookAlias[k] = b[0];
    });
  });
  /* a few common extra aliases */
  [['psalm','PSA'],['psalms','PSA'],['songofsongs','SNG'],['canticles','SNG'],
   ['revelations','REV'],['詩篇','PSA'],['诗篇','PSA'],['約翰','JHN'],['约翰','JHN'],
   ['馬太','MAT'],['马太','MAT'],['馬可','MRK'],['马可','MRK'],['路加','LUK'],
   ['創世','GEN'],['创世','GEN'],['啟示','REV'],['启示','REV'],['哥林多前','1CO'],
   ['哥林多後','2CO'],['哥林多后','2CO'],['帖撒羅尼迦前','1TH'],['帖撒罗尼迦前','1TH'],
   ['帖撒羅尼迦後','2TH'],['帖撒罗尼迦后','2TH'],['提摩太前','1TI'],['提摩太後','2TI'],
   ['提摩太后','2TI'],['彼得前','1PE'],['彼得後','2PE'],['彼得后','2PE'],
   ['撒母耳上','1SA'],['撒母耳下','2SA'],['列王上','1KI'],['列王下','2KI'],
   ['歷代上','1CH'],['历代上','1CH'],['歷代下','2CH'],['历代下','2CH']
  ].forEach(function (p) { bookAlias[p[0]] = p[1]; });
  function resolveBook(name) {
    if (!name) return null;
    var k = String(name).trim().toLowerCase().replace(/[\s.]/g, '');
    return bookAlias[k] || null;
  }
  /* Parse "約3:16" / "約翰福音 3:16-18" / "John 3:16" / "1 John 2:3" /
     "詩23" / "約3章16節" -> {book, chapter, verse, endVerse} or null. */
  function parseRef(str) {
    if (!str) return null;
    var s = String(str).trim().replace(/：/g, ':').replace(/章/g, ':')
      .replace(/節|节/g, '').replace(/\s+/g, ' ');
    var m = s.match(/^(.+?)\s*(\d+)(?::(\d+))?(?:\s*[-~至]\s*(\d+))?$/);
    if (!m) return null;
    var code = resolveBook(m[1]);
    if (!code) return null;
    var ch = parseInt(m[2], 10), v = m[3] ? parseInt(m[3], 10) : 1;
    var ev = m[4] ? parseInt(m[4], 10) : v;
    if (ch < 1 || v < 1 || ev < v) return null;
    return { book: code, chapter: ch, verse: v, endVerse: ev };
  }
  /* Traditional->Simplified fold for common Bible vocabulary, so a
     Simplified query finds Traditional text and vice versa. */
  var FOLD = '愛爱國国聖圣經经書书詩诗啟启約约羅罗馬马門门來来時时這这們们個个為为與与無无萬万義义榮荣靈灵話话語语說说聽听見见觀观歡欢樂乐憂忧傷伤痛痛醫医藥药潔洁淨净汙污穢秽惡恶善善禱祷讚赞頌颂稱称謝谢獻献祭祭壇坛殿殿會会眾众選选揀拣棄弃離离歸归轉转變变復复甦苏醒醒睡睡夢梦異异象象徵征兆兆應应驗验預预言言論论議议謀谋計计設设劃划戰战爭争勝胜敗败敵敌軍军隊队將将帥帅領领導导師师傅傅傳传道道教教訓训誡诫律律法法典典章章節节條条規规範范禮礼儀仪慶庆節节獻献贖赎罪罪愆愆過过犯犯錯错謬谬誤误真真實实誠诚信信靠靠倚倚賴赖託托付付交交託托懷怀抱抱憐怜憫悯慈慈悲悲恩恩惠惠憐怜愛爱憫悯恤恤顧顾念念記记忘忘懷怀想想思思慮虑念念慮虑憂忧慮虑懼惧怕怕驚惊惶惶恐恐懼惧戰战兢兢顫颤抖抖搖摇動动震震撼撼搖摇擺摆穩稳固固堅坚定定剛刚強强壯壮膽胆量量勇勇敢敢懦懦弱弱軟软弱弱疲疲倦倦困困乏乏勞劳苦苦重重擔担軛轭負负擔担擔担當当承承載载扶扶持持幫帮幫帮助助援援救救拯拯救救搭搭救救解解救救釋释放放自自由由捆捆綁绑鎖锁鏈链監监牢牢獄狱囚囚犯犯釋释囚囚';
  var foldMap = {};
  for (var fi = 0; fi + 1 < FOLD.length; fi += 2) foldMap[FOLD[fi]] = FOLD[fi + 1];
  function foldText(s) {
    return String(s || '').toLowerCase().split('').map(function (c) {
      return foldMap[c] || c;
    }).join('').replace(/[\s，。、；：！？「」『』（）·—\-.,;:!?'"()]/g, '');
  }
  function verseMatches(text, query) {
    if (!text || !query) return false;
    return foldText(text).indexOf(foldText(query)) >= 0;
  }

  /* Parse a user-supplied custom translation file.
     Auto-detects JSON / CSV / USFM / simple text lines.
     Returns {format, verses:{CODE:{ch:{v:text}}}, report:{ok,duplicates,
     unrecognized, examples:[...]}} */
  function parseCustomTranslation(raw) {
    var text = String(raw || '').replace(/^\ufeff/, '');
    var verses = {}, report = { ok: 0, duplicates: 0, unrecognized: 0, examples: [] };
    function put(code, ch, v, txt) {
      txt = String(txt || '').trim();
      if (!code || !(ch >= 1) || !(v >= 1) || !txt) return false;
      verses[code] = verses[code] || {};
      verses[code][ch] = verses[code][ch] || {};
      if (verses[code][ch][v]) report.duplicates++;
      verses[code][ch][v] = txt;
      report.ok++;
      return true;
    }
    function bad(line) {
      report.unrecognized++;
      if (report.examples.length < 5 && line.trim()) {
        report.examples.push(line.trim().slice(0, 80));
      }
    }
    var trimmed = text.trim();
    /* JSON: array of {book,chapter,verse,text} or nested {GEN:{1:{1:"..."}}}
       or {GEN:[[v1,v2],[...]]} */
    if (trimmed[0] === '{' || trimmed[0] === '[') {
      try {
        var data = JSON.parse(trimmed);
        if (Array.isArray(data)) {
          data.forEach(function (r) {
            if (!r || typeof r !== 'object') { bad(JSON.stringify(r)); return; }
            var code = resolveBook(r.book || r.code || r.bookCode);
            if (!put(code, +(r.chapter || r.ch), +(r.verse || r.v), r.text || r.content)) {
              bad(JSON.stringify(r).slice(0, 80));
            }
          });
        } else {
          Object.keys(data).forEach(function (bk) {
            var code = resolveBook(bk), val = data[bk];
            if (!code || !val) { bad(bk); return; }
            if (Array.isArray(val)) {
              val.forEach(function (chap, ci) {
                (chap || []).forEach(function (txt, vi) {
                  if (txt) put(code, ci + 1, vi + 1, txt);
                });
              });
            } else {
              Object.keys(val).forEach(function (ch) {
                var chap = val[ch];
                if (Array.isArray(chap)) {
                  chap.forEach(function (txt, vi) {
                    if (txt) put(code, +ch, vi + 1, txt);
                  });
                } else if (chap && typeof chap === 'object') {
                  Object.keys(chap).forEach(function (v) {
                    put(code, +ch, +v, chap[v]);
                  });
                }
              });
            }
          });
        }
        return { format: 'json', verses: verses, report: report };
      } catch (e) { /* fall through to text parsing */ }
    }
    var lines = text.replace(/\r\n?/g, '\n').split('\n');
    var isUsfm = /\\id\s+[A-Z0-9]{3}/.test(text) || /\\c\s+\d+/.test(text);
    if (isUsfm) {
      var curBook = null, curCh = 0, curV = 0, buf = '';
      function flush() {
        if (curBook && curCh && curV && buf.trim()) {
          put(curBook, curCh, curV, buf.replace(/\\[a-z]+\*?/g, ' ').replace(/\s+/g, ' '));
        }
        buf = '';
      }
      lines.forEach(function (line) {
        var m;
        if ((m = line.match(/\\id\s+([A-Za-z0-9]{3})/))) {
          flush(); curBook = resolveBook(m[1]); curCh = 0; curV = 0;
        } else if ((m = line.match(/\\c\s+(\d+)/))) {
          flush(); curCh = +m[1]; curV = 0;
        } else if ((m = line.match(/\\v\s+(\d+)\s*(.*)/))) {
          flush(); curV = +m[1]; buf = m[2] || '';
        } else if (curV) {
          buf += ' ' + line.replace(/\\[a-z]+\*?/g, ' ');
        }
      });
      flush();
      return { format: 'usfm', verses: verses, report: report };
    }
    /* CSV or simple text, line by line */
    var sawCsv = false;
    lines.forEach(function (line) {
      var l = line.trim();
      if (!l || l[0] === '#') return;
      if (/^book\s*,\s*chapter\s*,\s*verse\s*,\s*text$/i.test(l)) return;
      /* CSV: book,chapter,verse,text (text may contain commas / quotes) */
      var cm = l.match(/^"?([^",]+)"?\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*"?([\s\S]*?)"?$/);
      if (cm && resolveBook(cm[1])) {
        sawCsv = true;
        if (!put(resolveBook(cm[1]), +cm[2], +cm[3], cm[4].replace(/""/g, '"'))) bad(l);
        return;
      }
      /* Text: 創世記 1:1 經文 / GEN 1:1 text / 約翰福音3:16... */
      var tm = l.match(/^(.+?)\s*(\d+)\s*[:：]\s*(\d+)\s*[\s.、]?\s*([\s\S]+)$/);
      if (tm && resolveBook(tm[1])) {
        if (!put(resolveBook(tm[1]), +tm[2], +tm[3], tm[4])) bad(l);
        return;
      }
      bad(l);
    });
    return { format: sawCsv ? 'csv' : 'txt', verses: verses, report: report };
  }
  /* Materialize parsed verses into {CODE: [[verse,...],...]} sized to the
     standard counts (or larger), missing verses as empty strings. */
  function materializeCustom(verses, standardCounts) {
    var out = {};
    BOOKS.forEach(function (b) {
      var code = b[0], std = (standardCounts && standardCounts[code]) || [];
      var mine = verses[code] || {};
      var maxCh = std.length;
      Object.keys(mine).forEach(function (ch) { maxCh = Math.max(maxCh, +ch); });
      if (!maxCh) return;
      var chapters = [];
      for (var ch = 1; ch <= maxCh; ch++) {
        var stdV = std[ch - 1] || 0, maxV = stdV;
        Object.keys(mine[ch] || {}).forEach(function (v) {
          maxV = Math.max(maxV, +v);
        });
        var arr = [];
        for (var v = 1; v <= maxV; v++) {
          arr.push((mine[ch] && mine[ch][v]) || '');
        }
        chapters.push(arr);
      }
      out[code] = chapters;
    });
    return out;
  }
  function customCounts(booksData) {
    var counts = {};
    Object.keys(booksData || {}).forEach(function (code) {
      counts[code] = booksData[code].map(function (ch) { return ch.length; });
    });
    return counts;
  }

  return { uid: uid, chunkLines: chunkLines, chunkVerses: chunkVerses, verseRef: verseRef,
           pairingCodeFromBytes: pairingCodeFromBytes,
           normalizePairingCode: normalizePairingCode,
           isValidPairingCode: isValidPairingCode,
           clampSlideIndex: clampSlideIndex, isRemoteCommand: isRemoteCommand,
           BOOKS: BOOKS, resolveBook: resolveBook, parseRef: parseRef,
           foldText: foldText, verseMatches: verseMatches,
           parseCustomTranslation: parseCustomTranslation,
           materializeCustom: materializeCustom, customCounts: customCounts,
           buildSlides: buildSlides, defaultSettings: defaultSettings,
           itemTitle: itemTitle,
           itemSlideCount: function (item, settings) { return buildSlides([item], settings).length; }, safeFilename: safeFilename,
           crc32: crc32, zipStore: zipStore };
});
