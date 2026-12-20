package story

import "fmt"

// Drafts appear in reverse edit order. Each quote is an exact excerpt
// from the corresponding conversation in the phone archive.
type Draft struct {
	ID, At, Title, Opening string
	Quotes                 []string
	Body                   string
	Context                string
}

// DraftAnchor links a quote back to the original conversation. Two entries
// refer to a message without quoting it in the draft itself.
func (a *Archive) DraftAnchor(d Draft) string {
	text := d.Context
	if len(d.Quotes) != 0 {
		text = d.Quotes[0]
	}
	for _, m := range a.Messages {
		if m.Day == d.ID && text != "" && m.Text == text {
			return fmt.Sprintf("m-%d", m.Index)
		}
	}
	return "day-" + d.ID
}

var Drafts = []Draft{
	{
		ID: "1112", At: "2023/11/12 23:30", Title: "（無標題）",
		Quotes: []string{"我們都沒有不好", "只是不適合"},
		Body:   "剛剛分開了。\n\n她說牙刷丟掉就好，我沒丟，放著先不管。",
	},
	{
		ID: "1109", At: "2023/11/09 23:40", Title: "（無標題）",
		Context: "我到你家樓下了",
		Body:    "她十點半就到樓下了。\n\n鞋穿好站在門口發呆，完全不知道下去第一句要講什麼。",
	},
	{
		ID: "1106", At: "2023/11/06 23:48", Title: "（無標題）",
		Quotes: []string{"那你回去找她啊"},
		Body:   "吃飯前講一聲就好了，到底幹嘛提以前的事。\n\n手機丟在旁邊，完全不知道怎麼回。",
	},
	{
		ID: "1105", At: "2023/11/05 23:15", Title: "備份照片時，怎麼知道有沒有漏掉檔案？",
		Opening: "平常照片都照月份分資料夾存，剛剛整理備份看到十一月只有一張，還以為同步腳本又掛了。",
		Quotes:  []string{"我會變回以前那樣 你放心"},
		Body:    "回去翻了一下，這個月她真的只傳過一張圖，還是截小琪的限動。\n\n以前吃拉麵、路邊遇到 404 都會隨手拍過來，現在整串滑下來幾乎只剩文字。",
	},
	{
		ID: "1101", At: "2023/11/01 23:20", Title: "WordPress 登入頁一直出錯的那天",
		Opening: "昨晚七點多登入頁開始噴錯，原本要出門吃飯想說先看一下，結果查完那群人都散場了。",
		Quotes:  []string{"你要那種的 就去找那種的啊"},
		Body:    "講完就後悔了。八月答應過要帶她去墾丁，到現在特休都還沒請。",
	},
	{
		ID: "1030", At: "2023/10/30 23:05", Title: "密碼不要用生日",
		Opening: "八月底那篇本來有寫一段不要拿生日當密碼，剛翻修訂紀錄才發現我發出去前刪掉了。",
		Quotes:  []string{"我以為設我生日 就是讓我看的意思"},
		Body:    "交往第一週把手機密碼換成她生日，今天換掉了。\n\n隨手改成 0404，晚上吃飯解鎖的時候被她看到。",
	},
	{
		ID: "1022", At: "2023/10/22 23:30", Title: "不用的外掛可以直接刪嗎？",
		Opening: "整理後台看到一堆舊外掛，忘記當初裝來幹嘛的，先擺著有空再清。",
		Quotes:  []string{"你真的丟喔", "我又沒叫你丟"},
		Body:    "以為她介意就把殼丟了，還拍照給她看，結果更生氣。明天垃圾車來再說。",
	},
	{
		ID: "1018", At: "2023/10/18 23:50", Title: "修 bug 前先設鬧鐘",
		Opening: "禮拜三提醒設七點根本來不及，七點響才從公司出發，騎過去加找車位至少半小時。",
		Quotes:  []string{"我是要你哄我"},
		Body:    "到的時候她臉超臭，還好點了甜點有消氣。\n\n鬧鐘改成六點半了，下禮拜三不能再遲到。",
	},
	{
		ID: "1015", At: "2023/10/15 23:10", Title: "WordPress 的編輯能改誰的文章？",
		Opening: "朋友問給別人編輯權限會不會看到未發表的草稿，平常都自己寫，改天測一下再回他。",
		Quotes:  []string{"我可以說 你不行"},
		Body:    "她抱怨媽媽又拿表姊出來比，我跟著唸了兩句，結果反過來被她唸。這題無解。",
	},
	{
		ID: "0925", At: "2023/09/25 20:20", Title: "有幾條連線一直沒關",
		Context: "今天要加班",
		Opening: "下午把連線上限調高，下班前又塞滿。明天進公司再查，先改一下這邊的版面。",
		Body:    "我六點半就到家了，單純累了不想講電話，隨口說今天要加班。",
	},
}
