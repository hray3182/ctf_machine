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
		Body:   "今晚分手的時候，我跟她說了這兩句話。\n\n她說牙刷丟掉就好。我剛才去刷牙，順手把她那支也拿去沖了一下。\n\n現在兩支都還插在杯子裡。",
	},
	{
		ID: "1109", At: "2023/11/09 23:40", Title: "（無標題）",
		Context: "我到你家樓下了",
		Body:    "她十點半就到樓下了。我穿好鞋，坐在玄關的矮凳上想了半天。\n\n走到一樓的時候，我還是不知道第一句要跟她說什麼。",
	},
	{
		ID: "1106", At: "2023/11/06 23:48", Title: "（無標題）",
		Quotes: []string{"那你回去找她啊"},
		Body:   "吃飯前傳個訊息跟她說一聲就好了。我幹嘛提到前女友？\n\n剛才打了三次「對不起」，又刪了三次。\n\n她問我「那你是什麼意思」。我能想到的回答，還是我上一句打的「我不是那個意思」。",
	},
	{
		ID: "1105", At: "2023/11/05 23:15", Title: "備份照片時，怎麼知道有沒有漏掉檔案？",
		Opening: "我習慣把照片按月份分開存。今天整理手機，看到十一月的資料夾裡只有一張照片，還以為備份又壞了。",
		Quotes:  []string{"我會變回以前那樣 你放心"},
		Body:    "我回去翻了一遍，這個月小芸真的只傳過一張照片給我。小琪去墾丁玩的時候，在限動貼了男朋友送的花，小芸就截圖傳給我了。\n\n九月我幫她叫拉麵，她一掀開碗蓋就拍給我看，說真的一根蔥都沒有。還有那張 404 趴在機車旁邊的照片，光是我電腦裡就存了三份。",
	},
	{
		ID: "1101", At: "2023/11/01 23:20", Title: "WordPress 登入頁一直出錯的那天",
		Opening: "昨天晚上七點多，網站的登入頁開始出錯。我原本要出門吃飯，想說先看一下。結果他們那桌都吃完了，我還沒查出是哪裡出了問題。",
		Quotes:  []string{"你要那種的 就去找那種的啊"},
		Body:    "這句是我今晚回她的。\n\n我記得八月說過要帶她去墾丁。到現在我連假都還沒請。",
	},
	{
		ID: "1030", At: "2023/10/30 23:05", Title: "密碼不要用生日",
		Opening: "我記得八月底那篇教學裡有一段，專門講拿生日當密碼的事。剛才翻了一下修訂紀錄，才發現我在發表前把那一整段都刪了。",
		Quotes:  []string{"我以為設我生日 就是讓我看的意思"},
		Body:    "交往第一個禮拜，我把手機密碼換成她的生日。那時候覺得這樣很好，每天解鎖都會想到她。\n\n今天換掉了。吃飯的時候她看我按了一次就發現了。",
	},
	{
		ID: "1022", At: "2023/10/22 23:30", Title: "不用的外掛可以直接刪嗎？",
		Opening: "每次整理後台，我都要花一點時間想，這個外掛當初是為了哪一頁裝的。想不起來就先留著，下次整理的時候再想一次。",
		Quotes:  []string{"你真的丟喔", "我又沒叫你丟"},
		Body:    "我以為她想看我把手機殼丟掉，還特地拍了一張給她看。\n\n明天要倒垃圾了。剛剛換袋子的時候，我又看了一眼。",
	},
	{
		ID: "1018", At: "2023/10/18 23:50", Title: "修 bug 前先設鬧鐘",
		Opening: "我把禮拜三的提醒設在晚上七點。今天才發現，七點鬧鐘響的時候，我人就該在餐廳了。從公司騎過去還得二十分鐘，停車另外算。",
		Quotes:  []string{"我是要你哄我"},
		Body:    "我到的時候她已經拿好菜單了，手指就壓在甜點那一頁。\n\n鬧鐘改成六點半了。下禮拜三換我先去排隊。",
	},
	{
		ID: "1015", At: "2023/10/15 23:10", Title: "WordPress 的編輯能改誰的文章？",
		Opening: "朋友想找人幫忙改文章裡的錯字，問我給對方一個編輯帳號，會不會連還沒發表的草稿都被看到。我平常一個人寫，一時也答不出來。",
		Quotes:  []string{"我可以說 你不行"},
		Body:    "她說媽媽又拿她跟表姊比。我聽了也很氣，就跟著罵了兩句。等我打完，她已經在幫她媽講話了。\n\n我連她媽媽都還沒見過。",
	},
	{
		ID: "0925", At: "2023/09/25 20:20", Title: "有幾條連線一直沒關",
		Context: "今天要加班",
		Opening: "下午把上限調高，下班前又滿了。明天到公司再查，先把這裡的版面改完。",
		Body:    "我六點半就到家了。她問我晚上能不能講電話，我回她今天要加班。\n\n我本來打的是「今天有點沒電了，想一個人吃個飯」。怕她接著問我怎麼了，才改成加班。",
	},
}
