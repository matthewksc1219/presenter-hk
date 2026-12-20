# Sources and licences

## Original app reference
Layout, labels, defaults and workflow follow the original Limelight App
(Ocean Reef Studios, last version 3.2.4, 2017-11-06) as shown in
screenshots provided by the device owner, plus its archived App Store
description (features list). No original code, logo, icons, images or
brand assets are used. The "More" page is a neutral about page and does
not use the original publisher's name or website. Published under the neutral name Presenter HK;
not affiliated with or endorsed by the original developer.

## Bible texts (full text, 66 books each)
All three translations are public domain, courtesy of eBible.org,
downloaded 2026-12-20 as USFM and converted to per-book JS data files
under `bible/` (footnotes/cross-references/Strong's tags removed;
wording unchanged):

| Translation | eBible ID | Source file | Verses with text | SHA-256 of source zip |
|---|---|---|---|---|
| ASV — American Standard Version (1901) | eng-asv | eng-asv_usfm.zip | 31,086 | 61922caa2ecb1c052314dfcc2ec57e49fe95dc9e5564e92c17d4ac2ac2a10f63 |
| KJV — King James Version | eng-kjv | eng-kjv_usfm.zip | 31,102 | 2d88d0a00a0af0862457416c15656f617cfa64fe4c52b68cd8c4127302385508 |
| WEB — World English Bible | engwebp | engwebp_usfm.zip | 31,098 | 2cabec7795a29f5fe3d38ddef2907beeae48ea9ccc23ba87fc1cb08596116bec |

Source URLs: https://ebible.org/Scriptures/<id>_usfm.zip
Details/licence pages: https://ebible.org/details.php?id=eng-asv ,
https://ebible.org/details.php?id=engwebp (KJV: eng-kjv).
Note: KJV printing rights in the United Kingdom are held under Crown
letters patent; the text is public domain elsewhere. "World English
Bible" is a trademark of eBible.org, used here only to identify the
translation; the text itself is public domain and unmodified in wording.

Verse counts match the known totals for these translations, confirming
complete text (not excerpts). A few verse numbers have no text in ASV
(e.g. Matthew 17:21), as in the printed ASV; the app marks those.

## Demo content
"Amazing Grace" (John Newton, 1779, public domain) and Psalm 23 in the
WEB public-domain text. No user/private lyrics are included.

## Chinese Bible texts (full text, 66 books each)
和合本 (Chinese Union Version, first published 1919) in traditional and
simplified characters, public domain. Source: CrossWire SWORD modules
ChiUn （和合本（繁體字）) and ChiUns （和合本（简体字）), module version 3.1
(2023-10-28), downloaded 2026-12-20. The module configuration states
`DistributionLicense=Public Domain` and `Copyright=Public Domain`
(text source: FHL, http://bible.fhl.net). Converted to per-book JS data
files under `bible/CUVT/` and `bible/CUVS/` (Strong's/morphology markup,
footnotes and headings removed; spaces inserted between Chinese words by
the markup normalised; wording unchanged). This is the 1919 Union Version
text （神 edition) as distributed in those modules — not the Revised
Chinese Union Version （和合本修訂版）, Chinese New Version （新譯本） or
Modern Chinese Version （現代中文譯本）.

| Translation | CrossWire module | Source file | Verses with text | SHA-256 of source zip |
|---|---|---|---|---|
| 和合本（繁體） | ChiUn 3.1 | ChiUn.zip | 31,103 | f03e7e5f031521c18fe6dad268d8f5ce0570b4584959c72e3a5f100bfcd38676 |
| 和合本（简体） | ChiUns 3.1 | ChiUns.zip | 31,103 | 37fcef08bd3b5f42f5d7b8e0a9326075f9f41e6aa39906711b092f105ae4857e |

Source URLs:
https://ftp.crosswire.org/ftpmirror/pub/sword/packages/rawzip/ChiUn.zip
https://ftp.crosswire.org/ftpmirror/pub/sword/packages/rawzip/ChiUns.zip
Module configuration (licence statement):
https://ftp.crosswire.org/ftpmirror/pub/sword/raw/mods.d/chiun.conf

Note: eBible.org's cmn-cu89t / cmn-cu89s （新標點和合本， the 1988
new-punctuation edition) was deliberately not used, because that edition's
rights basis is less clear; the CrossWire modules above state the 1919
text and public-domain distribution explicitly. Verse totals (31,103 =
OT 23,145 + NT 7,958, 1,189 chapters) match the complete Union Version.

## Bundled libraries (v1.2.0 phone remote)
- PeerJS 1.5.5 (`vendor/peerjs.min.js`, MIT, licence in
  `vendor/peerjs-LICENSE.txt`): WebRTC data channel for phone remote.
  Default signalling uses the free PeerJS cloud broker
  (0.peerjs.com) for signalling only; slide content travels over the
  encrypted peer-to-peer channel, relayed encrypted via PeerJS TURN
  only if a direct path is blocked. Self-hosted PeerServer is supported
  via `?peerhost=&peerport=&peerpath=&peersecure=` URL parameters.
- QR Code Generator for JavaScript by Kazuhiko Arase
  (`vendor/qrcode.js`, MIT, copyright header retained in file):
  pairing QR codes are generated on-device; no external QR service.

## Additional Chinese translations (v1.3.0)
Three further public-domain Chinese translations, full text, 66 books
each, fetched chapter by chapter on 2026-12-20 from the Faith, Hope,
Love (FHL / CBOL, bible.fhl.net) JSON API, headings and markup
stripped, wording unchanged. CBOL states its data is under the GNU
Free Documentation License 1.1 or later; the underlying texts are
public domain by age:

| Translation | FHL version code | First published | Verses with text |
|---|---|---|---|
| 文理和合本 (Wenli Union Version) | cuwv | 1919 | 31,100 |
| 文理委辦譯本 (Delegates' Version) | wdv | 1854 | 31,100 |
| 施約瑟淺文理譯本 (Schereschewsky Easy Wenli) | ssewb | 1902 | 31,037 |

Verse numbering follows the source; a few chapters differ from the
Union Version count (e.g. John 7:53 in the Wenli texts) and are kept
as numbered in the source. Empty slots are verses absent in that
translation's numbering and are marked honestly in the app.

Rights checks for candidates not included: 呂振中譯本 (1952-1970,
rights unclear / still administered) was deliberately excluded.
Modern translations （新譯本， 現代中文譯本， 和合本修訂版， 思高本） are
copyrighted and are not bundled; churches with a licence can add
their text via the custom-translation import, which stores it only
on the user's device.
