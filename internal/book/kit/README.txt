角落　19:51　／　R-03 列印單

印表機把每一筆座標都存了下來，檔案裡的順序卻亂了。
請解開 queue.jwe，還原印頭走過的路線，再把排好的 CSV 加密交回主機。

你可以用自己熟悉的語言和函式庫。遊戲裡的「工作台」也能離線操作。
這些檔案都是這次遊戲的練習資料，不需要輸入任何個人密碼或金鑰。

一、紙卷資料

job.json 裡的 reels 用票根上的日期當索引，格式是 MMDD。
每一卷的值分別做 Base64url 解碼後是 16 bytes。
依 A、B、C 的順序串接這三段原始位元組，得到 48 bytes 的 IKM。
salt 也要先做 Base64url 解碼。所有 Base64url 欄位都省略了尾端的等號。

二、加密格式

金鑰衍生採用 RFC 5869 的 HKDF，雜湊函式用 SHA-256，輸出長度設 32 bytes。
讀檔用的 info 是 job.json 的 read 欄位，直接取 UTF-8 位元組。
交回去時，同一份 IKM 和 salt 要搭配 print 欄位的 UTF-8 位元組，重新衍生金鑰。

兩個方向都用 JWE Compact Serialization（RFC 7516）。
alg 選 dir，enc 選 A256GCM。使用 JOSE 函式庫時，讓它處理標頭和驗證標籤。
如果直接呼叫 AES-GCM，額外驗證資料是第一段編碼後的 ASCII 字串。
第二段是空字串。第三、四、五段解碼後依序是 12 bytes 的 IV、密文和 16 bytes 的驗證標籤。
回程加密請產生全新的隨機 IV，並把 alg 和 enc 寫在受保護的標頭裡。

sample.jwe 和 queue.jwe 在 job.json 也各有一份。試印單 sample.jwe 的明文
應與 check 完全相同，包含最後一個換行字元。

三、列印檔與回傳檔

queue.jwe 的明文是 UTF-8 的 CSV，標題列為 id,next,x,y。
每一列記錄一個落筆點。id 是編號，next 是下一點的編號，終點留空。
x 和 y 是座標。請依印頭走過的順序排列資料，保留標題列，每一列都要用一次。
用回程金鑰將排好的 CSV 加密成一行 JWE，回主機貼上，或匯入 reply.jwe。

四、選用 Python

starter.py 留了三個函式給你完成。若已經有 Python 3.10 以上的環境，
在該環境執行 python -m pip install cryptography jwcrypto。
完成三個函式後，執行 python starter.py。它會把回傳檔寫在同一個資料夾。
印表機接受其他符合規格的程式輸出，沒有要求一定得用 Python。
