/* Italy Real-Time GPS Panorama Map & Indoor Museum Floorplans Data (Zero-PII Public Edition) */
window.ITALY_MAP_DATA = {
  views: [
    { id: "day3", label: "🌟 今日 Day 3 罗马", city: "rome", center: [41.9045, 12.4810], zoom: 14, route: true, desc: "按顺路序号 1→10 串联：万神殿 → 金杯/鹿角咖啡 → 纳沃纳 → 依纳爵3D假穹顶 → 午餐 → 许愿池 → 西班牙阶梯 → 博尔盖塞美术馆 → 苹丘日落" },
    { id: "rome", label: "🏛️ 罗马全景", city: "rome", center: [41.9005, 12.4740], zoom: 13, route: false, desc: "罗马全城所有景点、博物馆精准检票口、餐厅、咖啡馆与 Prati 本地老馆一屏总览" },
    { id: "forum", label: "🏟️ 斗兽场&广场内部", city: "rome", center: [41.8906, 12.4882], zoom: 16, route: true, desc: "帕拉蒂尼山 + 古罗马广场 + 斗兽场 10 处真实经纬度内部子景点，开 GPS 蓝点直接看清眼前废墟叫什么" },
    { id: "florence", label: "🎨 佛罗伦萨&比萨", city: "florence", center: [43.7720, 11.2555], zoom: 15, route: false, desc: "学院美术馆、百花 38/r 存包与北侧杏仁门、乌菲兹 1 号门、老桥、米开朗基罗广场、SMN 药妆及比萨斜塔" },
    { id: "venice", label: "🎭 威尼斯&彩色岛", city: "venice", center: [45.4365, 12.3350], zoom: 15, route: false, desc: "学院桥、里亚托桥、圣马可、花神咖啡、沉船书店、跨年烟花河岸与彩色岛 Burano" },
    { id: "milan", label: "👠 米兰全景", city: "milan", center: [45.4660, 9.1850], zoom: 14, route: false, desc: "米兰大教堂北侧登顶入口、骸骨教堂、《最后的晚餐》换票存包口、和平之门与精选餐厅" }
  ],

  places: [
    /* ======================== DAY 3 ROME (ORDERED 1..10) + ROME PANORAMA ======================== */
    {
      id: "rm-pantheon",
      views: ["day3", "rome"],
      order: 1,
      cat: "sight",
      city: "罗马",
      day: "Day 3 第1站",
      name: "万神殿 · 正门右侧刷卡购票队",
      itName: "Pantheon · Piazza della Rotonda",
      lat: 41.8986, lng: 12.4769,
      img: "assets/landmarks/pantheon_rome.jpg",
      badge: "精准入口",
      warn: "⚠️ 务必 08:45 先冲！周日 09:30 起有弥撒会暂停售票/限流，早到几乎免排队；正门右侧有刷卡/电子票快速通道。",
      summary: "公元 125 年哈德良重建，至今仍是世界最大无钢筋素混凝土穹顶（直径 43.3 米），顶部 9 米圆孔露天不封玻璃！",
      looks: [
        "一进门先抬头：43.3 米穹顶由下往上逐步换轻质火山浮石才没塌，正中 8.92 米圆孔直接通天，阳光像神圣聚光灯一样随时间游走。",
        "低头找地板排水孔：罗马下雨时雨水直接落进大殿，靠微凸地面和 22 个隐藏小孔悄悄排走。",
        "往左侧祭坛找「拉斐尔之墓」：文艺复兴三杰之一 37 岁病逝长眠于此，碑文写着“他活着时自然怕被超越，他死后自然怕随之死去”。"
      ],
      story: "古罗马神庙几乎全成断壁残垣，唯独万神殿近两千年完好如初——全靠公元 609 年被改成天主教堂才逃过中世纪拆石盖房的浩劫。门口 16 根整块花岗岩巨柱当年是从埃及采石场一路走尼罗河、地中海、台伯河运来罗马的！",
      guideHref: "landmarks.html#z1",
      guideLabel: "📖 读万神殿完整图文"
    },
    {
      id: "rm-tazza",
      views: ["day3", "rome"],
      order: 2,
      cat: "cafe",
      city: "罗马",
      day: "Day 3 第2站（万神殿旁80m）",
      name: "金杯咖啡 Tazza d'Oro",
      itName: "La Casa del Caffè Tazza d'Oro · Via degli Orfani 84",
      lat: 41.8992, lng: 12.4777,
      img: "assets/landmarks/italy_cafe_cover.jpg",
      badge: "百年咖啡",
      warn: "💡 点单流程：先去收银台（Cassa）报单付钱拿小票，再把小票递给吧台咖啡师站着喝（al banco）！别直接堵在吧台干等。",
      summary: "万神殿出门 80 米的罗马传奇烘焙老店，王牌是「双层鲜奶油咖啡冰沙」，怕冷就改热浓缩！",
      looks: [
        "招牌必点：Granita di Caffè con Panna（双层打发无糖鲜奶油夹碎冰浓咖啡，约 €3.5–4）。",
        "冬日暖胃替代：Un caffè（纯浓缩约 €1.2）或 Cappuccino，店里现烘咖啡豆女王混合（Regina dei Caffè）也是绝佳伴手礼。"
      ],
      story: "1946 年创立，主打自家直烘意式深烘豆，香气飘满半条街；罗马站吧喝咖啡文化在这里体验最地道——3 分钟喝完提神走人。",
      guideHref: "food.html#menus",
      guideLabel: "☕ 看完整咖啡点单暗语"
    },
    {
      id: "rm-eustachio",
      views: ["day3", "rome"],
      order: 3,
      cat: "cafe",
      city: "罗马",
      day: "Day 3 备选咖啡（万神殿西2分）",
      name: "鹿角咖啡 Sant'Eustachio Il Caffè",
      itName: "Piazza di Sant'Eustachio 82",
      lat: 41.8981, lng: 12.4754,
      img: "assets/landmarks/italy_cafe_cover.jpg",
      badge: "本地最爱",
      warn: "⚠️ 招牌 Gran Caffè 默认会打进极甜的焦糖奶泡！怕甜一定要在收银台就大声说「Senza zucchero（无糖）」！",
      summary: "1938 年老牌金鹿商标咖啡馆，以厚如奶油的神秘配方意式浓缩闻名全罗马。",
      looks: [
        "王牌单品：Gran Caffè Speciale（秘方超厚金棕色油脂层浓缩，极醇厚）。",
        "买票规则同金杯：先收银台买票再交吧台；吧台后面藏着木柴烘焙秘方，拉杆机压出的油脂极其绵密。"
      ],
      story: "门楣上的金色鹿头呼应旁边圣欧斯塔基奥教堂的传说：古罗马将军打猎时在鹿角间见到十字架异象而皈依。",
      guideHref: "food.html#menus",
      guideLabel: "☕ 看咖啡人文与菜单"
    },
    {
      id: "rm-navona",
      views: ["day3", "rome"],
      order: 4,
      cat: "sight",
      city: "罗马",
      day: "Day 3 第3站",
      name: "纳沃纳广场 & 四河喷泉",
      itName: "Piazza Navona · Fontana dei Quattro Fiumi",
      lat: 41.8992, lng: 12.4731,
      img: "assets/landmarks/piazza_navona.jpg",
      badge: "巴洛克巅峰",
      warn: "📸 拍照提示：绕着喷泉走一圈看四尊河神，同时抬头对照正对面宿敌博罗米尼设计的圣依搦斯教堂立面。",
      summary: "直接叠建在公元 86 年古罗马运动场地基上的细长跑道广场，C 位是贝尔尼尼的《四河喷泉》。",
      looks: [
        "3 秒认出四大洲河神：蒙着头巾的是源头未知的「尼罗河」、惊恐举手后仰的是「拉普拉塔河」、身旁有骏马的是「多瑙河」、握长桨的是「恒河」。",
        "看方尖碑底座：底下竟然是四面镂空的假山洞穴！当年全城赌它会塌，贝尔尼尼靠精密力学打脸所有人。",
        "吃瓜辟谣：传说河神举手蒙脸是怕对面宿敌博罗米尼的教堂塌下来——其实喷泉 1651 年完工，教堂 1653 年才由博罗米尼接手，但罗马人太爱两位天才互怼的段子了！"
      ],
      story: "贝尔尼尼原本失宠没拿到投标邀请，竟偷偷铸了一座纯银微缩喷泉模型摆进教皇家族客厅，教皇英诺森十世路过一眼惊呆，当场撕毁原计划钦点他接手！",
      guideHref: "landmarks.html#z1",
      guideLabel: "📖 读四河喷泉八卦"
    },
    {
      id: "rm-twosizes",
      views: ["day3", "rome"],
      order: 5,
      cat: "cafe",
      city: "罗马",
      day: "Day 3 甜品加餐（纳沃纳3分）",
      name: "Two Sizes 提拉米苏",
      itName: "Via del Governo Vecchio 88",
      lat: 41.8988, lng: 12.4706,
      img: "assets/landmarks/italy_cafe_cover.jpg",
      badge: "平价爆款",
      warn: "💡 小杯 €2.5、大杯 €3.5，买小杯就能多试几种口味！建议避开饭点高峰，排队很快。",
      summary: "纳沃纳广场西边 3 分钟的 5 口味现挖提拉米苏专门店，性价比拉满。",
      looks: [
        "最稳点法：原味 Classico（马斯卡彭湿润轻盈、咖啡酒香平衡）+ 开心果 Pistacchio 或焦糖味。",
        "拿在手上边逛老城石板巷边吃，超级解压。"
      ],
      story: "店名“Two Sizes”直译就是“只有大杯和小杯两个尺码”，把意式国民甜品做成街头随手甜点。",
      guideHref: "food.html#menus",
      guideLabel: "🍰 查看甜品菜单"
    },
    {
      id: "rm-ignazio",
      views: ["day3", "rome"],
      order: 6,
      cat: "sight",
      city: "罗马",
      day: "Day 3 第4站",
      name: "圣依纳爵教堂（镜面3D假穹顶）",
      itName: "Chiesa di Sant'Ignazio di Loyola",
      lat: 41.8990, lng: 12.4798,
      img: "assets/landmarks/sant_ignazio.jpg",
      badge: "视觉魔术",
      warn: "🎯 现场有两处地面最佳标记点，千万别拍完大镜子就走！往前走到十字交叉口再抬头看“假穹顶”瞬间穿帮变形！",
      summary: "免费入内！17 世纪耶稣会画家波佐用纯平面画布画出欺骗全人类肉眼的 3D 立体“假穹顶”。",
      looks: [
        "第 1 处地面标记（中殿正中）：仰看巨幅长拱顶《圣依纳爵升天》，实墙柱廊直接向天空无限延伸。",
        "第 2 处地面标记（近祭坛十字交叉口）：抬头是高耸立体圆顶——往前多走 5 步再回头看，穹顶瞬间歪斜扁塌露馅！其实只是一块 17 米纯平画布！",
        "镜面打卡：手机紧贴倾斜大镜子边缘开 0.5x 超广角，轻松把自己和神圣天顶拍进一张大片。"
      ],
      story: "当年教堂修到穹顶时经费枯竭又遭邻居抗议遮挡采光，被迫封成平顶；透视大师波佐提笔上阵，靠数学灭点硬生生“画”出一座逼真穹顶省下巨额工程款。",
      guideHref: "landmarks.html#z1",
      guideLabel: "📖 看双观测点详解"
    },
    {
      id: "rm-mariuccia",
      views: ["day3", "rome"],
      order: 7,
      cat: "food",
      city: "罗马",
      day: "Day 3 午餐精选",
      name: "Mariuccia - Campo dè Fiori",
      itName: "Piazza della Cancelleria 92",
      lat: 41.8967, lng: 12.4716,
      img: "assets/landmarks/italy_food_cover.jpg",
      badge: "行程正餐",
      warn: "🍽️ 人均约 €18–28；披萨份量足，两人可点 1 个招牌开心果披萨 + 1 盘罗马意面 + 1 个爆浆可乐饼分食！",
      summary: "鲜花广场旁人气极高的那不勒斯高边气孔披萨 & 罗马经典意面馆。",
      looks: [
        "必点披萨：Pistacchiosa（绿开心果酱 + 意式大肉肠 Mortadella + 爆浆布拉塔芝士，约 €14–16）。",
        "必点前菜：巨型手工可乐饼 Crocchè 或拉丝番茄饭团 Supplì（约 €3–8）。",
        "罗马意面：Carbonara 猪颊肉蛋黄面 / Cacio e Pepe 黑胡椒羊奶酪面（约 €11–16）。"
      ],
      story: "融合罗马老派碳水与南意那不勒斯高边豹纹烤披萨，饼边外脆内软充满麦香，就在纳沃纳步行 4 分钟处。",
      guideHref: "food.html#menus",
      guideLabel: "🍕 看完整实查菜单"
    },
    {
      id: "rm-trevi",
      views: ["day3", "rome"],
      order: 8,
      cat: "sight",
      city: "罗马",
      day: "Day 3 第5站",
      name: "特莱维许愿池（Fontana di Trevi）",
      itName: "Piazza di Trevi",
      lat: 41.9009, lng: 12.4833,
      img: "assets/landmarks/trevi_fountain.jpg",
      badge: "2026新规",
      warn: "💶 2026/2/2 新规：下台阶走近池边近距离打卡外地游客收 €2；上方外围广场栏杆看全景与拍照依然免费！注意看紧随身包防扒手。",
      summary: "公元前 19 年古罗马“处女水道”终点化作的巴洛克海神水剧场，每年捞出超 180 万欧元硬币全捐慈善。",
      looks: [
        "看细节：中央海神乘贝壳战车，左右两匹海马一狂躁一温顺象征大海脾气；右上方浮雕讲述古罗马少女为渴坏的士兵指泉的故事。",
        "许愿姿势：背对水池、右手拿硬币从左肩上方抛入（1 枚重返罗马、2 枚遇真爱、3 枚结婚）。",
        "隐藏彩蛋：右侧墙角有两个并排小水嘴叫「情人泉」，相传情侣一起喝水会永结同心。"
      ],
      story: "设计师萨尔维生前把池边雕塑细节抠到极致，连旁边理发师吐槽都会被他雕一块巨石挡住视线；如今池底硬币由明爱会专员定期清捞，资助罗马穷人超市与救济食堂。",
      guideHref: "landmarks.html#z1",
      guideLabel: "📖 读许愿池完整故事"
    },
    {
      id: "rm-spanish",
      views: ["day3", "rome"],
      order: 9,
      cat: "sight",
      city: "罗马",
      day: "Day 3 第6站",
      name: "西班牙阶梯 & 破船喷泉",
      itName: "Piazza di Spagna · Scalinata di Trinità dei Monti",
      lat: 41.9057, lng: 12.4823,
      img: "assets/landmarks/spanish_steps.jpg",
      badge: "严禁坐台阶",
      warn: "🚨 罗马重罚红线：严禁坐台阶、躺台阶或在台阶上吃冰淇淋（警察会立刻吹哨罚款），想拍《罗马假日》同款请站着抓拍！",
      summary: "1725 年法国出资修的 135 级蝴蝶形曲线石阶，脚下是老贝尔尼尼神来之笔《破船喷泉》。",
      looks: [
        "先看脚下破船喷泉：当年这里古水道水压极低喷不高，老贝尔尼尼灵机一动把石船半沉入地平面以下的水池，让泉水自然漫出，化劣势为神作！",
        "走上 135 级台阶回望康多提奢侈品大道，右侧粉色小楼是英国诗人济慈 25 岁病逝故居。",
        "往北继续走 15 分钟即上坡进入博尔盖塞公园！"
      ],
      story: "明明是法国外交官掏钱修给法国管辖教堂的楼梯，却因为山脚有西班牙大使馆，被罗马人叫顺嘴成了“西班牙阶梯”。",
      guideHref: "landmarks.html#z1",
      guideLabel: "📖 读西班牙阶梯故事"
    },
    {
      id: "rm-borghese",
      views: ["day3", "rome"],
      order: 10,
      cat: "sight",
      city: "罗马",
      day: "Day 3 第7站（核心压轴）",
      name: "博尔盖塞美术馆 · 正门 & 地下存包口",
      itName: "Galleria Borghese · Piazzale Scipione Borghese 5",
      lat: 41.9142, lng: 12.4921,
      img: "assets/art/proserpina.jpg",
      badge: "精准入口+内图",
      warn: "🎒 极严红线：严禁导到公园中心！必须导到本门牌并提前 30 分钟到地下室免费存包（超过 21×15cm 的包、任何双肩包、雨伞、水瓶一律强制寄存），进馆严格限时 2 小时清场！",
      summary: "全球雕塑密度最高的私人艺术行宫：贝尔尼尼四大“石变肉”巅峰群雕 + 卡拉瓦乔暗黑宇宙 + 拉斐尔与提香！",
      looks: [
        "1F 必看 4 大奇迹：1厅卡诺瓦《帕奥莉娜维纳斯》压陷的石头床垫 → 2厅贝尔尼尼《大卫》咬唇蓄力 → 3厅《阿波罗与达芙妮》手指变月桂叶 → 4厅《劫持普洛塞庇娜》手指掐进大腿软肉！",
        "1F 8厅卡拉瓦乔暗黑大厅：找《提歌利亚头颅的大卫》——巨人被砍下的头竟是逃犯卡拉瓦乔自己的自画像！",
        "2F 绘画层：9厅拉斐尔《基督下葬》（当年被教皇外甥半夜偷运来罗马）→ 14厅贝尔尼尼《枢机胸像》（额头裂缝 15 天重雕）→ 20厅提香压轴！"
      ],
      story: "全世界绝大多数博物馆藏品都离开了原生空间，唯独博尔盖塞 1 楼的贝尔尼尼雕塑本就是 400 年前为这几间大厅量身定做的，你站在真迹诞生的第一现场！",
      indoorId: "borghese",
      guideHref: "borghese.html",
      guideLabel: "💎 打开博尔盖塞图文页"
    },
    {
      id: "rm-pincio",
      views: ["day3", "rome"],
      order: 11,
      cat: "photo",
      city: "罗马",
      day: "Day 3 第8站（日落收尾）",
      name: "苹丘观景台（Terrazza del Pincio）",
      itName: "Terrazza del Pincio · Villa Borghese",
      lat: 41.9114, lng: 12.4783,
      img: "assets/landmarks/pincio_sunset.jpg",
      badge: "日落机位",
      warn: "🌇 12 月罗马日落约 16:46！博尔盖塞出馆步行过来约 15 分钟，若不想匆忙提前离馆，出馆后走来刚好赏蓝调暮色与万家灯火！",
      summary: "俯瞰人民广场椭圆双子教堂与远方圣彼得大教堂穹顶的罗马最浪漫高台。",
      looks: [
        "机位诀窍：站在正中石栏杆处开 2x 长焦，把下方人民广场方尖碑与天际线的圣彼得大穹顶压在同一条中轴线上。",
        "看完顺着台阶走下人民广场就是地铁 A 线 Flaminio 站，坐两站直回 Prati 吃晚饭！"
      ],
      story: "拿破仑占领罗马期间由建筑师瓦拉迪耶规划改造，将古罗马权贵山坡变成市民漫步看夕阳的城市阳台。",
      guideHref: "landmarks.html#z1",
      guideLabel: "📖 看罗马露天机位"
    },

    /* ======================== ROME PANORAMA: DAY 1, DAY 2, DAY 4 SIGHTS & ENTRANCES ======================== */
    {
      id: "rm-santangelo",
      views: ["rome"],
      cat: "photo",
      city: "罗马",
      day: "Day 1 夜景机位",
      name: "圣天使桥南端 & 圣天使城堡",
      itName: "Ponte & Castel Sant'Angelo",
      lat: 41.9018, lng: 12.4664,
      img: "assets/landmarks/castel_sant_angelo.jpg",
      badge: "夜景机位",
      warn: "📸 站在桥南端开 1x 竖拍，用贝尔尼尼设计的 10 尊受难圣物天使作对称前景引导线直指圆形城堡！",
      summary: "公元 139 年哈德良皇帝陵墓改建的教皇堡垒，城墙顶藏着 1527 年教皇逃命的空中密道 Passetto。",
      looks: [
        "细看桥上 10 尊天使手里拿的十字架、荆棘冠与铁钉；贝尔尼尼亲手雕的两尊真迹被教皇心疼扣下避雨，桥上为工坊复制品。",
        "抬头看堡顶大天使米迦勒收剑雕像，象征公元 590 年罗马大瘟疫退散。"
      ],
      story: "连接台伯河北岸与梵蒂冈的必经之路，步行 10 分钟即可直抵圣彼得广场。",
      guideHref: "landmarks.html#z1",
      guideLabel: "📖 读圣天使城堡故事"
    },
    {
      id: "rm-stpeter",
      views: ["rome"],
      cat: "sight",
      city: "梵蒂冈",
      day: "Day 4 精准入口",
      name: "圣彼得大教堂 · 广场右侧免费安检口",
      itName: "Piazza San Pietro · Right Colonnade Security",
      lat: 41.9022, lng: 12.4568,
      img: "assets/art/st_peters_square.jpg",
      badge: "精准入口+内图",
      warn: "⚠️ 必须穿遮肩过膝衣物！07:30 趁人少先从右侧贝尔尼尼柱廊安检免费入殿；逛完走北侧城墙外步行 15 分钟才能到梵蒂冈博物馆入口（两处不互通！）。",
      summary: "天主教世界母堂：24 岁米开朗基罗《哀悼基督》+ 贝尔尼尼 29 米青铜华盖 + 世界最大宗教广场。",
      looks: [
        "一进正门右手边第一礼拜堂：防弹玻璃后就是米开朗基罗一生唯一亲手签名的《哀悼基督（Pietà）》。",
        "走到大殿中央抬头：米开朗基罗设计的巨型穹顶 + 下方贝尔尼尼用万神殿拆来青铜铸造的 29 米螺旋华盖。",
        "别忘踩一踩广场地面两块写着「Centro del Colonnato」的圆石：四排柱廊瞬间完美重合成单排！"
      ],
      story: "1506 年动工、历经拉斐尔、米开朗基罗、贝尔尼尼等巨匠接力 120 年建成，地板上刻着全世界各大教堂的长度刻度线“暗暗凡尔赛”。",
      indoorId: "vatican",
      guideHref: "vatican.html#z1",
      guideLabel: "🇻🇦 打开圣彼得图文页"
    },
    {
      id: "rm-vatican",
      views: ["rome"],
      cat: "sight",
      city: "梵蒂冈",
      day: "Day 4 精准入口",
      name: "梵蒂冈博物馆 · 北侧预约 1 号通道大门",
      itName: "Musei Vaticani · Viale Vaticano 6",
      lat: 41.9067, lng: 12.4536,
      img: "assets/art/school_of_athens.jpg",
      badge: "精准入口+内图",
      warn: "⚠️ 入口在城墙北侧 Viale Vaticano（与圣彼得广场隔高墙，需步行 15 分钟绕行）！带护照原件走预约 1 号通道；西斯廷礼拜堂严禁拍照与看手机！",
      summary: "全长数公里教皇艺术宝库：《拉奥孔》+ 120 米金色《地图长廊》+ 拉斐尔《雅典学院》+ 米开朗基罗《创世纪》《最后的审判》。",
      looks: [
        "八角庭院《拉奥孔》：1506 年罗马葡萄园挖出时米开朗基罗亲临现场鉴定，从此改变西方人体雕塑史。",
        "拉斐尔署名室《雅典学院》：中间左红袍达芬奇脸是柏拉图、右蓝袍是亚里士多德、前排趴大理石块穿皮靴的是米开朗基罗！",
        "进西斯廷前先在门外用 H5「90秒记忆卡」背好天顶《创造亚当》与祭坛墙《最后的审判》米爷自画人皮！"
      ],
      story: "馆内路线基本单向推进，最后沿莫莫设计的双螺旋楼梯下楼离馆，预留至少 3–3.5 小时才不赶。",
      indoorId: "vatican",
      guideHref: "vatican.html",
      guideLabel: "🇻🇦 打开梵蒂冈图文页"
    },
    {
      id: "rm-bocca",
      views: ["rome"],
      cat: "sight",
      city: "罗马",
      day: "Day 2 景点",
      name: "真理之口（Bocca della Verità）",
      itName: "Piazza della Bocca della Verità 18",
      lat: 41.8881, lng: 12.4815,
      img: "assets/landmarks/bocca_verita.jpg",
      badge: "17:50关门",
      warn: "⏰ 通常 17:50 停止排队，免费拍照（常备 €1–2 捐款零钱），每人限拍 1–2 张，提前把相机交给同伴。",
      summary: "重 1.3 吨的古罗马大理石神面圆盘，《罗马假日》赫本尖叫名场面取景地。",
      looks: [
        "真实用途学界多推测是古罗马雨水排水井盖或神庙井盖。",
        "把手伸进石口摆出惊恐表情，10 秒复刻 1953 年经典电影镜头。"
      ],
      story: "当年拍摄时派克故意把手缩进西装袖筒装作被咬断，把毫不知情的赫本吓到真实尖叫，成为影史不朽瞬间。",
      guideHref: "landmarks.html#z1",
      guideLabel: "📖 读真理之口故事"
    },
    {
      id: "rm-venezia",
      views: ["rome"],
      cat: "sight",
      city: "罗马",
      day: "Day 2 景点",
      name: "威尼斯广场 · 维托里亚诺纪念堂",
      itName: "Piazza Venezia · Altare della Patria",
      lat: 41.8946, lng: 12.4831,
      img: "assets/landmarks/piazza_venezia.jpg",
      badge: "免费露台",
      warn: "💡 二楼平台免费登上去俯瞰整个古罗马广场与帝国大道；顶层玻璃观光电梯需另购票。",
      summary: "纪念意大利统一首位国王的雪白大理石巨构，被毒舌罗马人戏称为“结婚蛋糕 / 老式打字机”。",
      looks: [
        "入口无名烈士墓有士兵全天站岗守卫长明火，严禁在台阶坐卧吃东西。",
        "二楼露台视野绝佳，把斗兽场、图拉真圆柱与全城穹顶尽收眼底。"
      ],
      story: "使用外地运来的纯白布雷西亚大理石建造，与罗马满城暖黄洞石反差极大，反而成了辨识度最高的城市坐标。",
      guideHref: "landmarks.html#z1",
      guideLabel: "📖 读威尼斯广场故事"
    },

    /* ======================== FORUM / PALATINE / COLOSSEUM INTERIOR REAL-GPS PINS ======================== */
    {
      id: "fg-01",
      views: ["forum", "rome"],
      order: 1,
      cat: "sight",
      city: "罗马遗址内部",
      day: "遗址入口 ①",
      name: "帕拉蒂尼山/古罗马广场检票口（Via di San Gregorio 30）",
      itName: "Ingresso Palatino · Via di San Gregorio 30",
      lat: 41.8882, lng: 12.4908,
      img: "assets/art/palatine_hill.jpg",
      badge: "精准入口",
      warn: "⚠️ 别导到广场中心！从此人少入口刷联票先登帕拉蒂尼山，再顺坡走下古罗马广场最省腿（冬季 15:30 停止入园）。",
      summary: "人最少、体验最顺的古罗马遗址检票口，一进门直接拾级而上皇宫高地。",
      looks: [
        "检票后先沿左侧林荫坡道向上走 5 分钟直达帕拉蒂尼山顶。",
        "带好护照原件，实名联票查验严格。"
      ],
      story: "Palatine 一词正是英文 Palace（宫殿）的词源——罗马历代皇帝都把豪宅盖在这座俯瞰全城的山头上。",
      indoorId: "colosseum",
      guideHref: "colosseum.html#z1",
      guideLabel: "🏛️ 打开帕拉蒂尼山详解"
    },
    {
      id: "fg-02",
      views: ["forum"],
      order: 2,
      cat: "sight",
      city: "罗马遗址内部",
      day: "遗址内部 ②",
      name: "帕拉蒂尼山 · 奥古斯都宅邸与皇宫遗址",
      itName: "Domus Augusti & Palazzo dei Flavi",
      lat: 41.8889, lng: 12.4856,
      img: "assets/art/house_of_augustus.jpg",
      badge: "山顶皇宫",
      warn: "🧭 你正站在罗马建城传说起点（公元前 753 年罗慕路斯建城地），南望是大竞技场草坪，北望是古罗马广场。",
      summary: "开国皇帝奥古斯都的朴素私宅与后来图密善皇帝极尽奢华的弗拉维大皇宫巨型庭院。",
      looks: [
        "看弗拉维皇宫巨大的椭圆喷泉中庭与私人跑马场遗址（Stadio Palatino），想象两千年前帝国朝会的规模。",
        "往北走 2 分钟即达法尔内塞花园全景露台！"
      ],
      story: "罗马帝国的权贵们都在这里争抢“山顶景观房”，连西塞罗、马克·安东尼都曾是这片山坡的邻居。",
      guideHref: "colosseum.html#z1",
      guideLabel: "📖 看山顶皇宫细节"
    },
    {
      id: "fg-03",
      views: ["forum"],
      order: 3,
      cat: "photo",
      city: "罗马遗址内部",
      day: "遗址内部 ③",
      name: "法尔内塞花园俯瞰台（古罗马广场最佳机位）",
      itName: "Terrazza Belvedere del Palatino",
      lat: 41.8902, lng: 12.4872,
      img: "assets/art/roman_forum.jpg",
      badge: "全景机位",
      warn: "📸 站在这里往正下方看，整座古罗马广场像沙盘一样摊开，左侧白柱是农神庙、正前方是元老院、右侧巨拱是马克森提乌斯教堂！",
      summary: "全遗址视野最开阔的天然观景阳台，拍一张照就能把古罗马政治中心全部装进画面。",
      looks: [
        "对照眼前建筑从右往左认：提图斯凯旋门 → 维斯塔贞女之家水池 → 凯撒神庙 → 砖红色元老院 → 白色塞维鲁凯旋门。",
        "拍完顺台阶下坡就正式走进古罗马广场圣道！"
      ],
      story: "16 世纪法尔内塞红衣主教在皇宫废墟上建起欧洲最早的私人植物园之一，留给今天游客最无敌的俯瞰视角。",
      guideHref: "colosseum.html#z2",
      guideLabel: "📖 看古罗马广场认楼指南"
    },
    {
      id: "fg-04",
      views: ["forum"],
      order: 4,
      cat: "sight",
      city: "罗马遗址内部",
      day: "遗址内部 ④",
      name: "提图斯凯旋门（Arco di Tito）",
      itName: "Arco di Tito · Via Sacra",
      lat: 41.8907, lng: 12.4886,
      img: "assets/art/arch_titus.jpg",
      badge: "凯旋门鼻祖",
      warn: "👀 走进门洞停下来看内侧浮雕！右边刻着罗马士兵扛着耶路撒冷七枝金烛台凯旋的珍贵实景！",
      summary: "公元 81 年纪念镇压犹太起义的单拱凯旋门，正是巴黎凯旋门的设计蓝本。",
      looks: [
        "门洞南侧浮雕：清晰刻着从耶路撒冷圣殿掠来的七枝金烛台（Menorah）——今日以色列国徽原型！",
        "门洞顶部正中浮雕：提图斯皇帝骑着雄鹰羽化登仙升天。"
      ],
      story: "凯旋门下这条起伏的大石板路就是「圣道（Via Sacra）」，两千年前凯撒与奥古斯都凯旋游行就踩在你脚下。",
      guideHref: "colosseum.html#z2",
      guideLabel: "📖 看提图斯门浮雕图"
    },
    {
      id: "fg-05",
      views: ["forum"],
      order: 5,
      cat: "sight",
      city: "罗马遗址内部",
      day: "遗址内部 ⑤",
      name: "马克森提乌斯巴西利卡（三大巨拱）",
      itName: "Basilica di Massenzio",
      lat: 41.8917, lng: 12.4878,
      img: "assets/art/basilica_maxentius.jpg",
      badge: "帝国巨拱",
      warn: "👀 抬头看三个残存的蜂巢藻井混凝土巨拱——这只是原建筑的北侧三分之一，当年整座法庭大厅能塞下半个足球场！",
      summary: "古罗马广场体量最庞大的司法与商业大厅，米开朗基罗设计圣彼得大教堂时曾反复来这里量尺寸。",
      looks: [
        "看拱顶深深的八角形凹格（藻井）：既减轻混凝土重量又增加震撼纵深感。",
        "大厅西端当年曾坐着 12 米高君士坦丁巨像（如今巨大的石头脚丫和脑袋藏在卡比托利欧博物馆）。"
      ],
      story: "由败将马克森提乌斯始建、被胜者君士坦丁接手改名落成，成了罗马建筑史上最后一座超级公共巨构。",
      guideHref: "colosseum.html#z2",
      guideLabel: "📖 看巨拱详解"
    },
    {
      id: "fg-06",
      views: ["forum"],
      order: 6,
      cat: "sight",
      city: "罗马遗址内部",
      day: "遗址内部 ⑥",
      name: "维斯塔贞女之家 & 凯撒神庙",
      itName: "Casa delle Vestali & Tempio di Cesare",
      lat: 41.8922, lng: 12.4863,
      img: "assets/art/temple_caesar.jpg",
      badge: "凯撒火化处",
      warn: "🌹 走进低矮木棚下的凯撒神庙残垣：两千年后的今天，石坛上依然常年有人放满鲜花祭奠凯撒！",
      summary: "罗马最神圣的永生圣火守护院落，旁边紧挨着公元前 44 年凯撒遇刺后遗体火化的祭坛。",
      looks: [
        "贞女之家：长方形双水池两侧立着历代女祭司大理石像——她们守护圣火 30 年享极高特权，但违背贞洁会被活埋！",
        "凯撒神庙：屋大维在养父火化原址建起神庙，正是马克·安东尼发表“罗马人请借给我你们的耳朵”演说引爆民怨的地方。"
      ],
      story: "别看现在只剩几堵砖墙，公元前 44 年 3 月就是这块砖台上的熊熊烈火彻底烧毁了罗马共和国、开启帝国时代。",
      guideHref: "colosseum.html#z2",
      guideLabel: "📖 看凯撒神庙图文"
    },
    {
      id: "fg-07",
      views: ["forum"],
      order: 7,
      cat: "sight",
      city: "罗马遗址内部",
      day: "遗址内部 ⑦",
      name: "元老院（Curia Julia）& 塞维鲁凯旋门",
      itName: "Curia Julia & Arco di Settimio Severo",
      lat: 41.8930, lng: 12.4852,
      img: "assets/art/roman_forum.jpg",
      badge: "帝国议会厅",
      warn: "💡 广场最完整的红砖大方盒子就是元老院（后改教堂才幸存），大门开启时可走进去看原装彩色大理石拼花地板！",
      summary: "古罗马 300 位元老辩论法案的权力核心，旁边是公元 203 年建成的三拱塞维鲁凯旋门。",
      looks: [
        "看塞维鲁凯旋门顶铭文：仔细看有两行字被刻意凿掉重刻——那是暴君卡拉卡拉弑弟盖塔后强行“抹除记忆”的铁证！",
        "看完从提图斯门方向折返出口（或向东走出广场），5 分钟直达君士坦丁凯旋门与斗兽场。"
      ],
      story: "元老院旁边立着古罗马“世界中心肚脐石（Umbilicus Urbis）”与“黄金里程碑”，所谓「条条大路通罗马」的起点就在这里！",
      guideHref: "colosseum.html#z2",
      guideLabel: "📖 看广场完整故事"
    },
    {
      id: "fg-08",
      views: ["forum", "rome"],
      order: 8,
      cat: "sight",
      city: "罗马遗址内部",
      day: "遗址衔接 ⑧",
      name: "君士坦丁凯旋门",
      itName: "Arco di Costantino",
      lat: 41.8898, lng: 12.4907,
      img: "assets/art/arch_constantine.jpg",
      badge: "拼贴神作",
      warn: "👀 这座凯旋门就在斗兽场西侧检票口正前方！排队安检时抬头就能看清它“拆东墙补西墙”的浮雕反差。",
      summary: "公元 315 年罗马帝国最后一座巨型凯旋门，工匠从前代好皇帝纪念碑直接拆旧浮雕拼贴而成！",
      looks: [
        "火眼金睛对比：高处圆形猎狮浮雕线条优雅（拆自哈德良时代），下面长条游行浮雕人物僵硬呆板（4 世纪本朝新雕），甚至把前皇帝脸削掉重刻成君士坦丁！"
      ],
      story: "正是这位君士坦丁大帝颁布《米兰敕令》让基督教合法化，后来更迁都君士坦丁堡。",
      guideHref: "colosseum.html#z3",
      guideLabel: "📖 看拼贴凯旋门详解"
    },
    {
      id: "fg-09",
      views: ["forum", "rome"],
      order: 9,
      cat: "sight",
      city: "罗马遗址内部",
      day: "精准入口 ⑨",
      name: "斗兽场散客 & ATTICO 顶层检票口（Sperone Valadier）",
      itName: "Colosseo · Sperone Valadier West Entrance",
      lat: 41.8903, lng: 12.4912,
      img: "assets/art/colosseum_attic.jpg",
      badge: "精准入口",
      warn: "⚠️ 认准西侧靠近君士坦丁凯旋门的大型三角形砖石扶壁（Sperone Valadier）散客安检口！务必带护照原件提前 30 分钟到场安检，ATTICO 顶层须在票面时间后 30 分钟于二层专闸集合！",
      summary: "公元 80 年落成的 5 万人级超级角斗场，ATTICO 顶层 4–5 层看台俯瞰全景无敌震撼！",
      looks: [
        "1–2 层环廊：抬头看 80 道精准编号拱门（两千年前 5 万人 15 分钟撤离的动线鼻祖）+ 俯视地下机关迷宫（当年靠人力绞盘把猛兽瞬间升上沙地）。",
        "ATTICO 顶层阁楼：45 米高空垂直俯瞰椭圆形巨碗，同时远眺凯旋门与帕拉蒂尼山，游人极少随便拍大片！"
      ],
      story: "暴君尼禄倒台后，新朝韦斯帕芗父子直接抽干尼禄私家人工湖，在原址盖起免费让罗马平民看厮杀大秀的斗兽场收买民心。",
      indoorId: "colosseum",
      guideHref: "colosseum.html#z4",
      guideLabel: "🏟️ 打开斗兽场图文页"
    },
    {
      id: "fg-10",
      views: ["forum", "rome"],
      order: 10,
      cat: "photo",
      city: "罗马遗址内部",
      day: "天桥机位 ⑩",
      name: "Via Nicola Salvi 斗兽场天桥大片机位",
      itName: "Ponte degli Annibaldi / Via Nicola Salvi",
      lat: 41.8914, lng: 12.4914,
      img: "assets/art/colosseum_ext.jpg",
      badge: "出片神位",
      warn: "📸 出 Colosseo 地铁站上楼梯走到天桥人行道，手机切 2x 长焦，瞬间避开地面人群拍出斗兽场高大压迫感大片！",
      summary: "小红书和电影最爱的斗兽场高架俯视压缩机位，出馆后顺路 2 分钟就能拍。",
      looks: [
        "黄金光线：下午斜阳打在洞石外墙上呈暖金橘色，开 2x 或 3x 拍半身人像+巨型拱门背景绝美。"
      ],
      story: "站在这里正好能一眼看清斗兽场三层柱式变化：底层多立克、二层爱奥尼、三层科林斯，由粗犷到华丽逐层升华。",
      guideHref: "colosseum.html#z4",
      guideLabel: "📖 看斗兽场看点"
    },

    /* ======================== ROME PANORAMA: CURATED RESTAURANTS, CAFES & PRATI LOCAL PICKS ======================== */
    {
      id: "rm-lume",
      views: ["rome"],
      cat: "food",
      city: "罗马",
      day: "罗马精选正餐",
      name: "Lume - Osteria alle scalette",
      itName: "Via delle Fornaci / Prati",
      lat: 41.9061, lng: 12.4569,
      img: "assets/landmarks/italy_food_cover.jpg",
      badge: "行程正餐",
      warn: "🍽️ 现代罗马季菜小酒馆，人均约 €35–50，建议提前订位。",
      summary: "精致法式融合风现代罗马小馆，菜品摆盘克制、风味层次突出。",
      looks: [
        "招牌实查菜：Fassona 皮埃蒙特生牛肉塔塔 €14、低温慢煮章鱼 €16、羊肉黑蒜大管面 €18、手工海鲜饺 €20。"
      ],
      story: "跳出传统大盘游客菜的现代罗马派，适合想安静吃顿讲究晚餐的夜晚。",
      guideHref: "food.html#menus",
      guideLabel: "🍝 看完整菜单"
    },
    {
      id: "rm-iari",
      views: ["rome"],
      cat: "food",
      city: "罗马",
      day: "斗兽场旁正餐",
      name: "Iari The Vino",
      itName: "Via Frangipane 27 · Monti",
      lat: 41.8935, lng: 12.4926,
      img: "assets/landmarks/italy_food_cover.jpg",
      badge: "行程正餐",
      warn: "🍽️ 距斗兽场步行 6 分钟，人均 €20–30，热门时段需预约。",
      summary: "Monti 文艺街区高口碑小酒馆，主打开心果系创意意面与碳烤牛排。",
      looks: [
        "王牌必点：开心果龙虾/鲜虾宽面 €20、开心果羊排 €21、碳烤 300g 菲力牛排 €22、罗马四大意面 €13–14。"
      ],
      story: "逛完斗兽场顺坡走进 Monti 老石板街区，避开景区雷店的最佳落脚点。",
      guideHref: "food.html#menus",
      guideLabel: "🍝 看完整菜单"
    },
    {
      id: "rm-habibi",
      views: ["rome"],
      cat: "food",
      city: "罗马",
      day: "梵蒂冈旁正餐",
      name: "Habibi Tunisian Cuisine",
      itName: "Prati / 梵蒂冈步行5分",
      lat: 41.9089, lng: 12.4519,
      img: "assets/landmarks/italy_food_cover.jpg",
      badge: "行程正餐",
      warn: "🍽️ 梵蒂冈博物馆出门 5 分钟即达，人均 €15–25，换换北非香料口味解腻。",
      summary: "超高分突尼斯地中海风味清真小馆，香料温暖、份量实在。",
      looks: [
        "招牌必点：金黄脆皮流心蛋饺 Brik €9、折叠烤卷 Makloub €10、羊肉/海鲜古斯米 Couscous €15–30、热薄荷茶。"
      ],
      story: "连吃几天芝士意面后，来一盘热气腾腾的北非炖肉古斯米配清爽薄荷茶非常治愈。",
      guideHref: "food.html#menus",
      guideLabel: "🍝 看完整菜单"
    },
    {
      id: "rm-borghiciana",
      views: ["rome"],
      cat: "food",
      city: "罗马",
      day: "梵蒂冈旁手工面",
      name: "Borghiciana Pastificio Artigianale",
      itName: "Borgo Pio 186",
      lat: 41.9036, lng: 12.4596,
      img: "assets/landmarks/italy_food_cover.jpg",
      badge: "现做鲜面",
      warn: "⚠️ 仅 6–8 张小桌不接受预约，建议 12:00 刚开门或下午错峰去！",
      summary: "梵蒂冈城墙外宝藏手工鲜面坊，每天只按黑板卖几道现擀鲜鸡蛋面。",
      looks: [
        "必点：鲜鸡蛋面版 Carbonara / Cacio e Pepe（€12–16）、手工土豆团子 Gnocchi、千层面。"
      ],
      story: "面条每天清晨在开放厨房现揉现切，挂汁能力远胜工业干面。",
      guideHref: "food.html#menus",
      guideLabel: "🍝 看完整菜单"
    },
    {
      id: "rm-pho1",
      views: ["rome"],
      cat: "food",
      city: "罗马",
      day: "亚洲胃救星",
      name: "Phở 1（罗马越南热汤粉）",
      itName: "Via Aurelia 74/78",
      lat: 41.9001, lng: 12.4468,
      img: "assets/landmarks/italy_food_cover.jpg",
      badge: "亚洲热汤",
      warn: "🍜 逛完梵蒂冈冷风吹透时喝一碗滚烫牛骨汤河粉瞬间回血！",
      summary: "罗马口碑最稳的越南河粉店，牛肉汤底清甜鲜亮。",
      looks: [
        "必点：牛肉河粉 Phở Bò（€12–15）、鲜虾米纸春卷、越式法棍、冰炼乳咖啡。"
      ],
      story: "连吃西餐想念热汤和青柠辣椒时的救命驿站。",
      guideHref: "food.html#menus",
      guideLabel: "🍜 看完整菜单"
    },
    {
      id: "rm-sciascia",
      views: ["rome"],
      cat: "cafe",
      city: "罗马",
      day: "Prati 双料推荐",
      name: "Sciascia Caffè 1919（黑巧浓缩）",
      itName: "Via Fabio Massimo 80/A",
      lat: 41.9096, lng: 12.4646,
      img: "assets/landmarks/italy_cafe_cover.jpg",
      badge: "百年咖啡",
      warn: "☕ 站在老木吧台前点 Caffè al Cioccolato（约 €2）：先在热瓷杯内壁涂一圈融化黑巧，再冲入热意式浓缩！",
      summary: "1919 年起服务罗马老城北区的木质宫廷感咖啡馆，黑巧浓缩堪称一绝。",
      looks: [
        "灵魂喝法：别搅拌太狠，趁热连同杯壁融化的醇苦黑巧一起喝下，苦甜交织极上头。"
      ],
      story: "本地老绅士每天早晨读报站喝的社区客厅，完全没有游客区喧嚣。",
      guideHref: "food.html#menus",
      guideLabel: "☕ 看完整菜单"
    },
    {
      id: "rm-bonci",
      views: ["rome"],
      cat: "cafe",
      city: "罗马",
      day: "披萨界米其林",
      name: "Bonci Pizzarium（罗马方披萨之王）",
      itName: "Via della Meloria 43",
      lat: 41.9068, lng: 12.4466,
      img: "assets/landmarks/italy_food_cover.jpg",
      badge: "神级小吃",
      warn: "💡 进门先拿号牌！用大剪刀按重量剪着买，指给店员比划切多大块就行，现烤回炉 2 分钟超脆！",
      summary: "把罗马按重卖方形脆底披萨（Pizza al Taglio）做到世界顶峰的传奇小店。",
      looks: [
        "王牌口味：土豆迷迭香（Patate e Rosmarino）、无花果配帕尔马火腿、西葫芦花凤尾鱼。"
      ],
      story: "72 小时低温冷发酵高水合面团，切开满是蜂窝大气孔，底壳酥到掉渣。",
      guideHref: "food.html#menus",
      guideLabel: "🍕 看披萨流派科普"
    },
    {
      id: "rm-oldbridge",
      views: ["rome"],
      cat: "cafe",
      city: "罗马",
      day: "梵蒂冈旁老牌冰",
      name: "Old Bridge Gelateria",
      itName: "Viale dei Bastioni di Michelangelo 5",
      lat: 41.9069, lng: 12.4561,
      img: "assets/landmarks/italy_cafe_cover.jpg",
      badge: "平价大份",
      warn: "🍦 就在梵蒂冈博物馆出口拐角，小杯给得像别家大杯！",
      summary: "罗马人从小吃到大的厚道老派 Gelato，开心果与提拉米苏双球最稳。",
      looks: [
        "点法：选小纸杯 Coppetta piccola 就能拼 2–3 种口味，加鲜奶油（con panna）常免费。"
      ],
      story: "性价比无敌的梵蒂冈周边补给站。",
      guideHref: "food.html#menus",
      guideLabel: "🍦 看 Gelato 避坑指南"
    },
    {
      id: "rm-regoli",
      views: ["rome"],
      cat: "cafe",
      city: "罗马",
      day: "1916 奶油包",
      name: "Regoli Pasticceria（罗马最强奶油包）",
      itName: "Via dello Statuto 60",
      lat: 41.8949, lng: 12.5023,
      img: "assets/landmarks/italy_cafe_cover.jpg",
      badge: "百年甜点",
      warn: "🥐 必点 Maritozzo con la Panna（€3.5），松软橙香面包现剖塞满无糖轻盈鲜奶油，早去最新鲜！",
      summary: "1916 年老牌罗马糕点房，罗马传统早餐奶油包天花板。",
      looks: [
        "Maritozzo（奶油包）+ 一杯热浓缩绝配；顺手可看橱窗里堆成山的野草莓派。"
      ],
      story: "古罗马时期青年向心上人求婚时会把戒指藏进 Maritozzo 奶油包里，名字就源自“丈夫（Marito）”。",
      guideHref: "food.html#menus",
      guideLabel: "🥐 看甜点典故"
    },
    {
      id: "rm-fatamorgana",
      views: ["rome"],
      cat: "cafe",
      city: "罗马",
      day: "Monti 创意冰",
      name: "Fatamorgana Monti（纯天然创意 Gelato）",
      itName: "Piazza degli Zingari 5",
      lat: 41.8950, lng: 12.4926,
      img: "assets/landmarks/italy_cafe_cover.jpg",
      badge: "神级冰品",
      warn: "🍦 全店 100% 无添加、无麸质，敢试新奇口味一定点「罗勒核桃蜂蜜」！",
      summary: "Monti 街区必打卡的手工创意 Gelato 殿堂，色彩天然克制。",
      looks: [
        "封神三味：Basilico, Noci e Miele（罗勒核桃蜂蜜）、黑巧橘皮、西西里开心果。"
      ],
      story: "辨别顶级 Gelato 的教科书门店——绝无荧光绿香蕉或堆成小山的膨化奶油。",
      guideHref: "food.html#menus",
      guideLabel: "🍦 看 Gelato 解剖"
    },
    {
      id: "rm-laromana",
      views: ["rome"],
      cat: "cafe",
      city: "罗马",
      day: "Prati 必吃冰",
      name: "La Romana Gelateria（1947 老奶奶蛋奶）",
      itName: "Via Cola di Rienzo 2",
      lat: 41.9089, lng: 12.4712,
      img: "assets/landmarks/italy_cafe_cover.jpg",
      badge: "热巧蛋筒",
      warn: "🍫 选蛋筒（Cono）时记得让店员从墙上水龙头往蛋筒底部免费灌一勺热融牛奶/黑巧克力酱！",
      summary: "1947 年里米尼起家的传奇手工冰店，藏在铁盖桶里保鲜的丝滑神冰。",
      looks: [
        "镇店必点：Crema dal 1947（带柠檬皮清香的老奶奶蛋奶）+ Bacio di Dama 榛子巧。"
      ],
      story: "所有冰淇淋严格盖在不锈钢深桶内控温防氧化，每一口都像丝绸化开。",
      guideHref: "food.html#menus",
      guideLabel: "🍦 看更多推荐"
    },
    {
      id: "rm-supplizio",
      views: ["rome"],
      cat: "cafe",
      city: "罗马",
      day: "周一营业小吃",
      name: "Supplizio（罗马顶级拉丝炸饭团）",
      itName: "Via dei Banchi Vecchi 143",
      lat: 41.8973, lng: 12.4673,
      img: "assets/landmarks/italy_food_cover.jpg",
      badge: "周日休息",
      warn: "⚠️ 周日闭店！周一（Day 4）正常营业，趁热掰开看超长马苏里拉拉丝！",
      summary: "名厨 Arcangelo Dandini 打造的罗马街头炸饭团天花板。",
      looks: [
        "必点：Supplì Classico（番茄肉酱拉丝芝士饭团）与 Carbonara 蛋黄培根味饭团。"
      ],
      story: "罗马人给拉丝炸饭团起的外号叫「电话线（al telefono）」，因为掰开两半时芝士拉得像老式电话线。",
      guideHref: "food.html#menus",
      guideLabel: "🍙 看罗马小吃指南"
    },
    /* Prati Local Gems (Zero-PII labeled as Prati 本地口碑老馆) */
    {
      id: "pr-ragno",
      views: ["rome"],
      cat: "local",
      city: "罗马 Prati",
      day: "Prati 1963 老馆",
      name: "Osteria Ragno d'Oro（1963 罗马老馆）",
      itName: "Via Silla 26 · Prati",
      lat: 41.9086, lng: 12.4597,
      img: "assets/landmarks/italy_food_cover.jpg",
      badge: "周日休",
      warn: "⚠️ 周日休息！周六/周一开放，纯本地家庭老馆，炸犹太洋蓟极脆。",
      summary: "藏在 Prati 街区的 1963 年家族传统罗马餐馆，零游客套路。",
      looks: [
        "招牌：Carciofi alla Giudia（整朵炸脆犹太洋蓟）、经典罗马意面、慢炖小牛肉。"
      ],
      story: "冬季正是罗马洋蓟最肥嫩的季节，炸成金黄菊花状连叶子都能脆脆嚼掉！",
      guideHref: "food.html#menus",
      guideLabel: "🍝 看 Prati 口碑清单"
    },
    {
      id: "pr-toscano",
      views: ["rome"],
      cat: "local",
      city: "罗马 Prati",
      day: "Prati 1938 牛排",
      name: "Dal Toscano（1938 托斯卡纳炭烤牛排）",
      itName: "Via Germanico 58-60 · Prati",
      lat: 41.9082, lng: 12.4593,
      img: "assets/landmarks/italy_food_cover.jpg",
      badge: "周一休",
      warn: "⚠️ 周一休息！周六/周日正常营业，想在罗马提前吃托斯卡纳炭烤 T 骨首选。",
      summary: "1938 年老派木炭明火托斯卡纳馆，服务员白围裙拉满老电影氛围。",
      looks: [
        "招牌：炭烤 T 骨牛排 Bistecca、托斯卡纳粗手搓面 Pici、蔬菜浓汤 Ribollita。"
      ],
      story: "罗马少见能把托斯卡纳炭烤火候做到炉火纯青的八十年老字号。",
      guideHref: "food.html#menus",
      guideLabel: "🥩 看牛排部位解剖"
    },
    {
      id: "pr-vela",
      views: ["rome"],
      cat: "local",
      city: "罗马 Prati",
      day: "🔥 周日营业",
      name: "Velavevodetto ai Quiriti（顶级罗马菜）",
      itName: "Piazza dei Quiriti 4 · Prati",
      lat: 41.9092, lng: 12.4645,
      img: "assets/landmarks/italy_food_cover.jpg",
      badge: "周日可吃",
      warn: "🔥 今天（周日 Day 3）正常营业！全罗马口碑前列的黑胡椒奶酪面与炖牛尾，晚餐极其抢手建议先订或早去！",
      summary: "罗马本地美食榜常客，把传统穷人内脏与经典意面做到极致的现代老馆。",
      looks: [
        "四大必点：Cacio e Pepe（奶酪乳化丝滑无颗粒）、Coda alla Vaccinara（番茄芹菜慢炖牛尾）、炸牛肉丸、现淋热巧提拉米苏。"
      ],
      story: "罗马慢炖牛尾是当年屠宰场工人领下脚料发薪发明的智慧菜，炖到骨肉一抿即脱。",
      guideHref: "food.html#menus",
      guideLabel: "🍝 看牛尾与意面解剖"
    },
    {
      id: "pr-matriciano",
      views: ["rome"],
      cat: "local",
      city: "罗马 Prati",
      day: "🔥 周日营业",
      name: "Il Matriciano（1912 百年罗马馆）",
      itName: "Via dei Gracchi 55 · Prati",
      lat: 41.9073, lng: 12.4598,
      img: "assets/landmarks/italy_food_cover.jpg",
      badge: "周日可吃",
      warn: "🔥 周三休（周六/周日/周一全开！），今天晚上想吃百年正宗罗马菜极佳选择。",
      summary: "1912 年创立的教科书级罗马菜老店，以「番茄猪颊肉空心面」闻名全城。",
      looks: [
        "镇店必点：Bucatini all'Amatriciana（风干猪颊肉 Guanciale 煸出猪油配酸甜番茄酱裹住中空粗面）、炸洋蓟。"
      ],
      story: "正宗罗马菜绝不用普通培根，必用风干 3 个月的猪腮颊肉 Guanciale，脂香浓郁到灵魂出窍。",
      guideHref: "food.html#menus",
      guideLabel: "🥓 看猪颊肉部位解剖"
    },
    {
      id: "pr-panino",
      views: ["rome"],
      cat: "local",
      city: "罗马 Prati",
      day: "梵蒂冈快手午餐",
      name: "Panino Divino（满分现烤帕尼尼）",
      itName: "Via dei Gracchi 11a · Prati",
      lat: 41.9069, lng: 12.4584,
      img: "assets/landmarks/italy_food_cover.jpg",
      badge: "周日休",
      warn: "⚠️ 周日休；周一（Day 4）逛梵蒂冈前后吃现烤火腿奶酪三明治绝佳！",
      summary: "Prati 街区口碑近满分的手工帕尼尼与餐前酒小店，食材全是 DOP 级火腿奶酪。",
      looks: [
        "挑一款带风干火腿 Prosciutto / 开心果肉肠 Mortadella + 布拉塔奶酪的现烤热压三明治，配一杯 Spritz。"
      ],
      story: "每一块面包烤到外皮咔嚓脆，内里芝士微微融化裹住咸香薄切火腿。",
      guideHref: "food.html#menus",
      guideLabel: "🥪 看火腿奶酪图鉴"
    },
    {
      id: "pr-gracchi",
      views: ["rome"],
      cat: "local",
      city: "罗马 Prati",
      day: "罗马 Top3 冰",
      name: "Gelateria dei Gracchi（极简派手工冰）",
      itName: "Via dei Gracchi 272 · Prati",
      lat: 41.9092, lng: 12.4670,
      img: "assets/landmarks/italy_cafe_cover.jpg",
      badge: "罗马前三",
      warn: "🍦 美食家公认罗马前三的手工极简派 Gelato，甜度克制、坚果香爆表！",
      summary: "不靠网红装修、纯靠西西里勃朗特开心果和当季鲜果征服罗马人的大神级冰店。",
      looks: [
        "必点：Pistacchio di Bronte（真开心果微咸浓香）、Ricotta e Pera（乳清芝士配梨）、冬季烤栗子味。"
      ],
      story: "真正的西西里开心果 Gelato 是偏灰棕的橄榄绿，绝不是荧光草绿。",
      guideHref: "food.html#menus",
      guideLabel: "🍦 看真假 Gelato 鉴别"
    },
    {
      id: "pr-isola",
      views: ["rome"],
      cat: "local",
      city: "罗马 Prati",
      day: "🔥 周日营业",
      name: "L'Isola della Pizza（薄脆披萨烤肉）",
      itName: "Via degli Scipioni 45 · Prati",
      lat: 41.9083, lng: 12.4569,
      img: "assets/landmarks/italy_food_cover.jpg",
      badge: "周日可吃",
      warn: "🔥 周三休（周六/日/一全开），本地人气极旺的 1985 年社区老馆。",
      summary: "主打罗马超薄脆皮烤披萨与热石板炭烤牛排的欢腾社区馆。",
      looks: [
        "必点：罗马薄脆披萨 Pizza Romana（饼底薄如苏打饼干）、热石板烤肉。"
      ],
      story: "罗马派披萨和那不勒斯高边派截然相反，追求薄脆焦香、一个人轻松炫完一整张。",
      guideHref: "food.html#menus",
      guideLabel: "🍕 看意大利披萨流派"
    },

    /* ======================== FLORENCE & PISA ======================== */
    {
      id: "fl-accademia",
      views: ["florence"],
      cat: "sight",
      city: "佛罗伦萨",
      day: "Day 5 精准入口",
      name: "学院美术馆（《大卫》预约通道口）",
      itName: "Galleria dell'Accademia · Via Ricasoli 58/60",
      lat: 43.7768, lng: 11.2587,
      img: "assets/art/michelangelo_david.jpg",
      badge: "无存包处！",
      warn: "🎒 红线警告：馆内完全没有存包处！严禁背大双肩包（超过 40×30×18cm 直接拒绝入内！），提前 25 分钟排队。",
      summary: "亲眼仰望 26 岁米开朗基罗用废石料雕出的 5.17 米《大卫》真迹与震撼“未完成《囚徒》长廊”。",
      looks: [
        "先看走廊两侧《囚徒》群雕：仿佛活人正奋力挣脱粗糙石头束缚，看懂米爷“雕像本来就睡在石头里”的哲学。",
        "站到大卫正前方看手与头：米爷故意把右手和头雕偏大，既照顾原定放屋顶的仰视透视，也象征“智慧与行动力”。"
      ],
      story: "大卫高 5.17 米、重 5.5 吨，用的是一块被前两位雕塑家凿坏闲置了 40 年的瘦长废大理石！",
      guideHref: "florence.html#z1",
      guideLabel: "🎨 打开大卫真迹导览"
    },
    {
      id: "fl-storage",
      views: ["florence"],
      cat: "sight",
      city: "佛罗伦萨",
      day: "Day 5 免费存包",
      name: "百花大教堂官方免费存包处（38/r）",
      itName: "Deposito Bagagli · Piazza del Duomo 38/r",
      lat: 43.7728, lng: 11.2577,
      img: "assets/art/florence_dome.jpg",
      badge: "登顶前必存",
      warn: "🎒 登 463 级穹顶严禁背任何双肩包！先来大教堂南侧 38/r 免费存包（07:30–20:15），再绕去北侧杏仁门排队！",
      summary: "距离穹顶入口仅 2 分钟步行距离的官方免费大包寄存处。",
      looks: [
        "凭大教堂套票二维码免费寄存，轻装上阵爬 463 级极窄回旋砖梯。"
      ],
      story: "省去被门口保安拦下重排错失 5 分钟入场窗口的风险！",
      indoorId: "uffizi",
      guideHref: "florence.html#z3",
      guideLabel: "🏛️ 看登顶流程"
    },
    {
      id: "fl-mandorla",
      views: ["florence"],
      cat: "sight",
      city: "佛罗伦萨",
      day: "Day 5 精准入口",
      name: "百花大教堂登顶「北侧杏仁门」",
      itName: "Porta della Mandorla · Cupola Entrance",
      lat: 43.7733, lng: 11.2565,
      img: "assets/art/florence_dome.jpg",
      badge: "精准入口+内图",
      warn: "⚠️ 绝不是教堂正面大门！登顶入口在大教堂北侧（Porta della Mandorla），迟到超过 5 分钟门票直接作废！无电梯纯爬 463 级！",
      summary: "穿过布鲁内莱斯基“双层壳+鱼骨砖”夹层奇观，近距离仰望瓦萨里《末日审判》天顶，登顶俯瞰满城红瓦！",
      looks: [
        "中段内圈阳台：近距离看 3600 平方米《末日审判》壁画，再钻进两层穹顶之间的狭窄斜坡石梯感受古建筑奇迹。",
        "顶层 360° 露天观景台：把乔托钟楼与整片托斯卡纳红瓦老城踩在脚下！"
      ],
      story: "百花大教堂曾露天烂尾一百多年没人敢封顶，金匠出身的布鲁内莱斯基跑去罗马偷师万神殿，靠无脚手架鱼骨砖砌法创造建筑史神迹。",
      indoorId: "uffizi",
      guideHref: "florence.html#z3",
      guideLabel: "⛪ 打开百花穹顶导览"
    },
    {
      id: "fl-duomomuseum",
      views: ["florence"],
      cat: "sight",
      city: "佛罗伦萨",
      day: "Day 6 精准入口",
      name: "圣母百花大教堂博物馆（《天堂之门》原件）",
      itName: "Museo dell'Opera del Duomo · Piazza del Duomo 9",
      lat: 43.7731, lng: 11.2583,
      img: "assets/art/gates_of_paradise.jpg",
      badge: "真迹在此",
      warn: "💡 包含在百花套票里！位于大教堂东侧正后方，洗礼堂外面挂的是复制品，真迹全藏在这座顶级现代化博物馆里！",
      summary: "震撼 1:1 复原大教堂原始立面，私藏吉贝尔蒂《天堂之门》金门原件与 80 岁米开朗基罗《哀悼基督》！",
      looks: [
        "一楼中庭：看吉贝尔蒂耗时 27 年雕出的十块镀金浮雕门板真迹——米开朗基罗惊叹它“配得上天堂之门”。",
        "二楼看晚年米开朗基罗自雕《佛罗伦萨哀悼基督》：扶住耶稣的老人尼哥底母正是米爷沧桑的自画像，他曾因不满怒砸断耶稣左腿！"
      ],
      story: "佛罗伦萨最容易被忽略、但质感堪比世界前十的宝藏馆。",
      guideHref: "florence.html#z4",
      guideLabel: "📖 看《天堂之门》详解"
    },
    {
      id: "fl-uffizi",
      views: ["florence"],
      cat: "sight",
      city: "佛罗伦萨",
      day: "Day 6 精准入口",
      name: "乌菲兹美术馆 · 预约直入 1 号门（Porta 1）",
      itName: "Gallerie degli Uffizi · Porta 1, Piazzale degli Uffizi 6",
      lat: 43.7685, lng: 11.2554,
      img: "assets/art/birth_of_venus.jpg",
      badge: "精准入口+内图",
      warn: "⚠️ 面向旧宫右侧东廊北侧「Porta 1（1号门）」为预约电子票直入口，换纸票去对面 3 号门！按 U 型从 2F 东廊→南廊老桥窗→西廊下 1F 逛！",
      summary: "美第奇家族 300 年倾城私藏：波提切利《维纳斯的诞生》《春》、达芬奇、米开朗基罗、拉斐尔、提香、卡拉瓦乔一站封神！",
      looks: [
        "2F A10-A14 厅：波提切利《维纳斯的诞生》（被风神吹上岸的柔美曲线）与《春》（画中藏着 500 多种真实植物）。",
        "2F A35 厅达芬奇《圣母领报》→ A38 厅米开朗基罗唯一传世油画《圣家族》& 拉斐尔《金翅雀圣母》→ 南廊绝美落地窗拍老桥！",
        "1F D22 厅提香《乌尔比诺维纳斯》→ E4 厅卡拉瓦乔《美杜莎》盾牌与《酒神》！"
      ],
      story: "Uffizi 原意是“办公室（Offices）”，1560 年美第奇公爵盖给政府办公用，顶层顺手摆自家收藏，成了世界最古老的现代美术馆之一。",
      indoorId: "uffizi",
      guideHref: "uffizi.html",
      guideLabel: "🎨 打开乌菲兹图文页"
    },
    {
      id: "fl-michelangelo",
      views: ["florence"],
      cat: "photo",
      city: "佛罗伦萨",
      day: "Day 5 日落神位",
      name: "米开朗基罗广场日落观景台",
      itName: "Piazzale Michelangelo",
      lat: 43.7629, lng: 11.2651,
      img: "assets/landmarks/piazzale_michelangelo.jpg",
      badge: "全城日落",
      warn: "🌇 16:10 前到台阶/栏杆占座看 16:46 绝美老城金红日落，穿厚外套山顶风大！",
      summary: "把阿诺河、老桥、旧宫塔楼与百花大穹顶收入一张明信片的佛罗伦萨终极阳台。",
      looks: [
        "日落后顺玫瑰园步行下山，直接衔接夜游老桥与领主广场灯光真迹雕塑。"
      ],
      story: "广场中央立着青铜版《大卫》复制品，凝望整个文艺复兴发源地。",
      guideHref: "landmarks.html#z2",
      guideLabel: "📖 读佛罗伦萨地标"
    },
    {
      id: "fl-nerbone",
      views: ["florence"],
      cat: "food",
      city: "佛罗伦萨",
      day: "百年牛肚包",
      name: "Da Nerbone（1872 中央市场牛肚包）",
      itName: "Mercato Centrale Ground Floor",
      lat: 43.7764, lng: 11.2539,
      img: "assets/landmarks/italy_food_cover.jpg",
      badge: "08:30-15:00",
      warn: "⏰ 只开到下午 15:00！在一楼老菜场里面（不是二楼美食广场），必喊加绿酱「con salsa verde」！",
      summary: "1872 年佛罗伦萨国民街头美食：用牛第四胃（皱胃 Lampredotto）慢卤 4 小时切碎夹入蘸满肉汤的圆面包！",
      looks: [
        "必点：Panino al Lampredotto（牛皱胃包 €5–6）或 Bollito（慢炖牛肉包），口感软糯爆汁毫无膻味。"
      ],
      story: "中世纪佛罗伦萨屠夫把上等肉留给贵族，自己把牛第四胃用蔬菜香草炖出惊艳全城的平民神味。",
      guideHref: "food.html",
      guideLabel: "🥖 看牛胃部位解剖"
    },
    {
      id: "fl-vinaio",
      views: ["florence"],
      cat: "food",
      city: "佛罗伦萨",
      day: "爆款帕尼尼",
      name: "All'Antico Vinaio（佛罗伦萨帕尼尼之王）",
      itName: "Via dei Neri 74r",
      lat: 43.7684, lng: 11.2574,
      img: "assets/landmarks/italy_food_cover.jpg",
      badge: "两人分一个",
      warn: "🥪 巨无霸份量！建议两人分一个切两半（Dividiamo），同一条街有 3–4 个门面选队最短的排！",
      summary: "现烤迷迭香盐脆扁面包 Schiacciata 夹满托斯卡纳冷切肉与松露/开心果奶油酱。",
      looks: [
        "闭眼点：La Favolosa（茴香萨拉米 + 佩科里诺奶酪酱 + 洋蓟酱 + 辣茄子）或 La Paradiso（开心果酱 + 大肉肠 + 撕丝奶酪）€9–11。"
      ],
      story: "距乌菲兹美术馆步行仅 3 分钟，开到晚上 22:00。",
      guideHref: "food.html#menus",
      guideLabel: "🥪 看完整菜单"
    },
    {
      id: "fl-vivoli",
      views: ["florence"],
      cat: "cafe",
      city: "佛罗伦萨",
      day: "阿芙佳朵鼻祖",
      name: "Vivoli Gelateria（阿芙佳朵鼻祖）",
      itName: "Via dell'Isola delle Stinche 7r",
      lat: 43.7705, lng: 11.2607,
      img: "assets/landmarks/italy_cafe_cover.jpg",
      badge: "冰火神品",
      warn: "☕ 必点招牌 La gran crema al caffè（热浓缩现浇手工蛋奶 Gelato，约 €6），可加开心果酱版本！",
      summary: "1930 年佛罗伦萨老冰店，全网刷屏的冰火交融阿芙佳朵（Affogato）天花板。",
      looks: [
        "一勺挖起绵密冰甜蛋奶与苦香热浓缩的焦糖混合层，口感绝杀普通拿铁。"
      ],
      story: "Affogato 在意大利语里直译是“被淹死”——香草冰淇淋被滚烫浓缩咖啡幸福地“淹没”。",
      guideHref: "food.html#menus",
      guideLabel: "☕ 看完整菜单"
    },
    {
      id: "fl-zaza",
      views: ["florence"],
      cat: "food",
      city: "佛罗伦萨",
      day: "松露面&T骨",
      name: "Trattoria Zà Zà（松露面 & T骨牛排）",
      itName: "Piazza del Mercato Centrale 26r",
      lat: 43.7758, lng: 11.2541,
      img: "assets/landmarks/italy_food_cover.jpg",
      badge: "行程正餐",
      warn: "🥩 佛罗伦萨 T 骨按重量卖（通常 1.1–1.3kg 起点，约 €6–7.5/100g，两人分一份足够！），传统必吃三分熟 al sangue！",
      summary: "中央市场旁氛围极佳的托斯卡纳人气名馆，招牌松露意面与厚切炭烤 T 骨。",
      looks: [
        "必点：黑松露细面/饺子（€14–20）、佛罗伦萨 T 骨牛排或单人份切块牛排 Tagliata（€22–28）。"
      ],
      story: "T 骨一侧是入口即化的嫩菲力、另一侧是脂香四溢的西冷，4 厘米厚直火锁汁。",
      guideHref: "food.html",
      guideLabel: "🥩 看 T 骨菲力西冷解剖"
    },
    {
      id: "fl-paoli",
      views: ["florence"],
      cat: "food",
      city: "佛罗伦萨",
      day: "1827 壁画老店",
      name: "Antico Ristorante Paoli 1827",
      itName: "Via dei Tavolini 12/r",
      lat: 43.7711, lng: 11.2557,
      img: "assets/landmarks/italy_food_cover.jpg",
      badge: "200年老店",
      warn: "🏛️ 全城最老的哥特式壁画穹顶餐厅之一，人均 €35–55，仪式感拉满。",
      summary: "1827 年开业，仿佛坐在中世纪彩绘宫殿拱顶下吃经典托斯卡纳菜。",
      looks: [
        "必点：托斯卡纳蔬菜浓汤 €12、生牛肉塔塔 €24、百年招牌细面 Taglierini €15、鲜松露面 €28、T 骨牛排。"
      ],
      story: "就在百花大教堂与领主广场之间，步行 3 分钟即达。",
      guideHref: "food.html#menus",
      guideLabel: "🍝 看完整菜单"
    },
    {
      id: "fl-vicolo",
      views: ["florence"],
      cat: "food",
      city: "佛罗伦萨",
      day: "乌菲兹旁正餐",
      name: "Osteria Vecchio Vicolo",
      itName: "Via Lambertesca 16r",
      lat: 43.7689, lng: 11.2541,
      img: "assets/landmarks/italy_food_cover.jpg",
      badge: "距乌菲兹170m",
      warn: "🍽️ 逛完乌菲兹出门右转步行 2 分钟即达！海鲜面与 1kg T 骨牛排都很稳。",
      summary: "老桥与乌菲兹之间的高分口碑老馆，海鲜意面与托斯卡纳牛排双强。",
      looks: [
        "必点：龙虾尾/蛤蜊海鲜面 €25+、奶油松露面 €23、1kg 佛罗伦萨 T 骨 €85、切块牛排 €44。"
      ],
      story: "逛完 3 小时艺术大师后，170 米外直接落座大口吃肉。",
      guideHref: "food.html#menus",
      guideLabel: "🍝 看完整菜单"
    },
    {
      id: "fl-smn",
      views: ["florence"],
      cat: "photo",
      city: "佛罗伦萨",
      day: "1221 伴手礼",
      name: "SMN 百年修道院药妆总店（1221年）",
      itName: "Officina Profumo-Farmaceutica di Santa Maria Novella",
      lat: 43.7746, lng: 11.2485,
      img: "assets/landmarks/piazza_signoria.jpg",
      badge: "宫殿级买买买",
      warn: "🛍️ 满 €70.01 一定记得让店员开退税单（带护照原件或首页照片）！免费进门参观绝美湿壁画老药房。",
      summary: "世界最古老的药妆宫殿之一，当年曾为凯瑟琳·美第奇定制“皇后之水”。",
      looks: [
        "必买清单：扑扑莉香包 Pot Pourri、玫瑰花水 Acqua di Rose、皇后之水香水 Acqua della Regina。"
      ],
      story: "1221 年修道院修士种草药配制的香膏，800 年后仍是意大利顶级伴手礼。",
      guideHref: "landmarks.html#z2",
      guideLabel: "📖 看佛罗伦萨地标"
    },
    {
      id: "ps-tower",
      views: ["florence"],
      cat: "sight",
      city: "比萨",
      day: "Day 6 半日游",
      name: "比萨斜塔 · 奇迹广场草坪",
      itName: "Torre di Pisa · Piazza del Duomo",
      lat: 43.7230, lng: 10.3966,
      img: "assets/landmarks/pisa_tower.jpg",
      badge: "错位神拍",
      warn: "🚂 从 Firenze S.M.N. 坐区域火车到 Pisa S. Rossore 站下车仅步行 7 分钟即达草坪！旁边 Via Santa Maria 76 有 Rufus 梨子味 Gelato。",
      summary: "1173 年动工因软泥地基沉降与百年战乱停工意外封神的 3.97° 白色大理石斜塔。",
      looks: [
        "创意拍法：除经典推塔外，试试张嘴咬冰激凌筒式托塔、或背手靠在柱子边假装把塔靠歪。",
        "顺路吃：出广场沿 Via Santa Maria 吃 Filter Coffee Lab 澳白、Rufus 梨子冰与 Branzo 海鲜街头美食。"
      ],
      story: "正是因为修到三层就歪、又因战乱停工近百年让地基沉实，才奇迹般没倒下来。",
      guideHref: "landmarks.html#z2",
      guideLabel: "📖 读比萨斜塔故事"
    },

    /* ======================== VENICE & BURANO ======================== */
    {
      id: "vn-accademia",
      views: ["venice"],
      cat: "photo",
      city: "威尼斯",
      day: "Day 7 黄金机位",
      name: "学院桥（大运河 + 安康圣母教堂）",
      itName: "Ponte dell'Accademia",
      lat: 45.4318, lng: 12.3289,
      img: "assets/landmarks/accademia_bridge.jpg",
      badge: "明信片神位",
      warn: "📸 站在木桥东侧栏杆，把 S 形大运河、贡多拉和远方安康圣母白穹顶一起收入画面，黄昏蓝调美到失语！",
      summary: "威尼斯公认第一风景机位，比里亚托桥人更疏朗、画面更经典。",
      looks: [
        "下午斜阳打在运河两岸粉橙老宫殿墙面上，随手就是威尼斯画派油画质感。"
      ],
      story: "对面那座洁白八角穹顶的安康圣母教堂，是 1630 年威尼斯大瘟疫消退后全城还愿修建的。",
      guideHref: "landmarks.html#z3",
      guideLabel: "📖 读威尼斯地标"
    },
    {
      id: "vn-sanmarco",
      views: ["venice"],
      cat: "sight",
      city: "威尼斯",
      day: "Day 7 核心广场",
      name: "圣马可广场 & 叹息桥",
      itName: "Piazza San Marco & Ponte dei Sospiri",
      lat: 45.4342, lng: 12.3385,
      img: "assets/landmarks/san_marco_square.jpg",
      badge: "欧洲客厅",
      warn: "⚠️ 威尼斯严禁喂鸽子、严禁坐在广场台阶吃喝！花神咖啡馆务必白天去喝热巧（12/31 晚有天价跨年晚宴）。",
      summary: "拿破仑盛赞的“欧洲最美客厅”：黄金马赛克圣马可大教堂 + 粉白总督宫 + 叹息桥。",
      looks: [
        "细看教堂门廊四匹鎏金铜马（1204 年十字军从君士坦丁堡掠回的战利品，外展为复制品）。",
        "沿着总督宫东侧河边走到麦杆桥（Ponte della Paglia），正拍白色镂空叹息桥！"
      ],
      story: "公元 828 年威尼斯商人把圣马可遗骨藏进猪肉桶骗过埃及海关偷运回城，从此带翼雄狮成为共和国图腾。",
      guideHref: "landmarks.html#z3",
      guideLabel: "📖 读圣马可与叹息桥"
    },
    {
      id: "vn-fireworks",
      views: ["venice"],
      cat: "photo",
      city: "威尼斯",
      day: "Day 7 跨年烟花",
      name: "斯拉夫人堤岸（跨年烟花观景区）",
      itName: "Riva degli Schiavoni",
      lat: 45.4337, lng: 12.3455,
      img: "assets/landmarks/bridge_of_sighs.jpg",
      badge: "跨年烟花",
      warn: "🎆 12/31 23:30 前占好靠海河岸位看 00:00 圣马可湾跨年烟花！散场顺人流走去 Piazzale Roma 坐夜班车回 Mestre。",
      summary: "圣马可广场东延开阔海滨大道，毫无遮挡直面泻湖倒影与午夜烟花。",
      looks: [
        "穿防风羽绒服+帽子手套，冬夜泻湖海风极冷！"
      ],
      story: "中世纪达尔马提亚（斯拉夫地区）商船在此卸货停靠而得名。",
      guideHref: "landmarks.html#z3",
      guideLabel: "📖 看威尼斯故事"
    },
    {
      id: "vn-acquaalta",
      views: ["venice"],
      cat: "photo",
      city: "威尼斯",
      day: "魔幻打卡",
      name: "Libreria Acqua Alta（沉船书店）",
      itName: "Castello 5176b",
      lat: 45.4378, lng: 12.3422,
      img: "assets/landmarks/acqua_alta.jpg",
      badge: "网红书店",
      warn: "📚 后院用受潮旧书堆成的“书梯”和临河贡多拉露台免费排队拍照，顺手给店里猫咪留张影！",
      summary: "为防威尼斯高潮水淹书，老板把全店旧书装进浴缸、独木舟和真贡多拉里！",
      looks: [
        "进店直穿后院拍书梯全景，再看临运河那扇著名“火警逃生门”小阳台。"
      ],
      story: "Acqua Alta 就是威尼斯著名的冬季潮汐倒灌现象，书店把水患活成了全球独一份浪漫。",
      guideHref: "landmarks.html#z3",
      guideLabel: "📖 看沉船书店故事"
    },
    {
      id: "vn-florian",
      views: ["venice"],
      cat: "cafe",
      city: "威尼斯",
      day: "1720 百年咖啡",
      name: "Caffè Florian（花神咖啡馆 · 白天去）",
      itName: "Piazza San Marco 57",
      lat: 45.4337, lng: 12.3383,
      img: "assets/landmarks/italy_cafe_cover.jpg",
      badge: "白天打卡",
      warn: "⚠️ 12/31 晚间实行 €330+ 跨年晚宴！务必白天进鎏金老厅喝一杯浓稠如融化黑巧的 Cioccolata Calda！",
      summary: "1720 年开业、全欧洲最古老的传奇咖啡馆，歌德、拜伦、卡萨诺瓦都曾是座上客。",
      looks: [
        "点单：浓稠意式热巧克力 Cioccolata Calda 或经典拿铁，选室内“名人厅”拍复古金镜大片。"
      ],
      story: "18 世纪它还是威尼斯唯一允许女性进入的咖啡馆，因此成了情圣卡萨诺瓦最爱的约会圣地。",
      guideHref: "food.html#menus",
      guideLabel: "☕ 看完整菜单"
    },
    {
      id: "vn-allarco",
      views: ["venice"],
      cat: "cafe",
      city: "威尼斯",
      day: "威尼斯必吃",
      name: "Osteria All'Arco（最强风干鳕鱼泥）",
      itName: "San Polo 436 · 里亚托桥2分",
      lat: 45.4384, lng: 12.3346,
      img: "assets/landmarks/italy_food_cover.jpg",
      badge: "Cicchetti酒馆",
      warn: "🍷 本地人站着吃小食配酒的文化（Cicchetti），单块约 €2.5–4，配一杯红宝石色 Select Spritz 最地道！",
      summary: "里亚托市场旁父子档传奇小酒馆，威尼斯国菜「风干鳕鱼泥」封神之地。",
      looks: [
        "必点：Baccalà Mantecato（挪威北极风干鳕鱼泡发手打成云朵般丝滑慕斯抹在烤面包片上！）+ 酸甜洋葱沙丁鱼。"
      ],
      story: "1432 年威尼斯商船遇风暴漂流到挪威罗弗敦群岛，带回风干鳕鱼干从此成了威尼斯流传 600 年的灵魂国菜！",
      guideHref: "food.html",
      guideLabel: "🐟 看风干鳕鱼传奇起源"
    },
    {
      id: "vn-6342",
      views: ["venice"],
      cat: "food",
      city: "威尼斯",
      day: "威尼斯正餐①",
      name: "6342 Alla Corte（海鲜手工意面）",
      itName: "Castello 6342",
      lat: 45.4391, lng: 12.3407,
      img: "assets/landmarks/italy_food_cover.jpg",
      badge: "行程正餐",
      warn: "🍽️ 开至 22:00，海鲜手工面极稳，热门节假日必预约。",
      summary: "藏在安静中庭里的威尼斯人气海鲜与手工意面馆。",
      looks: [
        "必点：微辣海螯虾/龙虾粗面 Busara €25–28、黑墨鱼扇贝面 €25–26、小牛颊肉宽面 €18–24、炸流心奶酪 €15–18。"
      ],
      story: "吃完慢慢散步 12 分钟即可走到斯拉夫人堤岸看跨年烟花。",
      guideHref: "food.html#menus",
      guideLabel: "🍝 看完整菜单"
    },
    {
      id: "vn-algrill",
      views: ["venice"],
      cat: "food",
      city: "威尼斯",
      day: "威尼斯正餐②",
      name: "Al Grill（圣马可旁高端牛排馆）",
      itName: "San Marco 1659B",
      lat: 45.4337, lng: 12.3347,
      img: "assets/landmarks/italy_food_cover.jpg",
      badge: "营业至01:00",
      warn: "🥩 跨年夜开至凌晨 01:00，紧邻圣马可广场，想吃干式熟成牛排配红酒首选！",
      summary: "威尼斯少有的顶级干式熟成牛排与 250 款意大利酒窖餐厅。",
      looks: [
        "必点：Fassona 生牛肉塔塔 €16、烟熏安格斯生牛肉片 €19、干式熟成西冷/战斧牛排。"
      ],
      story: "在满城海鲜的威尼斯给肉食爱好者提供顶配炭烤选择。",
      guideHref: "food.html#menus",
      guideLabel: "🥩 看完整菜单"
    },
    {
      id: "vn-suso",
      views: ["venice"],
      cat: "cafe",
      city: "威尼斯",
      day: "神级冰品",
      name: "Gelatoteca Suso（Lisa 同款 Gelato）",
      itName: "San Marco 5453",
      lat: 45.4366, lng: 12.3364,
      img: "assets/landmarks/italy_cafe_cover.jpg",
      badge: "排队名店",
      warn: "🍦 距里亚托桥步行 2 分钟，Manet 和 Opera 口味必点！",
      summary: "威尼斯人气最高的创意手工冰淇淋店。",
      looks: [
        "闭眼点：Manet（榛子巧 + 开心果酱 + 海盐）、Suso（双倍海盐焦糖）、Moro di Venezia（黑巧咖啡牛轧糖）。"
      ],
      story: "逛里亚托桥与圣马可广场之间必顺路拿一杯。",
      guideHref: "food.html#menus",
      guideLabel: "🍦 看完整菜单"
    },
    {
      id: "vn-burano",
      views: ["venice"],
      cat: "photo",
      city: "彩色岛 Burano",
      day: "Day 8 外岛",
      name: "彩色岛 Casa di Bepi Suà（最出片彩屋）",
      itName: "Via al Museo · Burano",
      lat: 45.4856, lng: 12.4184,
      img: "assets/landmarks/burano_island.jpg",
      badge: "多巴胺岛",
      warn: "⛴️ 从主岛 Fondamente Nove 坐 ACTV 12 路水上巴士约 42 分钟直达！岛上 Gatto Nero 餐厅严格预约制无 walk-in。",
      summary: "每栋渔民小屋都漆成高饱和糖果色的泻湖童话岛，手工蕾丝与黄油曲奇发源地。",
      looks: [
        "打卡点：最出片几何拼色屋 Casa di Bepi Suà + 运河倒影三色桥 + Garbo/Palmisano 现烤环形黄油曲奇 Bussolà。"
      ],
      story: "渔民当年为在冬日浓雾里从海上认出自家门漆出亮色，如今居民改外墙颜色甚至需要向市政递交色谱审批！",
      guideHref: "landmarks.html#z3",
      guideLabel: "📖 读彩色岛故事"
    },

    /* ======================== MILAN ======================== */
    {
      id: "mi-duomo",
      views: ["milan"],
      cat: "sight",
      city: "米兰",
      day: "Day 9 精准入口",
      name: "米兰大教堂 · 北侧登顶入口（普通电梯 & 步行）",
      itName: "Duomo di Milano · North Side Rooftop Entrance",
      lat: 45.4646, lng: 9.1917,
      img: "assets/art/milan_duomo.jpg",
      badge: "精准入口+内图",
      warn: "⚠️ 绝不是教堂西侧正门！普通电梯与 251 级步行登顶入口均在大教堂北侧（靠近 Corso Vittorio Emanuele II）；若买 Fast-Track 快速电梯在南侧（45.4638,9.1917）！",
      summary: "修了近 600 年的 135 座哥特大理石尖塔森林，走进教堂别漏看惊悚又震撼的《被剥皮的圣巴托罗缪》！",
      looks: [
        "屋顶露台：近距离漫步在 135 座飞扶壁尖塔与 3400 尊雕像之间，最高尖顶矗立着米兰守护神黄金圣母像。",
        "教堂内部右翼：找《圣巴托罗缪》雕塑——他肩上披着的不是披风，而是自己整张被剥下来的人皮（连五官都垂在侧面）！"
      ],
      story: "1386 年动工一直修到 1965 年才安完最后一道铜门，1805 年拿破仑正是在这里为自己戴上意大利铁王冠。",
      indoorId: "milan",
      guideHref: "milan.html#z1",
      guideLabel: "👠 打开米兰大教堂导览"
    },
    {
      id: "mi-ossa",
      views: ["milan"],
      cat: "sight",
      city: "米兰",
      day: "Day 9 猎奇免费",
      name: "圣贝纳迪诺骸骨教堂（周日闭馆）",
      itName: "Chiesa di San Bernardino alle Ossa · Piazza Santo Stefano",
      lat: 45.4628, lng: 9.1955,
      img: "assets/art/san_bernardino_ossa.jpg",
      badge: "大教堂旁5分",
      warn: "⚠️ 周日闭馆！周六（1/2 Day 9）正常免费开放，进教堂大门后立刻右转走小走廊直达人骨礼拜堂。",
      summary: "大教堂步行 5 分钟的洛可可风格人骨礼拜堂，满墙头骨与骨骼拼成华丽几何壁饰。",
      looks: [
        "抬头看 1695 年巴洛克天顶画《灵魂凯旋》，与四周沉静的森森白骨形成强烈视觉冲击。"
      ],
      story: "1210 年邻近医院墓地爆满，修士把无主遗骨迁入礼拜堂墙龛妥善安放，17 世纪重装成巴洛克“勿忘死亡”艺术空间。",
      indoorId: "milan",
      guideHref: "milan.html#z3",
      guideLabel: "📖 看骸骨室详解"
    },
    {
      id: "mi-supper",
      views: ["milan"],
      cat: "sight",
      city: "米兰",
      day: "Day 9 精准入口",
      name: "《最后的晚餐》Via Ruffini 换票 & 存包窗口",
      itName: "Cenacolo Vinciano Ticket Office · Via Fratelli Ruffini",
      lat: 45.4660, lng: 9.1707,
      img: "assets/art/last_supper.jpg",
      badge: "提前30分换票",
      warn: "⚠️ 硬红线：必须提前 30 分钟带护照原件先在主入口左侧 10m 的 Via Ruffini 售票窗换纸质票 + 免费存大包，然后严格限时 15 分钟进食堂！",
      summary: "达·芬奇 1495–1498 年留在多明我会修士食堂北墙的不朽神作，1943 年二战炸弹夷平三面墙唯独它奇迹幸存！",
      looks: [
        "15 分钟别瞎拍：提前背熟 H5「12门徒 4 组三人座位速记图」——耶稣右手第二组里，身体后仰手攥银币袋、手肘打翻盐罐的就是犹大！",
        "转身看对面南墙：蒙托法诺同期画的传统湿壁画《耶稣受难》色彩完好，对比达芬奇冒险用干壁蛋彩法导致的斑驳，更懂它的脆弱珍贵！"
      ],
      story: "达芬奇特意把整幅画的灭点透视精准钉在耶稣右太阳穴上，让所有视线瞬间汇聚于平静宣布“你们中有人出卖我”的一刻。",
      indoorId: "milan",
      guideHref: "milan.html#z4",
      guideLabel: "🎨 打开12门徒座位图"
    },
    {
      id: "mi-love",
      views: ["milan"],
      cat: "photo",
      city: "米兰",
      day: "Day 9 打卡地标",
      name: "L.O.V.E. 竖中指雕塑（米兰证交所门前）",
      itName: "Piazza degli Affari",
      lat: 45.4649, lng: 9.1834,
      img: "assets/landmarks/love_sculpture.jpg",
      badge: "黑色幽默",
      warn: "📸 大教堂步行 7 分钟，和 Trattoria Milanese 仅隔两条街，顺路 5 分钟打卡！",
      summary: "当代鬼才艺术家卡特兰竖在意大利证券交易所正门前的 4.6 米白色大理石巨型中指。",
      looks: [
        "细看其余四根手指其实是齐根切掉的：原本是法西斯致敬手势，砍掉四指只剩中指，既讽刺法西斯又嘲讽金融危机华尔街！"
      ],
      story: "2010 年原定只展两周，结果米兰人太爱这股叛逆幽默，直接留成永久城市地标。",
      guideHref: "landmarks.html#z4",
      guideLabel: "📖 读米兰地标故事"
    },
    {
      id: "mi-arco",
      views: ["milan"],
      cat: "photo",
      city: "米兰",
      day: "Day 9 电车机位",
      name: "和平之门（Arco della Pace 复古电车机位）",
      itName: "Piazza Sempione",
      lat: 45.4757, lng: 9.1725,
      img: "assets/landmarks/arco_della_pace.jpg",
      badge: "复古电车大片",
      warn: "🚃 蹲守百年黄色 1 路或 10 路木质复古有轨电车从凯旋门前缓缓驶过，开连拍抓复古电影感！",
      summary: "拿破仑 1807 年奠基、奥地利 1838 年完工的新古典凯旋门，夜晚周围满是米兰年轻人喝 Aperitivo 的酒吧。",
      looks: [
        "门顶六马拉车雕像并非“奥地利人调转马头羞辱法国”——那是网红都市传说，其实最初设计就是朝城内方向。"
      ],
      story: "从斯福尔扎城堡穿过森皮奥内公园散步 10 分钟就能直达门前。",
      guideHref: "landmarks.html#z4",
      guideLabel: "📖 读和平之门故事"
    },
    {
      id: "mi-milanese",
      views: ["milan"],
      cat: "food",
      city: "米兰",
      day: "1933 百年米兰菜",
      name: "Trattoria Milanese（藏红花烩饭 & 炖牛膝）",
      itName: "Via Santa Marta 11",
      lat: 45.4628, lng: 9.1835,
      img: "assets/landmarks/italy_food_cover.jpg",
      badge: "强烈建议预约",
      warn: "🍽️ 1933 年老字号，必点黄金组合「藏红花烩饭 + 慢炖带骨牛膝（一定要用小勺把骨头里的骨髓挖出来拌饭吃！）」",
      summary: "全米兰最正宗的传统伦巴第老派餐馆，服务员白衬衫领结仪式感拉满。",
      looks: [
        "镇店三宝：Risotto alla Milanese（牛骨高汤藏红花烩饭）、Ossobuco（慢炖小牛膝配柠檬欧芹碎）、澄清黄油厚切带骨炸小牛排 Cotoletta。"
      ],
      story: "正宗米兰烩饭必须用颗粒饱满的 Carnaroli 米，保持米芯一点点弹牙（al dente），绝不是烂稀饭。",
      guideHref: "food.html",
      guideLabel: "🍚 看米兰烩饭与炸牛排解剖"
    },
    {
      id: "mi-luini",
      views: ["milan"],
      cat: "food",
      city: "米兰",
      day: "大教堂旁必吃",
      name: "Panzerotti Luini（拉丝现炸馅饼）",
      itName: "Via Santa Radegonda 16",
      lat: 45.4655, lng: 9.1912,
      img: "assets/landmarks/italy_food_cover.jpg",
      badge: "€3.5 神级小吃",
      warn: "🔥 官网确认 1/2 与 1/3 11:00–20:00 正常营业！刚出锅里头滚烫番茄芝士小心烫嘴！",
      summary: "大教堂北侧步行 2 分钟、排满米兰本地人的百年黄金炸馅饼神店。",
      looks: [
        "闭眼点：Panzerotto Classico Fritto（现炸番茄马苏里拉拉丝馅饼，仅约 €3.5），隔壁就是 Spontini 厚底焦脆披萨。"
      ],
      story: "1949 年把南意普利亚家乡炸半月饺带到米兰，一火就是七十多年。",
      guideHref: "food.html#menus",
      guideLabel: "🥟 看完整菜单"
    },
    {
      id: "mi-marchesi",
      views: ["milan"],
      cat: "cafe",
      city: "米兰",
      day: "Prada 200年老店",
      name: "Pasticceria Marchesi 1824（二世长廊店）",
      itName: "Galleria Vittorio Emanuele II（夹层）",
      lat: 45.4658, lng: 9.1898,
      img: "assets/landmarks/italy_cafe_cover.jpg",
      badge: "俯瞰长廊机位",
      warn: "☕ 从二世长廊内 Prada 男装店旁坐电梯上夹层！薄荷绿复古丝绒卡座+落地窗直接俯瞰长廊马赛克地板。",
      summary: "Prada 集团收购的 200 年米兰贵族甜点坊，买圣诞大面包 Panettone 与拍大片绝佳地。",
      looks: [
        "必点：手指千层酥、栗子蛋糕、手工 Panettone 切片配卡布奇诺。"
      ],
      story: "窗边座位人气极旺，站吧台喝咖啡吃甜点同样优雅且便宜一半。",
      guideHref: "food.html#menus",
      guideLabel: "🍰 看完整菜单"
    },
    {
      id: "mi-manman",
      views: ["milan"],
      cat: "food",
      city: "米兰",
      day: "中国胃救星",
      name: "满满登登（东北菜 & 炭烤羊肉串）",
      itName: "Via Carlo Imbonati 12 · Milano",
      lat: 45.4959, lng: 9.1828,
      img: "assets/landmarks/italy_food_cover.jpg",
      badge: "中餐解馋",
      warn: "🍢 已核实正名「满满登登」（在 Via Carlo Imbonati 12，M3 黄线 Maciachini 站旁），连吃 8 天西餐后的炭烤羊肉串+锅包肉救星！",
      summary: "米兰口碑很火的东北菜、川菜与炭烤烤串中餐馆。",
      looks: [
        "必点：炭烤羊肉串、酸甜酥脆锅包肉、麻辣烫。"
      ],
      story: "出行第 9 天胃里想念炭火孜然和糖醋香时的快乐老家。",
      guideHref: "food.html#menus",
      guideLabel: "🍢 看米兰美食清单"
    }
  ],

  /* ======================== INDOOR MUSEUM SPATIAL FLOORPLANS ======================== */
  indoors: {
    borghese: {
      title: "💎 博尔盖塞美术馆 · 1F + 2F 真实空间展厅平面图",
      subtitle: "Galleria Borghese · 限时 2 小时｜按 1F 逆时针扫完雕塑与卡拉瓦乔 → 拐角楼梯上 2F 扫拉斐尔与提香",
      alert: "🎒 进馆前务必先下地下室免费存包（≤21×15cm 以外一律寄存）！点击下方任意展厅方块，立刻看本厅站位、真迹图与导游八卦。",
      guideHref: "borghese.html",
      floors: [
        {
          name: "一层 Piano Terra（雕塑巅峰 & 卡拉瓦乔 · 建议 55–65 分钟）",
          layoutNote: "空间布局：从地下存包处走楼梯进中央大厅 → 左转按 1→2→3→4→5→6→7→8 顺着外圈 U 形单向逛完，绝不迷路！",
          rooms: [
            { id: "bg-salone", code: "入口 · 大厅", title: "中央门廊大厅 Salone", pos: "进门正中", time: "5分", img: "assets/art/borghese_mosaic.jpg", must: true,
              looks: ["低头看脚下公元 320 年古罗马真迹「角斗士马赛克地面」——当年从家族庄园整块移来铺地。", "抬头看巨幅巴洛克天顶透视壁画，感受教皇外甥的排场。"],
              story: "从这里往左手边门洞走，直接进入 1 号厅开始高潮！", guideHref: "borghese.html#z1" },
            { id: "bg-r1", code: "1 号厅 · Sala I", title: "卡诺瓦《帕奥莉娜化身维纳斯》", pos: "大厅左转第1间", time: "8分", img: "assets/art/paolina_venus.jpg", must: true,
              looks: ["绕到床垫侧面看：冰冷大理石被雕出被人体压陷的「弹性软垫褶皱」！", "走到脚端 45° 斜后方看背部线条与微翘脚趾，表面涂过淡蜡像活人肌肤。"],
              story: "原型是拿破仑最风流的妹妹帕奥莉娜！贵妇问她半裸当模特冷不冷，她大笑回怼：「画室里生着火炉呢！」", guideHref: "borghese.html#z1" },
            { id: "bg-r2", code: "2 号厅 · Sala II", title: "贝尔尼尼《大卫》", pos: "左翼前角", time: "8分", img: "assets/art/bernini_david.jpg", must: true,
              looks: ["对比佛罗伦萨米开朗基罗站着发呆的静态大卫：25 岁贝尔尼尼抓拍的是「拧腰咬唇甩投石索」的爆发 0.1 秒！", "千万别站在正前方直视——要沿着他拧身甩出的斜线走半圈，才能看到他死咬下唇的狠劲（那张脸就是贝尔尼尼对着镜子照自己雕的）！"],
              story: "传说博尔盖塞枢机亲自举着镜子给 25 岁贝尔尼尼照着自己拧眉咬唇的表情雕刻！", guideHref: "borghese.html#z2" },
            { id: "bg-r3", code: "3 号厅 · Sala III", title: "贝尔尼尼《阿波罗与达芙妮》", pos: "左翼中段", time: "10分", img: "assets/art/apollo_daphne.jpg", must: true,
              looks: ["必走 360° 绕圈看变化过程：从背面看是奔跑少女，绕到正面瞬间看见她指尖绽出薄如蝉翼的月桂叶、小腿长出粗糙树皮、脚趾扎根泥土！", "细看薄到近乎透光的大理石树叶与飘扬发丝——真不敢相信是用铁凿一锤锤敲出来的！"],
              story: "全馆最惊艳的巴洛克巅峰！贝尔尼尼用一整块石头把“追逐瞬间化树”的时间流动凝固在了空间里。", guideHref: "borghese.html#z2" },
            { id: "bg-r4", code: "4 号厅 · 皇帝大厅", title: "贝尔尼尼《劫持普洛塞庇娜》", pos: "北侧正中大厅", time: "10分", img: "assets/art/proserpina.jpg", must: true,
              looks: ["直奔雕像左侧贴近细看（镇馆第一细节！）：冥王普鲁托粗糙的大手狠狠掐进少女大腿和腰际，坚硬大理石竟凹陷出柔软肉感！", "抬头看少女眼角滑落的大理石泪珠 + 脚边张嘴咆哮的三头地狱犬刻耳柏洛斯。"],
              story: "贝尔尼尼雕完这尊神作时才 23 岁！他说过一句狂话：「我让大理石在我手里变得像蜡一样柔软。」", guideHref: "borghese.html#z2" },
            { id: "bg-r6", code: "6 号厅 · Sala VI", title: "贝尔尼尼《埃涅阿斯三代逃亡》", pos: "右翼中段", time: "6分", img: "assets/art/aeneas_anchise.jpg", must: false,
              looks: ["对比三代人截然不同的皮肤质感：老人松弛下垂的皱纹、中年儿子紧绷的肌肉、幼子圆润的肉感全雕在一块石头上！"],
              story: "这是贝尔尼尼刚满 20 岁时（与父亲合作）献给枢机的成名敲门砖，讲的是特洛伊英雄背老父逃往意大利建城。", guideHref: "borghese.html#z2" },
            { id: "bg-r8", code: "8 号厅 · 卡拉瓦乔厅", title: "卡拉瓦乔暗黑真迹全集", pos: "右翼尽头（上2F前）", time: "12分", img: "assets/art/caravaggio_david.jpg", must: true,
              looks: ["核心必看《提着歌利亚头颅的大卫》：大卫一脸怜悯，手里拎着的血淋淋巨人断头竟是逃犯卡拉瓦乔自己的自画像！", "旁看《捧果篮男孩》（烂苹果叶上的虫洞照相机级写实）与《生病的酒神》（脸色蜡黄同样是自画像）。"],
              story: "卡拉瓦乔因打死人被教廷通缉流亡，把自己的断头画给权倾朝野的博尔盖塞枢机，祈求教皇特赦——可惜特赦令刚下他就在回罗马路上客死海滩。", guideHref: "borghese.html#z3" }
          ]
        },
        {
          name: "二层 Primo Piano（绘画层 · 建议 35–45 分钟，然后回地下取包）",
          layoutNote: "从 8 号厅旁小楼梯上二楼 → 重点锁定 9 厅拉斐尔、14 厅枢机胸像、20 厅提香压轴！",
          rooms: [
            { id: "bg-r9", code: "9 号厅 · Sala IX", title: "拉斐尔《基督下葬》", pos: "二楼入口左翼", time: "10分", img: "assets/art/raphael_deposition.jpg", must: true,
              looks: ["看构图张力：抬尸青年双腿绷紧的重量感，呼应右侧昏厥倒地的圣母玛利亚，拉斐尔 24 岁便把解剖学与戏剧感融合到极致。", "留意人物肌理借鉴了佛罗伦萨米开朗基罗《圣家族》与古罗马浮雕。"],
              story: "1608 年半夜，博尔盖塞枢机派人从佩鲁贾修道院把这幅祭坛画偷偷拆走运回罗马，全城抗议结果教宗舅舅直接一纸诏书判归外甥私有！", guideHref: "borghese.html#z4" },
            { id: "bg-r14", code: "14 号厅 · 长廊", title: "贝尔尼尼《博尔盖塞枢机胸像》", pos: "二楼北侧长廊", time: "6分", img: "assets/art/scipione_bust.jpg", must: true,
              looks: ["凑近看两尊一模一样的胖枢机大理石胸像：第一尊额头正中有一道天然灰色矿脉裂痕！", "看他的嘴唇微张、领口扣子甚至有一颗故意没扣好——仿佛下一秒就要开口跟你说话！"],
              story: "贝尔尼尼快雕完第一尊时发现大理石额头裂出一道黑纹，吓得三天三夜通宵 15 天赶雕出第二尊完美版，枢机感动到把两尊一起摆出来炫耀！", guideHref: "borghese.html#z4" },
            { id: "bg-r20", code: "20 号厅 · Sala XX", title: "提香《神圣与世俗之爱》+ 特展", pos: "二楼右翼压轴", time: "12分", img: "assets/art/sacred_profane_love.jpg", must: true,
              looks: ["反常识真相：左边穿华服戴手套的是「世俗之爱」，右边赤身裸体高举明灯的才是纯洁无瑕的「神圣之爱」！", "彩蛋：至 2027-01-10 前 20 厅同步展出提香《圣母领报》特展真迹，看完即可下楼回地下室取包出馆！"],
              story: "威尼斯画派色彩之王提香 25 岁的封神作，当年曾有罗斯柴尔德家族开出超过整座美术馆估价的天价求购被拒！", guideHref: "borghese.html#z5" }
          ]
        }
      ]
    },

    vatican: {
      title: "🇻🇦 圣彼得大教堂 + 梵蒂冈博物馆 · 内部逐厅空间图",
      subtitle: "明天 Day 4 全天用｜先逛大教堂（免费）→ 绕北墙 15 分钟进博物馆 1.5km 单向大回廊",
      alert: "⚠️ 西斯廷礼拜堂严禁看手机与拍照！进门前请提前在拉斐尔画室或门外看完下方西斯廷记忆卡，进厅直接抬头享受！",
      guideHref: "vatican.html",
      floors: [
        {
          name: "第一段：圣彼得大教堂内部（免费 · 07:30 趁人少先逛）",
          layoutNote: "右侧柱廊安检入殿 → 进门右手立刻看《哀悼基督》→ 沿中轴走至青铜华盖 → 绕后殿看圣彼得宝座",
          rooms: [
            { id: "vt-pieta", code: "大教堂 · 右手第1龛", title: "米开朗基罗《哀悼基督》", pos: "进正门立刻右转", time: "8分", img: "assets/art/pieta_michelangelo.jpg", must: true,
              looks: ["细看圣母胸前斜绶带：这是米开朗基罗一生唯一刻下自己署名的作品（当时听见游客误以为是别人雕的，气得半夜提灯刻名）。", "注意圣母面容比怀中 33 岁耶稣还年轻，象征永恒纯洁。"],
              story: "米开朗基罗雕出这尊举世神作时年仅 24 岁！1972 年遭疯子锤击后加装了防弹玻璃。", guideHref: "vatican.html#z1" },
            { id: "vt-baldachin", code: "大教堂 · 穹顶正下", title: "贝尔尼尼 29 米青铜华盖", pos: "大殿中心祭坛", time: "10分", img: "assets/art/baldachin_bernini.jpg", must: true,
              looks: ["10 层楼高的四根扭曲青铜螺旋柱下就是圣彼得之墓，柱身爬满教皇家族徽章「蜜蜂」与月桂叶。", "转身低头看中殿地板上的黄铜线：刻着伦敦圣保罗、米兰大教堂等在全球老二老三们放到这儿只到哪！"],
              story: "造华盖缺青铜，巴贝里尼教皇直接下令拆掉万神殿门廊的古罗马青铜屋梁，惹来罗马人毒舌名言：「蛮族没干的事，巴贝里尼干了！」", guideHref: "vatican.html#z1" }
          ]
        },
        {
          name: "第二段：梵蒂冈博物馆 1.5km 单向动线（11:30 预约 1 号通道入）",
          layoutNote: "松果庭院 → 八角庭院 → 缪斯厅 → 三大长廊（烛台/挂毯/地图）→ 拉斐尔画室 → 西斯廷 → 双螺旋出口",
          rooms: [
            { id: "vt-laocoon", code: "八角庭院 · 核心", title: "《拉奥孔与儿子们》& 阿波罗", pos: "进馆后直走松果庭院→右进八角庭院", time: "10分", img: "assets/art/laocoon.jpg", must: true,
              looks: ["看老祭司被两条海蛇缠绕时紧锁的眉头、暴起的肋骨与绝望张开的嘴——古希腊雕塑极致痛苦美学！", "旁边紧挨着《美景宫的阿波罗》，两尊都是西方美术史圣经级教科书。"],
              story: "1506 年罗马农民挖葡萄园意外刨出它，教皇立刻派米开朗基罗冲去鉴定，米爷看呆当场，直接影响了后来西斯廷的肌肉画风！", guideHref: "vatican.html#z2" },
            { id: "vt-torso", code: "缪斯厅 · 中央", title: "《美景宫的残躯》", pos: "八角庭院往前走2分钟", time: "5分", img: "assets/art/belvedere_torso.jpg", must: false,
              looks: ["没有头没有四肢，但后背那块扭曲发力的壮硕肌群，让米开朗基罗爱不释手到拒绝帮教皇修补它！"],
              story: "后来西斯廷《最后的审判》里耶稣与圣巴托罗缪的背部肌肉，原型全来自这座断残躯干。", guideHref: "vatican.html#z2" },
            { id: "vt-maps", code: "三大长廊 · 压轴", title: "120 米金色《地图长廊》", pos: "二楼直行长廊", time: "12分", img: "assets/art/gallery_maps.jpg", must: true,
              looks: ["金光闪闪到手机拍都反光的天顶 + 两侧 40 幅 1580 年代手绘意大利全境鸟瞰地图（精度惊人高达 80%！）。", "走过中间找一找威尼斯泻湖和罗马城地图，跟今天你手机里的 GPS 地图对比一下！"],
              story: "16 世纪教皇不出梵蒂冈大门，沿着这条 120 米走廊散一趟步，就算视察完亚平宁半岛全境。", guideHref: "vatican.html#z3" },
            { id: "vt-athens", code: "拉斐尔画室 · 署名室", title: "拉斐尔《雅典学院》认人图", pos: "出地图长廊顺路进入", time: "15分", img: "assets/art/school_of_athens.jpg", must: true,
              looks: ["正中 C 位两人：左红袍手指苍天是柏拉图（脸画成了达芬奇！）、右蓝袍掌心向下是亚里士多德。", "前排正中撑头靠石块、穿棕色长靴孤僻写字的就是米开朗基罗！最右边戴黑帽眼神直盯镜头的帅哥是 26 岁拉斐尔本人自画像！"],
              story: "就在画这幅画的同一时间，一墙之隔的西斯廷里，米开朗基罗正满脸颜料独自趴在脚手架上画《创世纪》，拉斐尔偷偷溜去偷看后惊为天人，连夜在画面最前方补画了致敬米爷的身影！", guideHref: "vatican.html#z4" },
            { id: "vt-sistine", code: "西斯廷礼拜堂 · 禁手机！", title: "《创造亚当》&《最后的审判》", pos: "下阶梯进入（严禁拍照）", time: "15分", img: "assets/art/creation_of_adam.jpg", must: true,
              looks: ["门外先背好再进！抬头正中找《创造亚当》：上帝与亚当即将相触的指尖留白，是人类艺术史最著名的 1 厘米。", "转身看正面整面祭坛蓝墙《最后的审判》：耶稣右下方手持人皮的圣巴托罗缪，那张扭曲空人皮的脸就是 66 岁痛苦不堪的米开朗基罗自画像！"],
              story: "这里也是全世界选举新教皇的秘密会议现场（烟囱冒白烟就是选出了新教皇），逛完从右侧走去双螺旋楼梯离馆。", guideHref: "vatican.html#z5" }
          ]
        }
      ]
    },

    colosseum: {
      title: "🏟️ 帕拉蒂尼山 + 古罗马广场 + 斗兽场 · 空间串联图",
      subtitle: "推荐直接切上方「🏟️ 斗兽场&广场内部」真 GPS 地图看 10 个真实经纬度点位 + 实时蓝点！",
      alert: "💡 这片是超大型露天遗址，手机 GPS 信号极佳！点右上切回「📍 实景 GPS 地图 → 🏟️ 斗兽场&广场内部」可实时看着蓝点走遍每块古迹。",
      guideHref: "colosseum.html",
      floors: [
        {
          name: "遗址联票区（单次入园，高处进→低处出不费腿）",
          layoutNote: "Via di San Gregorio 30 入 → 帕拉蒂尼山顶 → 法尔内塞全景台下坡 → 古罗马广场圣道 → 君士坦丁凯旋门",
          rooms: [
            { id: "cl-p1", code: "区域 1 · 山顶", title: "帕拉蒂尼山皇宫 & 俯瞰台", pos: "Via di San Gregorio 30 入口上山", time: "40分", img: "assets/art/palatine_hill.jpg", must: true,
              looks: ["先看奥古斯都宅邸与弗拉维皇宫椭圆中庭，再到法尔内塞阳台俯瞰古罗马广场全貌。"], story: "顺坡往下走比从广场爬山轻松十倍！", guideHref: "colosseum.html#z1" },
            { id: "cl-p2", code: "区域 2 · 圣道", title: "提图斯门 → 凯撒神庙 → 元老院", pos: "山坡直下古罗马广场", time: "50分", img: "assets/art/roman_forum.jpg", must: true,
              looks: ["按顺序看提图斯门七枝金烛台浮雕 → 马克森提乌斯三大巨拱 → 维斯塔贞女水池 & 凯撒火化鲜花坛 → 红砖元老院。"], story: "沿着两千年前凯旋圣道把帝国心脏走一遍。", guideHref: "colosseum.html#z2" },
            { id: "cl-p3", code: "区域 3 · 斗兽场", title: "西侧 Sperone Valadier 入 → 1-2 层 & ATTICO 顶层", pos: "过君士坦丁凯旋门即达", time: "65分", img: "assets/art/colosseum_attic.jpg", must: true,
              looks: ["先绕 1-2 层俯瞰地下层猛兽升降机关，再按集合时段登 ATTICO 4-5 层顶层看台独享 45 米高空大碗全景！"], story: "出馆别忘去地铁站上方 Via Nicola Salvi 天桥拍 2x 长焦大片。", guideHref: "colosseum.html#z4" }
          ]
        }
      ]
    },

    uffizi: {
      title: "🎨 乌菲兹 U 型展厅 + 百花大教堂建筑群 · 空间平面图",
      subtitle: "Day 5–6 佛罗伦萨用｜先存包再登顶，乌菲兹从 Porta 1 进按 U 型 2F→1F 走完 90 分钟精华狙击线",
      alert: "🏛️ 乌菲兹极其庞大！别在前面宗教金底画耗光体力，直接按下方「2F 东廊 → 南廊老桥窗 → 1F 西廊」顺着门牌号狙击最顶级真迹！",
      guideHref: "uffizi.html",
      floors: [
        {
          name: "乌菲兹 2F（顶层核心线：Porta 1 入 → 乘梯直上 2F 东廊 → 南廊转角）",
          layoutNote: "U 型东廊逐厅南行：A2 乔托 → A10-14 波提切利 → A35 达芬奇 → A38 米开朗基罗&拉斐尔 → 南廊老桥窗景",
          rooms: [
            { id: "uf-a2", code: "2F · A2 厅", title: "乔托《奥尼桑蒂圣母》", pos: "2F 东廊起点", time: "5分", img: "assets/art/ognissanti_madonna.jpg", must: false,
              looks: ["把旁边两幅扁平纸片人中世纪圣母跟中间乔托画的对比：乔托笔下圣母膝盖有了真实立体体积，宣告文艺复兴破晓！"],
              story: "西方绘画之父乔托，一脚踹开了千年中世纪平面画法的大门。", guideHref: "uffizi.html#z1" },
            { id: "uf-bot", code: "2F · A10–A14 厅", title: "波提切利《春》&《维纳斯的诞生》", pos: "2F 东廊中段（全场最高潮！）", time: "18分", img: "assets/art/birth_of_venus.jpg", must: true,
              looks: ["《维纳斯的诞生》：注意维纳斯长到不合解剖比例的脖子和溜肩——波提切利故意拉长线条营造极致飘逸诗意。", "《春》：从右往左读神话故事，草地上精准画了超过 500 种托斯卡纳真实植物花朵！"],
              story: "美第奇家族私宅卧室里的超级壁挂，整间展厅永远挤满屏息仰望的观众。", guideHref: "uffizi.html#z2" },
            { id: "uf-a35", code: "2F · A35 厅", title: "达·芬奇《圣母领报》", pos: "2F 东廊后段", time: "10分", img: "assets/art/annunciation_leonardo.jpg", must: true,
              looks: ["看天使加百列写实的猛禽鸟翼，和背景远山若隐若现的蓝灰「空气透视法」——这是 20 岁达芬奇出师独作！", "细看圣母右臂略微拉长：达芬奇特意按当年挂在教堂高处的斜视角度做了视觉矫正！"],
              story: "20 岁年轻达芬奇已经展露出碾压同时代人的观察力与空气光影魔法。", guideHref: "uffizi.html#z3" },
            { id: "uf-a38", code: "2F · A38 厅 & 南廊", title: "米开朗基罗《圣家族》& 拉斐尔 & 老桥窗景", pos: "2F 东廊尾端转南廊", time: "12分", img: "assets/art/donitondo.jpg", must: true,
              looks: ["米开朗基罗《圣家族（Doni Tondo）》：他一生唯一确定传世的架上圆油画，圣母壮硕臂膀宛如雕塑！", "顺看拉斐尔温婉《金翅雀圣母》，出厅走到 U 型底部「南廊落地窗」正拍阿诺河与老桥全景！"],
              story: "1504 年文艺复兴三杰同时身在佛罗伦萨的世纪交汇点，就在这两间相邻展厅里。", guideHref: "uffizi.html#z3" }
          ]
        },
        {
          name: "乌菲兹 1F（西廊压轴：提香 & 卡拉瓦乔）",
          layoutNote: "走过南廊从西侧楼梯下至 1F → D22 提香 → E4 卡拉瓦乔 → 出口",
          rooms: [
            { id: "uf-d22", code: "1F · D22 厅", title: "提香《乌尔比诺的维纳斯》", pos: "1F 西廊红墙展厅", time: "8分", img: "assets/art/venus_urbino.jpg", must: true,
              looks: ["不再是高高在上的神话女神，而是一位直勾勾望向观者的真实威尼斯贵族新娘，脚边蜷着象征忠诚的小猎犬。"],
              story: "400 年后法国印象派马奈正是模仿这幅画的构图画出震撼巴黎的《奥林匹亚》。", guideHref: "uffizi.html#z4" },
            { id: "uf-e4", code: "1F · E4 厅", title: "卡拉瓦乔《美杜莎》&《酒神》", pos: "1F 西廊收尾", time: "10分", img: "assets/art/medusa_caravaggio.jpg", must: true,
              looks: ["画在凸面木制仪仗盾牌上的《美杜莎》：蛇发乱舞、鲜血喷涌，那张惊恐尖叫的脸竟又是卡拉瓦乔照镜子画的自己！", "旁看《酒神巴库斯》：手里酒杯水面甚至倒映着画家本人微缩人影！"],
              story: "用电影聚光灯般极暗极亮的对比给你的乌菲兹之旅画上最猛的句号。", guideHref: "uffizi.html#z5" }
          ]
        }
      ]
    },

    milan: {
      title: "👠 米兰大教堂 + 骸骨室 + 《最后的晚餐》空间动线图",
      subtitle: "Day 9 米兰用｜3 处空间入口分开，切记大教堂登顶在北侧、《最后的晚餐》须提前 30 分去左侧 Via Ruffini 换票",
      alert: "⏰ 进《最后的晚餐》食堂严格限时 15 分钟！务必提前点开下方「12门徒 4 组记忆法」看熟再进门！",
      guideHref: "milan.html",
      floors: [
        {
          name: "空间 1 & 2：米兰大教堂登顶/内部 & 5分钟外骸骨教堂",
          layoutNote: "北侧登顶入口上屋顶 → 下楼进大教堂内部右翼看《被剥皮的圣巴托罗缪》→ 向东步行 5 分钟进骸骨教堂",
          rooms: [
            { id: "mi-in1", code: "北侧登顶 · 露台", title: "135 座哥特大理石尖塔森林", pos: "大教堂北侧普通电梯/步行口", time: "45分", img: "assets/art/milan_duomo.jpg", must: true,
              looks: ["漫步在大理石飞扶壁通道间，找雕在排水口上的奇异怪兽与拳击手雕塑，仰望最高处的黄金圣母像。"],
              story: "全塔全用伦巴第康多利亚粉色大理石雕琢，至今仍在专设采石场修缮。", guideHref: "milan.html#z1" },
            { id: "mi-in2", code: "大教堂内部 · 右耳堂", title: "《被剥皮的圣巴托罗缪》", pos: "进主殿往祭坛右侧走", time: "10分", img: "assets/art/st_bartholomew.jpg", must: true,
              looks: ["别以为他披着袍子——绕到后面细看！那是一整张垂落的人皮，连双脚和脸皮都挂在身侧，肌肉筋膜解剖细节精确到令人头皮发麻！"],
              story: "1562 年马尔科·达格拉泰创作，底座嚣张刻着：“雕我的人不是普拉克西特列斯，而是马尔科！”", guideHref: "milan.html#z2" },
            { id: "mi-in3", code: "东侧5分 · 周六开", title: "圣贝纳迪诺骸骨礼拜堂", pos: "进教堂大门右转走廊", time: "15分", img: "assets/art/san_bernardino_ossa.jpg", must: false,
              looks: ["满墙头骨与股骨排成巴洛克装饰花纹，与头顶华丽彩绘穹顶碰撞出奇妙庄严感（免费，周日闭馆）。"],
              story: "隐藏在米兰闹市边缘最独特的小众巴洛克遗迹。", guideHref: "milan.html#z3" }
          ]
        },
        {
          name: "空间 3：感恩圣母堂食堂《最后的晚餐》（限时 15 分钟）",
          layoutNote: "先到主门左侧 10m Via Ruffini 换纸票 + 免费存包 → 过两道恒温气密门 → 北墙看《最后的晚餐》+ 南墙看《受难》",
          rooms: [
            { id: "mi-in4", code: "左侧10m · Via Ruffini", title: "换纸票 & 免费存包窗口", pos: "提前 30 分钟必到", time: "15分", img: "assets/art/last_supper.jpg", must: true,
              looks: ["凭预约确认单 + 护照原件换取纸质票，大包与水瓶免费寄存，准点排队过气密门进入恒温食堂。"],
              story: "为保护脆弱的 500 年干壁画，每批仅放约 30 人入内 15 分钟。", guideHref: "milan.html#z4" },
            { id: "mi-in5", code: "食堂北墙 · 限时15分", title: "达·芬奇《最后的晚餐》4组认人法", pos: "进气密门正前方北墙", time: "15分", img: "assets/art/last_supper.jpg", must: true,
              looks: ["从左到右按 3-3-耶稣-3-3 扫视：左二组里脸藏阴影、手抓银钱袋、手肘打翻盐罐的就是「犹大」；紧挨犹大亮出小刀的是「彼得」；耶稣右侧竖起一根食指质疑的是「多马」。", "别忘了回头看身后南墙同时期传统湿壁画《耶稣受难》，对比才懂达芬奇的实验精神。"],
              story: "1943 年盟军炸弹击中修道院炸塌三面墙，唯独这面靠沙袋和脚手架护住的北墙屹立不倒！", guideHref: "milan.html#z4" }
          ]
        }
      ]
    }
  }
};
