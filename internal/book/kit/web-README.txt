角落　19:51　／　R–03 實作版

這是你剛才在主機上開的那份列印檔。重開新局會換一份，請把同一次下載的檔案放在一起。

有來有回

用瀏覽器打開 proof.html。文章有網誌和紙本兩種排版。印表機收到的座標亂了，
請把印頭走過的路線排回來，將回傳檔交給書桌上的印表機。只需要這份校樣和同一包資料。
這些都是遊戲裡的材料，用不到任何帳號或密碼。

校樣

每張票根都有日期。依照主機上 A、B、C 三張票根的順序取用各自的紙條。
每條有十六個 HTML data 元素。每個 value 都是十進位的一個位元組，範圍 0 至 255。
紙條以紙本上從左到右的順序讀取。三條合起來是 48 bytes 的 IKM。

加密格式

job.json 和校樣內的 #job 存有相同的 JSON 資料。salt 用 Base64url 編碼，省略補位。
金鑰衍生使用 RFC 5869 HKDF-SHA-256，輸出 32 bytes。
讀檔的 info 是 read 欄位的 UTF-8 位元組，回傳則用 print 欄位。
兩個方向共用相同的 IKM 和解碼後的 salt。

檔案使用 RFC 7516 JWE Compact，alg 為 dir，enc 為 A256GCM。
sample.jwe 和 queue.jwe 的內容也在 JSON 的 sample、queue 欄位中。
試印單的明文和 check 欄位完全相同，包含最後一個 LF。
回傳檔請使用新的 12 bytes 隨機 IV 和 16 bytes 驗證標籤。
若直接使用 AES-GCM，額外驗證資料為 JWE 第一段編碼後的 ASCII 位元組。

印頭資料

queue.jwe 的明文是 UTF-8 CSV，標題列為 id,next,x,y。資料筆數寫在 points 欄位。
id 是落筆點編號，next 是下一點的編號，終點留空。x 和 y 是座標。
請保留標題列和每一筆原始資料，只調整資料列的順序。每筆都要用一次。
把排好的 CSV 加密成一行 JWE，檔名為 reply.jwe。

選用 JavaScript

先解壓縮。把 starter.js 和 proof.html 放在同一個資料夾，完成 starter.js 裡的
paperBytes、makeKey 和 trace。用瀏覽器重新整理校樣後，按「執行 starter.js」。
按鈕會嘗試產生 reply.jwe。若要在開發者工具裡寫程式，同樣三個函式也能透過
window.R03 設定。R03.run() 會回傳一個 Promise，完成時取得 JWE 字串。
網頁使用瀏覽器內建的 Web Crypto，無需安裝 npm 套件。

選用 Python

用 Python 3.10 以上的環境，執行 python -m pip install cryptography jwcrypto。
完成 starter.py 的 reel_bytes、make_key 和 trace 後執行 python starter.py。
你也可以選別的語言。主機接受符合格式的 reply.jwe，或直接貼上它的內容。
