/* Presenter — simplified replica of the original Limelight iPad workflow.
   Tabs: Playlist / All Files / Bible / Settings / More (per original screenshots).
   Internal build. No ads, no tracking, no external requests. Data on device only. */
(function () {
'use strict';
var Core = window.PresenterCore;
var VERSION = '1.3.0';

var STR = {
en:{playlist:'Playlist',allFiles:'All Files',bible:'Bible',settings:'Settings',more:'More',
 edit:'Edit',done:'Done',search:'Search',black:'Black',cancel:'Cancel',save:'Save',delete:'Delete',
 rename:'Rename',duplicate:'Duplicate',addToPlaylist:'Add to Playlist',addedToPlaylist:'Added to Playlist',
 newTextFile:'New Text File',importTxt:'Import .txt File',importDrive:'Import .txt from Google Drive / Files',openPicker:'Open File Picker',driveHint:'In the file picker, tap Browse, then choose Google Drive on the left (install the Google Drive app and sign in first). iCloud Drive and OneDrive work the same way. You can select multiple .txt files.',importPhoto:'Import Photo',
 importPptx:'Import PowerPoint (.pptx)',blankSlide:'Blank Slide',blackSlide:'Black Slide',
 title:'Title',exportTxt:'Export .txt',share:'Share / Export',noFiles:'No Files',
 noFilesHint:'Tap + to create a text file or import .txt lyrics, photos or PowerPoint.',
 emptyPlaylist:'Playlist is empty',emptyPlaylistHint:'Add files from All Files (tap the i button), or add a Bible verse from the Bible tab.',
 present:'Present',exit:'Exit',deleteFileQ:'Delete this file?',removeFromPlaylist:'Remove from Playlist',
 book:'Book:',startVerse:'Start Verse:',endVerse:'End Verse:',translation:'Translation:',
 text:'Text:',textAlign:'Text Align:',linesSlide:'Lines/Slide:',showTitle:'Show Title:',
 versesSlide:'Verses/Slide:',background:'Background:',textShadow:'Text Shadow:',
 left:'Left',center:'Center',right:'Right',all:'All',never:'Never',firstSlide:'First Slide',
 always:'Always',color:'Color',fade:'Fade',photos:'Photos',choosePhoto:'Choose Photo',
 bgColor:'Background Color:',fadeTo:'Fade To:',outputRatio:'Output Ratio:',safeMargin:'Safe Margin:',
 followScreen:'Screen',language:'Language',exportImages:'Export Playlist Slides as Images',
 exportBackup:'Export Backup File',importBackup:'Import Backup File',help:'AirPlay / HDMI Help',
 imported:'Imported',saved:'Saved',fileError:'Could not read that file.',
 pptOld:'Old .ppt files are not supported. Please save as .pptx first.',
 pptxWarn:'PowerPoint imported: text and pictures extracted slide by slide. Animations, SmartArt, charts and exact layout cannot be reproduced.',
 version:'Version',loading:'Loading…',verseMissing:'(verse not in this translation)',
 moreNote:'Simplified replica of the classic iPad presentation workflow: song lyrics (.txt), Bible verses (和合本繁體／简体、ASV / KJV / WEB), blank/black slides, colour/fade/photo backgrounds, photos and PowerPoint, presented full-screen over AirPlay or HDMI.\n\nBible texts are public domain (English courtesy of eBible.org; Chinese Union Version via CrossWire). No ads, no tracking; everything is stored only on this device. Use Export Backup and the Files app / AirDrop / iCloud Drive to move files — the modern equivalent of iTunes file sync.',
 helpBody:'1. AirPlay: swipe down from the top-right for Control Centre, tap Screen Mirroring, choose your Apple TV, then return here. (Choosing the Apple TV is done in iOS — a web app cannot pick it for you.)\n2. HDMI: connect an HDMI adapter/cable to the TV or projector; the iPad mirrors automatically.\n3. In Playlist, tap a slide in the filmstrip, then tap the screen icon (top left) to present full-screen. Tap right/left, swipe, or use arrow keys. The Black button blacks out the output. While presenting, the screen is kept awake where the browser supports it. Page turns show only a tiny page number briefly; long-press anywhere, or double-tap the centre, to show the full controls (previous / black / next / exit) for 1.5 seconds — tap Exit there to leave presentation mode (or press Esc on a keyboard).\n\nLimits of a web app: mirroring shows the same picture on iPad and TV, so only in full-screen presentation does the TV show just the slide — the iPad cannot show separate controls while the TV shows only slides, unlike a native app. A web app also cannot change the projector resolution; if the picture does not fill the screen, adjust the TV/projector aspect setting, or change Output Ratio in Settings.',
 splitScreen:'Extended Display',phoneRemote:'Phone Remote',control:'Control',current:'Now Showing',nextUp:'Up Next',prevSlide:'Previous',nextSlide:'Next',openPresentWindow:'Open Presentation Window',backToPlaylist:'Back to Playlist',jumpTo:'Jump to',slideN:'Slide',remoteWaiting:'Waiting for phone to connect…',remoteConnected:'Phone remote connected',remoteDisconnected:'Remote disconnected',disconnectRemote:'Disconnect Remote',pairingCode:'Pairing Code',scanQr:'Scan with your phone camera to control this presentation. No account needed.',enterCode:'Enter pairing code',connect:'Connect',connecting:'Connecting…',connFailed:'Could not connect. Check the code and that both devices are online, then try again.',acceptRemote:'A phone wants to control this presentation. Allow it?',allow:'Allow',deny:'Deny',remoteExpired:'Pairing code expired. Generate a new one.',newCode:'New Code',remoteNote:'Remote needs internet on both devices. Pairing uses the free PeerJS cloud broker for signalling only; slide content travels over an encrypted peer-to-peer WebRTC connection (relayed encrypted via TURN only if a direct path is blocked). The remote can only turn pages / black out / jump — it cannot edit or export files. Code expires in 10 minutes if unused; disconnecting kills it immediately.',splitHelp:'Extended display (separate screens):\n1. Connect the TV/projector by HDMI, or AirPlay with extended display (Stage Manager iPads: M1 or later iPad Pro/Air).\n2. Tap Open Presentation Window below — a clean slide-only window opens.\n3. Drag that window onto the TV/projector display and make it full-screen there. This window stays on the iPad as the controller: current slide, next slide, page turns, blackout and jump-to-song.\n\nOlder iPads without Stage Manager cannot extend the display; use Phone Remote, or mirror + full-screen presentation instead.',remoteHelp:'Phone remote:\n1. Keep this iPad presenting full-screen (AirPlay mirroring or HDMI).\n2. Tap Phone Remote, then scan the QR code with your phone camera (or open this app on the phone and enter the pairing code).\n3. Allow the connection on this iPad. The phone can turn pages, black out, exit presentation and jump to any song/slide, and shows current + next slide.\n\nBoth devices need internet for pairing (signalling via PeerJS cloud; content is encrypted peer-to-peer). If the church Wi-Fi blocks device-to-device traffic, use mobile data on the phone, or fall back to tapping the iPad. No internet at all = use the iPad controls directly.',presentWindow:'Presentation Window',waitingSync:'Waiting for controller…',remoteTitle:'Phone Remote',hostGone:'Presentation ended or disconnected.',retry:'Retry',
 guide:'User Guide',guideSplit:'Separate Screens — Extended Display',guideRemote:'Separate Screens — Phone Remote',guideAirplay:'AirPlay / HDMI (Mirroring)',
 quickJump:"Quick jump",quickJumpHint:"e.g. John 3:16",go:"Go",refNotFound:"Reference not recognised. Try “John 3:16”.",searchVerses:"Search verses",searchHint:"Keyword (Traditional/Simplified both work)",searchScope:"Search in",thisTranslation:"This translation",allTranslations:"All translations",searching:"Searching…",noResults:"No verses found.",resultsShown:"results (first 100)",favorites:"Favourites",recent:"Recent",addFavorite:"★ Favourite this passage",removeFavorite:"Remove favourite",noFavorites:"No favourites yet. Choose a passage, then tap “Favourite this passage”.",noRecent:"Nothing yet. Passages you add to the playlist will appear here.",parallel:"Parallel",parallelWith:"Compare with",addBilingual:"+ Add bilingual slides to Playlist",copyShare:"Copy / Share",copied:"Copied.",customBible:"Custom translations",addCustom:"Add custom translation",customName:"Translation name (e.g. Church licensed version)",customCopyright:"Only add text you have the right to use (for example a translation your church is licensed for). The text stays on this device only — never uploaded or shared by the app.",chooseFile:"Choose file (.txt / .csv / .json / .usfm)",downloadTemplate:"Download template",templateTxt:"Text template (.txt)",templateCsv:"CSV template (.csv)",customHelp:"File formats (auto-detected):\n1. Text, one verse per line:\n創世記 1:1 經文文字\nGEN 1:1 verse text\n約翰福音 3:16 經文文字\n2. CSV: book,chapter,verse,text\n3. JSON: [{\"book\":\"GEN\",\"chapter\":1,\"verse\":1,\"text\":\"...\"}] or nested {\"GEN\":{\"1\":{\"1\":\"...\"}}}\n4. USFM: \\id GEN, \\c 1, \\v 1 text\n\nIncomplete translations are fine — missing verses are marked honestly, never filled in.",importReport:"Import report",reportOk:"verses imported",reportDup:"duplicates (later one kept)",reportBad:"lines not recognised",reportMissing:"books with missing verses",reportExamples:"Examples not recognised:",saveCustom:"Save translation",rename:"Rename",exportCustom:"Export file",deleteCustom:"Delete",customSaved:"Custom translation saved.",customDeleted:"Custom translation deleted.",noCustom:"No custom translations yet.",guideBible:"Bible study",guideCustom:"Add your own translation",guideBibleBody:"1. Quick jump: type “約3:16” or “John 3:16” and tap Go.\n2. Search verses: type a keyword; Traditional and Simplified both work. You can search this translation or all translations.\n3. Favourites / Recent: save passages you use often; recent passages you added are remembered.\n4. Parallel: see the same verses in two translations side by side, and add bilingual slides to the playlist.\n5. Copy / Share: copy the chosen passage as text to paste or share.\n\nAll of this works offline.",guideCustomBody:"If your church has a licensed translation, you can add it yourself:\n1. In the Bible tab tap “Custom translations”, then “Add custom translation”.\n2. Give it a name, read the copyright note, then choose your file. Formats: text (one verse per line, e.g. 創世記 1:1 經文）, CSV, JSON or USFM. Templates can be downloaded in the app.\n3. Check the import report: how many verses came in, duplicates, lines not recognised, and which books have missing verses. Incomplete is fine — missing verses are marked, never filled in.\n4. Your translation then appears in the Translation list. You can rename, export or delete it any time. It is stored only on this device and included in backup export.",
 exportImagesHint:'Saves each playlist slide as a PNG (zip). On iPad, unzip in Files, then save to Photos.'},
'zh-Hant':{playlist:'播放清單',allFiles:'全部檔案',bible:'聖經',settings:'設定',more:'更多',
 edit:'編輯',done:'完成',search:'搜尋',black:'黑屏',cancel:'取消',save:'儲存',delete:'刪除',
 rename:'改名',duplicate:'複製',addToPlaylist:'加入播放清單',addedToPlaylist:'已加入播放清單',
 newTextFile:'新增文字檔',importTxt:'匯入 .txt 檔案',importDrive:'從 Google Drive／檔案匯入 .txt',openPicker:'開啟檔案選擇器',driveHint:'喺檔案選擇器撳「瀏覽」，再喺左邊揀 Google Drive（要先裝 Google Drive App 並登入）。iCloud Drive 同 OneDrive 都係同一入口。可以一次過揀多個 .txt 檔案。',importPhoto:'匯入相片',
 importPptx:'匯入 PowerPoint (.pptx)',blankSlide:'空白頁',blackSlide:'黑屏頁',
 title:'標題',exportTxt:'匯出 .txt',share:'分享／匯出',noFiles:'未有檔案',
 noFilesHint:'撳 + 新增文字檔，或匯入 .txt 歌詞、相片、PowerPoint。',
 emptyPlaylist:'播放清單未有項目',emptyPlaylistHint:'喺「全部檔案」撳 i 加入檔案，或喺「聖經」分頁加入經文。',
 present:'播放',exit:'退出',deleteFileQ:'刪除呢個檔案？',removeFromPlaylist:'由 Playlist 移除',
 book:'書卷：',startVerse:'開始經文：',endVerse:'結束經文：',translation:'譯本：',
 text:'文字：',textAlign:'文字對齊：',linesSlide:'每頁行數：',showTitle:'顯示標題：',
 versesSlide:'每頁節數：',background:'背景：',textShadow:'文字陰影：',
 left:'左',center:'中',right:'右',all:'全部',never:'永不',firstSlide:'第一頁',
 always:'每頁',color:'純色',fade:'漸變',photos:'相片',choosePhoto:'揀相片',
 bgColor:'背景顏色：',fadeTo:'漸變至：',outputRatio:'輸出比例：',safeMargin:'安全邊距：',
 followScreen:'跟隨螢幕',language:'語言',exportImages:'匯出播放清單投影片圖片',
 exportBackup:'匯出備份檔',importBackup:'匯入備份檔',help:'AirPlay／HDMI 說明',
 imported:'已匯入',saved:'已儲存',fileError:'讀唔到呢個檔案。',
 pptOld:'唔支援舊 .ppt 檔案，請先另存為 .pptx。',
 pptxWarn:'PowerPoint 已匯入：逐頁抽取文字同圖片。動畫、SmartArt、圖表同準確版面無法還原。',
 version:'版本',loading:'載入中…',verseMissing:'（此譯本冇呢節）',
 moreNote:'經典 iPad 投影流程嘅簡化複刻：歌詞（.txt）、聖經經文（和合本繁體／简体、ASV／KJV／WEB）、空白／黑屏頁、純色／漸變／相片背景、相片同 PowerPoint，全屏經 AirPlay 或 HDMI 投影。\n\n聖經文本為公版（英文由 eBible.org 提供；中文和合本經 CrossWire 提供）。冇廣告、冇追蹤；全部資料只存喺呢部裝置。用匯出備份加「檔案」App／AirDrop／iCloud Drive 搬檔案，即現代版 iTunes 檔案同步。',
 helpBody:'1. AirPlay：由右上角向下滑開控制中心，撳「螢幕鏡像輸出」，揀你嘅 Apple TV，再返嚟呢度。（揀 Apple TV 要喺 iOS 做，WebApp 唔可以代你揀。）\n2. HDMI：用 HDMI 轉接器／線接電視或投影機，iPad 會自動鏡像。\n3. 喺播放清單撳下方投影片，再撳左上螢幕圖示全屏播放。撳右／左、滑動或方向鍵轉頁；黑屏掣可即時黑屏。播放期間會盡量保持螢幕長亮，唔會中途熄屏（視乎瀏覽器支援）。轉頁只會極短暫顯示細小頁數，唔會彈完整控制列；長按畫面任何位置，或者雙撳畫面中央，先會顯示完整控制（上一頁／黑屏／下一頁／退出）1.5 秒——撳「退出」離開播放模式（有鍵盤亦可撳 Esc）。\n\nWebApp 界線：鏡像模式 iPad 同電視顯示同一畫面，所以要全屏播放，電視先至只見投影片；唔可以好似原生 App 咁 iPad 顯示控制、電視只出投影片。WebApp 亦唔可以改投影機解像度；如畫面唔填滿，請調校電視／投影機比例，或喺設定改輸出比例。',
 splitScreen:'延伸屏幕',phoneRemote:'手機遙控',control:'控制',current:'目前投影片',nextUp:'下一頁',prevSlide:'上一頁',nextSlide:'下一頁',openPresentWindow:'開啟投影片視窗',backToPlaylist:'返回播放清單',jumpTo:'跳去',slideN:'第',remoteWaiting:'等候手機連接…',remoteConnected:'手機遙控已連接',remoteDisconnected:'遙控已斷開',disconnectRemote:'斷開遙控',pairingCode:'配對碼',scanQr:'用手機相機掃描即可遙控呢次投影，唔使註冊帳戶。',enterCode:'輸入配對碼',connect:'連接',connecting:'連接中…',connFailed:'連接唔到。請檢查配對碼，並確認兩部裝置都上到網，再試一次。',acceptRemote:'有一部手機想遙控呢次投影，允許嗎？',allow:'允許',deny:'拒絕',remoteExpired:'配對碼已過期，請產生新碼。',newCode:'新配對碼',remoteNote:'遙控需要兩部裝置都上到互聯網。配對只經免費 PeerJS 雲端 broker 做信令；投影片內容經加密點對點 WebRTC 通道傳送（直連唔通時先經 TURN 中繼，仍然加密）。遙控只可以轉頁／黑屏／跳頁，唔可以改檔案或匯出。配對碼未用 10 分鐘後過期；斷開即時失效。',splitHelp:'延伸屏幕（分開畫面）：\n1. 用 HDMI 接電視／投影機，或者用支援延伸屏幕嘅 AirPlay（Stage Manager iPad：M1 或之後嘅 iPad Pro／Air）。\n2. 撳下面「開啟投影片視窗」，會開一個只有投影片嘅乾淨視窗。\n3. 將該視窗拖去電視／投影機屏幕並全屏；呢個視窗留喺 iPad 做控制：目前投影片、下一頁、轉頁、黑屏、跳去指定歌曲。\n\n冇 Stage Manager 嘅舊 iPad 唔可以延伸屏幕，請改用手機遙控，或者鏡像加全屏播放。',remoteHelp:'手機遙控：\n1. iPad 照常全屏播放（AirPlay 鏡像或 HDMI）。\n2. 撳「手機遙控」，用手機相機掃 QR code（或者喺手機開呢個程式輸入配對碼）。\n3. 喺 iPad 允許連接。手機可以轉頁、黑屏、退出播放、跳去任何歌曲／頁，並睇到目前同下一頁。\n\n兩部裝置配對時需要互聯網（信令經 PeerJS 雲端；內容加密點對點傳送）。如教會 Wi-Fi 封鎖裝置之間通訊，手機改用流動數據，或者直接撳 iPad 控制。完全冇互聯網就用 iPad 本身控制。',presentWindow:'投影片視窗',waitingSync:'等候控制視窗…',remoteTitle:'手機遙控',hostGone:'投影已結束或已斷開。',retry:'重試',
 guide:'使用簡介',guideSplit:'分開畫面 — 延伸屏幕',guideRemote:'分開畫面 — 手機遙控',guideAirplay:'AirPlay／HDMI（鏡像）',
 quickJump:"快速跳轉",quickJumpHint:"例如：約3:16",go:"前往",refNotFound:"認唔到呢個出處，試下「約3:16」。",searchVerses:"搜尋經文",searchHint:"關鍵字（繁簡都搜到）",searchScope:"搜尋範圍",thisTranslation:"呢個譯本",allTranslations:"全部譯本",searching:"搜尋中…",noResults:"搵唔到經文。",resultsShown:"個結果（首 100 個）",favorites:"收藏",recent:"最近用過",addFavorite:"★ 收藏呢段經文",removeFavorite:"移除收藏",noFavorites:"未有收藏。揀好經文後撳「收藏呢段經文」。",noRecent:"未有記錄。加入播放清單嘅經文會出現喺度。",parallel:"平行對照",parallelWith:"對照譯本",addBilingual:"+ 雙語投影片加入播放清單",copyShare:"複製／分享",copied:"已複製。",customBible:"自訂譯本",addCustom:"加入自訂譯本",customName:"譯本名稱（例如教會已獲授權譯本）",customCopyright:"只可加入你有權使用嘅經文（例如教會已獲授權嘅譯本）。經文只存喺呢部裝置，程式唔會上傳或分享。",chooseFile:"揀檔案（.txt／.csv／.json／.usfm）",downloadTemplate:"下載範本",templateTxt:"文字範本（.txt）",templateCsv:"CSV 範本（.csv）",customHelp:"檔案格式（自動辨認）：\n1. 文字，逐行一節：\n創世記 1:1 經文文字\nGEN 1:1 verse text\n約翰福音 3:16 經文文字\n2. CSV：書卷,章,節,經文\n3. JSON：[{\"book\":\"GEN\",\"chapter\":1,\"verse\":1,\"text\":\"...\"}] 或巢狀 {\"GEN\":{\"1\":{\"1\":\"...\"}}}\n4. USFM：\\id GEN、\\c 1、\\v 1 經文\n\n唔完整都得——缺節會誠實標示，唔會填假經文。",importReport:"匯入檢查報告",reportOk:"節成功匯入",reportDup:"節重複（保留後者）",reportBad:"行無法辨認",reportMissing:"卷有缺節",reportExamples:"無法辨認例子：",saveCustom:"儲存譯本",rename:"改名",exportCustom:"匯出檔案",deleteCustom:"刪除",customSaved:"自訂譯本已儲存。",customDeleted:"自訂譯本已刪除。",noCustom:"未有自訂譯本。",guideBible:"查經功能",guideCustom:"手動加入自訂譯本",guideBibleBody:"1. 快速跳轉：打「約3:16」或「John 3:16」，撳前往。\n2. 搜尋經文：打關鍵字，繁體簡體都搜到；可搜呢個譯本或全部譯本。\n3. 收藏／最近用過：常用經文收藏起嚟；加入過播放清單嘅經文會自動記住。\n4. 平行對照：同一段經文兩個譯本並排睇，仲可一併加入播放清單出雙語投影片。\n5. 複製／分享：將揀好嘅經文複製成文字貼上或分享。\n\n以上全部離線可用。",guideCustomBody:"教會有已獲授權嘅譯本，可以自己加入：\n1. 聖經頁撳「自訂譯本」，再撳「加入自訂譯本」。\n2. 改個名、睇版權提示、揀檔案。格式：文字（逐行一節，例如「創世記 1:1 經文」）、CSV、JSON 或 USFM；程式內有範本下載。\n3. 睇匯入檢查報告：成功幾多節、重複、無法辨認行數、邊啲書卷有缺節。唔完整都得，缺節會標示，唔填假經文。\n4. 譯本會出現喺 Translation 下拉清單，可隨時改名、匯出、刪除。只存喺呢部裝置，備份匯出會包括在內。",
 exportImagesHint:'將播放清單每頁存成 PNG（zip）。喺 iPad 用「檔案」解壓，再存入相簿。'},
'zh-Hans':{playlist:'播放列表',allFiles:'全部文件',bible:'圣经',settings:'设置',more:'更多',
 edit:'编辑',done:'完成',search:'搜索',black:'黑屏',cancel:'取消',save:'保存',delete:'删除',
 rename:'重命名',duplicate:'复制',addToPlaylist:'加入播放列表',addedToPlaylist:'已加入播放列表',
 newTextFile:'新建文本文件',importTxt:'导入 .txt 文件',importDrive:'从 Google Drive／文件导入 .txt',openPicker:'打开文件选择器',driveHint:'在文件选择器点「浏览」，再在左边选 Google Drive（要先装 Google Drive App 并登录）。iCloud Drive 和 OneDrive 也是同一入口。可以一次选多个 .txt 文件。',importPhoto:'导入照片',
 importPptx:'导入 PowerPoint (.pptx)',blankSlide:'空白页',blackSlide:'黑屏页',
 title:'标题',exportTxt:'导出 .txt',share:'分享／导出',noFiles:'暂无文件',
 noFilesHint:'点 + 新建文本文件，或导入 .txt 歌词、照片、PowerPoint。',
 emptyPlaylist:'播放列表暂无项目',emptyPlaylistHint:'在「全部文件」点 i 加入文件，或在「圣经」页加入经文。',
 present:'播放',exit:'退出',deleteFileQ:'删除这个文件？',removeFromPlaylist:'从 Playlist 移除',
 book:'书卷：',startVerse:'开始经文：',endVerse:'结束经文：',translation:'译本：',
 text:'文字：',textAlign:'文字对齐：',linesSlide:'每页行数：',showTitle:'显示标题：',
 versesSlide:'每页节数：',background:'背景：',textShadow:'文字阴影：',
 left:'左',center:'中',right:'右',all:'全部',never:'永不',firstSlide:'第一页',
 always:'每页',color:'纯色',fade:'渐变',photos:'照片',choosePhoto:'选择照片',
 bgColor:'背景颜色：',fadeTo:'渐变至：',outputRatio:'输出比例：',safeMargin:'安全边距：',
 followScreen:'跟随屏幕',language:'语言',exportImages:'导出播放列表幻灯片图片',
 exportBackup:'导出备份文件',importBackup:'导入备份文件',help:'AirPlay／HDMI 说明',
 imported:'已导入',saved:'已保存',fileError:'无法读取该文件。',
 pptOld:'不支持旧 .ppt 文件，请先另存为 .pptx。',
 pptxWarn:'PowerPoint 已导入：逐页提取文字和图片。动画、SmartArt、图表和准确版面无法还原。',
 version:'版本',loading:'载入中…',verseMissing:'（此译本无此节）',
 moreNote:'经典 iPad 投影流程的简化复刻：歌词（.txt）、圣经经文（和合本繁体／简体、ASV／KJV／WEB）、空白／黑屏页、纯色／渐变／照片背景、照片和 PowerPoint，全屏经 AirPlay 或 HDMI 投影。\n\n圣经文本为公版（英文由 eBible.org 提供；中文和合本经 CrossWire 提供）。无广告、无追踪；全部资料只存于此设备。用导出备份加「文件」App／AirDrop／iCloud Drive 搬移文件，即现代版 iTunes 文件同步。',
 helpBody:'1. AirPlay：从右上角向下滑开控制中心，点「屏幕镜像」，选择你的 Apple TV，再回到这里。（选择 Apple TV 要在 iOS 做，WebApp 不能代你选。）\n2. HDMI：用 HDMI 适配器／线连接电视或投影机，iPad 会自动镜像。\n3. 在播放列表点下方幻灯片，再点左上屏幕图标全屏播放。点右／左、滑动或方向键翻页；黑屏按钮可即时黑屏。播放期间会尽量保持屏幕常亮，不会中途熄屏（视乎浏览器支持）。翻页只会极短暂显示细小页数，不会弹完整控制栏；长按画面任何位置，或者双击画面中央，才会显示完整控制（上一页／黑屏／下一页／退出）1.5 秒——点「退出」离开播放模式（有键盘也可按 Esc）。\n\nWebApp 界线：镜像模式 iPad 与电视显示同一画面，所以要全屏播放，电视才只见幻灯片；不能像原生 App 那样 iPad 显示控制、电视只出幻灯片。WebApp 也不能更改投影机分辨率；如画面未填满，请调整电视／投影机比例，或在设置更改输出比例。',
 splitScreen:'延伸屏幕',phoneRemote:'手机遥控',control:'控制',current:'当前幻灯片',nextUp:'下一页',prevSlide:'上一页',nextSlide:'下一页',openPresentWindow:'打开幻灯片窗口',backToPlaylist:'返回播放列表',jumpTo:'跳到',slideN:'第',remoteWaiting:'等待手机连接…',remoteConnected:'手机遥控已连接',remoteDisconnected:'遥控已断开',disconnectRemote:'断开遥控',pairingCode:'配对码',scanQr:'用手机相机扫描即可遥控这次投影，无需注册账户。',enterCode:'输入配对码',connect:'连接',connecting:'连接中…',connFailed:'无法连接。请检查配对码，并确认两部设备都能上网，再试一次。',acceptRemote:'有一部手机想遥控这次投影，允许吗？',allow:'允许',deny:'拒绝',remoteExpired:'配对码已过期，请生成新码。',newCode:'新配对码',remoteNote:'遥控需要两部设备都能上互联网。配对只经免费 PeerJS 云端 broker 做信令；幻灯片内容经加密点对点 WebRTC 通道传送（直连不通时才经 TURN 中继，仍然加密）。遥控只可以翻页／黑屏／跳页，不可以改文件或导出。配对码未用 10 分钟后过期；断开即时失效。',splitHelp:'延伸屏幕（分开画面）：\n1. 用 HDMI 接电视／投影机，或者用支持延伸屏幕的 AirPlay（Stage Manager iPad：M1 或之后的 iPad Pro／Air）。\n2. 点下面「打开幻灯片窗口」，会开一个只有幻灯片的干净窗口。\n3. 将该窗口拖到电视／投影机屏幕并全屏；这个窗口留在 iPad 做控制：当前幻灯片、下一页、翻页、黑屏、跳到指定歌曲。\n\n没有 Stage Manager 的旧 iPad 不能延伸屏幕，请改用手机遥控，或者镜像加全屏播放。',remoteHelp:'手机遥控：\n1. iPad 照常全屏播放（AirPlay 镜像或 HDMI）。\n2. 点「手机遥控」，用手机相机扫 QR code（或者在手机打开这个程式输入配对码）。\n3. 在 iPad 允许连接。手机可以翻页、黑屏、退出播放、跳到任何歌曲／页，并看到当前和下一页。\n\n两部设备配对时需要互联网（信令经 PeerJS 云端；内容加密点对点传送）。如教会 Wi-Fi 封锁设备之间通讯，手机改用移动数据，或者直接点 iPad 控制。完全没有互联网就用 iPad 本身控制。',presentWindow:'幻灯片窗口',waitingSync:'等待控制窗口…',remoteTitle:'手机遥控',hostGone:'投影已结束或已断开。',retry:'重试',
 guide:'使用简介',guideSplit:'分开画面 — 延伸屏幕',guideRemote:'分开画面 — 手机遥控',guideAirplay:'AirPlay／HDMI（镜像）',
 quickJump:"快速跳转",quickJumpHint:"例如：约3:16",go:"前往",refNotFound:"认不到这个出处，试下「约3:16」。",searchVerses:"搜索经文",searchHint:"关键词（繁简都搜到）",searchScope:"搜索范围",thisTranslation:"这个译本",allTranslations:"全部译本",searching:"搜索中…",noResults:"找不到经文。",resultsShown:"个结果（首 100 个）",favorites:"收藏",recent:"最近用过",addFavorite:"★ 收藏这段经文",removeFavorite:"移除收藏",noFavorites:"未有收藏。选好经文后点「收藏这段经文」。",noRecent:"未有记录。加入播放列表的经文会出现在这里。",parallel:"平行对照",parallelWith:"对照译本",addBilingual:"+ 双语幻灯片加入播放列表",copyShare:"复制／分享",copied:"已复制。",customBible:"自定义译本",addCustom:"加入自定义译本",customName:"译本名称（例如教会已获授权译本）",customCopyright:"只可加入你有权使用的经文（例如教会已获授权的译本）。经文只存在这部设备，程式不会上传或分享。",chooseFile:"选文件（.txt／.csv／.json／.usfm）",downloadTemplate:"下载范本",templateTxt:"文字范本（.txt）",templateCsv:"CSV 范本（.csv）",customHelp:"文件格式（自动辨认）：\n1. 文字，逐行一节：\n创世记 1:1 经文文字\nGEN 1:1 verse text\n约翰福音 3:16 经文文字\n2. CSV：书卷,章,节,经文\n3. JSON：[{\"book\":\"GEN\",\"chapter\":1,\"verse\":1,\"text\":\"...\"}] 或巢状 {\"GEN\":{\"1\":{\"1\":\"...\"}}}\n4. USFM：\\id GEN、\\c 1、\\v 1 经文\n\n不完整也行——缺节会诚实标示，不会填假经文。",importReport:"导入检查报告",reportOk:"节成功导入",reportDup:"节重复（保留后者）",reportBad:"行无法辨认",reportMissing:"卷有缺节",reportExamples:"无法辨认例子：",saveCustom:"保存译本",rename:"改名",exportCustom:"导出文件",deleteCustom:"删除",customSaved:"自定义译本已保存。",customDeleted:"自定义译本已删除。",noCustom:"未有自定义译本。",guideBible:"查经功能",guideCustom:"手动加入自定义译本",guideBibleBody:"1. 快速跳转：打「约3:16」或「John 3:16」，点前往。\n2. 搜索经文：打关键词，繁体简体都搜到；可搜这个译本或全部译本。\n3. 收藏／最近用过：常用经文收藏起来；加入过播放列表的经文会自动记住。\n4. 平行对照：同一段经文两个译本并排看，还可一并加入播放列表出双语幻灯片。\n5. 复制／分享：将选好的经文复制成文字贴上或分享。\n\n以上全部离线可用。",guideCustomBody:"教会有已获授权的译本，可以自己加入：\n1. 圣经页点「自定义译本」，再点「加入自定义译本」。\n2. 改个名、看版权提示、选文件。格式：文字（逐行一节，例如「创世记 1:1 经文」）、CSV、JSON 或 USFM；程式内有范本下载。\n3. 看导入检查报告：成功多少节、重复、无法辨认行数、哪些书卷有缺节。不完整也行，缺节会标示，不填假经文。\n4. 译本会出现在 Translation 下拉列表，可随时改名、导出、删除。只存在这部设备，备份导出会包括在内。",
 exportImagesHint:'将播放列表每页存为 PNG（zip）。在 iPad 上用「文件」解压，再存入相簿。'}
};
var lang = new URLSearchParams(location.search).get('lang') ||
  localStorage.getItem('presenter-lang') || 'zh-Hant';
function t(k){ return (STR[lang] && STR[lang][k]) || STR.en[k] || k; }

/* ---------------- state ---------------- */
var state = { files: [], playlist: [], settings: Core.defaultSettings(),
  bible: { translation: (lang === 'zh-Hans' ? 'CUVS' : lang === 'zh-Hant' ? 'CUVT' : 'WEB'), book: 'GEN', startCh: 1, startV: 1, endCh: 1, endV: 1 } };
var view = { tab: 'playlist', fileId: null, editMode: false, search: '',
             selSlide: 0, blackout: false, showStrip: true };
var saveTimer = null;

function idb(op, arg) {
  return new Promise(function (resolve, reject) {
    var req = indexedDB.open('presenter-replica', 1);
    req.onupgradeneeded = function () { req.result.createObjectStore('kv'); };
    req.onerror = function () { reject(req.error); };
    req.onsuccess = function () {
      var db = req.result;
      var tx = db.transaction('kv', op === 'get' ? 'readonly' : 'readwrite');
      var r = op === 'get' ? tx.objectStore('kv').get('state2')
                           : tx.objectStore('kv').put(arg, 'state2');
      r.onsuccess = function () { resolve(r.result); db.close(); };
      r.onerror = function () { reject(r.error); };
    };
  });
}
function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(function () {
    idb('put', JSON.parse(JSON.stringify(state))).catch(function () {
      try { localStorage.setItem('presenter-state2', JSON.stringify(state)); } catch (e) {}
    });
  }, 250);
}
function load() {
  var timeout = new Promise(function (res) { setTimeout(res, 900); });
  return Promise.race([idb('get'), timeout]).then(function (s) {
    if (s && s.files) { state = s; state.settings = Object.assign(Core.defaultSettings(), s.settings); }
  }).catch(function () {
    try { var s = JSON.parse(localStorage.getItem('presenter-state2'));
      if (s && s.files) state = s; } catch (e) {}
  });
}
function fileById(id) { return state.files.filter(function (f) { return f.id === id; })[0]; }
function playlistFiles() {
  return state.playlist.map(function (e) { return fileById(e.fileId); }).filter(Boolean);
}
function playlistSlides() { return Core.buildSlides(playlistFiles(), state.settings); }
function firstLine(f) {
  if (f.type === 'text') return (f.body || '').split('\n').map(function (l) { return l.trim(); }).filter(Boolean)[0] || '';
  if (f.type === 'bible') return (f.verses && f.verses[0] && f.verses[0].text) || '';
  if (f.type === 'pptx') return (f.slides && f.slides[0] && f.slides[0].texts.join(' ')) || '';
  return '';
}

/* ---------------- DOM helpers ---------------- */
function h(tag, attrs, children) {
  var el = document.createElement(tag);
  if (attrs) Object.keys(attrs).forEach(function (k) {
    if (k === 'class') el.className = attrs[k];
    else if (k === 'text') el.textContent = attrs[k];
    else if (k === 'html') el.innerHTML = attrs[k];
    else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), attrs[k]);
    else if (k === 'style') el.style.cssText = attrs[k];
    else if (attrs[k] != null) el.setAttribute(k, attrs[k]);
  });
  (children || []).forEach(function (c) {
    if (c == null) return;
    el.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
  });
  return el;
}
function toast(msg) {
  var el = h('div', { 'class': 'toast', text: msg });
  document.body.appendChild(el);
  setTimeout(function () { el.remove(); }, 2800);
}
function navbar(title, left, center, right) {
  return h('div', { 'class': 'navbar' }, [h('div', { 'class': 'navbar-inner' }, [
    h('div', { 'class': 'side' }, left ? [left] : []),
    center || h('h1', { text: title }),
    h('div', { 'class': 'side right' }, right ? [right] : [])
  ])]);
}
function seg(options, current, fn, cls) {
  return h('div', { 'class': 'seg' + (cls ? ' ' + cls : '') }, options.map(function (o) {
    return h('button', { 'class': String(o[0]) === String(current) ? 'on' : '',
      onclick: function () { fn(o[0]); } }, [o[1]]);
  }));
}
function openSheet(content) {
  closeSheet();
  var backdrop = h('div', { 'class': 'sheet-backdrop',
    onclick: function (e) { if (e.target === backdrop) closeSheet(); } },
    [h('div', { 'class': 'sheet' }, [content])]);
  document.getElementById('sheet-root').appendChild(backdrop);
}
function closeSheet() { document.getElementById('sheet-root').innerHTML = ''; }
function actionSheet(title, actions) {
  var box = h('div', { 'class': 'group-box' });
  if (title) box.appendChild(h('div', { 'class': 'sheet-title', text: title }));
  actions.forEach(function (a) {
    box.appendChild(h('button', { 'class': a.danger ? 'danger' : '',
      onclick: function () { closeSheet(); a.fn(); } }, [a.label]));
  });
  openSheet(h('div', { 'class': 'action-sheet' }, [box,
    h('div', { 'class': 'group-box' }, [
      h('button', { 'class': 'cancel', onclick: closeSheet }, [t('cancel')])])]));
}
var fileCb = null;
function pickFile(accept, multiple, cb) {
  var input = document.getElementById('file-input');
  input.value = ''; input.accept = accept; input.multiple = !!multiple;
  fileCb = cb; input.click();
}
document.getElementById('file-input').addEventListener('change', function (e) {
  if (fileCb && e.target.files.length) fileCb(Array.prototype.slice.call(e.target.files));
  fileCb = null;
});
function download(blob, filename) {
  if (navigator.share && /iPad|iPhone/.test(navigator.userAgent) && blob.type !== 'application/json') {
    var file = new File([blob], filename, { type: blob.type });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      navigator.share({ files: [file] }).catch(function () {});
      return;
    }
  }
  var a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = filename;
  document.body.appendChild(a); a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
}
function readAsDataURL(file) {
  return new Promise(function (res, rej) {
    var r = new FileReader();
    r.onload = function () { res(r.result); };
    r.onerror = rej; r.readAsDataURL(file);
  });
}
function imageFileToDataURL(file, maxDim) {
  return readAsDataURL(file).then(function (url) {
    return new Promise(function (res) {
      var img = new Image();
      img.onload = function () {
        var scale = Math.min(1, (maxDim || 1920) / Math.max(img.width, img.height));
        if (scale >= 1 && file.size < 1500000) return res(url);
        var c = document.createElement('canvas');
        c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        res(c.toDataURL('image/jpeg', 0.85));
      };
      img.onerror = function () { res(url); };
      img.src = url;
    });
  });
}

/* ---------------- slide face ---------------- */
function slideFace(slide, settings) {
  var face = h('div', { 'class': 'slide-face' });
  if (slide.kind === 'black') { face.style.background = '#000'; return face; }
  if (slide.kind === 'image' && slide.image) {
    face.style.background = '#000';
    face.appendChild(h('img', { 'class': 'full', src: slide.image, alt: '' }));
  } else {
    if (settings.bgType === 'photos' && settings.bgImage) {
      face.appendChild(h('img', { 'class': 'bgimg', src: settings.bgImage, alt: '' }));
    } else if (settings.bgType === 'fade') {
      face.style.background = 'linear-gradient(180deg,' + settings.bgColor + ',' + settings.bgColor2 + ')';
    } else {
      face.style.background = settings.bgColor;
    }
    if (slide.image) {
      var img = h('img', { 'class': 'bgimg', src: slide.image, alt: '' });
      img.style.objectFit = 'contain';
      face.appendChild(img);
    }
  }
  if (slide.kind !== 'image' || slide.footer) {
    var lines = h('div', { 'class': 'lines' });
    lines.style.color = settings.textColor;
    lines.style.textAlign = settings.align;
    lines.style.fontFamily = settings.font + ',Helvetica,Arial,sans-serif';
    if (settings.shadow > 0) {
      var d = settings.shadow;
      lines.style.textShadow = d + 'px ' + d + 'px ' + (d * 1.5) + 'px ' + settings.shadowColor;
    }
    lines.textContent = (slide.lines || []).join('\n');
    face.appendChild(lines);
    if (slide.footer) {
      var f = h('div', { 'class': 'footer', text: slide.footer });
      f.style.color = settings.textColor;
      f.style.fontFamily = settings.font + ',Helvetica,Arial,sans-serif';
      face.appendChild(f);
    }
  }
  return face;
}
function fitSlideText(face, settings) {
  var lines = face.querySelector('.lines');
  if (!lines || !lines.textContent) return;
  /* original Size 40 on 1024x768 iPad: scale with stage height */
  var size = settings.size * (face.clientHeight / 768);
  if (face.clientHeight < 260) size = Math.max(11, face.clientHeight * 0.11);
  lines.style.fontSize = size + 'px';
  var guard = 0;
  while ((lines.scrollHeight > face.clientHeight * 0.88 ||
          lines.scrollWidth > face.clientWidth * 0.95) && size > 9 && guard++ < 80) {
    size *= 0.95;
    lines.style.fontSize = size + 'px';
  }
  var footer = face.querySelector('.footer');
  if (footer) footer.style.fontSize = Math.max(10, size * 0.45) + 'px';
}
function fitAllFaces(root) {
  requestAnimationFrame(function () {
    (root || document).querySelectorAll('.slide-face').forEach(function (face) {
      fitSlideText(face, state.settings);
    });
  });
}

/* ---------------- tab bar + render dispatch ---------------- */
var ICONS = {
  playlist: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
  files: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 8l2-3h14l2 3v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M3 8h18"/></svg>',
  bible: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="3" width="14" height="18" rx="1"/><path d="M12 7v8M9 10h6"/></svg>',
  settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/></svg>',
  more: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>',
  strip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="6" width="13" height="12"/><path d="M8 6v12M13 6v12"/></svg>',
  screen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="12"/><path d="M9 21h6"/></svg>',
  share: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 15V3M8 6l4-4 4 4"/><path d="M5 12v8h14v-8"/></svg>'
};
function tabbar() {
  var tabs = [['playlist', t('playlist'), ICONS.playlist], ['files', t('allFiles'), ICONS.files],
              ['bible', t('bible'), ICONS.bible], ['settings', t('settings'), ICONS.settings],
              ['more', t('more'), ICONS.more]];
  return h('div', { 'class': 'tabbar' }, tabs.map(function (tab) {
    return h('button', { 'class': view.tab === tab[0] ? 'on' : '',
      onclick: function () { view.tab = tab[0]; view.fileId = null; view.editMode = false; view.control = false; render(); } },
      [h('span', { html: tab[2] }), tab[1]]);
  }));
}
function render() {
  var app = document.getElementById('app');
  app.innerHTML = '';
  app.className = view.fileId ? 'files' : view.tab;
  document.documentElement.lang = lang;
  if (view.control) renderControl(app);
  else if (view.fileId && fileById(view.fileId)) renderFileView(app, fileById(view.fileId));
  else if (view.tab === 'playlist') renderPlaylist(app);
  else if (view.tab === 'files') renderFiles(app);
  else if (view.tab === 'bible') renderBible(app);
  else if (view.tab === 'settings') renderSettings(app);
  else renderMore(app);
  app.appendChild(tabbar());
  fitAllFaces(app);
  syncOut();
}

/* ---------------- Playlist ---------------- */
function renderPlaylist(app) {
  var slides = playlistSlides();
  if (view.selSlide >= slides.length) view.selSlide = Math.max(0, slides.length - 1);
  var leftSeg = h('div', { 'class': 'icon-seg' }, [
    h('button', { 'class': view.showStrip ? 'on' : '', html: ICONS.strip,
      onclick: function () { view.showStrip = !view.showStrip; render(); } }),
    h('button', { html: ICONS.screen,
      onclick: function () { if (slides.length) startPresent(view.selSlide); } })
  ]);
  var center = h('div', { 'class': 'nav-seg' }, [
    h('button', { 'class': view.blackout ? 'on' : '',
      onclick: function () { view.blackout = true; render(); } }, [t('black')]),
    h('button', { 'class': !view.blackout ? 'on' : '',
      onclick: function () { view.blackout = false; render(); } }, [t('playlist')])
  ]);
  app.appendChild(navbar('', leftSeg,
    h('div', { style: 'flex:1;display:flex;justify-content:center' }, [center]),
    h('button', { onclick: function () { view.editMode = !view.editMode; render(); } },
      [view.editMode ? t('done') : t('edit')])));
  app.appendChild(h('div', { 'class': 'split-toolbar' }, [
    h('button', { text: t('splitScreen'), onclick: function () {
      view.control = true; render(); } }),
    h('button', { text: t('phoneRemote'), onclick: openRemoteSheet })
  ]));
  var wrap = h('div', { 'class': 'playlist-wrap' });
  var list = h('div', { 'class': 'playlist-list' });
  if (!state.playlist.length) {
    list.appendChild(h('div', { 'class': 'empty' }, [
      h('span', { 'class': 'big', text: '☰' }), t('emptyPlaylist'),
      h('div', { text: t('emptyPlaylistHint') })]));
  }
  state.playlist.forEach(function (entry, i) {
    var f = fileById(entry.fileId);
    if (!f) return;
    var rowKids = [];
    if (view.editMode) {
      rowKids.push(h('button', { 'class': 'minus', text: '−', onclick: function (e) {
        e.stopPropagation();
        state.playlist.splice(i, 1); save(); render();
      }}));
    }
    rowKids.push(h('div', { 'class': 'grow' }, [
      h('div', { 'class': 'ftitle', text: f.title }),
      h('div', { 'class': 'fsub', text: firstLine(f) })
    ]));
    if (view.editMode) {
      rowKids.push(h('button', { text: '↑', onclick: function (e) {
        e.stopPropagation(); movePlaylist(i, -1); }}));
      rowKids.push(h('button', { text: '↓', onclick: function (e) {
        e.stopPropagation(); movePlaylist(i, 1); }}));
    }
    list.appendChild(h('div', { 'class': 'file-row', onclick: function () {
      /* jump filmstrip to this file's first slide */
      var before = Core.buildSlides(playlistFiles().slice(0, i), state.settings).length;
      view.selSlide = before; view.blackout = false; render();
      var sel = document.querySelector('.film-slide.sel');
      if (sel) sel.scrollIntoView({ inline: 'center', block: 'nearest' });
    }}, rowKids));
  });
  wrap.appendChild(list);
  if (view.showStrip) {
    var strip = h('div', { 'class': 'strip' });
    slides.forEach(function (slide, i) {
      var el = h('div', { 'class': 'film-slide' + (i === view.selSlide && !view.blackout ? ' sel' : ''),
        onclick: function () { view.selSlide = i; view.blackout = false; render(); },
        ondblclick: function () { startPresent(i); } },
        [slideFace(view.blackout ? { kind: 'black' } : slide, state.settings)]);
      strip.appendChild(el);
    });
    if (!slides.length) {
      strip.appendChild(h('div', { style: 'color:#888;padding:70px 30px', text: t('emptyPlaylist') }));
    }
    wrap.appendChild(h('div', { 'class': 'filmstrip' }, [
      h('button', { 'class': 'arrow', text: '◀', onclick: function () {
        view.selSlide = Math.max(0, view.selSlide - 1); view.blackout = false; render();
        scrollStrip(); }}),
      strip,
      h('button', { 'class': 'arrow', text: '▶', onclick: function () {
        view.selSlide = Math.min(slides.length - 1, view.selSlide + 1); view.blackout = false; render();
        scrollStrip(); }})
    ]));
  }
  app.appendChild(wrap);
}
function scrollStrip() {
  var sel = document.querySelector('.film-slide.sel');
  if (sel) sel.scrollIntoView({ inline: 'center', block: 'nearest' });
}
function movePlaylist(i, dir) {
  var j = i + dir;
  if (j < 0 || j >= state.playlist.length) return;
  var tmp = state.playlist[i]; state.playlist[i] = state.playlist[j]; state.playlist[j] = tmp;
  save(); render();
}

/* ---------------- All Files ---------------- */
function sortedFiles() {
  var q = view.search.trim().toLowerCase();
  return state.files.filter(function (f) {
    return !q || f.title.toLowerCase().indexOf(q) >= 0 ||
      firstLine(f).toLowerCase().indexOf(q) >= 0;
  }).slice().sort(function (a, b) { return a.title.localeCompare(b.title, undefined, { numeric: true }); });
}
function renderFiles(app) {
  app.appendChild(navbar(t('allFiles'),
    h('button', { style: 'font-size:26px;line-height:1', onclick: addFileMenu }, ['+']),
    null,
    h('button', { onclick: function () { view.editMode = !view.editMode; render(); } },
      [view.editMode ? t('done') : t('edit')])));
  var searchInput = h('input', { type: 'search', placeholder: '⌕ ' + t('search'), value: view.search });
  searchInput.addEventListener('input', function () {
    view.search = searchInput.value;
    var old = document.getElementById('file-list');
    if (old) { var fresh = fileListEl(); old.replaceWith(fresh); }
  });
  app.appendChild(h('div', { 'class': 'searchwrap' }, [searchInput]));
  app.appendChild(fileListEl());
}
function fileListEl() {
  var wrap = h('div', { 'class': 'file-list', id: 'file-list' });
  var files = sortedFiles();
  if (!files.length) {
    wrap.appendChild(h('div', { 'class': 'empty' }, [
      h('span', { 'class': 'big', text: '▤' }), t('noFiles'),
      h('div', { text: t('noFilesHint') })]));
    return wrap;
  }
  files.forEach(function (f) {
    var kids = [];
    if (view.editMode) {
      kids.push(h('button', { 'class': 'minus', text: '−', onclick: function (e) {
        e.stopPropagation(); confirmDeleteFile(f);
      }}));
    }
    kids.push(h('div', { 'class': 'grow' }, [
      h('div', { 'class': 'ftitle', text: f.title }),
      h('div', { 'class': 'fsub', text: firstLine(f) })
    ]));
    if (!view.editMode) {
      kids.push(h('button', { 'class': 'info', text: 'i', onclick: function (e) {
        e.stopPropagation(); fileMenu(f);
      }}));
      kids.push(h('span', { 'class': 'chev', text: '›' }));
    }
    wrap.appendChild(h('div', { 'class': 'file-row', 'data-title': f.title,
      onclick: function () { view.fileId = f.id; render(); } }, kids));
  });
  /* A–Y index like the original */
  var index = h('div', { 'class': 'alpha-index' });
  index.appendChild(h('span', { text: '⌕' }));
  'ABCDEFGHIJKLMNOPQRSTUVWXY'.split('').forEach(function (letter) {
    index.appendChild(h('button', { text: letter, onclick: function () {
      var rows = wrap.querySelectorAll('.file-row');
      for (var i = 0; i < rows.length; i++) {
        var title = rows[i].getAttribute('data-title') || '';
        var m = title.match(/[A-Za-z]/);
        if (m && m[0].toUpperCase() >= letter) {
          rows[i].scrollIntoView({ block: 'start' }); break;
        }
      }
    }}));
  });
  wrap.appendChild(index);
  return wrap;
}
function confirmDeleteFile(f) {
  actionSheet(t('deleteFileQ') + '\n' + f.title, [
    { label: t('delete'), danger: true, fn: function () {
      state.files = state.files.filter(function (x) { return x.id !== f.id; });
      state.playlist = state.playlist.filter(function (e) { return e.fileId !== f.id; });
      save(); render();
    }}]);
}
function addToPlaylist(f) {
  state.playlist.push({ id: Core.uid(), fileId: f.id });
  save(); toast(t('addedToPlaylist') + ': ' + f.title);
}
function fileMenu(f) {
  var actions = [
    { label: t('addToPlaylist'), fn: function () { addToPlaylist(f); } },
    { label: t('rename'), fn: function () {
      var name = prompt(t('rename'), f.title);
      if (name && name.trim()) { f.title = name.trim(); save(); render(); }
    }},
    { label: t('duplicate'), fn: function () {
      var copy = JSON.parse(JSON.stringify(f));
      copy.id = Core.uid(); copy.title = f.title + ' copy';
      state.files.push(copy); save(); render();
    }}
  ];
  if (f.type === 'text') {
    actions.push({ label: t('exportTxt'), fn: function () {
      download(new Blob([f.body || ''], { type: 'text/plain;charset=utf-8' }),
        Core.safeFilename(f.title) + '.txt');
    }});
  }
  actions.push({ label: t('delete'), danger: true, fn: function () { confirmDeleteFile(f); } });
  actionSheet(f.title, actions);
}
function importTxtFiles(files) {
  Promise.all(files.map(function (file) {
    return file.text().then(function (txt) {
      return { id: Core.uid(), type: 'text',
               title: file.name.replace(/\.txt$/i, ''),
               body: txt.replace(/^\uFEFF/, '') };
    });
  })).then(function (items) {
    var taken = {};
    state.files.forEach(function (f) { taken[f.title] = true; });
    items.forEach(function (item) {
      var base = item.title, n = 2;
      while (taken[item.title]) item.title = base + ' (' + (n++) + ')';
      taken[item.title] = true;
    });
    state.files.push.apply(state.files, items); save(); render();
    toast(t('imported') + ' × ' + items.length);
  }).catch(function () { toast(t('fileError')); });
}
function addFileMenu() {
  actionSheet(t('allFiles'), [
    { label: t('newTextFile'), fn: function () { textEditor(null); } },
    { label: t('importTxt'), fn: function () {
      pickFile('.txt,text/plain', true, importTxtFiles);
    }},
    { label: t('importDrive'), fn: function () {
      actionSheet(t('driveHint'), [
        { label: t('openPicker'), fn: function () {
          pickFile('.txt,text/plain', true, importTxtFiles);
        } }]);
    }},
    { label: t('importPhoto'), fn: function () {
      pickFile('image/*', true, function (files) {
        Promise.all(files.map(function (file) {
          return imageFileToDataURL(file).then(function (url) {
            return { id: Core.uid(), type: 'image',
                     title: file.name.replace(/\.[^.]+$/, ''), dataUrl: url };
          });
        })).then(function (items) {
          state.files.push.apply(state.files, items); save(); render(); toast(t('imported'));
        });
      });
    }},
    { label: t('importPptx'), fn: importPptx },
    { label: t('blankSlide'), fn: function () {
      state.files.push({ id: Core.uid(), type: 'blank', title: t('blankSlide') });
      save(); render(); } },
    { label: t('blackSlide'), fn: function () {
      state.files.push({ id: Core.uid(), type: 'black', title: t('blackSlide') });
      save(); render(); } }
  ]);
}

/* ---------------- file view (txt viewer like original) ---------------- */
function renderFileView(app, f) {
  var title = f.type === 'text' ? f.title + '.txt' : f.title;
  app.appendChild(navbar(title,
    h('button', { onclick: function () { view.fileId = null; render(); } },
      ['‹ ' + t('allFiles')]),
    null,
    h('button', { html: ICONS.share, onclick: function () { fileMenu(f); } })));
  if (f.type === 'text') {
    app.appendChild(h('div', { 'class': 'txt-view', text: f.body || '' }));
    app.appendChild(h('div', { style: 'padding:0 16px 20px;background:#fff;display:flex;gap:10px' }, [
      h('button', { 'class': 'wide-btn', style: 'flex:1;background:#f7f7f7;border:1px solid #c9c9c9;border-radius:6px;padding:12px',
        onclick: function () { addToPlaylist(f); } }, [t('addToPlaylist')]),
      h('button', { style: 'flex:1;background:#f7f7f7;border:1px solid #c9c9c9;border-radius:6px;padding:12px',
        onclick: function () { textEditor(f); } }, [t('edit')])
    ]));
  } else {
    var slides = Core.buildSlides([f], state.settings);
    var grid = h('div', { 'class': 'slide-grid' });
    slides.forEach(function (slide) {
      grid.appendChild(h('div', { 'class': 'slide-card' }, [
        h('div', { 'class': 'slide-thumb' }, [slideFace(slide, state.settings)])]));
    });
    app.appendChild(grid);
    app.appendChild(h('div', { style: 'padding:0 16px 20px' }, [
      h('button', { style: 'width:100%;background:#fff;border:1px solid #c9c9c9;border-radius:6px;padding:12px',
        onclick: function () { addToPlaylist(f); } }, [t('addToPlaylist')])
    ]));
  }
}
function textEditor(f) {
  var draft = f ? { title: f.title, body: f.body || '' } : { title: '', body: '' };
  var titleInput = h('input', { type: 'text', value: draft.title, placeholder: t('title') });
  var bodyInput = h('textarea', { placeholder: t('text') });
  bodyInput.value = draft.body;
  openSheet(h('div', {}, [
    navbar(t('newTextFile'),
      h('button', { onclick: closeSheet }, [t('cancel')]),
      null,
      h('button', { 'class': 'strong', onclick: function () {
        var title = titleInput.value.trim() ||
          (bodyInput.value.split('\n').filter(Boolean)[0] || 'Untitled').slice(0, 60);
        if (f) { f.title = title; f.body = bodyInput.value; }
        else state.files.push({ id: Core.uid(), type: 'text', title: title, body: bodyInput.value });
        save(); closeSheet(); render(); toast(t('saved'));
      } }, [t('save')])),
    h('div', { 'class': 'cells', style: 'margin-top:20px' }, [
      h('div', { 'class': 'cell' }, [titleInput]),
      h('div', { 'class': 'cell' }, [bodyInput])
    ])
  ]));
}

/* ---------------- Bible tab (original form layout) ---------------- */
var BOOK_ZH = {
'zh-Hant':['創世記','出埃及記','利未記','民數記','申命記','約書亞記','士師記','路得記','撒母耳記上','撒母耳記下','列王紀上','列王紀下','歷代志上','歷代志下','以斯拉記','尼希米記','以斯帖記','約伯記','詩篇','箴言','傳道書','雅歌','以賽亞書','耶利米書','耶利米哀歌','以西結書','但以理書','何西阿書','約珥書','阿摩司書','俄巴底亞書','約拿書','彌迦書','那鴻書','哈巴谷書','西番雅書','哈該書','撒迦利亞書','瑪拉基書','馬太福音','馬可福音','路加福音','約翰福音','使徒行傳','羅馬書','哥林多前書','哥林多後書','加拉太書','以弗所書','腓立比書','歌羅西書','帖撒羅尼迦前書','帖撒羅尼迦後書','提摩太前書','提摩太後書','提多書','腓利門書','希伯來書','雅各書','彼得前書','彼得後書','約翰一書','約翰二書','約翰三書','猶大書','啟示錄'],
'zh-Hans':['创世记','出埃及记','利未记','民数记','申命记','约书亚记','士师记','路得记','撒母耳记上','撒母耳记下','列王纪上','列王纪下','历代志上','历代志下','以斯拉记','尼希米记','以斯帖记','约伯记','诗篇','箴言','传道书','雅歌','以赛亚书','耶利米书','耶利米哀歌','以西结书','但以理书','何西阿书','约珥书','阿摩司书','俄巴底亚书','约拿书','弥迦书','那鸿书','哈巴谷书','西番雅书','哈该书','撒迦利亚书','玛拉基书','马太福音','马可福音','路加福音','约翰福音','使徒行传','罗马书','哥林多前书','哥林多后书','加拉太书','以弗所书','腓立比书','歌罗西书','帖撒罗尼迦前书','帖撒罗尼迦后书','提摩太前书','提摩太后书','提多书','腓利门书','希伯来书','雅各书','彼得前书','彼得后书','约翰一书','约翰二书','约翰三书','犹大书','启示录']};
function bookName(code) {
  var books = window.BIBLE_INDEX.books;
  for (var i = 0; i < books.length; i++) {
    if (books[i].code === code) {
      return (BOOK_ZH[lang] && BOOK_ZH[lang][i]) || books[i].name;
    }
  }
  return code;
}
var bibleCache = {}, bibleWaiters = {};
window.__BIBLE_BOOK__ = function (tr, code, data) {
  bibleCache[tr + '/' + code] = data;
  (bibleWaiters[tr + '/' + code] || []).forEach(function (fn) { fn(data); });
  delete bibleWaiters[tr + '/' + code];
};
function loadBook(tr, code) {
  if (isCustomTr(tr)) {
    var c = customById(tr.slice(7));
    return Promise.resolve((c && c.books && c.books[code]) || []);
  }
  var key = tr + '/' + code;
  if (bibleCache[key]) return Promise.resolve(bibleCache[key]);
  return new Promise(function (resolve, reject) {
    (bibleWaiters[key] = bibleWaiters[key] || []).push(resolve);
    var s = document.createElement('script');
    s.src = 'bible/' + tr + '/' + code + '.js';
    s.onerror = function () { reject(new Error('bible')); };
    document.head.appendChild(s);
  });
}
function bibleCounts() {
  var tr = state.bible.translation;
  if (isCustomTr(tr)) {
    var c = customById(tr.slice(7));
    var data = (c && c.books && c.books[state.bible.book]) || [];
    return data.map(function (chap) { return chap.length; });
  }
  var entry = window.BIBLE_INDEX.translations[tr] ||
    window.BIBLE_INDEX.translations.CUVT;
  return entry.verseCounts[state.bible.book] || [];
}
function clampBible() {
  var b = state.bible, counts = bibleCounts();
  b.startCh = Math.min(Math.max(1, b.startCh), counts.length || 1);
  b.endCh = Math.min(Math.max(b.startCh, b.endCh), counts.length || 1);
  b.startV = Math.min(Math.max(1, b.startV), counts[b.startCh - 1] || 1);
  b.endV = Math.min(Math.max(1, b.endV), counts[b.endCh - 1] || 1);
  if (b.endCh === b.startCh && b.endV < b.startV) b.endV = b.startV;
}
function collectBibleVerses(data) {
  var b = state.bible, verses = [];
  for (var ch = b.startCh; ch <= b.endCh; ch++) {
    var from = ch === b.startCh ? b.startV : 1;
    var to = ch === b.endCh ? b.endV : (data[ch - 1] || []).length;
    for (var v = from; v <= to; v++) {
      verses.push({ n: v, ch: ch,
        text: (data[ch - 1] && data[ch - 1][v - 1]) || t('verseMissing'),
        ref: bookName(b.book) + ' ' + ch + ':' + v });
    }
  }
  return verses;
}
function bibleRefLabel() {
  var b = state.bible;
  var s = bookName(b.book) + ' ' + b.startCh + ':' + b.startV;
  if (b.endCh !== b.startCh || b.endV !== b.startV) {
    s += '-' + (b.endCh !== b.startCh ? b.endCh + ':' : '') + b.endV;
  }
  return s;
}
function pickSelect(options, current, fn, aria) {
  var sel = h('select', { 'aria-label': aria || '' });
  options.forEach(function (o) {
    var opt = h('option', { value: String(o[0]), text: o[1] });
    if (String(o[0]) === String(current)) opt.selected = true;
    sel.appendChild(opt);
  });
  sel.addEventListener('change', function () { fn(sel.value); });
  return h('div', { 'class': 'pick' }, [sel]);
}
function numOptions(max) {
  var out = [];
  for (var i = 1; i <= max; i++) out.push([i, String(i)]);
  return out;
}
function formRow(label, controls) {
  return h('div', { 'class': 'form-row' }, [
    h('div', { 'class': 'flabel', text: label }),
    h('div', { 'class': 'fcontrol' }, controls)
  ]);
}
function renderBible(app) {
  clampBible();
  var b = state.bible, counts = bibleCounts();
  app.appendChild(navbar(t('bible'),
    h('button', { style: 'font-size:26px;line-height:1', onclick: addBibleToPlaylist }, ['+']),
    null, null));
  var preview = h('div', { 'class': 'bible-preview', text: t('loading') });
  loadBook(b.translation, b.book).then(function (data) {
    preview.textContent = collectBibleVerses(data)
      .map(function (v) { return v.text; }).join(' ');
  }).catch(function () { preview.textContent = t('fileError'); });
  function upd(fn) { return function (v) { fn(v); clampBible(); save(); render(); }; }
  var col = h('div', { 'class': 'form-col' }, [
    formRow(t('book'), [pickSelect(
      window.BIBLE_INDEX.books.map(function (bk) { return [bk.code, bookName(bk.code)]; }),
      b.book, upd(function (v) { b.book = v; b.startCh = b.endCh = 1; b.startV = b.endV = 1; }), t('book'))]),
    formRow(t('startVerse'), [
      pickSelect(numOptions(counts.length), b.startCh,
        upd(function (v) { b.startCh = parseInt(v, 10); if (b.endCh < b.startCh) b.endCh = b.startCh; }), t('startVerse')),
      pickSelect(numOptions(counts[b.startCh - 1] || 1), b.startV,
        upd(function (v) { b.startV = parseInt(v, 10); }), t('startVerse'))
    ]),
    formRow(t('endVerse'), [
      pickSelect(numOptions(counts.length), b.endCh,
        upd(function (v) { b.endCh = parseInt(v, 10); }), t('endVerse')),
      pickSelect(numOptions(counts[b.endCh - 1] || 1), b.endV,
        upd(function (v) { b.endV = parseInt(v, 10); }), t('endVerse'))
    ]),
    h('div', { 'class': 'form-row' }, [
      h('div', { 'class': 'flabel' }),
      h('div', { 'class': 'fcontrol' }, [preview])
    ]),
    formRow(t('translation'), [pickSelect(
      translationOptions(),
      b.translation, upd(function (v) { b.translation = v; }), t('translation'))]),
    h('div', { 'class': 'form-row' }, [
      h('div', { 'class': 'flabel' }),
      h('div', { 'class': 'fcontrol' }, [
        h('button', { style: 'background:#fff;border:1px solid #c9c9c9;border-radius:8px;padding:13px;font-size:17px',
          onclick: addBibleToPlaylist }, ['+ ' + t('addToPlaylist')])
      ])
    ])
  ]);
  app.appendChild(col);
  ensureBibleState();
  var jumpInput = h('input', { 'class': 'study-input', type: 'search',
    placeholder: t('quickJumpHint'), 'aria-label': t('quickJump') });
  function doJump() {
    var ref = Core.parseRef(jumpInput.value);
    if (!ref) { toast(t('refNotFound')); return; }
    setBibleSelection(ref.book, ref.chapter, ref.verse, ref.endVerse);
  }
  jumpInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') doJump();
  });
  function toolBtn(label, fn) {
    return h('button', { 'class': 'study-btn', text: label, onclick: fn });
  }
  app.appendChild(h('div', { 'class': 'study-tools' }, [
    h('div', { 'class': 'study-row' }, [jumpInput,
      h('button', { 'class': 'study-btn', text: t('go'), onclick: doJump })]),
    h('div', { 'class': 'study-grid' }, [
      toolBtn(t('searchVerses'), openSearch),
      toolBtn(t('favorites'), openFavorites),
      toolBtn(t('recent'), openRecent),
      toolBtn(t('parallel'), openParallel),
      toolBtn(t('copyShare'), copyPassage),
      toolBtn(t('customBible'), openCustomList),
      toolBtn(t('addFavorite'), function () {
        ensureBibleState();
        var p = currentPassage(), k = passageKey(p);
        if (!state.bibleFavs.some(function (x) { return passageKey(x) === k; })) {
          state.bibleFavs.unshift(p);
        }
        save(); toast(t('favorites') + ': ' + p.label);
      })
    ])
  ]));
}

/* ---------------- Bible study + custom translations (v1.3.0) ---------------- */
var BUILTIN_TR = [
  ['CUVT', '和合本（繁體）'], ['CUVS', '和合本（简体）'],
  ['WENLI', '文理和合本'], ['WDV', '文理委辦譯本'],
  ['SSEWB', '施約瑟淺文理譯本'],
  ['ASV', 'ASV - American Standard Version'],
  ['KJV', 'KJV - King James Version'], ['WEB', 'WEB - World English Bible']
];
function customList() { return state.customBibles || (state.customBibles = []); }
function customById(id) {
  return customList().filter(function (c) { return c.id === id; })[0];
}
function isCustomTr(tr) { return String(tr).indexOf('custom:') === 0; }
function translationOptions() {
  return BUILTIN_TR.concat(customList().map(function (c) {
    return ['custom:' + c.id, c.name];
  }));
}
function translationName(tr) {
  var o = translationOptions().filter(function (x) { return x[0] === tr; })[0];
  return o ? o[1] : tr;
}
function ensureBibleState() {
  if (!state.bibleFavs) state.bibleFavs = [];
  if (!state.bibleRecent) state.bibleRecent = [];
  customList();
  if (isCustomTr(state.bible.translation) &&
      !customById(state.bible.translation.slice(7))) {
    state.bible.translation = 'CUVT';
  }
}
function setBibleSelection(book, ch, v, ev, tr) {
  var b = state.bible;
  if (tr) b.translation = tr;
  b.book = book; b.startCh = b.endCh = ch; b.startV = v; b.endV = ev || v;
  clampBible(); save(); closeSheet(); render();
}
function passageKey(p) {
  return [p.translation, p.book, p.startCh, p.startV, p.endCh, p.endV].join('|');
}
function currentPassage() {
  var b = state.bible;
  return { translation: b.translation, book: b.book, startCh: b.startCh,
           startV: b.startV, endCh: b.endCh, endV: b.endV,
           label: bibleRefLabel() + ' (' + translationName(b.translation) + ')' };
}
function rememberRecent() {
  ensureBibleState();
  var p = currentPassage(), k = passageKey(p);
  state.bibleRecent = [p].concat(state.bibleRecent.filter(function (x) {
    return passageKey(x) !== k;
  })).slice(0, 20);
}
function passageRow(p, extra) {
  return h('div', { 'class': 'passage-row' }, [
    h('button', { 'class': 'passage-main', onclick: function () {
      setBibleSelection(p.book, p.startCh, p.startV, p.endV, p.translation);
    } }, [h('div', { 'class': 'passage-label', text: p.label })]),
    extra || null
  ]);
}
function sheetShell(title, children) {
  return h('div', { 'class': 'study-sheet' },
    [h('h2', { text: title })].concat(children).concat([
      h('button', { 'class': 'wide-btn', text: t('done'), onclick: closeSheet })
    ]));
}
function openFavorites() {
  ensureBibleState();
  var rows = state.bibleFavs.length ? state.bibleFavs.map(function (p) {
    return passageRow(p, h('button', { 'class': 'passage-x', text: '✕',
      'aria-label': t('removeFavorite'), onclick: function () {
        state.bibleFavs = state.bibleFavs.filter(function (x) {
          return passageKey(x) !== passageKey(p);
        });
        save(); openFavorites();
      } }));
  }) : [h('div', { 'class': 'note', text: t('noFavorites') })];
  openSheet(sheetShell(t('favorites'), rows));
}
function openRecent() {
  ensureBibleState();
  var rows = state.bibleRecent.length ? state.bibleRecent.map(function (p) {
    return passageRow(p);
  }) : [h('div', { 'class': 'note', text: t('noRecent') })];
  openSheet(sheetShell(t('recent'), rows));
}
function openSearch() {
  var input = h('input', { 'class': 'study-input', type: 'search',
    placeholder: t('searchHint'), 'aria-label': t('searchVerses') });
  var scope = h('select', { 'class': 'study-select', 'aria-label': t('searchScope') }, [
    h('option', { value: 'one', text: t('thisTranslation') }),
    h('option', { value: 'all', text: t('allTranslations') })
  ]);
  var status = h('div', { 'class': 'note' });
  var results = h('div', { 'class': 'search-results' });
  function run() {
    var q = input.value.trim();
    if (!q) return;
    var ref = Core.parseRef(q);
    if (ref) {
      setBibleSelection(ref.book, ref.chapter, ref.verse, ref.endVerse);
      return;
    }
    var trs = scope.value === 'all'
      ? translationOptions().map(function (o) { return o[0]; })
      : [state.bible.translation];
    status.textContent = t('searching');
    results.innerHTML = '';
    var found = [], chain = Promise.resolve();
    trs.forEach(function (tr) {
      window.BIBLE_INDEX.books.forEach(function (bk) {
        chain = chain.then(function () {
          if (found.length >= 100) return;
          return loadBook(tr, bk.code).then(function (data) {
            (data || []).forEach(function (chap, ci) {
              (chap || []).forEach(function (text, vi) {
                if (found.length < 100 && Core.verseMatches(text, q)) {
                  found.push({ tr: tr, book: bk.code, ch: ci + 1,
                               v: vi + 1, text: text });
                }
              });
            });
          }).catch(function () {});
        });
      });
    });
    chain.then(function () {
      status.textContent = found.length
        ? found.length + ' ' + t('resultsShown') : t('noResults');
      found.forEach(function (r) {
        results.appendChild(h('button', { 'class': 'search-hit',
          onclick: function () {
            setBibleSelection(r.book, r.ch, r.v, r.v, r.tr);
          } }, [
          h('div', { 'class': 'hit-ref',
            text: bookName(r.book) + ' ' + r.ch + ':' + r.v +
                  ' (' + translationName(r.tr) + ')' }),
          h('div', { 'class': 'hit-text', text: r.text })
        ]));
      });
    });
  }
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') run();
  });
  openSheet(sheetShell(t('searchVerses'), [
    input,
    h('div', { 'class': 'study-row' }, [scope,
      h('button', { 'class': 'study-btn', text: t('searchVerses'), onclick: run })]),
    status, results
  ]));
  setTimeout(function () { input.focus(); }, 50);
}
function openParallel() {
  var b = state.bible;
  var other = /^(CUV|WENLI|WDV|SSEWB|custom)/.test(b.translation) ? 'WEB' : 'CUVT';
  var sel = h('select', { 'class': 'study-select', 'aria-label': t('parallelWith') });
  translationOptions().forEach(function (o) {
    var opt = h('option', { value: o[0], text: o[1] });
    if (o[0] === other) opt.selected = true;
    sel.appendChild(opt);
  });
  var body = h('div', { 'class': 'parallel-body' },
    [h('div', { 'class': 'note', text: t('loading') })]);
  var pair = null;
  function draw() {
    other = sel.value;
    Promise.all([loadBook(b.translation, b.book), loadBook(other, b.book)])
      .then(function (datas) {
        var saved = b.translation;
        var versesA = collectBibleVerses(datas[0]);
        var versesB = collectBibleVerses(datas[1]);
        pair = { a: versesA, b: versesB, other: other };
        body.innerHTML = '';
        body.appendChild(h('div', { 'class': 'parallel-head' }, [
          h('div', { text: translationName(saved) }),
          h('div', { text: translationName(other) })
        ]));
        versesA.forEach(function (va, i) {
          var vb = versesB[i] || { text: t('verseMissing') };
          body.appendChild(h('div', { 'class': 'parallel-row' }, [
            h('div', { text: va.ch + ':' + va.n + ' ' + va.text }),
            h('div', { text: va.ch + ':' + va.n + ' ' + vb.text })
          ]));
        });
      }).catch(function () {
        body.innerHTML = '';
        body.appendChild(h('div', { 'class': 'note', text: t('fileError') }));
      });
  }
  sel.addEventListener('change', draw);
  draw();
  openSheet(sheetShell(t('parallel') + ' · ' + bibleRefLabel(), [
    h('div', { 'class': 'study-row' }, [
      h('span', { text: t('parallelWith') }), sel]),
    body,
    h('button', { 'class': 'wide-btn', text: t('addBilingual'),
      onclick: function () {
        if (!pair) return;
        var verses = pair.a.map(function (va, i) {
          var vb = pair.b[i] || { text: t('verseMissing') };
          return { n: va.n, ch: va.ch, ref: va.ref,
                   text: va.text + '\n' + vb.text };
        });
        var f = { id: Core.uid(), type: 'bible', title: bibleRefLabel(),
          translation: b.translation + '+' + pair.other, book: b.book,
          bookName: bookName(b.book), chapter: b.startCh,
          from: b.startV, to: b.endV, verses: verses };
        state.files.push(f);
        state.playlist.push({ id: Core.uid(), fileId: f.id });
        rememberRecent(); save(); closeSheet();
        toast(t('addedToPlaylist') + ': ' + f.title);
      } })
  ]));
}
function copyPassage() {
  var b = state.bible;
  loadBook(b.translation, b.book).then(function (data) {
    var text = bibleRefLabel() + ' (' + translationName(b.translation) + ')\n' +
      collectBibleVerses(data).map(function (v) {
        return v.ch + ':' + v.n + ' ' + v.text;
      }).join('\n');
    if (navigator.share) {
      navigator.share({ text: text }).catch(function () {});
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        toast(t('copied'));
      });
    } else {
      openSheet(sheetShell(t('copyShare'), [
        h('textarea', { 'class': 'study-textarea', readonly: 'readonly' },
          [text])
      ]));
    }
  }).catch(function () { toast(t('fileError')); });
}
function templateText() {
  return '# Presenter custom translation template — one verse per line\n' +
    '# 書卷 章:節 經文 / Book chapter:verse text\n' +
    '創世記 1:1 起初，神創造天地。\n' +
    '創世記 1:2 地是空虛混沌，淵面黑暗；神的靈運行在水面上。\n' +
    'GEN 1:3 And God said, Let there be light: and there was light.\n' +
    '約翰福音 3:16 神愛世人，甚至將他的獨生子賜給他們，叫一切信他的，不至滅亡，反得永生。\n';
}
function templateCsv() {
  return 'book,chapter,verse,text\n' +
    'GEN,1,1,"起初，神創造天地。"\n' +
    'JHN,3,16,"神愛世人，甚至將他的獨生子賜給他們"\n';
}
function openCustomList() {
  ensureBibleState();
  var rows = customList().length ? customList().map(function (c) {
    var count = 0;
    Object.keys(c.books || {}).forEach(function (code) {
      c.books[code].forEach(function (chap) {
        chap.forEach(function (v) { if (v) count++; });
      });
    });
    return h('div', { 'class': 'custom-row' }, [
      h('div', { 'class': 'custom-name', text: c.name + ' · ' + count }),
      h('div', { 'class': 'study-row' }, [
        h('button', { 'class': 'study-btn', text: t('rename'), onclick: function () {
          var input = h('input', { 'class': 'study-input', value: c.name,
            'aria-label': t('rename') });
          openSheet(sheetShell(t('rename'), [input,
            h('button', { 'class': 'wide-btn', text: t('save'), onclick: function () {
              if (input.value.trim()) c.name = input.value.trim();
              save(); openCustomList();
            } })]));
        } }),
        h('button', { 'class': 'study-btn', text: t('exportCustom'), onclick: function () {
          var lines = [];
          Core.BOOKS.forEach(function (bk) {
            ((c.books || {})[bk[0]] || []).forEach(function (chap, ci) {
              chap.forEach(function (v, vi) {
                if (v) lines.push(bk[0] + ' ' + (ci + 1) + ':' + (vi + 1) + ' ' + v);
              });
            });
          });
          download(new Blob([lines.join('\n') + '\n'], { type: 'text/plain' }),
            Core.safeFilename(c.name) + '.txt');
        } }),
        h('button', { 'class': 'study-btn danger', text: t('deleteCustom'),
          onclick: function () {
            state.customBibles = customList().filter(function (x) {
              return x.id !== c.id;
            });
            ensureBibleState(); save(); openCustomList();
            toast(t('customDeleted'));
          } })
      ])
    ]);
  }) : [h('div', { 'class': 'note', text: t('noCustom') })];
  openSheet(sheetShell(t('customBible'), rows.concat([
    h('button', { 'class': 'wide-btn', text: '+ ' + t('addCustom'),
      onclick: openAddCustom })
  ])));
}
function openAddCustom() {
  var nameInput = h('input', { 'class': 'study-input',
    placeholder: t('customName'), 'aria-label': t('customName') });
  var reportBox = h('div', { 'class': 'import-report' });
  var pending = null;
  function choose() {
    pickFile('.txt,.csv,.json,.usfm,.sfm,text/plain,text/csv,application/json',
      false, function (files) {
        files[0].text().then(function (raw) {
          var parsed = Core.parseCustomTranslation(raw);
          var std = window.BIBLE_INDEX.translations.CUVT.verseCounts;
          var booksData = Core.materializeCustom(parsed.verses, std);
          var missingBooks = 0, missingVerses = 0;
          Object.keys(std).forEach(function (code) {
            var mine = booksData[code] || [], miss = 0;
            std[code].forEach(function (vc, ci) {
              for (var v = 0; v < vc; v++) {
                if (!mine[ci] || !mine[ci][v]) miss++;
              }
            });
            if (miss) { missingBooks++; missingVerses += miss; }
          });
          pending = { books: booksData };
          if (!nameInput.value.trim()) {
            nameInput.value = files[0].name.replace(/\.[^.]+$/, '');
          }
          reportBox.innerHTML = '';
          reportBox.appendChild(h('h3', { text: t('importReport') +
            ' (' + parsed.format.toUpperCase() + ')' }));
          reportBox.appendChild(h('div', { 'class': 'note', text:
            parsed.report.ok + ' ' + t('reportOk') + ' · ' +
            parsed.report.duplicates + ' ' + t('reportDup') + ' · ' +
            parsed.report.unrecognized + ' ' + t('reportBad') + ' · ' +
            missingBooks + ' ' + t('reportMissing') +
            ' (' + missingVerses + ')' }));
          if (parsed.report.examples.length) {
            reportBox.appendChild(h('div', { 'class': 'note', text:
              t('reportExamples') + '\n' +
              parsed.report.examples.join('\n') }));
          }
          saveBtn.disabled = !parsed.report.ok;
        }).catch(function () { toast(t('fileError')); });
      });
  }
  var saveBtn = h('button', { 'class': 'wide-btn', text: t('saveCustom'),
    disabled: 'disabled', onclick: function () {
      if (!pending) return;
      var c = { id: Core.uid(),
        name: nameInput.value.trim() || t('customBible'),
        books: pending.books };
      customList().push(c);
      state.bible.translation = 'custom:' + c.id;
      save(); closeSheet(); render(); toast(t('customSaved'));
    } });
  openSheet(sheetShell(t('addCustom'), [
    nameInput,
    h('div', { 'class': 'note warn', text: t('customCopyright') }),
    h('div', { 'class': 'note', text: t('customHelp') }),
    h('div', { 'class': 'study-row' }, [
      h('button', { 'class': 'study-btn', text: t('templateTxt'), onclick: function () {
        download(new Blob([templateText()], { type: 'text/plain' }),
          'custom-bible-template.txt');
      } }),
      h('button', { 'class': 'study-btn', text: t('templateCsv'), onclick: function () {
        download(new Blob([templateCsv()], { type: 'text/csv' }),
          'custom-bible-template.csv');
      } })
    ]),
    h('button', { 'class': 'wide-btn', text: t('chooseFile'), onclick: choose }),
    reportBox, saveBtn
  ]));
}

function addBibleToPlaylist() {
  var b = state.bible;
  loadBook(b.translation, b.book).then(function (data) {
    var f = { id: Core.uid(), type: 'bible', title: bibleRefLabel(),
      translation: b.translation, book: b.book, bookName: bookName(b.book),
      chapter: b.startCh, from: b.startV, to: b.endV,
      verses: collectBibleVerses(data) };
    state.files.push(f);
    state.playlist.push({ id: Core.uid(), fileId: f.id });
    rememberRecent();
    save(); toast(t('addedToPlaylist') + ': ' + f.title);
  }).catch(function () { toast(t('fileError')); });
}

/* ---------------- Settings tab (original form layout) ---------------- */
function swatch(color, fn, aria) {
  var input = h('input', { type: 'color', value: color, 'aria-label': aria || '' });
  input.addEventListener('input', function () { fn(input.value); });
  input.addEventListener('change', function () { save(); render(); });
  return h('div', { 'class': 'swatch', style: 'background:' + color }, [input]);
}
function languageSeg() {
  return seg([['zh-Hant', '繁體中文'], ['zh-Hans', '简体中文'], ['en', 'English']],
    lang, function (v) {
      lang = v; localStorage.setItem('presenter-lang', v); render();
    }, 'small');
}
function renderSettings(app) {
  var s = state.settings;
  app.appendChild(navbar(t('settings'), null, null, null));
  function upd(fn) { return function (v) { fn(v); save(); render(); }; }
  var preview = h('div', { 'class': 'settings-preview' }, [
    slideFace({ kind: 'text', footer: '', lines: [
      'Amazing Grace! How sweet the sound',
      'That saved a wretch like me!',
      'I once was lost, but now am found',
      'Was blind, but now I see.'] }, s)]);
  var sizeOptions = [];
  for (var sz = 24; sz <= 72; sz += 4) sizeOptions.push([sz, 'Size: ' + sz]);
  var rows = [
    formRow(t('text'), [
      pickSelect([['Helvetica', 'Helvetica'], ['Arial', 'Arial'],
                  ['Georgia', 'Georgia'], ['Times New Roman', 'Times']],
        s.font, upd(function (v) { s.font = v; }), t('text')),
      pickSelect(sizeOptions, s.size,
        upd(function (v) { s.size = parseInt(v, 10); }), t('text')),
      swatch(s.textColor, function (v) { s.textColor = v; }, t('text'))
    ]),
    formRow(t('textAlign'), [seg(
      [['left', t('left')], ['center', t('center')], ['right', t('right')]],
      s.align, upd(function (v) { s.align = v; }))]),
    formRow(t('linesSlide'), [seg(
      [[0, t('all')], [1, '1'], [2, '2'], [3, '3'], [4, '4'],
       [5, '5'], [6, '6'], [7, '7'], [8, '8']],
      s.linesPerSlide, upd(function (v) { s.linesPerSlide = v; }), 'small')]),
    formRow(t('showTitle'), [seg(
      [['never', t('never')], ['first', t('firstSlide')], ['always', t('always')]],
      s.showTitle, upd(function (v) { s.showTitle = v; }))]),
    formRow(t('versesSlide'), [seg(
      [[1, '1'], [2, '2'], [3, '3'], [4, '4'], [5, '5'], [6, '6']],
      s.versesPerSlide, upd(function (v) { s.versesPerSlide = v; }), 'small')]),
    formRow(t('background'), [seg(
      [['color', t('color')], ['fade', t('fade')], ['photos', t('photos')]],
      s.bgType, upd(function (v) { s.bgType = v; }))])
  ];
  if (s.bgType === 'color' || s.bgType === 'fade') {
    rows.push(formRow(t('bgColor'), [
      swatch(s.bgColor, function (v) { s.bgColor = v; }, t('bgColor')),
      s.bgType === 'fade' ? swatch(s.bgColor2, function (v) { s.bgColor2 = v; }, t('fadeTo')) : null
    ].filter(Boolean)));
  }
  if (s.bgType === 'photos') {
    rows.push(formRow(t('photos'), [
      h('button', { style: 'background:#fff;border:1px solid #c9c9c9;border-radius:8px;padding:12px',
        onclick: function () {
          pickFile('image/*', false, function (files) {
            imageFileToDataURL(files[0]).then(function (url) {
              s.bgImage = url; save(); render();
            });
          });
        } }, [t('choosePhoto')])
    ]));
  }
  rows.push(formRow(t('textShadow'), [
    swatch(s.shadowColor, function (v) { s.shadowColor = v; }, t('textShadow')),
    seg([[0, '0'], [1, '1'], [2, '2'], [3, '3'], [4, '4'], [5, '5']],
      s.shadow, upd(function (v) { s.shadow = v; }), 'small')
  ]));
  rows.push(h('div', { 'class': 'form-row' }, [
    h('div', { 'class': 'flabel' }),
    h('div', { 'class': 'fcontrol' }, [preview])
  ]));
  rows.push(formRow(t('outputRatio'), [seg(
    [['screen', t('followScreen')], ['16:9', '16:9'], ['4:3', '4:3']],
    s.ratio, upd(function (v) { s.ratio = v; }))]));
  rows.push(formRow(t('safeMargin'), [seg(
    [[1, 'On'], [0, 'Off']], s.safeMargin ? 1 : 0,
    upd(function (v) { s.safeMargin = !!v; }))]));
  rows.push(formRow('Language 語言', [languageSeg()]));
  app.appendChild(h('div', { 'class': 'form-col' }, rows));
}

function openGuide() {
  function section(title, body) {
    return h('div', { 'class': 'guide-section' }, [
      h('h3', { text: title }),
      h('div', { 'class': 'guide-body', text: body })
    ]);
  }
  openSheet(h('div', { 'class': 'guide-sheet' }, [
    h('h2', { text: t('guide') }),
    section(t('guideSplit'), t('splitHelp')),
    section(t('guideRemote'), t('remoteHelp') + '\n\n' + t('remoteNote')),
    section(t('guideBible'), t('guideBibleBody')),
    section(t('guideCustom'), t('guideCustomBody')),
    section(t('guideAirplay'), t('helpBody')),
    h('button', { 'class': 'wide-btn', text: t('done'), onclick: closeSheet })
  ]));
}
/* ---------------- More tab (neutral about page) ---------------- */
function renderMore(app) {
  app.appendChild(navbar(t('more'), null, null, null));
  var col = h('div', { 'class': 'more-col' }, [
    h('div', { 'class': 'appname', text: 'Presenter' }),
    h('div', { 'class': 'ver', text: t('version') + ' ' + VERSION }),
    h('button', { 'class': 'wide-btn', onclick: openGuide }, [t('guide')]),
    h('button', { 'class': 'wide-btn', onclick: function () {
      actionSheet(t('help'), []);
      openSheet(h('div', { style: 'padding:22px;white-space:pre-wrap;line-height:1.65' },
        [h('h3', { text: t('help') }), t('helpBody') + '\n\n' + t('splitHelp') + '\n\n' + t('remoteHelp'),
         h('div', { style: 'text-align:center;margin-top:18px' }, [
           h('button', { onclick: closeSheet }, [t('done')])])]));
    } }, [t('help')]),
    h('button', { 'class': 'wide-btn', onclick: function () {
      view.control = true; view.tab = 'playlist'; render(); } }, [t('splitScreen')]),
    h('button', { 'class': 'wide-btn', onclick: openRemoteSheet }, [t('phoneRemote')]),
    h('button', { 'class': 'wide-btn', onclick: exportImages }, [t('exportImages')]),
    h('button', { 'class': 'wide-btn', onclick: function () {
      download(new Blob([JSON.stringify({ app: 'presenter-replica', version: VERSION,
        exported: new Date().toISOString(), state: state }, null, 1)],
        { type: 'application/json' }), 'presenter-backup.json');
    } }, [t('exportBackup')]),
    h('button', { 'class': 'wide-btn', onclick: function () {
      pickFile('.json,application/json', false, function (files) {
        files[0].text().then(function (txt) {
          var data = JSON.parse(txt);
          var s = data.state || data;
          if (!s || !Array.isArray(s.files)) throw new Error('bad');
          state.files = s.files; state.playlist = s.playlist || [];
          state.settings = Object.assign(Core.defaultSettings(), s.settings);
          if (s.bible) state.bible = s.bible;
          state.customBibles = s.customBibles || [];
          state.bibleFavs = s.bibleFavs || [];
          state.bibleRecent = s.bibleRecent || [];
          save(); render(); toast(t('imported'));
        }).catch(function () { toast(t('fileError')); });
      });
    } }, [t('importBackup')]),
    h('div', { style: 'margin:20px 0 6px;text-align:left;color:#333', text: 'Language 語言' }),
    languageSeg(),
    h('div', { 'class': 'note', text: t('moreNote') + '\n\n' + t('exportImagesHint') })
  ]);
  app.appendChild(col);
}

/* ---------------- presentation mode ---------------- */
function startPresent(startIdx) {
  var slides = playlistSlides();
  if (!slides.length) return;
  var idx = Math.max(0, Math.min(startIdx || 0, slides.length - 1));
  var blackout = view.blackout;
  var root = document.getElementById('present-root');
  var stage = h('div', { 'class': 'stage' });
  var counter = h('div', { 'class': 'counter' });
  var miniCounter = h('div', { 'class': 'mini-counter' });
  var present = h('div', { 'class': 'present' }, [stage, miniCounter,
    h('div', { 'class': 'hud' }, [
      h('button', { text: '◀', 'aria-label': 'Previous', onclick: function (e) { e.stopPropagation(); go(idx - 1); showHud(); } }),
      h('button', { text: t('black'), onclick: function (e) { e.stopPropagation(); blackout = !blackout; draw(); showHud(); } }),
      counter,
      h('button', { text: '▶', 'aria-label': 'Next', onclick: function (e) { e.stopPropagation(); go(idx + 1); showHud(); } }),
      h('button', { text: t('exit'), onclick: function (e) { e.stopPropagation(); exit(); } })
    ])]);
  root.innerHTML = '';
  root.appendChild(present);
  if (present.requestFullscreen) present.requestFullscreen().catch(function () {});
  /* Keep the screen awake while presenting (AirPlay/HDMI), where supported. */
  var wakeLock = null, presenting = true;
  function acquireWakeLock() {
    if (!presenting || wakeLock || !navigator.wakeLock) return;
    navigator.wakeLock.request('screen').then(function (lock) {
      wakeLock = lock;
      lock.addEventListener('release', function () { wakeLock = null; });
    }).catch(function () { /* unsupported / denied: degrade silently */ });
  }
  function onVisibility() {
    if (document.visibilityState === 'visible') acquireWakeLock();
  }
  acquireWakeLock();
  document.addEventListener('visibilitychange', onVisibility);
  var hudTimer = null, miniTimer = null;
  function showHud() {
    present.classList.add('show-hud');
    clearTimeout(hudTimer);
    hudTimer = setTimeout(function () { present.classList.remove('show-hud'); }, 1500);
  }
  function flashMiniCounter() {
    miniCounter.textContent = (idx + 1) + ' / ' + slides.length;
    miniCounter.classList.add('show');
    clearTimeout(miniTimer);
    miniTimer = setTimeout(function () { miniCounter.classList.remove('show'); }, 900);
  }
  function layout() {
    var s = state.settings, W = window.innerWidth, H = window.innerHeight;
    var w = W, hgt = H;
    if (s.ratio !== 'screen') {
      var r = s.ratio === '4:3' ? 4 / 3 : 16 / 9;
      if (W / H > r) { hgt = H; w = H * r; } else { w = W; hgt = W / r; }
    }
    stage.style.width = w + 'px'; stage.style.height = hgt + 'px';
    stage.style.left = ((W - w) / 2) + 'px'; stage.style.top = ((H - hgt) / 2) + 'px';
    stage.style.right = 'auto'; stage.style.bottom = 'auto';
    if (s.safeMargin) stage.style.padding = '2.5% 3.5%';
    else stage.style.padding = '0';
    stage.style.boxSizing = 'border-box';
  }
  function draw() {
    layout();
    stage.innerHTML = '';
    var face = slideFace(blackout ? { kind: 'black' } : slides[idx], state.settings);
    face.style.position = 'relative'; face.style.width = '100%'; face.style.height = '100%';
    stage.appendChild(face);
    counter.textContent = (idx + 1) + ' / ' + slides.length;
    requestAnimationFrame(function () { fitSlideText(face, state.settings); });
  }
  function go(n) {
    idx = Math.max(0, Math.min(slides.length - 1, n));
    view.selSlide = idx; draw(); flashMiniCounter(); syncOut();
  }
  function exit() {
    presenting = false;
    document.removeEventListener('visibilitychange', onVisibility);
    if (wakeLock) { wakeLock.release().catch(function () {}); wakeLock = null; }
    document.removeEventListener('keydown', onKey);
    window.removeEventListener('resize', draw);
    if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
    root.innerHTML = '';
    view.blackout = blackout;
    view.selSlide = idx;
    presentCtl = null;
    render();
    syncOut();
  }
  function onKey(e) {
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') go(idx + 1);
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') go(idx - 1);
    else if (e.key === 'b' || e.key === 'B') { blackout = !blackout; draw(); }
    else if (e.key === 'Escape') exit();
  }
  document.addEventListener('keydown', onKey);
  window.addEventListener('resize', draw);
  var touchX = null, pressTimer = null, longPressed = false;
  present.addEventListener('touchstart', function (e) {
    touchX = e.touches[0].clientX; longPressed = false;
    clearTimeout(pressTimer);
    pressTimer = setTimeout(function () { longPressed = true; showHud(); }, 500);
  }, { passive: true });
  present.addEventListener('touchmove', function () { clearTimeout(pressTimer); }, { passive: true });
  present.addEventListener('touchend', function (e) {
    clearTimeout(pressTimer);
    if (touchX == null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    touchX = null;
    if (!longPressed && Math.abs(dx) > 50) go(idx + (dx < 0 ? 1 : -1));
  }, { passive: true });
  present.addEventListener('mousedown', function () {
    longPressed = false;
    clearTimeout(pressTimer);
    pressTimer = setTimeout(function () { longPressed = true; showHud(); }, 500);
  });
  present.addEventListener('mouseup', function () { clearTimeout(pressTimer); });
  var lastCentreTap = 0;
  present.addEventListener('click', function (e) {
    if (e.target.closest('.hud') || longPressed) { longPressed = false; return; }
    var x = e.clientX / window.innerWidth;
    if (x > 0.66) go(idx + 1);
    else if (x < 0.33) go(idx - 1);
    else {
      var now = Date.now();
      if (now - lastCentreTap < 400) { showHud(); lastCentreTap = 0; }
      else lastCentreTap = now;
    }
  });
  presentCtl = {
    getIdx: function () { return idx; },
    getBlack: function () { return blackout; },
    go: function (n) { go(n); syncOut(); },
    toggleBlack: function () { blackout = !blackout; draw(); syncOut(); },
    exit: function () { exit(); }
  };
  draw(); flashMiniCounter(); syncOut();
}

/* ---------------- PowerPoint (.pptx) import, on-device ---------------- */
function unzipEntries(buffer) {
  var view8 = new Uint8Array(buffer);
  var dv = new DataView(buffer);
  var eocd = -1;
  for (var i = view8.length - 22; i >= 0 && i > view8.length - 66000; i--) {
    if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd < 0) return Promise.reject(new Error('zip'));
  var count = dv.getUint16(eocd + 10, true);
  var pos = dv.getUint32(eocd + 16, true);
  var entries = {};
  var jobs = [];
  for (var n = 0; n < count; n++) {
    if (dv.getUint32(pos, true) !== 0x02014b50) break;
    var method = dv.getUint16(pos + 10, true);
    var compSize = dv.getUint32(pos + 20, true);
    var nameLen = dv.getUint16(pos + 28, true);
    var extraLen = dv.getUint16(pos + 30, true);
    var commentLen = dv.getUint16(pos + 32, true);
    var localOff = dv.getUint32(pos + 42, true);
    var name = new TextDecoder().decode(view8.slice(pos + 46, pos + 46 + nameLen));
    pos += 46 + nameLen + extraLen + commentLen;
    (function (name, method, compSize, localOff) {
      jobs.push(function () {
        var lnLen = dv.getUint16(localOff + 26, true);
        var leLen = dv.getUint16(localOff + 28, true);
        var start = localOff + 30 + lnLen + leLen;
        var comp = view8.slice(start, start + compSize);
        if (method === 0) { entries[name] = comp; return Promise.resolve(); }
        if (method !== 8 || typeof DecompressionStream === 'undefined') {
          return Promise.reject(new Error('zip-method'));
        }
        var stream = new Blob([comp]).stream()
          .pipeThrough(new DecompressionStream('deflate-raw'));
        return new Response(stream).arrayBuffer().then(function (buf) {
          entries[name] = new Uint8Array(buf);
        });
      });
    })(name, method, compSize, localOff);
  }
  return jobs.reduce(function (p, job) { return p.then(job); }, Promise.resolve())
    .then(function () { return entries; });
}
function importPptx() {
  pickFile('.pptx,.ppt', false, function (files) {
    var file = files[0];
    if (/\.ppt$/i.test(file.name)) { toast(t('pptOld')); return; }
    file.arrayBuffer().then(unzipEntries).then(function (entries) {
      var slideNames = Object.keys(entries)
        .filter(function (n) { return /^ppt\/slides\/slide\d+\.xml$/.test(n); })
        .sort(function (a, b) {
          return parseInt(a.match(/(\d+)\.xml/)[1], 10) - parseInt(b.match(/(\d+)\.xml/)[1], 10);
        });
      if (!slideNames.length) throw new Error('no slides');
      var parser = new DOMParser();
      var slides = slideNames.map(function (name) {
        var xml = parser.parseFromString(new TextDecoder().decode(entries[name]), 'text/xml');
        var texts = [];
        xml.querySelectorAll('p').forEach(function (p) { /* a:p paragraphs */
          var line = Array.prototype.map.call(p.querySelectorAll('t'),
            function (tn) { return tn.textContent; }).join('');
          if (line.trim()) texts.push(line.trim());
        });
        var image = null;
        var relName = name.replace('ppt/slides/', 'ppt/slides/_rels/') + '.rels';
        if (entries[relName]) {
          var rels = parser.parseFromString(
            new TextDecoder().decode(entries[relName]), 'text/xml');
          var relList = rels.querySelectorAll('Relationship');
          for (var i = 0; i < relList.length; i++) {
            var target = relList[i].getAttribute('Target') || '';
            if (/media\//.test(target)) {
              var mediaPath = 'ppt/' + target.replace(/^\.\.\//, '');
              var bytes = entries[mediaPath];
              if (bytes) {
                var ext = mediaPath.split('.').pop().toLowerCase();
                var mime = ext === 'png' ? 'image/png' : ext === 'gif' ? 'image/gif' : 'image/jpeg';
                var bin = '';
                for (var j = 0; j < bytes.length; j += 8192) {
                  bin += String.fromCharCode.apply(null, bytes.slice(j, j + 8192));
                }
                image = 'data:' + mime + ';base64,' + btoa(bin);
                break;
              }
            }
          }
        }
        return { texts: texts, image: image };
      });
      state.files.push({ id: Core.uid(), type: 'pptx',
        title: file.name.replace(/\.pptx$/i, ''), slides: slides });
      save(); render(); toast(t('pptxWarn'));
    }).catch(function () { toast(t('fileError')); });
  });
}

/* ---------------- export slides as PNG images ---------------- */
function renderSlideCanvas(slide, W, H) {
  var s = state.settings;
  var c = document.createElement('canvas');
  c.width = W; c.height = H;
  var ctx = c.getContext('2d');
  function drawText() {
    var lines = slide.lines || [];
    if (!lines.length && !slide.footer) return Promise.resolve();
    var size = s.size * (H / 768);
    ctx.textAlign = s.align;
    var x = s.align === 'left' ? W * 0.06 : s.align === 'right' ? W * 0.94 : W / 2;
    function fits(sz) {
      ctx.font = '600 ' + sz + 'px ' + s.font + ',Helvetica,Arial,sans-serif';
      return lines.every(function (l) { return ctx.measureText(l).width <= W * 0.9; }) &&
        lines.length * sz * 1.35 <= H * 0.86;
    }
    while (!fits(size) && size > 12) size *= 0.95;
    ctx.font = '600 ' + size + 'px ' + s.font + ',Helvetica,Arial,sans-serif';
    ctx.fillStyle = s.textColor;
    if (s.shadow > 0) {
      ctx.shadowColor = s.shadowColor;
      ctx.shadowBlur = s.shadow * 3; ctx.shadowOffsetX = s.shadow; ctx.shadowOffsetY = s.shadow;
    }
    var totalH = lines.length * size * 1.35;
    var y = (H - totalH) / 2 + size;
    lines.forEach(function (l) { ctx.fillText(l, x, y); y += size * 1.35; });
    ctx.shadowBlur = 0; ctx.shadowOffsetX = 0; ctx.shadowOffsetY = 0;
    if (slide.footer) {
      ctx.font = Math.max(20, size * 0.45) + 'px ' + s.font + ',Helvetica,Arial,sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(slide.footer, W / 2, H * 0.95);
    }
    return Promise.resolve();
  }
  function drawImageCover(url, cover) {
    return new Promise(function (res) {
      var img = new Image();
      img.onload = function () {
        var scale = cover ? Math.max(W / img.width, H / img.height)
                          : Math.min(W / img.width, H / img.height);
        var w = img.width * scale, hgt = img.height * scale;
        ctx.drawImage(img, (W - w) / 2, (H - hgt) / 2, w, hgt);
        res();
      };
      img.onerror = function () { res(); };
      img.src = url;
    });
  }
  var chain = Promise.resolve();
  if (slide.kind === 'black') { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); }
  else if (slide.kind === 'image' && slide.image) {
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
    chain = drawImageCover(slide.image, false);
  } else {
    if (s.bgType === 'fade') {
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, s.bgColor); g.addColorStop(1, s.bgColor2);
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    } else if (s.bgType === 'photos' && s.bgImage) {
      chain = drawImageCover(s.bgImage, true);
    } else {
      ctx.fillStyle = s.bgColor; ctx.fillRect(0, 0, W, H);
    }
    if (slide.image) chain = chain.then(function () { return drawImageCover(slide.image, false); });
    chain = chain.then(drawText);
  }
  return chain.then(function () { return c; });
}
function exportImages() {
  var slides = playlistSlides();
  if (!slides.length) { toast(t('emptyPlaylist')); return; }
  var W = state.settings.ratio === '4:3' ? 1600 : 1920;
  var H = state.settings.ratio === '4:3' ? 1200 : 1080;
  var files = [];
  var chain = Promise.resolve();
  slides.forEach(function (slide, i) {
    chain = chain.then(function () {
      return renderSlideCanvas(slide, W, H).then(function (canvas) {
        return new Promise(function (res) {
          canvas.toBlob(function (blob) {
            blob.arrayBuffer().then(function (buf) {
              files.push({ name: 'slide-' + String(i + 1).padStart(3, '0') + '.png',
                           data: new Uint8Array(buf) });
              res();
            });
          }, 'image/png');
        });
      });
    });
  });
  chain.then(function () {
    download(new Blob([Core.zipStore(files)], { type: 'application/zip' }),
      'playlist-slides.zip');
    toast(t('exportImagesHint'));
  });
}

window.__presenterTest = { unzipEntries: unzipEntries };


/* ---------------- split-screen + phone remote (v1.2.0) ----------------
   (A) Extended display: ?present=1&split=1 window shows slides only;
       this window becomes the controller. Sync via BroadcastChannel,
       localStorage 'storage' event as fallback.
   (B) Phone remote: WebRTC data channel via PeerJS. The free PeerJS
       cloud broker is used for signalling only; slide content travels
       over the encrypted peer-to-peer channel (TURN relay, still
       encrypted, only if a direct path is blocked). Pairing code is
       12 chars (~59 bits), expires in 10 min unused, one remote only,
       host must accept, disconnect kills the code. Remote commands are
       whitelisted in Core.isRemoteCommand — playback only. */
var WIN_ID = Core.uid();
var MODE = 'main'; /* main | present | remote */
var presentCtl = null; /* set while full-screen presenting on this device */
var liveChan = null;
try { liveChan = new BroadcastChannel('presenter-live-v1'); } catch (e) {}
var syncTimer = null;
function liveSnapshot() {
  var idx = presentCtl ? presentCtl.getIdx() : view.selSlide;
  var black = presentCtl ? presentCtl.getBlack() : view.blackout;
  return { type: 'sync', src: WIN_ID, idx: idx, blackout: !!black,
           presenting: !!presentCtl, state: state, lang: lang, ts: Date.now() };
}
function syncOut() {
  if (MODE !== 'main') return;
  clearTimeout(syncTimer);
  syncTimer = setTimeout(function () {
    var msg = liveSnapshot();
    if (liveChan) { try { liveChan.postMessage(msg); } catch (e) {} }
    try { localStorage.setItem('presenter-live', JSON.stringify(msg)); }
    catch (e) { /* images too big for localStorage: BroadcastChannel already sent */
      try {
        var light = { type: 'sync', src: WIN_ID, idx: msg.idx, blackout: msg.blackout,
                      presenting: msg.presenting, lang: lang, ts: msg.ts };
        localStorage.setItem('presenter-live', JSON.stringify(light));
      } catch (e2) {}
    }
    sendRemoteState();
  }, 60);
}
function applyCommand(msg) {
  if (!Core.isRemoteCommand(msg)) return;
  var slides = playlistSlides();
  if (!slides.length && msg.cmd !== 'exit') return;
  if (msg.cmd === 'exit') { if (presentCtl) presentCtl.exit(); return; }
  if (msg.cmd === 'black') {
    if (presentCtl) presentCtl.toggleBlack();
    else { view.blackout = !view.blackout; render(); }
    return;
  }
  var cur = presentCtl ? presentCtl.getIdx() : view.selSlide;
  var n = msg.cmd === 'next' ? cur + 1 : msg.cmd === 'prev' ? cur - 1 : msg.idx;
  n = Core.clampSlideIndex(n, slides.length);
  if (presentCtl) presentCtl.go(n);
  else { view.selSlide = n; view.blackout = false; render(); }
  syncOut();
}
function onLiveMessage(msg) {
  if (!msg || msg.src === WIN_ID) return;
  if (MODE === 'present' && msg.type === 'sync') {
    if (msg.state && msg.state.files) {
      state = msg.state;
      state.settings = Object.assign(Core.defaultSettings(), msg.state.settings);
    }
    presentWin.idx = msg.idx || 0;
    presentWin.blackout = !!msg.blackout;
    drawPresentWindow();
  } else if (MODE === 'main' && msg.type === 'cmd') {
    applyCommand(msg);
  }
}
if (liveChan) liveChan.onmessage = function (e) { onLiveMessage(e.data); };
window.addEventListener('storage', function (e) {
  if (e.key === 'presenter-live' && e.newValue) {
    try { onLiveMessage(JSON.parse(e.newValue)); } catch (err) {}
  }
});

/* ---- (A) presentation window: slides only, no HUD ---- */
var presentWin = { idx: 0, blackout: false, stage: null };
function drawPresentWindow() {
  if (!presentWin.stage) return;
  var slides = playlistSlides();
  var stage = presentWin.stage;
  var s = state.settings, W = window.innerWidth, H = window.innerHeight;
  var w = W, hgt = H;
  if (s.ratio !== 'screen') {
    var r = s.ratio === '4:3' ? 4 / 3 : 16 / 9;
    if (W / H > r) { hgt = H; w = H * r; } else { w = W; hgt = W / r; }
  }
  stage.style.width = w + 'px'; stage.style.height = hgt + 'px';
  stage.style.left = ((W - w) / 2) + 'px'; stage.style.top = ((H - hgt) / 2) + 'px';
  stage.style.padding = s.safeMargin ? '2.5% 3.5%' : '0';
  stage.style.boxSizing = 'border-box';
  stage.innerHTML = '';
  var idx = Core.clampSlideIndex(presentWin.idx, slides.length);
  var slide = presentWin.blackout || !slides.length ? { kind: 'black' } : slides[idx];
  var face = slideFace(slide, s);
  face.style.position = 'relative'; face.style.width = '100%'; face.style.height = '100%';
  stage.appendChild(face);
  requestAnimationFrame(function () { fitSlideText(face, s); });
}
function initPresentWindow() {
  MODE = 'present';
  document.title = t('presentWindow');
  var app = document.getElementById('app');
  app.innerHTML = '';
  app.className = 'present-window';
  app.style.paddingBottom = '0';
  var root = h('div', { 'class': 'present present-clean' });
  presentWin.stage = h('div', { 'class': 'stage' });
  root.appendChild(presentWin.stage);
  app.appendChild(root);
  try {
    var last = JSON.parse(localStorage.getItem('presenter-live'));
    if (last && last.state && last.state.files) {
      state = last.state;
      state.settings = Object.assign(Core.defaultSettings(), last.state.settings);
      presentWin.idx = last.idx || 0;
      presentWin.blackout = !!last.blackout;
    }
  } catch (e) {}
  drawPresentWindow();
  window.addEventListener('resize', drawPresentWindow);
  document.addEventListener('keydown', function (e) {
    var cmd = null;
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') cmd = { type: 'cmd', cmd: 'next' };
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') cmd = { type: 'cmd', cmd: 'prev' };
    else if (e.key === 'b' || e.key === 'B') cmd = { type: 'cmd', cmd: 'black' };
    if (cmd) {
      cmd.src = WIN_ID;
      if (liveChan) { try { liveChan.postMessage(cmd); } catch (err) {} }
      try { localStorage.setItem('presenter-live-cmd', JSON.stringify(cmd)); } catch (err) {}
    }
  });
  if (navigator.wakeLock) {
    var acquire = function () { navigator.wakeLock.request('screen').catch(function () {}); };
    acquire();
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') acquire();
    });
  }
  /* ask controller for a fresh snapshot */
  var hello = { type: 'hello', src: WIN_ID };
  if (liveChan) { try { liveChan.postMessage(hello); } catch (e) {} }
}
window.addEventListener('storage', function (e) {
  if (MODE === 'main' && e.key === 'presenter-live-cmd' && e.newValue) {
    try { onLiveMessage(JSON.parse(e.newValue)); } catch (err) {}
  }
});
if (liveChan) {
  var prevOnMsg = liveChan.onmessage;
  liveChan.onmessage = function (e) {
    if (MODE === 'main' && e.data && e.data.type === 'hello' && e.data.src !== WIN_ID) syncOut();
    else if (prevOnMsg) prevOnMsg(e);
  };
}

/* ---- (A) controller view on the iPad ---- */
function slideTitleAt(slides, i) {
  var f = slides[i] && fileById(slides[i].itemId);
  return f ? f.title : '';
}
function previewBox(slide, label) {
  var box = h('div', { 'class': 'ctl-preview' });
  box.appendChild(h('div', { 'class': 'ctl-label', text: label }));
  var stage = h('div', { 'class': 'ctl-stage' });
  if (slide) {
    var face = slideFace(slide, state.settings);
    stage.appendChild(face);
  } else {
    stage.appendChild(h('div', { 'class': 'ctl-none', text: '—' }));
  }
  box.appendChild(stage);
  return box;
}
function renderControl(app) {
  var slides = playlistSlides();
  view.selSlide = Core.clampSlideIndex(view.selSlide, slides.length);
  var idx = view.selSlide;
  app.appendChild(navbar(t('control'),
    h('button', { text: '‹ ' + t('playlist'), onclick: function () {
      view.control = false; render(); } }), null,
    h('button', { text: view.blackout ? t('playlist') : t('black'), onclick: function () {
      view.blackout = !view.blackout; render(); syncOut(); } })));
  var wrap = h('div', { 'class': 'ctl-wrap' });
  var previews = h('div', { 'class': 'ctl-previews' }, [
    previewBox(view.blackout ? { kind: 'black' } : slides[idx],
      t('current') + ' · ' + (slides.length ? (idx + 1) + ' / ' + slides.length : '0') +
      (slideTitleAt(slides, idx) ? ' · ' + slideTitleAt(slides, idx) : '')),
    previewBox(slides[idx + 1], t('nextUp') +
      (slideTitleAt(slides, idx + 1) ? ' · ' + slideTitleAt(slides, idx + 1) : ''))
  ]);
  wrap.appendChild(previews);
  wrap.appendChild(h('div', { 'class': 'ctl-buttons' }, [
    h('button', { 'class': 'ctl-big', text: '◀ ' + t('prevSlide'), onclick: function () {
      applyCommand({ type: 'cmd', cmd: 'prev' }); } }),
    h('button', { 'class': 'ctl-big' + (view.blackout ? ' on' : ''), text: t('black'), onclick: function () {
      applyCommand({ type: 'cmd', cmd: 'black' }); } }),
    h('button', { 'class': 'ctl-big', text: t('nextSlide') + ' ▶', onclick: function () {
      applyCommand({ type: 'cmd', cmd: 'next' }); } })
  ]));
  wrap.appendChild(h('div', { 'class': 'split-toolbar' }, [
    h('button', { text: t('openPresentWindow'), onclick: openPresentWindow }),
    h('button', { text: t('phoneRemote'), onclick: openRemoteSheet })
  ]));
  /* jump list: one row per playlist item + slide numbers */
  var list = h('div', { 'class': 'ctl-list' });
  var cursor = 0;
  playlistFiles().forEach(function (f) {
    var count = Core.buildSlides([f], state.settings).length;
    var first = cursor;
    cursor += count;
    list.appendChild(h('div', { 'class': 'file-row' + (idx >= first && idx < first + count ? ' ctl-active' : ''),
      onclick: function () { applyCommand({ type: 'cmd', cmd: 'goto', idx: first }); } }, [
      h('div', { 'class': 'grow' }, [
        h('div', { 'class': 'ftitle', text: f.title }),
        h('div', { 'class': 'fsub', text: firstLine(f) })
      ]),
      h('div', { 'class': 'ctl-range', text: (first + 1) + '–' + (first + count) })
    ]));
    var nums = h('div', { 'class': 'ctl-nums' });
    for (var i = 0; i < count; i++) {
      (function (n) {
        nums.appendChild(h('button', { 'class': n === idx ? 'on' : '', text: String(n + 1),
          onclick: function () { applyCommand({ type: 'cmd', cmd: 'goto', idx: n }); } }));
      })(first + i);
    }
    list.appendChild(nums);
  });
  if (!slides.length) {
    list.appendChild(h('div', { 'class': 'empty' }, [t('emptyPlaylist')]));
  }
  wrap.appendChild(list);
  wrap.appendChild(h('div', { 'class': 'note ctl-note', text: t('splitHelp') }));
  app.appendChild(wrap);
  fitAllFaces(app);
}
function openPresentWindow() {
  var url = location.pathname + '?present=1&split=1&lang=' + encodeURIComponent(lang);
  var win = window.open(url, 'presenter-present', 'width=1280,height=720');
  view.control = true;
  render();
  setTimeout(syncOut, 600);
  setTimeout(syncOut, 1600);
  if (!win) toast(t('splitHelp').split('\n')[0]);
}

/* ---- (B) phone remote: host (iPad) ---- */
var remoteHost = { peer: null, conn: null, code: null, expires: 0, timer: null, status: '' };
function genPairingCode() {
  var bytes = new Uint8Array(24);
  if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(bytes);
  else for (var i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
  return Core.pairingCodeFromBytes(bytes, 12);
}
function remoteStatePayload() {
  var slides = playlistSlides();
  var idx = presentCtl ? presentCtl.getIdx() : view.selSlide;
  return { type: 'state', idx: idx,
    blackout: !!(presentCtl ? presentCtl.getBlack() : view.blackout),
    presenting: !!presentCtl, lang: lang,
    settings: Object.assign({}, state.settings, { bgImage: null }),
    slides: slides.map(function (s) {
      return { kind: s.kind, lines: s.lines || [], footer: s.footer || '',
               itemId: s.itemId, title: slideTitleAt(slides, slides.indexOf(s)) };
    }) };
}
var remoteSendTimer = null;
function sendRemoteState() {
  if (!remoteHost.conn || !remoteHost.conn.open) return;
  clearTimeout(remoteSendTimer);
  remoteSendTimer = setTimeout(function () {
    try { remoteHost.conn.send(remoteStatePayload()); } catch (e) {}
  }, 80);
}
function stopRemoteHost(silent) {
  clearTimeout(remoteHost.timer);
  if (remoteHost.conn) { try { remoteHost.conn.close(); } catch (e) {} }
  if (remoteHost.peer) { try { remoteHost.peer.destroy(); } catch (e) {} }
  remoteHost = { peer: null, conn: null, code: null, expires: 0, timer: null, status: '' };
  if (!silent) toast(t('remoteDisconnected'));
}
function qrCanvas(text, size) {
  var canvas = document.createElement('canvas');
  try {
    var qr = qrcode(0, 'M');
    qr.addData(text);
    qr.make();
    var count = qr.getModuleCount();
    var cell = Math.max(2, Math.floor(size / (count + 8)));
    canvas.width = canvas.height = cell * (count + 8);
    var ctx = canvas.getContext('2d');
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#000';
    for (var r = 0; r < count; r++) {
      for (var c = 0; c < count; c++) {
        if (qr.isDark(r, c)) ctx.fillRect((c + 4) * cell, (r + 4) * cell, cell, cell);
      }
    }
  } catch (e) { /* code text below still works */ }
  return canvas;
}
function peerOptions() {
  /* Default: free PeerJS cloud broker (signalling only). A church can
     self-host PeerServer and pass ?peerhost=example.org&peerport=443
     &peerpath=/peerjs&peersecure=1 — carried into the QR link. */
  var q = new URLSearchParams(location.search);
  if (!q.get('peerhost')) return { debug: 0 };
  return { debug: 0, host: q.get('peerhost'),
    port: parseInt(q.get('peerport') || '443', 10),
    path: q.get('peerpath') || '/peerjs',
    secure: q.get('peersecure') !== '0' };
}
function peerParamsSuffix() {
  var q = new URLSearchParams(location.search);
  if (!q.get('peerhost')) return '';
  return '&peerhost=' + encodeURIComponent(q.get('peerhost')) +
    '&peerport=' + encodeURIComponent(q.get('peerport') || '443') +
    '&peerpath=' + encodeURIComponent(q.get('peerpath') || '/peerjs') +
    '&peersecure=' + encodeURIComponent(q.get('peersecure') || '1');
}
function openRemoteSheet() {
  if (typeof Peer === 'undefined') { toast(t('connFailed')); return; }
  stopRemoteHost(true);
  var code = genPairingCode();
  remoteHost.code = code;
  remoteHost.expires = Date.now() + 10 * 60 * 1000;
  remoteHost.status = t('connecting');
  var url = location.origin + location.pathname + '?remote=' + code +
            '&lang=' + encodeURIComponent(lang) + peerParamsSuffix();
  var statusEl = h('div', { 'class': 'remote-status', text: t('remoteWaiting') });
  var sheet = h('div', { 'class': 'remote-sheet' }, [
    h('h3', { text: t('phoneRemote') }),
    qrCanvas(url, 264),
    h('div', { 'class': 'remote-code', text: code.slice(0, 4) + ' ' + code.slice(4, 8) + ' ' + code.slice(8) }),
    h('div', { 'class': 'remote-hint', text: t('scanQr') }),
    statusEl,
    h('div', { 'class': 'remote-note', text: t('remoteNote') }),
    h('button', { 'class': 'wide-btn', text: t('disconnectRemote'), onclick: function () {
      stopRemoteHost(); closeSheet(); } }),
    h('button', { 'class': 'wide-btn', text: t('done'), onclick: closeSheet })
  ]);
  openSheet(sheet);
  var peer = new Peer('presenter-hk-' + code.toLowerCase(), peerOptions());
  remoteHost.peer = peer;
  remoteHost.timer = setTimeout(function () {
    if (!remoteHost.conn) {
      stopRemoteHost(true);
      statusEl.textContent = t('remoteExpired');
    }
  }, 10 * 60 * 1000);
  peer.on('open', function () { statusEl.textContent = t('remoteWaiting'); });
  peer.on('error', function () {
    if (!remoteHost.conn) statusEl.textContent = t('connFailed');
  });
  peer.on('connection', function (conn) {
    if (remoteHost.conn || Date.now() > remoteHost.expires) {
      try { conn.close(); } catch (e) {}
      return;
    }
    /* host must accept before any control is possible */
    var acceptBox = h('div', { 'class': 'remote-sheet' }, [
      h('h3', { text: t('phoneRemote') }),
      h('div', { 'class': 'remote-hint', text: t('acceptRemote') }),
      h('button', { 'class': 'wide-btn strong', text: t('allow'), onclick: function () {
        remoteHost.conn = conn;
        clearTimeout(remoteHost.timer);
        conn.on('open', function () { sendRemoteState(); });
        conn.on('data', function (msg) { applyCommand(msg); sendRemoteState(); });
        conn.on('close', function () {
          remoteHost.conn = null;
          toast(t('remoteDisconnected'));
        });
        closeSheet();
        toast(t('remoteConnected'));
        sendRemoteState();
      } }),
      h('button', { 'class': 'wide-btn', text: t('deny'), onclick: function () {
        try { conn.close(); } catch (e) {}
        closeSheet();
      } })
    ]);
    openSheet(acceptBox);
  });
}

/* ---- (B) phone remote: client (phone) ---- */
var remoteClient = { peer: null, conn: null, data: null, status: '' };
function renderRemote() {
  MODE = 'remote';
  document.title = t('remoteTitle');
  var app = document.getElementById('app');
  app.innerHTML = '';
  app.className = 'remote';
  app.style.paddingBottom = '0';
  var params = new URLSearchParams(location.search);
  var code = Core.normalizePairingCode(params.get('remote') || '');
  var wrap = h('div', { 'class': 'remote-wrap' });
  wrap.appendChild(h('h2', { 'class': 'remote-title', text: t('remoteTitle') }));
  var statusEl = h('div', { 'class': 'remote-status', text: remoteClient.status || '' });
  wrap.appendChild(statusEl);
  var body = h('div', { 'class': 'remote-body' });
  wrap.appendChild(body);
  app.appendChild(wrap);

  function setStatus(s) { remoteClient.status = s; statusEl.textContent = s; }
  function drawBody() {
    body.innerHTML = '';
    var d = remoteClient.data;
    if (!d) return;
    var slides = d.slides || [];
    var idx = Core.clampSlideIndex(d.idx, slides.length);
    var savedSettings = state.settings;
    state.settings = Object.assign(Core.defaultSettings(), d.settings);
    body.appendChild(h('div', { 'class': 'ctl-previews remote-previews' }, [
      previewBox(d.blackout ? { kind: 'black' } : slides[idx],
        t('current') + ' · ' + (slides.length ? (idx + 1) + ' / ' + slides.length : '0') +
        (slides[idx] && slides[idx].title ? ' · ' + slides[idx].title : '')),
      previewBox(slides[idx + 1], t('nextUp') +
        (slides[idx + 1] && slides[idx + 1].title ? ' · ' + slides[idx + 1].title : ''))
    ]));
    state.settings = savedSettings;
    function cmd(c, extra) {
      if (remoteClient.conn && remoteClient.conn.open) {
        remoteClient.conn.send(Object.assign({ type: 'cmd', cmd: c }, extra || {}));
      }
    }
    body.appendChild(h('div', { 'class': 'ctl-buttons' }, [
      h('button', { 'class': 'ctl-big', text: '◀ ' + t('prevSlide'),
        onclick: function () { cmd('prev'); } }),
      h('button', { 'class': 'ctl-big' + (d.blackout ? ' on' : ''), text: t('black'),
        onclick: function () { cmd('black'); } }),
      h('button', { 'class': 'ctl-big', text: t('nextSlide') + ' ▶',
        onclick: function () { cmd('next'); } })
    ]));
    var list = h('div', { 'class': 'ctl-list' });
    var seen = {};
    slides.forEach(function (s, i) {
      if (seen[s.itemId]) return;
      seen[s.itemId] = true;
      var count = slides.filter(function (x) { return x.itemId === s.itemId; }).length;
      list.appendChild(h('div', { 'class': 'file-row' + (idx >= i && idx < i + count ? ' ctl-active' : ''),
        onclick: function () { cmd('goto', { idx: i }); } }, [
        h('div', { 'class': 'grow' }, [
          h('div', { 'class': 'ftitle', text: s.title || '' }),
          h('div', { 'class': 'fsub', text: (s.lines || [])[0] || '' })
        ]),
        h('div', { 'class': 'ctl-range', text: (i + 1) + '–' + (i + count) })
      ]));
      var nums = h('div', { 'class': 'ctl-nums' });
      for (var n = i; n < i + count; n++) {
        (function (nn) {
          nums.appendChild(h('button', { 'class': nn === idx ? 'on' : '', text: String(nn + 1),
            onclick: function () { cmd('goto', { idx: nn }); } }));
        })(n);
      }
      list.appendChild(nums);
    });
    body.appendChild(list);
    body.appendChild(h('button', { 'class': 'wide-btn remote-exit', text: t('exit') + ' · ' + t('present'),
      onclick: function () { cmd('exit'); } }));
    fitAllFaces(body);
  }
  function connect(c) {
    if (!Core.isValidPairingCode(c)) { setStatus(t('connFailed')); return; }
    if (typeof Peer === 'undefined') { setStatus(t('connFailed')); return; }
    setStatus(t('connecting'));
    if (remoteClient.peer) { try { remoteClient.peer.destroy(); } catch (e) {} }
    var peer = new Peer(peerOptions());
    remoteClient.peer = peer;
    peer.on('open', function () {
      var conn = peer.connect('presenter-hk-' + c.toLowerCase(),
        { reliable: true, metadata: { role: 'remote' } });
      remoteClient.conn = conn;
      var failTimer = setTimeout(function () {
        if (!remoteClient.data) setStatus(t('connFailed'));
      }, 20000);
      conn.on('open', function () { setStatus(t('remoteWaiting')); });
      conn.on('data', function (msg) {
        if (msg && msg.type === 'state') {
          clearTimeout(failTimer);
          remoteClient.data = msg;
          setStatus(t('remoteConnected'));
          drawBody();
        }
      });
      conn.on('close', function () {
        remoteClient.data = null;
        setStatus(t('hostGone'));
        drawBody();
      });
      conn.on('error', function () { setStatus(t('connFailed')); });
    });
    peer.on('error', function () { setStatus(t('connFailed')); });
  }
  if (Core.isValidPairingCode(code)) {
    connect(code);
  } else {
    var input = h('input', { 'class': 'remote-input', type: 'text',
      placeholder: t('enterCode'), autocapitalize: 'characters', autocomplete: 'off' });
    body.appendChild(input);
    body.appendChild(h('button', { 'class': 'wide-btn strong', text: t('connect'),
      onclick: function () { connect(Core.normalizePairingCode(input.value)); } }));
    body.appendChild(h('div', { 'class': 'remote-note', text: t('remoteNote') }));
  }
  if (navigator.wakeLock) {
    var acquire = function () { navigator.wakeLock.request('screen').catch(function () {}); };
    acquire();
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') acquire();
    });
  }
}

/* ---------------- demo seed (screenshots / first try) ---------------- */
function seedDemo() {
  if (state.files.length) return;
  var amazing = { id: Core.uid(), type: 'text', title: 'Amazing Grace',
    body: 'Amazing Grace! How sweet the sound\nThat saved a wretch like me!\nI once was lost, but now am found\nWas blind, but now I see.\n\n\'Twas Grace that taught my heart to fear\nAnd Grace, my fears relieved\nHow precious did that Grace appear\nThe hour I first believed' };
  var psalm = { id: Core.uid(), type: 'text', title: 'Psalm 23 (WEB)',
    body: 'Yahweh is my shepherd;\nI shall lack nothing.\nHe makes me lie down in green pastures.\nHe leads me beside still waters.\n\nHe restores my soul.\nHe guides me in the paths of righteousness\nfor his name\'s sake.' };
  state.files = [amazing, psalm];
  state.playlist = [{ id: Core.uid(), fileId: amazing.id },
                    { id: Core.uid(), fileId: psalm.id }];
  save();
}

/* ---------------- init ---------------- */
load().then(function () {
  var params = new URLSearchParams(location.search);
  if (params.get('demo') === '1') seedDemo();
  if (params.get('lang')) {
    lang = params.get('lang');
    localStorage.setItem('presenter-lang', lang);
  }
  if (params.get('tab')) view.tab = params.get('tab');
  if (params.get('file') === '1' && state.files.length) view.fileId = state.files[0].id;
  if (params.get('edit') === '1') view.editMode = true;
  if (params.get('split') === '1' && params.get('present') === '1') { initPresentWindow(); return; }
  if (params.has('remote')) { renderRemote(); return; }
  if (params.get('control') === '1') view.control = true;
  render();
  if (params.get('present') === '1') startPresent(0);
});
if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
  navigator.serviceWorker.register('sw.js').catch(function () {});
}
})();
