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

  return { uid: uid, chunkLines: chunkLines, chunkVerses: chunkVerses, verseRef: verseRef,
           pairingCodeFromBytes: pairingCodeFromBytes,
           normalizePairingCode: normalizePairingCode,
           isValidPairingCode: isValidPairingCode,
           clampSlideIndex: clampSlideIndex, isRemoteCommand: isRemoteCommand,
           buildSlides: buildSlides, defaultSettings: defaultSettings,
           itemTitle: itemTitle,
           itemSlideCount: function (item, settings) { return buildSlides([item], settings).length; }, safeFilename: safeFilename,
           crc32: crc32, zipStore: zipStore };
});
