
import { ChecklistCategories, DaySchedule, DetailContent, ScheduleItem, HotelBooking } from "./types";

export const checklistCategoriesInit: ChecklistCategories = {
    docs:{title:"證件與錢財",icon:"file-text",items:["護照 (效期6個月+)","ETIAS 電子許可","機票 (存手機)","申根保險證明","歐元現金 (小額)","信用卡 (海外回饋)"]},
    tech:{title:"電子產品",icon:"smartphone",items:["歐洲網卡/eSIM","轉接頭 (歐規兩圓)","行動電源","充電線","相機/記憶卡"]},
    life:{title:"生活用品",icon:"backpack",items:["牙刷牙膏 (必備)","拖鞋","常備藥 (感冒/胃)","保濕乳液","折疊傘/雨衣"]},
    book:{title:"重要預約",icon:"ticket",items:["奧斯威辛門票","Figlmüller 餐廳","國會大廈導覽","火車票 (跨國)"]}
};

export const shoppingListDataInit = ["Rimowa 行李箱", "DM 發泡錠", "Balea 膠囊", "莫札特巧克力 (銀藍)", "Manner 威化餅", "小紅帽咖啡豆", "鵝肝醬罐頭", "匈牙利紅椒粉", "波蘭陶", "Ziaja 羊奶護手霜", "百靈油", "雙人牌刀具", "小熊軟糖"];

export const currencyNames: Record<string, string> = { "EUR": "歐元", "HUF": "福林", "PLN": "茲羅提", "CZK": "克朗", "TWD": "台幣", "USD": "美金", "GBP": "英鎊", "CHF": "瑞郎" };

export const transportSchedules: Record<string, ScheduleItem[]> = {
    "vie-bud":[{type:"Bus",name:"FlixBus",time:"07:15 - 10:05",duration:"2h 50m",price:"€15"},{type:"Bus",name:"FlixBus",time:"08:15 - 11:05",duration:"2h 50m",price:"€15"},{type:"Train",name:"RJX",time:"08:42 - 11:19",duration:"2h 37m",price:"€30"}],
    "bud-vie":[{type:"Train",name:"RJX 60",time:"07:40 - 10:18",duration:"2h 38m",price:"€25"},{type:"Train",name:"EC 140",time:"08:40 - 11:18",duration:"2h 38m",price:"€25"},{type:"Train",name:"RJX 62",time:"09:40 - 12:18",duration:"2h 38m",price:"€25"}],
    "vie-krk":[{type:"Train",name:"EC 104",time:"08:10 - 13:55",duration:"5h 45m",price:"€40"},{type:"Train",name:"EC 106",time:"14:10 - 19:55",duration:"5h 45m",price:"€40"}],
    "krk-vie":[{type:"Train",name:"EC 105",time:"10:00 - 15:49",duration:"5h 49m",price:"€40"},{type:"Train",name:"EC 107",time:"14:00 - 19:49",duration:"5h 49m",price:"€40"}],
    "vie-sal":[{type:"Train",name:"RJX 860",time:"08:30 - 10:59",duration:"2h 29m",price:"€35"},{type:"Train",name:"RJX 862",time:"09:30 - 11:59",duration:"2h 29m",price:"€35"}],
    "sal-hall":[{type:"Bus",name:"Bus 150",time:"08:15 - 09:45",desc:"Salzburg -> Bad Ischl"},{type:"Train",name:"REX",time:"10:03 - 10:24",desc:"Bad Ischl -> Hallstatt"},{type:"Ferry",name:"Ferry",time:"接駁",desc:"火車站 -> 市區"}],
    "sal-muc":[{type:"Train",name:"RJX 66",time:"09:00 - 10:30",duration:"1h 30m",price:"€20"},{type:"Train",name:"BRB",time:"09:15 - 11:05",duration:"1h 50m",price:"€15 (邦票)"}],
    "muc-air":[{type:"S-Bahn",name:"S1 / S8",time:"每 10 分鐘一班",duration:"40m",price:"€13"},{type:"Bus",name:"Lufthansa Bus",time:"每 20 分鐘一班",duration:"45m",price:"€11"}]
};

export const routeKeywords: Record<string, string> = {
    "vie-bud":"Vienna to Budapest", "bud-vie":"Budapest to Vienna", "vie-krk":"Vienna to Krakow", "krk-vie":"Krakow to Vienna",
    "vie-sal":"Vienna to Salzburg", "sal-hall":"Salzburg to Hallstatt", "sal-muc":"Salzburg to Munich", "muc-air":"Munich Central Station to Munich Airport"
};

export const detailContent: Record<string, DetailContent> = {
    "szechenyi":{intro:"歐洲最大的藥用溫泉浴場，建於1913年。必看當地阿伯邊泡溫泉邊下西洋棋。",tips:"1. 必帶泳衣拖鞋。\n2. 建議早上造訪。"},
    "menza":{intro:"復古時髦風，布達佩斯最受歡迎的新式匈牙利餐廳。保留傳統口味但擺盤更精緻。",tips:"1. 務必訂位。\n2. 必點蒜味濃湯與鴨腿。"},
    "parliament":{intro:"歐洲第二大議會建築，使用40公斤黃金裝飾！高度96公尺象徵馬扎爾人定居年份。",tips:"1. 需提前預約。\n2. 對岸 Batthyány tér 拍全景最美。"},
    "shoes":{intro:"散落在河岸的鐵鑄鞋子雕塑，紀念二戰受難猶太人。鞋子在當時很珍貴，被要求脫下後才處決。",tips:"1. 請保持肅穆。\n2. 可放鮮花致意。"},
    "cruise":{intro:"布達佩斯夜景被譽為歐洲之最。夜晚時，鏈橋、國會、皇宮都會亮起金黃燈光。",tips:"1. 推薦 Legenda Cruises。\n2. 選日落後半小時班次。"},
    "fishermans":{intro:"新羅馬式風格觀景台，七座尖塔代表七個部落。中世紀由漁夫行會防守。",tips:"1. 一樓免費。\n2. 旁邊馬加什教堂必拍。"},
    "newyorkcafe":{intro:"號稱世界最美咖啡館，金碧輝煌。傳說開幕當天作家將鑰匙丟入多瑙河，象徵永不打烊。",tips:"1. 需排隊。\n2. 價格偏貴但氣氛佳。"},
    "ststephen":{intro:"維也納地標，擁有馬賽克拼貼屋頂。北塔未完工，傳說建築師打破與魔鬼的誓言而摔死。",tips:"1. 進教堂免費。\n2. 推薦搭電梯上北塔。"},
    "figlmuller":{intro:"維也納炸豬排代名詞，比臉還大。以比臉還大的豬肉版本聞名。",tips:"1. 務必預約。\n2. 兩人點一份即可。"},
    "schonbrunn":{intro:"哈布斯堡王朝夏宮，媲美凡爾賽。6歲莫札特曾在此為女皇演奏。",tips:"1. 中文導覽必聽。\n2. 後花園凱旋門俯瞰市區。"},
    "cafecentral":{intro:"維也納咖啡文化代表，文人聚集地。托洛斯基、佛洛伊德都曾是常客。",tips:"1. 必點皇帝煎餅。\n2. 進門有詩人雕像。"},
    "belvedere":{intro:"收藏大量分離派畫作，鎮館之寶克林姆《吻》。真跡金箔會閃閃發光。",tips:"1. 買上宮票即可。\n2. 花園免費。"},
    "auschwitz":{intro:"納粹最大滅絕營，歷史最沈重見證。大門『勞動帶來自由』是歷史最殘酷謊言。",tips:"1. 需提前3個月預約。\n2. 嚴格安檢。"},
    "saltmine":{intro:"深達327公尺的地下鹽城，連水晶燈都是鹽做的。",tips:"1. 長年恆溫14度。\n2. 樓梯非常多。"},
    "hallstatt":{intro:"世界最美小鎮，依山傍水。因腹地太小發展出『人骨屋』習俗。",tips:"1. 明信片觀景台必去。\n2. 搭渡輪進城最美。"},
    "konigssee":{intro:"德國最深最清澈的湖泊，以回音壁聞名。船長會在湖中央吹小號，演示清晰回音。",tips:"1. 船票買到上湖區。\n2. 必喝牛奶小屋鮮奶。"},
    "neuschwanstein":{intro:"迪士尼城堡原型，路德維希二世的夢想。他只住了不到半年。",tips:"1. 瑪麗安橋拍全景。\n2. 上山可搭馬車。"},
    "hofbrauhaus":{intro:"慕尼黑最古老啤酒館，氣氛超級熱鬧。",tips:"1. 自己找位子。\n2. 必點豬腳配啤酒。"},
    "centralmarket":{intro:"布達佩斯最大室內市場。建於1897年，屋頂使用Zsolnay陶瓷瓦片。",tips:"一樓買鵝肝醬，二樓吃Lángos。"},
    "terrorhouse":{intro:"前秘密警察總部，現為博物館。展示納粹與共產時期的恐怖統治歷史。",tips:"氣氛壓抑，但非常值得一看。"},
    "szimpla":{intro:"最知名的廢墟酒吧。二戰後廢棄建築改建，充滿奇特裝置藝術。",tips:"週日早上有農夫市集。"},
    "hundertwasser":{intro:"百水先生設計的公共住宅，沒有直線。強調與自然共生。",tips:"裡面有居民，參觀請安靜。"},
    "naschmarkt":{intro:"維也納最大露天市場。從16世紀的牛奶罐市場發展而來。",tips:"週六有跳蚤市場。"},
    "wawel":{intro:"波蘭歷代國王居所，有噴火龍雕像。",tips:"參觀大教堂與龍洞。"},
    "schindler":{intro:"電影《辛德勒的名單》真實工廠。辛德勒在此拯救了1200名猶太人。",tips:"需提前預約，展覽資訊量大。"},
    "bmw":{intro:"車迷聖地，展示BMW歷史。建築外觀像四個汽缸。",tips:"對面是BMW世界，可免費參觀。"},
    "residenz":{intro:"巴伐利亞國王冬宮，古物大廳金碧輝煌。",tips:"下雨天的最佳備案。"}
};

export const CITY_COORDINATES: Record<string, { lat: number; lon: number }> = {
    "布達佩斯": { lat: 47.4979, lon: 19.0402 },
    "維也納": { lat: 48.2082, lon: 16.3738 },
    "克拉科夫": { lat: 50.0647, lon: 19.9450 },
    "薩爾斯堡": { lat: 47.8095, lon: 13.0550 },
    "哈修塔特": { lat: 47.5622, lon: 13.6493 },
    "慕尼黑": { lat: 48.1351, lon: 11.5820 }
};

export const defaultItineraryData: DaySchedule[] = [
    { date: "3/9", day: "09", week: "SUN", city: "布達佩斯", localCity: "Budapest", title: "初見多瑙河", stay: "Hotel Rum Budapest", weather: {temp:"11°",icon:"cloud"}, items: [
        {id:"t1",type:"trans",transType:"bus",time:"07:00",title:"抵達機場 ➔ 布達佩斯",desc:"FlixBus 直達市區",scheduleId:"vie-bud",coordinates:[47.4760, 19.0992],card:{title:"去布達佩斯",local:"Budapestra menni",lang:"匈牙利語"}},
        {id:"szechenyi",type:"spot",time:"13:00",title:"塞切尼溫泉",localTitle: "Széchenyi gyógyfürdő", stayTime:"3h",desc:"黃色建築泡湯",mapQuery:"Széchenyi Thermal Bath",coordinates:[47.5189, 19.0817]},
        {id:"menza",type:"food",time:"18:00",title:"Menza 晚餐",localTitle: "Menza Étterem",desc:"復古餐廳吃鴨腿",mapQuery:"Menza Étterem",coordinates:[47.5042, 19.0605],menu:[{tw:"大蒜濃湯",local:"Fokhagymakrémleves"},{tw:"炸鴨腿",local:"Sült Kacsacomb"}]}
    ] },
    { date: "3/10", day: "10", week: "MON", city: "布達佩斯", localCity: "Budapest", title: "多瑙河明珠", stay: "Hotel Rum Budapest", weather: {temp:"12°",icon:"sun"}, items: [
        {id:"parliament",type:"spot",time:"09:00",title:"國會大廈",localTitle: "Országház", stayTime:"1.5h",desc:"金碧輝煌導覽",mapQuery:"Hungarian Parliament Building",coordinates:[47.5071, 19.0456]},
        {id:"shoes",type:"spot",time:"11:00",title:"多瑙河畔之鞋",localTitle: "Cipők a Duna-parton",desc:"猶太紀念碑",mapQuery:"Shoes on the Danube Bank",coordinates:[47.5040, 19.0448]},
        {id:"centralmarket",type:"optional",title:"中央市場",localTitle: "Nagyvásárcsarnok",desc:"(選) 買鵝肝醬、小吃",mapQuery:"Central Market Hall Budapest",coordinates:[47.4870, 19.0583],detail:{intro:"布達佩斯最大的室內市場，一樓賣食材，二樓賣紀念品和小吃。",tips:"二樓的 Lángos (炸餅) 必吃。"}},
        {id:"cruise",type:"spot",time:"19:00",title:"多瑙河遊船",desc:"欣賞世界級夜景",mapQuery:"Legenda City Cruises",coordinates:[47.4950, 19.0490]}
    ] },
    { date: "3/11", day: "11", week: "TUE", city: "布達佩斯", localCity: "Budapest", title: "城堡漫步", stay: "Hotel Rum Budapest", weather: {temp:"10°",icon:"cloud"}, items: [
        {id:"fishermans",type:"spot",time:"10:00",title:"漁人堡",localTitle: "Halászbástya", stayTime:"2h",desc:"俯瞰全景",mapQuery:"Fisherman's Bastion",coordinates:[47.5022, 19.0348]},
        {id:"terrorhouse",type:"optional",title:"恐怖之屋",localTitle: "Terror Háza",desc:"(選) 祕密警察總部",mapQuery:"House of Terror Budapest",coordinates:[47.5065, 19.0655]},
        {id:"szimpla",type:"optional",title:"Szimpla Kert",desc:"(選) 廢墟酒吧",mapQuery:"Szimpla Kert",coordinates:[47.4971, 19.0633]},
        {id:"newyorkcafe",type:"food",time:"15:00",title:"紐約宮殿咖啡",localTitle: "New York Kávéház",desc:"最美咖啡館",mapQuery:"New York Café Budapest",coordinates:[47.4985, 19.0704],menu:[{tw:"拿鐵",local:"Latte"},{tw:"蛋糕",local:"Torta"}]}
    ] },
    { date: "3/12", day: "12", week: "WED", city: "維也納", localCity: "Wien", title: "移動日：炸豬排", stay: "Motel One Hbf", weather: {temp:"9°",icon:"rain"}, items: [
        {id:"t2",type:"trans",transType:"train",time:"12:00",title:"布達佩斯 ➔ 維也納",desc:"Railjet 火車",scheduleId:"bud-vie",coordinates:[48.1851, 16.3764],card:{title:"去維也納",local:"Nach Wien",lang:"德語"}},
        {id:"ststephen",type:"spot",time:"15:30",title:"聖史蒂芬教堂",localTitle: "Stephansdom",stayTime:"1h",desc:"馬賽克屋頂",mapQuery:"St. Stephen's Cathedral",coordinates:[48.2085, 16.3731]},
        {id:"figlmuller",type:"food",time:"19:30",title:"Figlmüller",desc:"比臉大炸豬排",mapQuery:"Figlmüller Wollzeile",coordinates:[48.2090, 16.3745],menu:[{tw:"炸豬排",local:"Wiener Schnitzel"},{tw:"沙拉",local:"Erdäpfelsalat"}]}
    ] },
    { date: "3/13", day: "13", week: "THU", city: "維也納", localCity: "Wien", title: "皇室的一天", stay: "Motel One Hbf", weather: {temp:"10°",icon:"sun"}, items: [
        {id:"schonbrunn",type:"spot",time:"09:30",title:"美泉宮",localTitle: "Schloss Schönbrunn", stayTime:"3h",desc:"茜茜公主夏宮",mapQuery:"Schönbrunn Palace",coordinates:[48.1858, 16.3128]},
        {id:"naschmarkt",type:"optional",title:"納許市場",localTitle: "Naschmarkt",desc:"(選) 露天市集",mapQuery:"Naschmarkt",coordinates:[48.1983, 16.3630]},
        {id:"cafecentral",type:"food",time:"15:00",title:"中央咖啡館",localTitle: "Café Central",desc:"文人氣息",mapQuery:"Café Central Wien",coordinates:[48.2104, 16.3653],menu:[{tw:"皇帝煎餅",local:"Kaiserschmarrn"}]}
    ] },
    { date: "3/14", day: "14", week: "FRI", city: "維也納", localCity: "Wien", title: "維也納藝文", stay: "Motel One Hbf", weather: {temp:"11°",icon:"cloud"}, items: [
        {id:"belvedere",type:"spot",time:"10:00",title:"貝爾維第宮",localTitle: "Schloss Belvedere", stayTime:"2h",desc:"看克林姆名畫",mapQuery:"Belvedere Palace",coordinates:[48.1915, 16.3809]},
        {id:"hundertwasser",type:"optional",title:"百水公寓",localTitle: "Hundertwasserhaus",desc:"(選) 彩色童話建築",mapQuery:"Hundertwasserhaus",coordinates:[48.2073, 16.3942]},
        {id:"t3",type:"food",time:"18:00",title:"Plachutta",desc:"清燉牛肉鍋",mapQuery:"Plachutta Wollzeile",coordinates:[48.2087, 16.3786],menu:[{tw:"清燉牛肉",local:"Tafelspitz"}]}
    ] },
    { date: "3/15", day: "15", week: "SAT", city: "克拉科夫", localCity: "Kraków", title: "移動：前進波蘭", stay: "PURO Kazimierz", weather: {temp:"7°",icon:"cloud"}, items: [
        {id:"t4",type:"trans",transType:"train",time:"11:00",title:"維也納 ➔ 克拉科夫",desc:"EC 火車",scheduleId:"vie-krk",coordinates:[50.0683, 19.9475],card:{title:"去克拉科夫",local:"Do Krakowa",lang:"波蘭語"}},
        {id:"t5",type:"spot",time:"18:00",title:"老城廣場",localTitle: "Rynek Główny",desc:"聽號角聲",mapQuery:"St. Mary's Basilica",coordinates:[50.0616, 19.9373]}
    ] },
    { date: "3/16", day: "16", week: "SUN", city: "克拉科夫", localCity: "Kraków", title: "歷史傷痕", stay: "PURO Kazimierz", weather: {temp:"5°",icon:"cloud"}, items: [
        {id:"auschwitz",type:"spot",time:"09:00",title:"奧斯威辛",localTitle: "Auschwitz", stayTime:"4h",desc:"集中營導覽",mapQuery:"Auschwitz-Birkenau",coordinates:[50.0274, 19.2020]},
        {id:"schindler",type:"optional",title:"辛德勒工廠",localTitle: "Fabryka Emalia Oskara Schindlera",desc:"(選) 電影真實場景",mapQuery:"Oskar Schindler's Enamel Factory",coordinates:[50.0474, 19.9616]}
    ] },
    { date: "3/17", day: "17", week: "MON", city: "克拉科夫", localCity: "Kraków", title: "地底鹽城", stay: "PURO Kazimierz", weather: {temp:"8°",icon:"sun"}, items: [
        {id:"saltmine",type:"spot",time:"09:00",title:"維利奇卡鹽礦",localTitle: "Kopalnia Soli Wieliczka", stayTime:"2.5h",desc:"地下300公尺",mapQuery:"Wieliczka Salt Mine",coordinates:[49.9837, 20.0538]},
        {id:"wawel",type:"optional",title:"瓦維爾城堡",localTitle: "Zamek Królewski na Wawelu",desc:"(選) 歷代國王居所",mapQuery:"Wawel Royal Castle",coordinates:[50.0540, 19.9354]}
    ] },
    { date: "3/18", day: "18", week: "TUE", city: "維也納", localCity: "Wien", title: "中途休憩", stay: "Motel One Hbf", weather: {temp:"10°",icon:"cloud"}, items: [
        {id:"t6",type:"trans",transType:"train",time:"12:00",title:"克拉科夫 ➔ 維也納",desc:"EC 火車返回",scheduleId:"krk-vie",coordinates:[48.1851, 16.3764],card:{title:"去維也納",local:"Do Wiednia",lang:"波蘭語"}},
        {id:"t7",type:"spot",time:"18:00",title:"飯店休息",desc:"養精蓄銳",mapQuery:"Motel One Wien-Hauptbahnhof",coordinates:[48.1868, 16.3768]}
    ] },
    { date: "3/19", day: "19", week: "WED", city: "薩爾斯堡", localCity: "Salzburg", title: "莫札特之城", stay: "Cocoon Salzburg", weather: {temp:"9°",icon:"rain"}, items: [
        {id:"t8",type:"trans",transType:"train",time:"09:00",title:"維也納 ➔ 薩爾斯堡",desc:"Railjet 火車",scheduleId:"vie-sal",coordinates:[47.8130, 13.0456],card:{title:"去薩爾斯堡",local:"Nach Salzburg",lang:"德語"}},
        {id:"t9",type:"spot",time:"14:00",title:"薩爾斯堡要塞",localTitle: "Festung Hohensalzburg", stayTime:"2h",desc:"纜車俯瞰",mapQuery:"Fortress Hohensalzburg",coordinates:[47.7950, 13.0476]},
        {id:"t10",type:"food",time:"16:00",title:"Balkan Grill",desc:"必吃熱狗堡",mapQuery:"Balkan Grill Walter",coordinates:[47.8001, 13.0440],menu:[{tw:"咖哩熱狗",local:"Bosna"}]}
    ] },
    { date: "3/20", day: "20", week: "THU", city: "哈修塔特", localCity: "Hallstatt", title: "人間仙境", stay: "Cocoon Salzburg", weather: {temp:"6°",icon:"cloud"}, items: [
        {id:"t11",type:"trans",transType:"mixed",time:"09:00",title:"前往哈修塔特",desc:"火車 ➔ 渡輪",scheduleId:"sal-hall",coordinates:[47.5622, 13.6493],card:{title:"去哈修塔特",local:"Nach Hallstatt",lang:"德語"}},
        {id:"hallstatt",type:"spot",time:"11:00",title:"哈修塔特漫遊",localTitle: "Hallstatt", stayTime:"4h",desc:"明信片觀景點",mapQuery:"Hallstatt Viewpoint",coordinates:[47.5636, 13.6493]},
        {id:"t12",type:"trans",transType:"mixed",time:"16:00",title:"返回薩爾斯堡",desc:"渡輪 ➔ 火車",scheduleId:"sal-hall",coordinates:[47.5562, 13.6467],card:{title:"去薩爾斯堡",local:"Nach Salzburg",lang:"德語"}}
    ] },
    { date: "3/21", day: "21", week: "FRI", city: "薩爾斯堡", localCity: "Salzburg", title: "國王湖秘境", stay: "Cocoon Salzburg", weather: {temp:"7°",icon:"sun"}, items: [
        {id:"konigssee",type:"spot",time:"09:00",title:"國王湖 (德國)",localTitle: "Königssee", stayTime:"4h",desc:"搭電動船",mapQuery:"St. Bartholomew's Church",coordinates:[47.5458, 12.9753]},
        {id:"furst",type:"food",time:"16:00",title:"Fürst",localTitle: "Café Konditorei Fürst",desc:"莫札特巧克力",mapQuery:"Café Konditorei Fürst",coordinates:[47.7997, 13.0445]}
    ] },
    { date: "3/22", day: "22", week: "SAT", city: "慕尼黑", localCity: "München", title: "啤酒之都", stay: "25hours Royal", weather: {temp:"10°",icon:"cloud"}, items: [
        {id:"t13",type:"trans",transType:"train",time:"10:00",title:"薩爾斯堡 ➔ 慕尼黑",desc:"火車 (1.5hr)",scheduleId:"sal-muc",coordinates:[48.1402, 11.5599],card:{title:"去慕尼黑",local:"Nach München",lang:"德語"}},
        {id:"t14",type:"spot",time:"14:00",title:"瑪麗恩廣場",localTitle: "Marienplatz",desc:"鐘樓報時",mapQuery:"Marienplatz",coordinates:[48.1372, 11.5755]},
        {id:"hofbrauhaus",type:"food",time:"18:00",title:"皇家啤酒屋",localTitle: "Hofbräuhaus",desc:"豬腳啤酒",mapQuery:"Hofbräuhaus München",coordinates:[48.1378, 11.5801],menu:[{tw:"豬腳",local:"Schweinshaxe"},{tw:"1L啤酒",local:"Maß Bier"}]}
    ] },
    { date: "3/23", day: "23", week: "SUN", city: "慕尼黑", localCity: "München", title: "達號記憶", stay: "25hours Royal", weather: {temp:"11°",icon:"cloud"}, items: [
        {id:"t15",type:"spot",time:"09:00",title:"達號集中營",localTitle: "KZ-Gedenkstätte Dachau", stayTime:"3h",desc:"納粹集中營",mapQuery:"Dachau Concentration Camp Memorial Site",coordinates:[48.2704, 11.4682]},
        {id:"bmw",type:"optional",title:"BMW 博物館",localTitle: "BMW Museum",desc:"(選) 車迷聖地",mapQuery:"BMW Museum",coordinates:[48.1764, 11.5591]}
    ] },
    { date: "3/24", day: "24", week: "MON", city: "慕尼黑", localCity: "München", title: "童話城堡", stay: "25hours Royal", weather: {icon:"snow"}, items: [
        {id:"neuschwanstein",type:"spot",time:"09:00",title:"新天鵝堡",localTitle: "Schloss Neuschwanstein", stayTime:"4h",desc:"迪士尼原型",mapQuery:"Neuschwanstein Castle",coordinates:[47.5576, 10.7498]}
    ] },
    { date: "3/25", day: "25", week: "TUE", city: "慕尼黑", localCity: "München", title: "最後採購", stay: "25hours Royal", weather: {icon:"sun"}, items: [
        {id:"t17",type:"spot",time:"全日",title:"市區購物",desc:"RIMOWA/DM",mapQuery:"Oberpollinger",coordinates:[48.1388, 11.5673]},
        {id:"residenz",type:"optional",title:"慕尼黑王宮",localTitle: "Münchner Residenz",desc:"(選) 巴伐利亞冬宮",mapQuery:"Munich Residenz",coordinates:[48.1412, 11.5796]}
    ] },
    { date: "3/26", day: "26", week: "WED", city: "慕尼黑", localCity: "München", title: "再見歐洲", stay: "Home", weather: {icon:"cloud"}, items:[
        {id:"t18",type:"trans",transType:"train",time:"上午",title:"前往機場",desc:"S-Bahn",scheduleId:"muc-air",coordinates:[48.3536, 11.7750],card:{title:"去機場",local:"Zum Flughafen",lang:"德語"}}
    ]}
];

export const defaultHotelBookings: HotelBooking[] = [
    { id: "h1", city: "布達佩斯", name: "Hotel Rum Budapest", checkIn: "2026-03-09", checkOut: "2026-03-12" },
    { id: "h2", city: "維也納", name: "Motel One Hbf", checkIn: "2026-03-12", checkOut: "2026-03-15" },
    { id: "h3", city: "克拉科夫", name: "PURO Kazimierz", checkIn: "2026-03-15", checkOut: "2026-03-18" },
    { id: "h4", city: "維也納", name: "Motel One Hbf", checkIn: "2026-03-18", checkOut: "2026-03-19" },
    { id: "h5", city: "薩爾斯堡", name: "Cocoon Salzburg", checkIn: "2026-03-19", checkOut: "2026-03-22" },
    { id: "h6", city: "慕尼黑", name: "25hours Royal", checkIn: "2026-03-22", checkOut: "2026-03-26" }
];

export const flightData = [{ type: "去程", date: "3/9", text: "BR61 TPE ➝ VIE (07:00+1)" }, { type: "回程", date: "3/26", text: "BR62 MUC ➝ TPE (12:00)" }];
export const emergencyData = [{title:"歐盟緊急",num:"112"},{title:"旅外救助",num:"+886-800-085-095"}];