# 角落　How Well Do You Know WordPress?

## 《上線前健檢》

11 月 26 日凌晨三點十八分，室友阿哲剛把部落格搬上新主機，明天正式切 DNS 前請懂資安的你從外面試打一次。首頁先掛著維修公告與舊裁圖，阿哲想確認站台有沒有漏關的洞，也順便測內部還原 API 能不能把 11 月 12 日的快照拉回來。

你要依序找出四個設定疏失並觸發還原，最後把印表機印出的檢測回條交給他修。考的是 HTTP 與 OWASP。桌上的舊手機已上鎖，不影響通關，想看背景故事可從登入後的未公開草稿找密碼。

在專案目錄執行 `make play`，再開啟[阿哲的書桌](http://127.0.0.1:18791/desk/)。也可以用 Go 1.24 以上版本執行下列指令。

```sh
go run ./cmd/play --dev --no-open
```

書桌是 3D 場景，螢幕上是真的站台，網址列可以自己輸入路徑。主機上有終端機和 HTTP 請求工具。四個關卡都能在遊戲外用 curl、Python 或瀏覽器 DevTools 直接完成，過關時書桌、手機和印表機會即時反應。主機終端機讀不到 root 權限的設定與備份，機密要從網站端點拿。

伺服器預設只聽 `127.0.0.1:18791`。期末展示或分組測試可以改成 `go run ./cmd/play --addr 0.0.0.0:18791`。所有檔案都在 Go 的記憶體裡，不碰真實目錄。重新啟動或從選單按「重新開始」就會重置。進度存在伺服器，瀏覽器只記音效和提示狀態。

教室裡可直接使用 `make release-play` 產生的 `dist/corner-play-windows-amd64.zip` 或 `dist/corner-play-linux-amd64.zip`。壓縮檔含執行檔、[玩家說明](docs/README-play.txt)和授權檔。玩家不必安裝 Go、Node.js 或 WordPress。

完成後，印表機會印出回條，Flag 可以複製，也能下載 `corner-receipt.json`（內容就是 `/api/receipt` 的 JSON，不含程式碼）。

開發時，`--dev` 會直接讀 [遊戲介面](internal/restore/www/)，改完重新整理即可。非 dev 模式會把介面編進執行檔，改完要重新建置。要改 [3D 場景](tools/room/restore/)，請先 `npm ci --prefix tools/room`，再用 `make play-scene` 重新打包。模型或鏡頭改動後用 `make play-stills` 更新固定視角。下方的 Playwright 安裝步驟也適用於這版。執行 `make test-play` 測試完整流程，`make test-play-3d` 另測 WebGL。

[出題筆記](docs/RESTORE.md)含完整解法，[教學走查](docs/WALKTHROUGH.md)是課堂節奏。以下各版可獨立試玩，網址與存檔分開。

## 立體書試玩《19:51》

執行 `make book`，開啟[阿哲的書桌](http://127.0.0.1:18790/)。沒有 Make 時可以執行 `go run ./cmd/book --dev --no-open`。這一段可以單獨玩，進度存在同一個瀏覽器，不會改動兩個舊版的存檔。

桌上有一本還沒印完的立體書。先看手機，猜猜阿哲回訊息時在哪裡。兩版的故事相同，右上角選單可以切換，進度各自保留。

- [Web 實作版](http://127.0.0.1:18790/)是預設入口。從模擬 WordPress 的文章校樣取出資料，在瀏覽器裡用 JavaScript 和 Web Crypto 還原列印檔。也能下載 ZIP，改用 Python 或其他語言。不必安裝 Node.js。
- [故事版](http://127.0.0.1:18790/?mode=story)沿用舊版存檔。主機裡有離線工作台，可以用滑鼠或觸控完成列印。

發給同學時請附上[玩家說明](docs/README-book.txt)。兩版的票根可以分辨，實作版請另存這一局交回的 `reply.jwe` 和自己的程式碼。

`make release-book` 會產生 `dist/corner-1951-windows-amd64.zip` 和 `dist/corner-1951-linux-amd64.zip`。發給同學時，選符合他們電腦的壓縮檔即可。開發版使用 Go 1.24 以上，第一次建置要取得 go-jose。玩家開啟打包好的執行檔就可以玩。

前端原始碼在 [tools/room/book](tools/room/book/)。若要改前端，先執行 `npm ci --prefix tools/room`，改完執行 `make book-scene`。若變更鏡頭或模型，請再用 `make book-stills` 更新固定視角和點擊位置。兩套瀏覽器測試共用 `internal/app/testdata` 的 Playwright，安裝方法見下方。執行 `make test-book` 可測試遊戲從開場、處理列印檔到取得票根的流程。

[試玩評估](docs/PLAYTEST.md)整理了舊版的實測結果和四款解謎遊戲的設計取捨。[出題筆記](docs/BOOK.md)包含劇透，請玩完再看。

## 推理版

在專案目錄執行 `make challenge`，然後開啟[推理版案情板](http://127.0.0.1:18789/)。沒有 Make 也可以執行以下指令。

```sh
go run . --challenge --dev --no-open --addr=127.0.0.1:18789
```

先讀交接單，對照舊站文章找出兩筆修訂紀錄。在試算區點一下字串，就能用鍵盤移動游標和刪字。每章解出的編號都要自己填入「輸入 Flag」。提示分成三則，可以逐一展開。

第二章可以拖曳視角，點選桌上的電腦主機。輸入 `help` 會列出紙帶機的指令。這台電腦只會讀取遊戲提供的紙帶。上課用的電腦如果不支援 WebGL 2，瀏覽器會顯示同一間房間的固定視角。按「桌上物件」也能用鍵盤逐件查看。

第三章需要核對回條、私訊和部署紀錄。搜尋欄可以輸入訊息內容，也能用 `月/日 時:分` 找出同一分鐘的訊息。回條上可以圈字。第一章的按鍵紀錄和第三章的回條都能下載成文字檔。

推理版使用自己的存檔 `corner-challenge.json`。只有通關進度和結局可以匯出。筆記、圈選、試算和終端機紀錄會留在目前的瀏覽器，重置時一併清除。原版進度不受影響。

### 發給同學

`make release-challenge` 會把遊戲、[玩家說明](docs/README-challenge.txt)和授權檔打包。依照作業系統擇一解壓縮，直接開啟執行檔即可。推理版使用本機驗證，不需要架站或安裝 Node.js。

| 系統 | 壓縮檔 | 啟動方式 |
|---|---|---|
| Windows x64 | `dist/corner-challenge-windows-amd64.zip` | 開啟 `corner-challenge.exe` |
| Linux x86-64 | `dist/corner-challenge-linux-amd64.zip` | 執行 `./corner-challenge` |

[出題筆記](docs/PUZZLES.md)包含推理過程。這份文件只留在專案裡。

## 原版

Windows 直接開啟 `storyctf.exe`。Linux 在執行檔所在的目錄執行 `./storyctf`。遊戲會開啟 [案情板](http://127.0.0.1:18787/)。如果瀏覽器沒有自動開啟，請使用終端機列出的網址。

遊玩時請讓程式繼續執行。要結束遊戲，在終端機按 Ctrl+C。下次用同一個瀏覽器開啟原本的網址，就可以接著玩。

- 按「開啟備份」讀文章。想看提示時，回到案情板，點選正在玩的章節。
- 找到 Flag 以後，按旁邊的驗證按鈕。也可以把整段複製到案情板的「輸入 Flag」。
- 在「還原預覽」裡，可以選日期、搜尋對話，或從部署紀錄跳到當時的訊息。用手機玩時，點畫面上方的分頁就能切換。
- 最後選出首頁原本的照片。還原後，公開頁面只會顯示阿哲發表過的文章，草稿與私訊仍留在後台。

## 啟動原版的開發伺服器

原始碼需要 Go 1.24 以上。請在有 `go.mod` 的目錄執行下列指令。

```sh
make dev
```

開啟 [http://127.0.0.1:18788/](http://127.0.0.1:18788/)。點開「遊戲進度」，底下的版本編號旁會標示開發版。沒有 Make 時可以直接執行同一條 Go 指令。

```sh
go run . --dev --no-open --addr=127.0.0.1:18788
```

| 想改的內容 | 檔案 | 何時看得到修改 |
|---|---|---|
| 案情板、章節提示與頁面 | [internal/app/views](internal/app/views/) | 重新整理頁面 |
| 樣式、按鈕、相片檢視器、音樂及封面 | [internal/webassets/assets](internal/webassets/assets/) | 重新整理頁面 |
| 文章和留言 | [posts.go](internal/app/posts.go) | 重新啟動開發版 |
| 草稿和引文 | [drafts.go](internal/story/drafts.go) | 重新啟動開發版 |
| 私訊與分享的貼文 | [messages.js](internal/story/messages.js) | 重新啟動開發版 |
| 部署紀錄 | [story.go](internal/story/story.go) | 重新啟動開發版 |
| 媒體庫相片 | [internal/webassets/photos](internal/webassets/photos/) | 重新啟動開發版 |
| 推理版畫面和提示 | [internal/app/challenge](internal/app/challenge/) | 重新整理頁面 |
| 推理版試算、紙帶機指令與回條 | [internal/webassets/trial](internal/webassets/trial/) 的 `game.js`、`shell.js` 和 CSS | 重新整理頁面 |
| 推理版的舊站文章與題目 | [journal.go](internal/app/journal.go)、[internal/puzzles](internal/puzzles/) | 重新啟動推理版 |
| 3D 房間、材質和視角 | [tools/room](tools/room/) | 先執行 `make room` 再重新整理 |

如果頁面看得到，按鈕卻沒有反應，請先核對網址和終端機裡的版本。一般版用 18787，開發版用 18788。舊程式會繼續提供編譯時的頁面和腳本。請關掉舊分頁，重新開啟開發版。瀏覽器也需要允許 JavaScript 和 Cookie。

### 單獨看私訊

用瀏覽器開啟 [對話預覽](docs/story-mockup/index.html)，選擇「完整對話」就能一次讀完整串。也可以從目錄挑一段來看，再用底下的連結翻頁。預覽會從專案目錄讀取私訊與相片，請保留原來的相對路徑。

改台詞時，請保留 `const CONVOS =` 後面的 JSON 格式。每則訊息的 `at` 都是故事裡的當地時間，跨過午夜要換日期。遊戲會按時間整理對話。若有改到草稿引用的原句，也要一併修改草稿，再跑一次測試。

[劇情大綱](docs/STORY.md) 和 [照片製作紀錄](docs/story-mockup/images/PROMPTS.md) 含有劇透。

## 原版存檔

案情板的「遊戲進度」可以回溯、重置、匯入及匯出。還原首頁後，第一次回溯只會取消首頁還原。再回溯一次，才會撤銷第三章的驗證。重置會登出遊戲後台，並清除閱讀位置。

瀏覽器會保存章節進度、手機備份的開啟狀態和結局。閱讀位置另外保存在這台裝置上。換電腦、換瀏覽器，或從開發版切到一般版之前，可以先下載 `corner-save.json`，再到另一邊選檔並按「匯入」。遊戲不會把私訊或照片寫進存檔。

## 編譯與測試

```sh
make test
make vet
make windows
make linux
```

`make windows` 產生 64 位元的 `storyctf.exe`，`make linux` 產生 x86-64 的 `storyctf`。兩者都包含網頁、字型、音樂、相片和所有劇情。開發時也可以用 `go run .` 試玩一般版，或用 `make run` 啟動一般版並自行開瀏覽器。

要分給同學試玩，請執行 `make release`。這個指令會使用 `zip`，在 `dist/` 裡分別產生 Windows 和 Linux 壓縮檔。每份都有遊戲執行檔、[玩家說明](docs/README-player.txt)和字型授權。

測試會檢查私訊日期、每篇草稿的出處、相簿、部署紀錄、章節解鎖、存檔與結局。若有增減劇情內容，請檢查 [story_test.go](internal/story/story_test.go) 和 [game_test.go](internal/app/game_test.go) 裡的預期數量。

遊戲預設把模擬站台的檔案放在使用者快取目錄下的 `StoryCTF`。一般遊玩只需要使用案情板裡的「重置進度」。

### 用瀏覽器測按鈕

這項測試才需要 Node.js 和 Playwright。第一次執行時，先安裝測試套件和 Chromium。

```sh
cd internal/app/testdata
npm ci
npx playwright install chromium
cd ../../..
make test-browser
```

之後只要執行 `make test-browser`。測試會在本機另開臨時站台，分別用滑鼠和模擬觸控操作兩個版本的遊戲。推理版的測試從文章和交接單開始，讀取畫面上的資料，依序算完三題並選回首頁照片。它會使用獨立的瀏覽器資料，不會動到玩家的存檔。

### 修改 3D 書桌

遊戲已經包含建好的 3D 場景和固定視角圖片。修改 [tools/room](tools/room/) 裡的程式時，先執行 `npm ci --prefix tools/room` 安裝 Three.js 與 esbuild。執行 `make room` 更新前端程式。確認鏡頭和物件位置後，執行 `make stills` 重新產生三種畫面比例的圖片和標記位置。這一步會用到上面安裝的 Playwright 和 Chromium。最後重新執行 `make release-challenge`。

## 原版選用的驗證服務

預設使用程式內建的驗證功能，玩家可以略過這一節。課堂若有自己的驗證服務，出題者可沿用下面的設定。

<details>
<summary>課堂設定</summary>

### Google Apps Script

```bash
./storyctf \
  --validator=cloud \
  --validator-url='https://script.google.com/macros/s/XXXX/exec' \
  --validator-secret='change-me'
```

這個模式需要另外設定試算表和 Apps Script。

1. 建一個 Google Sheet，工作表命名 `flags`
2. 第一列放標頭：`chapter`、`flag_sha256`
3. 每一列放章節編號與 flag 的 SHA-256（用 `./storyctf --print-flags` 取得）
4. 開 Apps Script，貼上 [`docs/apps-script.gs`](docs/apps-script.gs) 的內容
5. 改 `SECRET` 與 `SHEET_ID`
6. 部署 → 新部署 → 網頁應用程式 → 執行身分：我 → 存取權：任何人
7. 複製 `/exec` URL 給 `--validator-url`

Apps Script 用 `doGet` 而不是 `doPost`，因為 `doPost` 會 302 到 `script.googleusercontent.com`，Go 的 HTTP client 預設會把 POST 改成 GET、body 掉光。

驗證成功時，服務會回傳章節編號。

```json
{ "ok": true, "chapter": 2 }
```

</details>

## 素材與商標

本作是非官方的模擬遊戲，沒有使用 WordPress 原始碼。WordPress 是 WordPress Foundation 的商標。標題字型使用 Noto Serif CJK TC 的子集，授權條款收在 [font-license.txt](internal/webassets/assets/font-license.txt)。推理版的書桌使用 [Three.js](internal/webassets/trial/three-license.txt) 製作，執行所需的程式和材質都在遊戲裡。
