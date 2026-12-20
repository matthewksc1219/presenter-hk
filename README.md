# Presenter HK

**免費、任何人可用、冇廣告、MIT 開源。** 線上版：https://matthewksc1219.github.io/presenter-hk/

## 繁體中文

一套畀 iPad 教會投影用嘅 Web App / PWA，介面同流程受一套已停產嘅
iPad 投影 App 啟發並原創重寫，唔隸屬、亦未獲原開發商認可；冇使用
原版程式碼、標誌或圖像資產。

- **播放清單**：排序檔案、黑屏／播放清單切換、投影片 filmstrip、全屏投影
- **全部檔案**：新增文字檔、匯入 .txt 歌詞／相片／PowerPoint（.pptx）、
  空白／黑屏、搜尋、A–Z 索引、編輯刪除
- **聖經**：書卷／起始節／結束節／譯本，和合本（繁體／简体，1919）
  同 ASV、KJV、WEB 共五譯本全文（66 卷，公版文本，來源見 `docs/sources.md`）
- **設定**：字體、大小、顏色、對齊、每頁行數、顯示標題、每頁節數、
  背景（純色／漸變／相片）、文字陰影，即時預覽
- **更多**：使用簡介（逐步教學）、AirPlay／HDMI 說明、匯出投影片圖片、備份匯出／匯入、語言
- **補足聖經（v1.3.0）**：新增文理和合本、文理委辦譯本、施約瑟淺文理譯本（連同和合本繁／簡、ASV／KJV／WEB 共 8 個內置譯本）；快速跳轉（打「約3:16」）、關鍵字搜尋（繁簡互通、可搜全部譯本）、收藏／最近用過、平行對照（雙語投影片加入播放清單）、複製／分享；手動加入自訂譯本（txt／csv／json／usfm 自動辨認、範本下載、匯入檢查報告、改名／刪除／匯出，只存裝置、備份包括在內）
- **分開畫面（v1.2.0）**：延伸屏幕雙視窗（Stage Manager iPad：電視出投影片、iPad 做控制，睇目前＋下一頁）同手機遙控（掃 QR 配對，手機轉頁／黑屏／跳頁）。遙控需要互聯網：配對信令經免費 PeerJS 雲端 broker，內容經加密點對點 WebRTC 傳送；核心投影離線照用
- 介面繁體中文／简体中文／English 即時切換並記住選擇；資料只存裝置
  （IndexedDB），核心功能離線可用，冇廣告、冇追蹤；只有手機遙控配對需要互聯網
- iTunes 同步同「匯出到相簿」以現代等價方式處理：經「檔案」App／
  AirDrop／iCloud Drive 傳備份檔；匯出每頁 PNG 後存入相簿

未驗事項：真 iPad AirPlay／HDMI／投影機、Stage Manager 延伸屏幕、真 iPhone＋iPad 遙控配對（教會 Wi-Fi）、相簿匯入、加入主畫面離線、
大 .pptx 檔版面。Web App 唔可以更改投影機解像度。

## 简体中文

**免费、任何人可用、无广告、MIT 开源。**

一套为 iPad 教会投影而设的 Web App / PWA，界面与流程受一套已停产的
iPad 投影 App 启发并原创重写，不隶属、亦未获原开发商认可；没有使用
原版代码、标志或图像资产。

- **播放清单**：排序文件、黑屏／播放清单切换、投影片 filmstrip、全屏投影
- **全部文件**：新增文本文件、导入 .txt 歌词／照片／PowerPoint（.pptx）、
  空白／黑屏、搜索、A–Z 索引、编辑删除
- **圣经**：书卷／起始节／结束节／译本，和合本（繁体／简体，1919）
  与 ASV、KJV、WEB 共五译本全文（66 卷，公版文本，来源见 `docs/sources.md`）
- **补足圣经（v1.3.0）**：新增文理和合本、文理委办译本、施约瑟浅文理译本（连同和合本繁／简、ASV／KJV／WEB 共 8 个内置译本）；快速跳转（打「约3:16」）、关键词搜索（繁简互通、可搜全部译本）、收藏／最近用过、平行对照（双语幻灯片加入播放列表）、复制／分享；手动加入自定义译本（txt／csv／json／usfm 自动辨认、范本下载、导入检查报告、改名／删除／导出，只存设备、备份包括在内）
- **分开画面（v1.2.0）**：延伸屏幕双窗口（Stage Manager iPad：电视出幻灯片、iPad 做控制，看当前＋下一页）与手机遥控（扫 QR 配对，手机翻页／黑屏／跳页）。遥控需要互联网：配对信令经免费 PeerJS 云端 broker，内容经加密点对点 WebRTC 传送；核心投影离线照用
- **设置**：字体、大小、颜色、对齐、每页行数、显示标题、每页节数、
  背景（纯色／渐变／照片）、文字阴影，实时预览
- 界面繁體中文／简体中文／English 即时切换并记住选择；数据只存设备
  （IndexedDB），核心功能可离线使用，无广告、无追踪；只有手机遥控配对需要互联网

未验证事项：真 iPad AirPlay／HDMI／投影机、相簿导入、加入主画面离线、
大 .pptx 文件版面。Web App 不能更改投影机分辨率。

## English

**Free for everyone, no ads, MIT open source.**

An iPad church-projection Web App / PWA. Its interface and workflow were
inspired by a discontinued iPad presentation app and rewritten from
scratch; it is not affiliated with or endorsed by the original developer,
and uses none of the original code, logo or image assets.

- **Playlist** — ordered files, Black/Playlist toggle, slide filmstrip,
  full-screen presentation
- **All Files** — new text files, import .txt lyrics / photos /
  PowerPoint (.pptx), blank/black slides, search, A–Z index, edit/delete
- **Bible** — Book / Start Verse / End Verse / Translation, full Chinese Union Version (1919, traditional/simplified), ASV, KJV
  and WEB text (66 books, public domain; see `docs/sources.md`)
- **Bible study (v1.3.0)** — three more built-in translations （文理和合本， 文理委辦譯本， 施約瑟淺文理譯本； 8 total with CUV Traditional/Simplified and ASV/KJV/WEB); quick jump (“John 3:16”), keyword search (Traditional/Simplified cross-search, all translations), favourites/recent, parallel comparison with bilingual slides, copy/share; add your own custom translation (txt/csv/json/usfm auto-detected, templates, import report, rename/delete/export, on-device only, included in backup)
- **Separate screens (v1.2.0)** — extended-display dual window (Stage Manager iPad: slides on TV, controller on iPad with current + next preview) and phone remote (scan QR to pair; turn pages / black out / jump from your phone). Remote needs internet: pairing signalling via the free PeerJS cloud broker, content over encrypted peer-to-peer WebRTC; core presentation works offline
- **Settings** — font, size, colour, alignment, lines per slide,
  show title, verses per slide, background (color / fade / photos),
  text shadow, live preview
- Interface in 繁體中文 / 简体中文 / English with instant switching,
  remembered on device; data stays on the device (IndexedDB), works
  offline, no ads, no tracking, no external requests

Not yet verified: real iPad AirPlay / HDMI / projector, photo-library
import, Add-to-Home-Screen offline use, large .pptx layout. A web app
cannot change projector resolution.

## Run / Tests

Serve this folder over http(s); add to the iPad Home Screen for
full-screen offline use.

`node tests/run-tests.js`

## Licence

MIT — see `LICENSE`. Bible texts are public domain (see
`docs/sources.md`).
