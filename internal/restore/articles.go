package restore

import "strings"

// article represents a public blog post shown on the simulated WordPress site.
type article struct {
	Slug     string    `json:"slug"`
	Title    string    `json:"title"`
	Date     string    `json:"date"`
	Category string    `json:"category"`
	Excerpt  string    `json:"excerpt"`
	Body     string    `json:"body"`
	Comments []comment `json:"comments,omitempty"`
}

type comment struct {
	Author string `json:"author"`
	Date   string `json:"date"`
	Body   string `json:"body"`
}

func articles() ([]article, error) {
	list := []article{
		{
			Slug:     "relationship-notes",
			Title:    "焦慮型 × 逃避型",
			Date:     "2023-10-26",
			Category: "關係筆記",
			Excerpt:  "昨天小芸轉來的文章，她說這個好像我們。",
			Body: `<p>她說她那時候剛洗完頭，怕聽不到電話響，連吹風機都不敢開。</p>
<p>昨天她轉過來，只補一句「這個好像我們」，還叫我看第三張。</p>
<p>前面在講逃避型，後面在講焦慮型怎麼等。讀到一半就知道她指的是哪幾段。</p>
<p>我回「有像」。今天還是吵起來了，先存著提醒自己。</p>`,
		},
		{
			Slug:     "last-post",
			Title:    "手機版首頁的圖又切掉了",
			Date:     "2023-11-12",
			Category: "日記",
			Excerpt:  "前兩天把佈景改成滿版，剛剛拿舊手機開來看，左邊那杯拿鐵直接不見。",
			Body: `<p>前兩天把佈景改成滿版，剛剛拿舊手機開來看，左邊那杯拿鐵直接不見，畫面只剩我那杯黑咖啡。</p>
<p>切回舊版 CSS 看才想起來，八月上線的時候有特地針對 600px 以下多裁一張 <code>corner-640.jpg</code>。剛剛從備份翻出來重傳了，清完瀏覽器快取應該就正常。</p>
<pre><code>@media (max-width: 600px) {
  .cover { aspect-ratio: 640 / 380; }
}</code></pre>
<p>搞到快十二點，明天再把排程跟還原腳本補齊。兩杯都在，這次裁的時候有記得留左邊。</p>`,
		},
		{
			Slug:     "nginx-real-ip",
			Title:    "Nginx 反代漏記真實 IP 的備忘",
			Date:     "2023-10-26",
			Category: "維運",
			Excerpt:  "昨天查 access.log 發現整排都是 127.0.0.1，補一下 proxy_set_header 免得下次搬站又忘。",
			Body: `<p>昨天看 <code>/var/log/nginx/access.log</code>，想說怎麼一堆請求來源都是 <code>127.0.0.1</code>，才發現搬設定的時候漏掉轉發標頭，原因是 upstream 那幾行被我自己刪掉了。</p>
<pre><code>location / {
  proxy_pass http://127.0.0.1:8080;
  proxy_set_header Host $host;
  proxy_set_header X-Real-IP $remote_addr;
  proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
}</code></pre>
<p>補完重載就好了。另一個還沒處理的是後台：<code>location /wp-admin/</code> 現在直接吃 nginx 的 404，得在 WordPress 那邊改掉入口再回來收 nginx 規則。先記著，不然下次又要在 log 裡找半天。</p>
<p>搬站檢查清單（這次漏了第 3 項）：</p>
<ol><li>DNS</li><li>憑證</li><li>轉發標頭</li><li><code>robots.txt</code> 要不要一起改</li></ol>`,
		},
		{
			Slug:     "backup-split",
			Title:    "把資料庫跟媒體庫拆開備份，省了快 800MB",
			Date:     "2023-10-20",
			Category: "WordPress",
			Excerpt:  "原本每天整包壓在一起，光縮圖就吃掉一堆空間，改寫成兩段排程跟一個小下載端點。",
			Body: `<p>上禮拜改壞文章想撈前一天版本，結果整包備份快 1GB，下載到一半連線還斷掉。解開來看，光是 <code>wp-content/uploads</code> 裡的縮圖就佔八成，根本沒必要每天跟資料庫壓在一起。</p>
<p>現在改用兩條 cron 分開跑，舊檔案放 <code>/var/www/corner/backups/</code>：</p>
<pre><code>55 23 * * * /usr/local/bin/corner-sync media
59 23 * * * /usr/local/bin/corner-sync db</code></pre>
<p>後台的 Corner Backup 外掛也順手加了直接下載的功能，把 <code>file</code> 參數接在 uploads 目錄後面。路徑先 <code>str_replace('../', '', $file)</code> 再組字串，想說有擋就好。寫得有點趕。</p>
<pre><code>$file = str_replace( '../', '', $_GET['file'] );
readfile( $base . $file );</code></pre>
<p>備份本身是好的，驗證過解回來可以開站。有空再換成白名單。</p>`,
			Comments: []comment{
				{Author: "阿凱", Date: "2023-10-21 00:14", Body: "直接字串 replace 濾路徑有時候會漏喔，建議用 realpath 或對應表。"},
				{Author: "owen", Date: "2023-10-21 09:02", Body: "收到，這週加完功能來改。"},
				{Author: "阿凱", Date: "2023-11-03 13:20", Body: "備份目錄權限記得鎖一下，不然整天有人亂抓。"},
			},
		},
		{
			Slug:     "deploy-hook",
			Title:    "寫了一支內部還原 API 給自己用",
			Date:     "2023-10-18",
			Category: "筆記",
			Excerpt:  "懶得每次測佈景都開 SSH 進主機下指令，掛了一組內部還原 API 配 JWT。",
			Body: `<p>最近在測佈景跟備份還原，每次都要開 SSH 進去打指令有點煩，乾脆在主程式多掛一組內部還原 API 處理狀態查詢跟快照套用。</p>
<p>權限拆成兩種角色：一種只能查狀態，真正要還原快照或切首頁圖需要管理角色。驗證走 HS256 JWT，密鑰先寫在舊設定備份旁，本機腳本直接讀。</p>
<pre><code>define( 'CORNER_API_SECRET', 'replace-with-random-secret' );</code></pre>
<p>另外為了避免每次手動填參數，後台控制台會顯示一組目前登入者可用的唯讀權杖拿來測試，正式上線前記得把那個除錯區塊拿掉。</p>
<p>驗證細節和路徑先記在備份環境檔裡，之後有空再換成非對稱簽章。</p>`,
		},
		{
			Slug:     "wp-rest-users",
			Title:    "WordPress 預設的 REST API 回的欄位比想像多",
			Date:     "2023-10-05",
			Category: "WordPress",
			Excerpt:  "原本只是想測 RSS 跟 JSON feed，curl 了一下 /wp-json/wp/v2/users，結果帳號 slug 全在上面。",
			Body: `<p>今天幫自己寫一個小工具抓文章清單，查文件才知道 WordPress 內建開了一整套 <code>/wp-json/</code>。</p>
<p>測了一下 <code>/wp-json/wp/v2/users</code>，沒登入也能看到文章作者的登入帳號名稱（slug）跟個人簡介。本來想說小站沒人看，後來想想還是該把登入名稱改掉，不要用預設的 admin。</p>
<p>改完之後後台確實清靜不少，掃描 log 裡整天試 admin 的紀錄都吃 401 了。不過 slug 還是 <code>owen</code>，到處都一樣，改站名那次也懶得動它。</p>
<p>REST 的 posts 端點倒是好用，配合 <code>_fields</code> 參數可以只抓標題跟日期，拿來做存檔很快。</p>`,
			Comments: []comment{
				{Author: "阿凱", Date: "2023-10-06 01:02", Body: "別人的站直接打 users 可以看到 email，你要不要也關一關。"},
				{Author: "owen", Date: "2023-10-06 08:47", Body: "小站先這樣。"},
			},
		},
		{
			Slug:     "password-habit",
			Title:    "整理舊密碼才發現自己有多懶",
			Date:     "2023-08-30",
			Category: "筆記",
			Excerpt:  "幫朋友裝完部落格順便檢查自己幾個測試站，幾乎都用「站名＋四碼日期」這種偷懶組合。",
			Body: `<p>上週幫朋友裝 WordPress，順便把我自己幾個測試環境的密碼過一遍。</p>
<p>不看還好，一看發現我幾乎都用同一套規則：小寫英文站名加上一個自己記得住的四碼月日，中間連符號都沒加。那個月日不是生日，通常是那個站開始弄的那天，或某張照片拍的時間，反正只要是我記得住就好。好處是換電腦不用開密碼管理器，壞處是熟人猜兩次就中。</p>
<p>先把公司那邊的帳號全換成亂數了。這邊等週末搬完主機再一起改，反正已經拖一個月。</p>`,
			Comments: []comment{
				{Author: "阿凱", Date: "2023-08-31 00:56", Body: "講完通常都會拖到年底才改。"},
				{Author: "owen", Date: "2023-08-31 01:12", Body: "這禮拜一定改啦。"},
				{Author: "owen", Date: "2023-09-14 23:50", Body: "（沒改）"},
			},
		},
		{
			Slug:     "cat-404",
			Title:    "404 頁面放了巷口那隻橘貓",
			Date:     "2023-08-28",
			Category: "日記",
			Excerpt:  "手一伸過去就跑掉，乾脆叫牠 404。",
			Body: `<p>巷口那隻橘貓每次都趴在機車旁邊，拍照可以，手伸過去馬上不見。女朋友說牠根本就是 404。</p>
<p>把她拍的照片塞進<a href="/post/cat/" data-page="cat">本站的 404 頁面</a>了，反正小站也沒多少流量，先自己看開心。圖是八月拍的，那陣子每天下班都在同一個路口遇到牠。</p>`,
		},
		{
			Slug:     "about",
			Title:    "關於這裡",
			Date:     "2023-08-17",
			Category: "日記",
			Excerpt:  "平常寫後端跟偶爾碰維運，這裡放自己踩坑的 WordPress 筆記。",
			Body: `<p>平常在公司寫後端，假日偶爾折騰自己的小站。以前筆記都散在公司電腦跟記事本裡，回家想查個 Nginx 設定還要等禮拜一，乾脆自己架一個集中放。</p>
<p>站名是女朋友取的。那天在咖啡廳靠窗那桌，她問我要寫什麼，我說 WordPress 教學之類的，她嫌無聊，隨口一句「不然叫角落好了」，因為我每次去都坐角落。首頁那張也是那天拍的，她把原檔命名成 <code>用這張啦.jpg</code>，左邊那杯拿鐵是她的，右邊是我平常喝的美式。</p>`,
		},
		{
			Slug:     "cafe-wifi",
			Title:    "咖啡廳 Wi-Fi 連上卻沒跳登入頁，八成是 HSTS 擋到",
			Date:     "2023-08-16",
			Category: "筆記",
			Excerpt:  "上個月幫隔壁桌處理筆電連不上店裡 Wi-Fi，記一下 Captive Portal 的觸發方式。",
			Body: `<p>上個月在咖啡廳遇到隔壁桌問怎麼連上 Wi-Fi 卻開不了網頁。看了一下，是她瀏覽器開的站全部強制走 HTTPS（HSTS），導致店家的 Captive Portal 沒辦法做 HTTP 302 導向，登入同意頁直接被憑證錯誤擋掉。</p>
<p>最快的解法就是直接開一個純 HTTP 測試網址（像 <code>neverssl.com</code> 或系統偵測網址），或者把 Wi-Fi 關掉重連讓 OS 自己觸發偵測頁。記一下免得下次又講一堆專有名詞別人聽不懂。</p>
<p>順帶一提，店員說上禮拜也有人問一樣的問題，看來不是個案。</p>`,
		},
		{
			Slug:     "welcome",
			Title:    "搬上新 VPS，先發一篇測試",
			Date:     "2023-08-15",
			Category: "日記",
			Excerpt:  "DNS 跟 TLS 憑證都過了，佈景先用預設微調，有空再把舊筆記搬過來。",
			Body: `<p>VPS 剛開好，Docker 也懶得裝太多層，先用簡單架構把站跑起來。DNS 生效比預期快，憑證一次過。</p>
<p>本來網址跟站名都打成 <code>owen-blog</code> 了，被嫌太像作業，最後改成「角落」（<code>corner</code>）。首頁那張圖等一下再傳，今天先這樣。</p>`,
		},
	}
	for i := range list {
		list[i].Body = strings.TrimSpace(list[i].Body)
	}
	return list, nil
}
