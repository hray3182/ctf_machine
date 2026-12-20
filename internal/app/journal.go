package app

// The restored journal keeps the dates and articles mentioned in the
// conversation. The classic edition's walkthrough posts stay in that edition.
var journal = func() []post {
	items := append([]post(nil), posts...)
	for i, item := range items {
		switch item.Date {
		case "2023-10-20":
			items[i] = post{
				Slug: "photo-pockets", Title: "照片背面的號碼", Date: item.Date, Category: "日記",
				Excerpt: "相片洗出來以後，我拿油性筆在背面寫日期。寫到第三張，小芸就把筆搶走了。",
				Body: `<p>相片洗出來以後，我拿油性筆在背面寫日期。寫到第三張，小芸就把筆搶走了。</p>
                <p>她拿起第一張讓我看。黑色的 8 月 10 日，已經沾到第二張的雞腿上了。</p>
                <p>所以這次改用紙袋。每袋裝一批照片，機器印出來的編號就貼在封口。以後哪張要加洗，拿編號找原檔就好。</p>
                <p>她在雞腿旁邊補畫了一個便當盒，說這張要留給她。</p>`,
			}
		case "2023-10-18":
			items[i] = post{
				Slug: "yellow-note", Title: "這張便條貼了三次", Date: item.Date, Category: "日記",
				Excerpt: "第一次貼在鍵盤旁邊，隔天早上就黏在手肘上，跟著我進了公司。",
				Body: `<p>第一次貼在鍵盤旁邊，隔天早上就黏在手肘上，跟著我進了公司。是隔壁的同事幫我撕下來的。</p>
                <p>下班回家我把它貼在主機上。坐下才發現，剛好被杯子擋住。</p>
                <p>今天晚上又寫了一張，直接貼在螢幕右下角。這樣我下次想按儲存，就得先把它掀起來。</p>`,
			}
		case "2023-10-05":
			items[i] = post{
				Slug: "paper-tape", Title: "爸留給我的那台印表機", Date: item.Date, Category: "手作",
				Excerpt: "爸以前在店裡幫人洗照片。客人拿底片來，他就從機器上撕一小條紙，對折，釘在取件單上。",
				Body: `<p>爸以前在店裡幫人洗照片。客人拿底片來，他就從機器上撕一小條紙，對折，釘在取件單上。</p>
                <p>店收掉以後，那台機器在我房裡躺了好幾年。今天放颱風假，跟小芸看完一集，我把它拆開來清。裡頭還卡著一張兩吋大頭照。</p>
                <p>我拿三卷紙帶試印。每個讀頭都印得出字，合在一起，卻跟爸以前釘在單子上的號碼排得不一樣。</p>
                <p>打電話去問他。他叫我把蓋子翻過來。</p>
                <p>背面貼著一張操作說明。最下面還有我國中的班級座號，當年我居然拿這個去交電腦課的作業。</p>`,
			}
		case "2023-08-30":
			items[i] = post{
				Slug: "first-take", Title: item.Title, Date: item.Date, Category: "WordPress",
				Excerpt: "答應幫同事錄一段 WordPress 教學，錄到第四次，我才想起書桌上那張便條。",
				Body: `<p>答應幫同事錄一段 WordPress 教學，錄到第四次，我才想起書桌上那張便條。</p>
                <p>上面寫的是今天這篇的標題。我前三次講到一半都忘了提，倒是每一遍都有介紹首頁那張照片在哪裡拍的。</p>
                <p>同事說他已經知道那家店禮拜二公休了，問我明天能不能先把影片給他。</p>`,
				Comments: []comment{{"小芸", "2023-08-30", "好無聊，但你好棒。"}},
			}
		case "2023-08-16":
			items[i] = post{
				Slug: "cafe-wifi", Title: "窗邊那桌的插座", Date: item.Date, Category: "筆記",
				Excerpt: "店長說，靠窗的桌子底下有兩個插座。今天我蹲下去找，才知道他為什麼又補了一句「你要往裡面一點」。",
				Body: `<p>店長說，靠窗的桌子底下有兩個插座。今天我蹲下去找，才知道他為什麼又補了一句「你要往裡面一點」。</p>
                <p>兩個都在桌板背面，旁邊還貼了一張連 Wi-Fi 的說明。我拿手機伸進去拍，拍了三次，總算拍到一張清楚的。</p>
                <p>站起來的時候，店長把桌上的立牌翻了個面。上面印著一模一樣的說明。</p>`,
			}
		}
	}
	return items
}()
