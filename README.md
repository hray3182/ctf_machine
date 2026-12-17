# 角落　How Well Do You Know WordPress?

11 月 26 日凌晨，阿哲的部落格「角落」少了十篇文章。你剛接手管理工作，手邊有他兩週前留下的一份備份。從他的架站筆記開始讀，找回原來的首頁。

遊戲裡的 WordPress、文章和私訊都是虛構的。三章都能在瀏覽器裡玩完，預設可以離線玩。

## 開始遊戲

Windows 直接開啟 `storyctf.exe`。Linux 在執行檔所在的目錄執行 `./storyctf`。遊戲會開啟 [案情板](http://127.0.0.1:18787/)。如果瀏覽器沒有自動開啟，請使用終端機列出的網址。

遊玩時請讓程式繼續執行。要結束遊戲，在終端機按 Ctrl+C。下次用同一個瀏覽器開啟原本的網址，就可以接著玩。

- 按「開啟備份」讀文章。想看提示時，回到案情板，點選正在玩的章節。
- 找到 Flag 以後，按旁邊的驗證按鈕。也可以把整段複製到案情板的「輸入 Flag」。
- 在「還原預覽」裡，可以選日期、搜尋對話，或從部署紀錄跳到當時的訊息。用手機玩時，點畫面上方的分頁就能切換。
- 最後選出首頁原本的照片。還原後，公開頁面只會顯示阿哲發表過的文章，草稿與私訊仍留在後台。

## 啟動開發版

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

如果頁面看得到，按鈕卻沒有反應，請先核對網址和終端機裡的版本。一般版用 18787，開發版用 18788。舊程式會繼續提供編譯時的頁面和腳本。請關掉舊分頁，重新開啟開發版。瀏覽器也需要允許 JavaScript 和 Cookie。

### 單獨看私訊

用瀏覽器開啟 [對話預覽](docs/story-mockup/index.html)，選擇「完整對話」就能一次讀完整串。也可以從目錄挑一段來看，再用底下的連結翻頁。預覽會從專案目錄讀取私訊與相片，請保留原來的相對路徑。

改台詞時，請保留 `const CONVOS =` 後面的 JSON 格式。每則訊息的 `at` 都是故事裡的當地時間，跨過午夜要換日期。遊戲會按時間整理對話。若有改到草稿引用的原句，也要一併修改草稿，再跑一次測試。

[劇情大綱](docs/STORY.md) 和 [照片製作紀錄](docs/story-mockup/images/PROMPTS.md) 含有劇透。

## 存檔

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

之後只要執行 `make test-browser`。測試會在本機另開臨時站台，分別用滑鼠和模擬觸控操作遊戲。它會使用獨立的瀏覽器資料，不會動到玩家的存檔。

## 選用的驗證服務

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

本作是非官方的模擬遊戲，沒有使用 WordPress 原始碼。WordPress 是 WordPress Foundation 的商標。標題字型使用 Noto Serif CJK TC 的子集，授權條款收在 [font-license.txt](internal/webassets/assets/font-license.txt)。
