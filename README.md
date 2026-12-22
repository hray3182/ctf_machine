# 角落：上線前健檢

11 月 26 日凌晨三點十八分，室友阿哲剛把部落格搬上新主機，明天切 DNS 前請你從外面試打一次。首頁先掛著維修公告與舊裁圖，阿哲想確認有沒有漏關的洞，也順便測內部還原 API 能不能把 11 月 12 日的快照拉回來。

這是一個單機運作的網頁安全 CTF 遊戲，四個關卡涵蓋資訊外洩、弱驗證、路徑穿越與 JWT 簽章驗證，通關後印表機會列印檢測回條。桌上的舊手機已上鎖，不影響主線通關，想看背景故事可從登入後的未公開草稿找解鎖密碼。

## 開始遊玩

### 直接執行（Windows）

從 [GitHub Releases](https://github.com/hray3182/ctf_machine/releases/latest) 下載 `corner-play.exe`（或含說明與授權檔的 `corner-play-windows-amd64.zip`），直接雙擊執行即可，不需要安裝 Go 或其他環境。啟動後會自動開啟 `http://127.0.0.1:18791/desk/`。

過關拿到的 Flag 可以到[即時排行榜](https://ctf-rank.hraydev.xyz/)提交（也可透過 `docker compose up -d --build` 自行架設）。

### 從原始碼啟動

需要 Go 1.24 以上版本：

```sh
make play
```

沒有 Make 時可直接執行：

```sh
go run ./cmd/play --dev --no-open
```

接著用瀏覽器打開 `http://127.0.0.1:18791/desk/`。

- 預設只監聽 `127.0.0.1:18791`，要改埠或開給區網可加 `--addr 0.0.0.0:18791`。
- 所有模擬檔案與進度都存在記憶體裡，不碰本機真實目錄。重啟程式或在右上角選單按「重新開始」就會重置。

## 操作與工具

書桌是 3D 場景，可以直接點擊桌上物件或拖曳轉動視角。螢幕內建瀏覽器，網址列可直接輸入或貼上路徑。

主機提供終端機和 HTTP 請求工具。終端機以一般帳號 `owen` 登入，看得到目錄但讀不到 `root` 權限的設定與備份，機密得從網站端點取得。裡面也附了 `base64`、`hmac`、`openssl` 指令，方便驗證密鑰或簽署權杖。

四個關卡都能在遊戲外用 `curl`、Python 或瀏覽器 DevTools 直接打同一台伺服器，過關時畫面會即時同步。下方「筆記」是會自動存檔的剪貼簿，右上角燈泡有分段提示（要揭露答案前會再確認一次）。

## 開發、測試與建置

- `--dev` 模式直接讀取 [internal/restore/www](internal/restore/www/)，改完前端重新整理就能看到，改 Go 程式碼才需要重啟伺服器。
- 若修改 [tools/room/restore](tools/room/restore/) 的 3D 場景，先執行 `npm ci --prefix tools/room`，再跑 `make play-scene` 重新打包（鏡頭或物件位置有變動時補跑 `make play-stills`）。

```sh
make test          # Go 單元測試
make vet           # 靜態檢查
make test-play     # Playwright 端對端測試（含瀏覽器與觸控流程）
make test-play-3d  # WebGL 3D 場景測試
make release-play  # 編譯 Linux / Windows 執行檔與壓縮包到 dist/
```

完整的解法與設計說明整理在 [docs/RESTORE.md](docs/RESTORE.md) 與 [docs/WALKTHROUGH.md](docs/WALKTHROUGH.md)（含劇透）。

## 素材與授權

本作是教學用模擬站台，未包含 WordPress 原始碼。WordPress 為 WordPress Foundation 註冊商標。字型與第三方套件授權收錄於 [font-license.txt](internal/webassets/assets/font-license.txt)、[three-license.txt](internal/webassets/trial/three-license.txt) 與 [x-image-license.txt](internal/restore/www/x-image-license.txt)。
