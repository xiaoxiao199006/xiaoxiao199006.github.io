/* ============================================================
   经纬易行 · 全球行程定制（中文出境站）
   Demo 产品数据集 —— 价格与清单均为演示占位样例，
   最终产品、资源与报价以咨询确认为准。
   品类 keys:
     transfer 接送机 / car 包车 / hotel 酒店
     attraction 景点·项目 / corp 企业参访 / univ 院校参访 / other 加项服务
   时段 keys: morning 上午 / afternoon 下午 / evening 傍晚 /
              allday 全天 / flexible 灵活 / night 夜间
   人群 keys: all 全年龄 / family 亲子 / young 青年 / senior 长者 /
              couple 情侣 / business 商务
   ============================================================ */
window.PRODUCTS = [

  /* ==================== 亚洲 ==================== */

  /* ---- 日本 · 东京 ---- */
  {
    id: "JP-01", name: "浅草寺 · 晴空塔 · 明治神宫市区一日游",
    city: "东京", region: "日本 · 东京", country: "日本", continent: "亚洲", cat: "attraction",
    tags: { stars: 5, age: "all", dur: "全天", slot: "allday" },
    price: { fixed: 680, unit: "每人", range: "¥520–1,280 / 人" },
    desc: "中文导游带队遍历东京经典地标：浅草寺雷门祈福、晴空塔观景台、明治神宫森林步道，含市区往返用车与门票安排。",
    included: ["中文导游", "景点首道门票", "市区往返用车", "瓶装饮用水"],
    excluded: ["午餐", "晴空塔特别楼层门票", "个人消费"],
    note: "观景台票需按预约时段确认；步行较多，建议穿舒适鞋。",
    guide: {"location":"东京市区，串联东部浅草、晴空塔与西部原宿明治神宫，沿地铁山手线一带。","audience":"全年龄，节奏紧凑的城市观光；长者与亲子建议分段安排，避免一天走完全程。","arrival":"市区酒店出发，地铁山手线 / 银座线可达各点，也可包车沿线路衔接，管家按住宿位置排顺序与用时。"},
    related: ["JP-02", "JP-06", "FR-01"], standalone: false
  },
  {
    id: "JP-02", name: "东京迪士尼乐园 / 周边亲子半日休闲",
    city: "东京", region: "日本 · 东京", country: "日本", continent: "亚洲", cat: "attraction",
    tags: { stars: 4, age: "family", dur: "全天", slot: "allday" },
    price: { fixed: 520, unit: "每人", range: "¥380–980 / 人" },
    desc: "亲子家庭可选迪士尼乐园或海洋公园一日安排，协助门票预约与园区交通接驳，行程节奏按家庭情况调整。",
    included: ["门票预约协助", "园区往返用车", "中文行程建议"],
    excluded: ["园内餐饮", "快速通行卡", "个人消费"],
    note: "热门项目排队时间较长，建议入园前确认儿童身高限制。",
    guide: {"location":"东京迪士尼乐园 / 海洋，位于千叶浦安市，舞滨站旁。","audience":"亲子家庭为主，也适合年轻好友结伴；园内步行量大，建议留足一整天。","arrival":"市区可乘京叶线 / 武藏野线至舞滨站，步行入园；住东京站、新宿一带可安排包车直达。"},
    related: ["JP-01", "AU-01", "US-01"], standalone: false
  },
  {
    id: "JP-03", name: "成田 / 羽田机场私人接送",
    city: "东京", region: "日本 · 东京", country: "日本", continent: "亚洲", cat: "transfer",
    tags: { stars: 4, age: "all", dur: "每程", slot: "flexible" },
    price: { fixed: 450, unit: "每车", range: "¥360–680 / 车" },
    desc: "机场举牌私人接送，覆盖成田（NRT）与羽田（HND），可跟踪航班延误，按车型与行李量安排车辆。",
    included: ["到达大厅举牌接机", "私人车辆", "航班延误跟踪", "等候时长"],
    excluded: ["高速通行费", "儿童安全座椅（按需另计）", "行李超重附加"],
    note: "请在咨询时提供航班号、人数与行李件数。",
    related: ["JP-04", "AE-03", "US-04"], standalone: false
  },
  {
    id: "JP-04", name: "东京市区包车 8 小时",
    city: "东京", region: "日本 · 东京", country: "日本", continent: "亚洲", cat: "car",
    tags: { stars: 4, age: "business", dur: "8 小时", slot: "allday" },
    price: { fixed: 1200, unit: "每车", range: "¥980–1,800 / 车" },
    desc: "按小时或全天包车，轿车、商务车可选，适配观光、商务拜访与小团体出行，司机中文沟通协助。",
    included: ["包车 8 小时", "司机服务费", "市内里程", "瓶装饮用水"],
    excluded: ["超时费", "停车费", "高速费", "司机餐补"],
    note: "超里程与超时按当地标准另计，询价时说明行程路线。",
    related: ["JP-03", "IS-04", "AR-02"], standalone: false
  },
  {
    id: "JP-05", name: "东京站周边精选酒店（按晚挂）",
    city: "东京", region: "日本 · 东京", country: "日本", continent: "亚洲", cat: "hotel",
    tags: { stars: 4, age: "couple", dur: "每晚", slot: "flexible" },
    price: { fixed: 980, unit: "每晚", range: "¥780–1,800 / 晚" },
    desc: "东京站、银座或新宿一带四星及精品酒店，按晚挂入行程，房型含双床 / 大床可选，协助早班机退房安排。",
    included: ["酒店预订", "双早或不含早可选", "行程内按晚记账"],
    excluded: ["客房内消费", "加床费", "城市住宿税"],
    note: "旺季房价浮动较大，最终以确认函为准。",
    related: ["TR-04", "NZ-01", "JP-01"], standalone: false
  },
  {
    id: "JP-06", name: "东京大学 / 早稻田大学校园参访",
    city: "东京", region: "日本 · 东京", country: "日本", continent: "亚洲", cat: "univ",
    tags: { stars: 4, age: "business", dur: "半日", slot: "flexible" },
    img: "assets/images/jp/jp06.jpg",
    price: { nego: true },
    desc: "东京大学本乡校区与早稻田大学早稻田校区均位于东京核心文教圈，是日本最具代表性的顶尖学府。参访沿校园开放区域步行参观，介绍校史沿革、学科布局与知名校友脉络，沿途可看传统红门、银杏大道、图书馆与教学楼外观；结合周边文教区街区与书店、食堂氛围讲解，适合留学规划、教育交流与商务考察。如需进入院系实验室、参加招生说明会或安排师生座谈，须按校方访客政策提前另行预约。",
    included: ["校园开放区域参观", "中文讲解", "市区交通衔接"],
    excluded: ["院系官方接待", "校内讲解牌 / 礼品店消费", "午餐"],
    note: "校园开放政策随校方安排变化，热门学期需提前预约。",
    itinerary: [
      { phase: "需求确认", text: "确认参访院校、来访身份与交流诉求，提前核对校方开放政策。" },
      { phase: "交通衔接", text: "用车抵达东京本乡 / 早稻田文教区域，向导陪同入园。" },
      { phase: "校园参观", text: "步行参观开放区域，讲解校史、学科布局与周边文教街区。" },
      { phase: "行程结束", text: "送抵指定地点；院系交流与官方接待以校方预约为准。" },
    ],
    related: ["US-03", "US-06", "JP-01"], standalone: false
  },

  /* ---- 日本 · 北海道 ---- */
  {
    id: "JP-07", name: "札幌 · 小樽 · 富良野自然一日游",
    city: "北海道", region: "日本 · 北海道", country: "日本", continent: "亚洲", cat: "attraction",
    tags: { stars: 5, age: "family", dur: "全天", slot: "allday" },
    price: { fixed: 780, unit: "每人", range: "¥600–1,380 / 人" },
    desc: "中文向导带队走小樽运河与玻璃工坊，夏季富良野花田、冬季雪景街景随季节调整，含往返用车。",
    included: ["中文向导", "全程用车", "沿途景点门票（列明项）", "行程调整建议"],
    excluded: ["季节性花田入园费", "午餐", "温泉入浴费"],
    note: "北海道线路跨度大，车程较长；季节景观以出行当日为准。",
    guide: {"location":"北海道石狩、后志与上川一带，札幌、小樽、富良野分布于不同方向，车程较长。","audience":"亲子与自然爱好者；跨点车程远，长者与幼儿建议精简点位。","arrival":"各点间公共交通班次有限，一日游以包车 / 跟团车衔接为主，从札幌市区出发。"},
    related: ["JP-08", "JP-01", "NZ-01"], standalone: false
  },
  {
    id: "JP-08", name: "北海道冬季雪场 / 温泉体验",
    city: "北海道", region: "日本 · 北海道", country: "日本", continent: "亚洲", cat: "attraction",
    tags: { stars: 4, age: "senior", dur: "全天", slot: "allday" },
    price: { fixed: 620, unit: "每人", range: "¥480–1,180 / 人" },
    desc: "雪场体验或温泉乡半日 / 全天安排，可选装备租赁与温泉入浴，节奏舒缓，适合长者家庭同行。",
    included: ["交通衔接", "中文向导", "雪场 / 温泉基础安排"],
    excluded: ["雪具租赁", "温泉餐食", "教练费用"],
    note: "雪季为 12 月至次年 3 月；长辈出行请注意防寒。",
    guide: {"location":"北海道雪场与温泉乡，多位于札幌近郊或登别、旭川方向。","audience":"长者与休闲游客，侧重温泉与雪景；雪上项目另按难度选择。","arrival":"从札幌市区乘车前往雪场 / 温泉乡，部分温泉乡有接驳巴士；冬季路面湿滑，建议专车。"},
    related: ["JP-07", "IS-02", "MA-02"], standalone: false
  },

  /* ---- 阿联酋 · 迪拜 ---- */
  {
    id: "AE-01", name: "迪拜市区 · 博物馆 · 海滩一日游",
    city: "迪拜", region: "阿联酋 · 迪拜", country: "阿联酋", continent: "亚洲", cat: "attraction",
    tags: { stars: 5, age: "all", dur: "全天", slot: "allday" },
    price: { fixed: 720, unit: "每人", range: "¥560–1,380 / 人" },
    desc: "阿布扎比大清真寺或迪拜博物馆、滨海码头与朱美拉海滩串联游览，中文讲解城市发展史与当地习俗。",
    included: ["中文导游", "景点门票", "空调用车", "瓶装饮用水"],
    excluded: ["午餐", "自费购物", "博物馆特别展"],
    note: "清真寺需着长袖长裤、女士备头巾；行程尊重当地宗教习惯。",
    guide: {"location":"迪拜市中心与滨海一带，博物馆、老城与海滩沿东西海岸线分布。","audience":"全年龄城市观光；夏季白天炎热，建议上午与傍晚为主。","arrival":"市区酒店出发，可包车串联各点；地铁红线覆盖市中心，老城区与海滩段建议打车衔接。"},
    related: ["AE-02", "AE-05", "EG-01"], standalone: false
  },
  {
    id: "AE-02", name: "沙漠冲沙营地之夜（含晚餐）",
    city: "迪拜", region: "阿联酋 · 迪拜", country: "阿联酋", continent: "亚洲", cat: "attraction",
    tags: { stars: 5, age: "family", dur: "夜间", slot: "night" },
    price: { fixed: 580, unit: "每人", range: "¥420–980 / 人" },
    desc: "下午接车进入沙漠冲沙，营地含烧烤晚餐、阿拉伯水烟与肚皮舞表演，傍晚至夜间返回市区。",
    included: ["酒店往返接送", "冲沙体验", "营地晚餐", "营地表演观赏"],
    excluded: ["水烟", "酒精饮品", "自费骑骆驼 / 汉娜手绘"],
    note: "孕妇与颈椎不适者不宜冲沙段；儿童年龄以营地规定为准。",
    guide: {"location":"迪拜市区以东 / 以南的沙漠保护区，距城区约 1–1.5 小时车程。","audience":"亲子、青年与团体；颠簸冲沙路段对晕车与孕晚期人群不友好。","arrival":"下午酒店接送进入沙漠营地，晚间返程送回酒店，行程含往返接送。"},
    related: ["AE-01", "MA-02", "TR-03"], standalone: false
  },
  {
    id: "AE-03", name: "迪拜机场私人接送",
    city: "迪拜", region: "阿联酋 · 迪拜", country: "阿联酋", continent: "亚洲", cat: "transfer",
    tags: { stars: 4, age: "business", dur: "每程", slot: "flexible" },
    price: { fixed: 380, unit: "每车", range: "¥300–560 / 车" },
    desc: "迪拜国际机场（DXB）举牌接送，商务车与轿车可选，支持多件行李与长时间航班延误等候。",
    included: ["举牌接机", "私人车辆", "航班跟踪", "基础等候时长"],
    excluded: ["深夜附加费", "额外等候费", "行李超件附加"],
    note: "请提供航班号与到达航站楼。",
    related: ["AE-04", "JP-03", "PA-02"], standalone: false
  },
  {
    id: "AE-04", name: "迪拜市区包车半日",
    city: "迪拜", region: "阿联酋 · 迪拜", country: "阿联酋", continent: "亚洲", cat: "car",
    tags: { stars: 4, age: "couple", dur: "半日", slot: "afternoon" },
    price: { fixed: 860, unit: "每车", range: "¥680–1,380 / 车" },
    desc: "下午半日包车，按您的路线停靠商场、海滩与地标，司机协助沟通，适合情侣与小团体自由安排。",
    included: ["包车半日", "司机服务", "市内里程"],
    excluded: ["超时费", "停车费", "门票与消费"],
    note: "半日按 4 小时计；跨酋长国行程另行报价。",
    related: ["AE-03", "AE-01", "JP-04"], standalone: false
  },
  {
    id: "AE-05", name: "哈利法塔 / 迪拜购物中心观景门票",
    city: "迪拜", region: "阿联酋 · 迪拜", country: "阿联酋", continent: "亚洲", cat: "attraction",
    tags: { stars: 4, age: "all", dur: "灵活", slot: "flexible" },
    price: { fixed: 260, unit: "每人", range: "¥220–460 / 人" },
    desc: "哈利法塔观景台时段门票代为预订，可搭配迪拜购物中心音乐喷泉时段；门票类产品不占用行程时段，单独咨询出票。",
    included: ["观景台门票预订协助", "时段建议"],
    excluded: ["升层门票", "餐饮", "往返交通"],
    note: "热门日落时段票源紧张，需提前确认。",
    guide: {"location":"迪拜市中心（Downtown），哈利法塔与迪拜购物中心相连，哈利法湖旁。","audience":"全年龄观景；傍晚与夜间灯光时段人流集中，需提前订票。","arrival":"地铁红线到 Burj Khalifa / Dubai Mall 站，步行进入商场；或酒店打车直达商场落客区。"},
    related: ["AE-01", "AE-02", "FR-01"], standalone: true
  },

  /* ---- 土耳其 · 伊斯坦布尔 ---- */
  {
    id: "TR-01", name: "老城圣索菲亚 · 蓝色清真寺 · 大巴扎步行游",
    city: "伊斯坦布尔", region: "土耳其 · 伊斯坦布尔", country: "土耳其", continent: "亚洲", cat: "attraction",
    tags: { stars: 5, age: "senior", dur: "全天", slot: "allday" },
    price: { fixed: 640, unit: "每人", range: "¥480–1,180 / 人" },
    desc: "老城历史半岛步行导览：圣索菲亚大教堂、蓝色清真寺、地下水宫与大巴扎，中文讲解拜占庭与奥斯曼历史脉络。",
    included: ["中文导游", "列明景点门票", "老城步行讲解", "市内交通衔接"],
    excluded: ["午餐", "大巴扎购物", "咖啡馆消费"],
    note: "清真寺参观需脱鞋，女士备头巾；老城石板路步行较多。",
    guide: {"location":"伊斯坦布尔历史半岛（Sultanahmet），圣索菲亚、蓝色清真寺与大巴扎连片步行可达。","audience":"长者与文化观光客；石板路多、步行量大，建议穿舒适鞋。","arrival":"从酒店乘车至老城 Sultanahmet 片区，步行串联各古迹；大巴扎出口可打车回住处。"},
    related: ["TR-02", "TR-03", "IT-01"], standalone: false
  },
  {
    id: "TR-02", name: "博斯普鲁斯海峡游船（下午）",
    city: "伊斯坦布尔", region: "土耳其 · 伊斯坦布尔", country: "土耳其", continent: "亚洲", cat: "attraction",
    tags: { stars: 4, age: "couple", dur: "下午", slot: "afternoon" },
    price: { fixed: 380, unit: "每人", range: "¥280–620 / 人" },
    desc: "下午海峡游船穿行欧亚两岸，眺望水岸别墅与城墙，靠岸后衔接香料市场或咖啡馆自由活动。",
    included: ["船票", "中文集合讲解", "集合点往返协助"],
    excluded: ["船上餐饮", "小费", "上岸购物"],
    note: "海风较大，建议备外套；游船班次随季节调整。",
    guide: {"location":"伊斯坦布尔博斯普鲁斯海峡，航线连接欧洲岸与亚洲岸，多从 Eminönü / Kabataş 码头出发。","audience":"情侣与休闲游客；海上风大，冬季注意保暖。","arrival":"乘电车至 Eminönü / Kabataş 码头登船，码头距老城与独立大街片区均有电车衔接。"},
    related: ["TR-01", "NZ-01", "AQ-01"], standalone: false
  },

  /* ---- 土耳其 · 卡帕多奇亚 ---- */
  {
    id: "TR-03", name: "热气球日出 + 格雷梅地下城一日",
    city: "卡帕多奇亚", region: "土耳其 · 卡帕多奇亚", country: "土耳其", continent: "亚洲", cat: "attraction",
    tags: { stars: 5, age: "young", dur: "上午", slot: "morning" },
    price: { fixed: 1380, unit: "每人", range: "¥1,080–2,180 / 人" },
    desc: "清晨热气球升空看精灵烟囱地貌，落地后续游格雷梅露天博物馆与地下城，含日出接送与早餐轻食。",
    included: ["热气球飞行（按天气出票）", "日出接送", "地下城门票", "简早餐"],
    excluded: ["午餐", "格雷梅其他付费点", "飞行保险"],
    note: "热气球受风力与天气影响，可能当日取消，会按政策改期或退款。",
    guide: {"location":"内夫谢希尔格雷梅（Göreme）周边，火山岩地貌与地下城分布于河谷与村镇间。","audience":"青年与摄影爱好者；热气球受天气影响，凌晨出发、需早起。","arrival":"从格雷梅 / 乌奇希萨尔酒店清晨专车接送至热气球起飞点；地下城由车辆衔接各点位。"},
    related: ["TR-04", "TR-01", "IS-01"], standalone: false
  },
  {
    id: "TR-04", name: "卡帕多奇亚洞穴酒店（按晚挂）",
    city: "卡帕多奇亚", region: "土耳其 · 卡帕多奇亚", country: "土耳其", continent: "亚洲", cat: "hotel",
    tags: { stars: 5, age: "couple", dur: "每晚", slot: "flexible" },
    price: { fixed: 1180, unit: "每晚", range: "¥880–2,200 / 晚" },
    desc: "格雷梅悬崖洞穴酒店特色房型，含露台观热气球视角，按晚挂入行程，协助早班热气球叫醒安排。",
    included: ["洞穴房型预订", "早餐", "行程内按晚记账"],
    excluded: ["客房内消费", "水疗项目", "加床费"],
    note: "洞穴房型隔音与层高各有差异，可按偏好备注。",
    related: ["TR-03", "JP-05", "MA-01"], standalone: false
  },

  /* ---- 约旦 · 佩特拉 ---- */
  {
    id: "JO-01", name: "佩特拉古城全天徒步导览",
    city: "佩特拉", region: "约旦 · 佩特拉", country: "约旦", continent: "亚洲", cat: "attraction",
    tags: { stars: 5, age: "senior", dur: "全天", slot: "allday" },
    price: { fixed: 880, unit: "每人", range: "¥680–1,480 / 人" },
    desc: "纳巴泰古城全天徒步：蛇道、峡谷栈道、卡兹尼神殿与修道院观景点，中文向导讲解古城历史与路线节奏。",
    included: ["中文向导", "佩特拉门票", "往返交通", "饮用水"],
    excluded: ["午餐", "骑骆驼 / 马车", "拍照道具消费"],
    note: "全程步行距离长、海拔起伏，长者请评估体力并备防晒。",
    guide: {"location":"约旦南部马安省佩特拉，距安曼约半天车程，峡谷入口在瓦迪穆萨镇。","audience":"长者与历史爱好者；全天徒步、台阶与沙地较多，需评估体力。","arrival":"由安曼或亚喀巴乘车前往佩特拉，进入峡谷后步行至卡兹尼神殿；园内可租马车代步。"},
    related: ["JO-02", "TR-01", "EG-01"], standalone: false
  },
  {
    id: "JO-02", name: "安曼市区接送与转场用车",
    city: "安曼", region: "约旦 · 佩特拉", country: "约旦", continent: "亚洲", cat: "transfer",
    tags: { stars: 4, age: "all", dur: "每程", slot: "flexible" },
    price: { fixed: 420, unit: "每车", range: "¥320–620 / 车" },
    desc: "安曼机场或市区酒店点对点接送，安曼至佩特拉长途转场亦可按段安排，车辆按人数与行李配置。",
    included: ["点对点接送", "司机服务", "基础等候"],
    excluded: ["长途分段附加", "停车费", "行李超件"],
    note: "跨城转场车程较长，建议在询价时说明出发与到达城市。",
    related: ["JO-01", "PA-01", "MX-01"], standalone: false
  },

  /* ---- 格鲁吉亚 · 第比利斯 ---- */
  {
    id: "GE-01", name: "第比利斯老城 · 堡垒 · 葡萄酒坊半日游",
    city: "第比利斯", region: "格鲁吉亚 · 第比利斯", country: "格鲁吉亚", continent: "亚洲", cat: "attraction",
    tags: { stars: 4, age: "couple", dur: "下午", slot: "afternoon" },
    price: { fixed: 460, unit: "每人", range: "¥360–720 / 人" },
    desc: "老城蜿蜒街巷、和平桥与山顶堡垒步行游览，午后安排传统葡萄酒坊品鉴，中文讲解高加索葡萄酒文化。",
    included: ["中文向导", "老城步行讲解", "酒坊品鉴位"],
    excluded: ["餐食", "自费品酒加购", "上下山缆车"],
    note: "未成年同行时酒坊环节改为果汁 / 茶点体验。",
    guide: {"location":"第比利斯老城、纳里卡拉堡垒与葡萄酒坊，沿库拉河两岸高地分布。","audience":"情侣与城市漫步游客；堡垒山坡需爬坡或乘缆车。","arrival":"市区步行至老城桥一带，上山可乘缆车；葡萄酒坊分散在城区与近郊，建议车辆衔接。"},
    related: ["GE-02", "TR-02", "FR-02"], standalone: false
  },
  {
    id: "GE-02", name: "第比利斯近郊雪山包车一日",
    city: "第比利斯", region: "格鲁吉亚 · 第比利斯", country: "格鲁吉亚", continent: "亚洲", cat: "car",
    tags: { stars: 4, age: "family", dur: "全天", slot: "allday" },
    price: { fixed: 1180, unit: "每车", range: "¥880–1,680 / 车" },
    desc: "近郊雪山古镇与山口观景包车一日，家庭小团灵活停靠，司机协助路况与休憩安排。",
    included: ["全天包车", "司机服务", "市内里程"],
    excluded: ["山路通行费", "门票", "午餐与加餐"],
    note: "冬季部分山口受天气影响封路，出行前确认路况。",
    related: ["GE-01", "IS-01", "JP-07"], standalone: false
  },

  /* ==================== 欧洲 ==================== */

  /* ---- 冰岛 · 雷克雅未克 ---- */
  {
    id: "IS-01", name: "南岸瀑布 · 黑沙滩 · 冰川徒步一日游",
    city: "雷克雅未克", region: "冰岛 · 雷克雅未克", country: "冰岛", continent: "欧洲", cat: "attraction",
    tags: { stars: 5, age: "all", dur: "全天", slot: "allday" },
    price: { fixed: 980, unit: "每人", range: "¥780–1,680 / 人" },
    desc: "南岸经典自然线路：塞里雅兰瀑布、斯科加瀑布、维克黑沙滩与冰川徒步体验，中文向导讲解冰岛地貌与安全须知。",
    included: ["中文向导", "全程用车", "冰川徒步基础装备", "列明门票"],
    excluded: ["午餐", "保险", "防水外套（可自备或租赁）"],
    note: "风大温差大，需按向导指令穿脱装备；冰川段有体力要求。",
    guide: {"location":"雷克雅未克以东的南岸环线，瀑布、黑沙滩与冰川沿一号环岛公路分布。","audience":"全年龄自然爱好者；车程长、天气多变，需留足全天。","arrival":"从雷克雅未克市区出发，沿一号公路由跟团车 / 包车往返，各点停车停靠。"},
    related: ["IS-02", "GE-02", "TR-03"], standalone: false
  },
  {
    id: "IS-02", name: "极光观测之夜（冬季）",
    city: "雷克雅未克", region: "冰岛 · 雷克雅未克", country: "冰岛", continent: "欧洲", cat: "attraction",
    tags: { stars: 5, age: "young", dur: "夜间", slot: "night" },
    price: { fixed: 520, unit: "每人", range: "¥400–860 / 人" },
    desc: "冬季夜晚追光团离开市区光污染区，按极光指数调整观测点，向导协助拍摄与防寒安排。",
    included: ["夜间用车", "向导带队", "观测点等候"],
    excluded: ["极光出现不保证", "热饮加餐", "摄影器材"],
    note: "极光受天气与太阳活动影响，未观测到时按团政策安排再次或退款。",
    guide: {"location":"雷克雅未克近郊光害较低的湖畔 / 海岸，或郊外营地，视当日极光预报与云况选择。","audience":"青年与摄影爱好者；冬季夜间外出、等候时间长，需保暖。","arrival":"傍晚酒店集合，专车前往郊外观测点，深夜送回市区酒店。"},
    related: ["IS-01", "JP-08", "AE-02"], standalone: false
  },
  {
    id: "IS-03", name: "凯夫拉维克机场接送",
    city: "雷克雅未克", region: "冰岛 · 雷克雅未克", country: "冰岛", continent: "欧洲", cat: "transfer",
    tags: { stars: 4, age: "all", dur: "每程", slot: "flexible" },
    price: { fixed: 360, unit: "每车", range: "¥280–520 / 车" },
    desc: "凯夫拉维克机场（KEF）至雷克雅未克市区点对点接送，按航班时间安排，行李空间充足。",
    included: ["举牌接机", "私人车辆", "航班跟踪"],
    excluded: ["深夜附加费", "额外等候", "大件行李附加"],
    note: "机场距市区约 45 分钟车程，请预留充足时间。",
    related: ["IS-04", "IS-01", "NZ-02"], standalone: false
  },
  {
    id: "IS-04", name: "雷克雅未克市区包车 6 小时",
    city: "雷克雅未克", region: "冰岛 · 雷克雅未克", country: "冰岛", continent: "欧洲", cat: "car",
    tags: { stars: 4, age: "business", dur: "6 小时", slot: "allday" },
    price: { fixed: 980, unit: "每车", range: "¥780–1,480 / 车" },
    desc: "市区及周边半日 / 全天包车，适配商务拜访与自由观光，路线可在出发前与向导沟通调整。",
    included: ["包车 6 小时", "司机服务", "市内里程"],
    excluded: ["超时费", "停车费", "门票与消费"],
    note: "冰岛油价与人工成本较高，跨区线路另行报价。",
    related: ["IS-03", "JP-04", "AR-02"], standalone: false
  },

  /* ---- 法国 · 巴黎 ---- */
  {
    id: "FR-01", name: "卢浮宫 · 塞纳河 · 香街经典一日游",
    city: "巴黎", region: "法国 · 巴黎", country: "法国", continent: "欧洲", cat: "attraction",
    tags: { stars: 5, age: "couple", dur: "全天", slot: "allday" },
    price: { fixed: 820, unit: "每人", range: "¥620–1,480 / 人" },
    desc: "卢浮宫重点藏品导览、塞纳河步行与香榭丽舍大街漫步，中文讲解艺术史与城市街区，含门票预约协助。",
    included: ["中文导游", "卢浮宫门票", "集合往返协助"],
    excluded: ["塞纳河游船票", "午餐", "购物消费"],
    note: "博物馆安检与排队时间较长；请随身带好证件。",
    guide: {"location":"巴黎市中心塞纳河右岸，卢浮宫、塞纳河与香榭丽舍大街由西向东串联。","audience":"情侣与艺术历史游客；博物馆内步行量大，热门时段排队久。","arrival":"地铁 1 号线 Palais Royal–Musée du Louvre 站直达；香街与凯旋门方向乘 1 号线 / 步行衔接。"},
    related: ["FR-02", "IT-01", "JP-01"], standalone: false
  },
  {
    id: "FR-02", name: "歌剧院 · 蒙马特高地半日漫步",
    city: "巴黎", region: "法国 · 巴黎", country: "法国", continent: "欧洲", cat: "attraction",
    tags: { stars: 4, age: "all", dur: "下午", slot: "afternoon" },
    price: { fixed: 420, unit: "每人", range: "¥320–680 / 人" },
    desc: "午后漫步加尼耶歌剧院外观与蒙马特高地、画家广场，沿坡地俯瞰巴黎屋顶，节奏轻松适合自由行衔接。",
    included: ["中文向导", "街区步行讲解"],
    excluded: ["歌剧院内部门票", "咖啡馆消费", "午餐"],
    note: "高地台阶较多，建议穿防滑鞋。",
    guide: {"location":"巴黎北部蒙马特高地，加尼耶歌剧院在右岸、画家广场与圣心堂在坡地。","audience":"全年龄城市漫步；高地台阶坡道较多。","arrival":"地铁至 Anvers / Abbesses 站，步行上坡至画家广场；歌剧院乘 3 / 7 号线 Opéra 站。"},
    related: ["FR-01", "GE-01", "IT-02"], standalone: false
  },
  {
    id: "FR-03", name: "戴高乐机场私人接送",
    city: "巴黎", region: "法国 · 巴黎", country: "法国", continent: "欧洲", cat: "transfer",
    tags: { stars: 4, age: "business", dur: "每程", slot: "flexible" },
    price: { fixed: 480, unit: "每车", range: "¥380–680 / 车" },
    desc: "戴高乐（CDG）或奥利（ORY）机场至市区酒店接送，举牌等候，商务车型可选。",
    included: ["举牌接机", "私人车辆", "航班延误跟踪"],
    excluded: ["深夜附加费", "停车费", "行李超件"],
    note: "请提供航班号、航站楼与到达时间。",
    related: ["FR-01", "JP-03", "AE-03"], standalone: false
  },

  /* ---- 意大利 · 罗马 ---- */
  {
    id: "IT-01", name: "斗兽场 · 古罗马广场 · 许愿泉一日导览",
    city: "罗马", region: "意大利 · 罗马", country: "意大利", continent: "欧洲", cat: "attraction",
    tags: { stars: 5, age: "all", dur: "全天", slot: "allday" },
    price: { fixed: 680, unit: "每人", range: "¥520–1,280 / 人" },
    desc: "古罗马核心遗址串联导览：斗兽场、古罗马广场与帕拉蒂尼山，午后步行至许愿泉与特雷维街区，中文讲解历史脉络。",
    included: ["中文导游", "斗兽场等门票", "步行讲解"],
    excluded: ["午餐", "缆车 / 电瓶车", "个人消费"],
    note: "遗址区露天日晒强，夏季注意补水与防晒。",
    guide: {"location":"罗马历史中心，斗兽场、古罗马广场与许愿泉（特雷维）由东向西步行串联。","audience":"全年龄文化观光；夏季炎热，古迹区域步行暴晒。","arrival":"地铁 B 线 Colosseo 站直达斗兽场；至许愿泉可步行或乘公交，老城街巷建议步行。"},
    related: ["IT-02", "TR-01", "FR-01"], standalone: false
  },
  {
    id: "IT-02", name: "梵蒂冈博物馆 · 圣彼得大教堂半日",
    city: "罗马", region: "意大利 · 罗马", country: "意大利", continent: "欧洲", cat: "attraction",
    tags: { stars: 4, age: "senior", dur: "上午", slot: "morning" },
    price: { fixed: 520, unit: "每人", range: "¥380–820 / 人" },
    desc: "上午预约进入梵蒂冈博物馆与西斯廷礼拜堂，随后步行圣彼得大教堂广场与内部参观，节奏舒缓。",
    included: ["博物馆门票预约", "中文讲解", "集合协助"],
    excluded: ["大教堂登顶电梯", "午餐", "纪念品消费"],
    note: "教堂着装要求遮盖膝盖与肩膀；礼拜时段参观受限。",
    guide: {"location":"罗马西北侧梵蒂冈城，博物馆与圣彼得大教堂相邻，位于台伯河西岸。","audience":"长者与艺术宗教游客；安检与排队时间长，博物馆内步行为主。","arrival":"乘地铁 A 线 Ottaviano 站，步行进入梵蒂冈片区；从罗马老城可打车衔接。"},
    related: ["IT-01", "FR-02", "TR-01"], standalone: false
  },

  /* ==================== 北美 ==================== */

  /* ---- 美国 · 西雅图 ---- */
  {
    id: "US-01", name: "派克市场 · 太空针塔 · 雷尼尔山方向一日游",
    city: "西雅图", region: "美国 · 西雅图", country: "美国", continent: "北美", cat: "attraction",
    tags: { stars: 5, age: "family", dur: "全天", slot: "allday" },
    price: { fixed: 760, unit: "每人", range: "¥580–1,380 / 人" },
    desc: "市区派克市场、海滨与太空针塔观景，视天气安排雷尼尔山方向自然景观停靠，中文向导讲解城市与周边。",
    included: ["中文向导", "市区用车", "列明景点门票"],
    excluded: ["雷尼尔山入园费（按季节）", "午餐", "索道自费段"],
    note: "山地区域天气多变，出发前确认山路开放情况。",
    guide: {"location":"西雅图市中心派克市场、太空针塔（西雅图中心），雷尼尔山方向在城南郊县。","audience":"亲子与城市观光；雷尼尔山距市区车程约 2 小时，需单独安排。","arrival":"市区轻轨 / 步行可达派克市场与太空针；去雷尼尔山建议包车或参加一日团往返。"},
    related: ["US-02", "US-03", "AU-01"], standalone: false
  },
  {
    id: "US-02", name: "西雅图科技企业参访（按审批）",
    city: "西雅图", region: "美国 · 西雅图", country: "美国", continent: "北美", cat: "corp",
    tags: { stars: 4, age: "business", dur: "半日", slot: "flexible" },
    img: "assets/images/na/us02.jpg",
    price: { nego: true },
    desc: "西雅图是美国西北岸科技与航空产业重镇，聚集了全球知名软件、互联网、航空与创新企业总部及研发园区。参访围绕科技园区、创新集群与企业展厅的外观及开放区域展开，介绍企业发展脉络、产业集群生态与创新文化，行程含商务对接沟通协助与交通衔接，适合商务考察、行业交流与团队研学。正式进入办公区、车间或展厅内部，须按对方安保与接待审批安排，提前提交访客信息；企业官方接待函、同传翻译与商务餐叙如需可另行安排。",
    included: ["参访行程规划", "交通衔接", "商务沟通协助"],
    excluded: ["企业官方接待函", "翻译同传（如需另计）", "商务餐叙"],
    note: "企业参访受对方安保与档期限制，需提前提交访客信息。",
    itinerary: [
      { phase: "需求确认", text: "确认参访方向、来访身份与商务对接诉求，提前提交访客信息。" },
      { phase: "交通衔接", text: "用车抵达西雅图科技园区或创新集群区域，向导陪同。" },
      { phase: "开放区域参访", text: "参观园区外观或展厅开放区域，讲解产业集群生态与企业创新文化。" },
      { phase: "行程结束", text: "送抵指定地点；办公区进入与正式接待以企业审批为准。" },
    ],
    related: ["US-03", "JP-06", "GE-01"], standalone: false
  },
  {
    id: "US-03", name: "华盛顿大学校园参访",
    city: "西雅图", region: "美国 · 西雅图", country: "美国", continent: "北美", cat: "univ",
    tags: { stars: 4, age: "family", dur: "半日", slot: "flexible" },
    img: "assets/images/na/us03.jpg",
    price: { nego: true },
    desc: "华盛顿大学西雅图主校区坐落于联合湖畔，是美国西海岸顶尖公立研究型大学，以医学、计算机、海洋学与春日樱花闻名。参访沿开放校园步行，介绍校史沿革、学科优势与留学申请脉络，沿途可看著名图书馆、樱花大道、红砖教学楼与湖畔绿地外观，适合亲子留学了解、家长同行与教育交流。校园部分区域受安保与活动管理，开放范围以校方现场公告为准；院系官方接待、校内活动门票与餐饮如需可另行安排。",
    included: ["校园开放区域参观", "中文讲解", "市区交通衔接"],
    excluded: ["院系官方接待", "校内活动门票", "餐饮"],
    note: "樱花季与考试季校园人流较大，开放区域以校方公告为准。",
    itinerary: [
      { phase: "需求确认", text: "确认来访人数、年龄结构与留学了解诉求，核对校园开放安排。" },
      { phase: "交通衔接", text: "用车抵达西雅图联合湖畔主校区，向导陪同入园。" },
      { phase: "校园参观", text: "步行参观开放区域，讲解校史、学科优势与湖畔校园风貌。" },
      { phase: "行程结束", text: "送抵指定地点；院系接待与活动参与以校方安排为准。" },
    ],
    related: ["US-06", "US-02", "JP-06"], standalone: false
  },
  {
    id: "US-04", name: "西雅图塔科马机场接送",
    city: "西雅图", region: "美国 · 西雅图", country: "美国", continent: "北美", cat: "transfer",
    tags: { stars: 4, age: "business", dur: "每程", slot: "flexible" },
    price: { fixed: 420, unit: "每车", range: "¥320–620 / 车" },
    desc: "西雅图塔科马国际机场（SEA）至市区酒店接送，举牌等候，支持多人多行李配置车型。",
    included: ["举牌接机", "私人车辆", "航班跟踪"],
    excluded: ["深夜附加费", "额外等候费", "行李超件"],
    note: "美国境内接机请预留清关与取行李时间。",
    related: ["US-01", "US-05", "JP-03"], standalone: false
  },

  /* ---- 美国 · 纽约 ---- */
  {
    id: "US-05", name: "曼哈顿地标 · 自由女神 · 中央公园一日游",
    city: "纽约", region: "美国 · 纽约", country: "美国", continent: "北美", cat: "attraction",
    tags: { stars: 5, age: "all", dur: "全天", slot: "allday" },
    price: { fixed: 820, unit: "每人", range: "¥620–1,480 / 人" },
    desc: "曼哈顿下城地标、自由女神渡轮与中央公园串联一日，中文讲解城市历史与街区，含基础交通衔接。",
    included: ["中文导游", "自由女神渡轮票", "市区交通协助"],
    excluded: ["登岛皇冠 / 底座门票", "午餐", "博物馆自费"],
    note: "渡轮班次受天气影响；曼哈顿步行距离较长。",
    guide: {"location":"纽约曼哈顿，下城自由女神渡轮码头、中城地标与中央公园纵向串联。","audience":"全年龄城市观光；地铁覆盖各点，步行换乘较多。","arrival":"地铁至 Battery Park 乘自由女神渡轮；中央公园与中城地标乘地铁 / 步行衔接，可包车走城区路线。"},
    related: ["US-06", "US-01", "FR-01"], standalone: false
  },
  {
    id: "US-06", name: "纽约大学 / 哥伦比亚大学校区参观",
    city: "纽约", region: "美国 · 纽约", country: "美国", continent: "北美", cat: "univ",
    tags: { stars: 4, age: "young", dur: "半日", slot: "flexible" },
    img: "assets/images/na/us06.jpg",
    price: { nego: true },
    desc: "纽约大学主校区位于曼哈顿格林威治村一带，哥伦比亚大学则坐落于上城晨边高地，两校均为纽约最具代表性的私立名校，与城市街区深度融合。参访沿开放校区步行，介绍校园历史、专业分布、学术氛围与周边生活配套，结合城市街区与文教环境讲解，适合学生与家长了解留学环境、规划升学方向。如需招生官方面谈、进入院系参观或安排交流，须按校方访客政策另行预约；校园部分区域受安保管理，开放范围以现场为准。",
    included: ["校园开放区域参观", "中文讲解", "交通衔接"],
    excluded: ["招生官方面谈", "院系参观", "餐饮"],
    note: "校园部分区域受安保管理，开放范围以现场为准。",
    itinerary: [
      { phase: "需求确认", text: "确认意向院校、来访身份与升学了解诉求，核对校区开放范围。" },
      { phase: "交通衔接", text: "用车抵达曼哈顿格林威治村或晨边高地校区，向导陪同。" },
      { phase: "校区参观", text: "步行参观开放区域，讲解校史、专业分布与周边城市文教环境。" },
      { phase: "行程结束", text: "送抵指定地点；招生面谈与院系参观以校方预约为准。" },
    ],
    related: ["US-03", "JP-06", "US-05"], standalone: false
  },

  /* ---- 墨西哥 ---- */
  {
    id: "MX-01", name: "墨西哥城历史中心 · 人类学博物馆半日",
    city: "墨西哥城", region: "墨西哥 · 墨西哥城", country: "墨西哥", continent: "北美", cat: "attraction",
    tags: { stars: 4, age: "young", dur: "下午", slot: "afternoon" },
    price: { fixed: 480, unit: "每人", range: "¥360–760 / 人" },
    desc: "宪法广场、大都会大教堂与国家人类学博物馆半日导览，中文讲解阿兹特克与殖民历史，含老城街区步行。",
    included: ["中文向导", "博物馆门票", "市内交通衔接"],
    excluded: ["午餐", "老城小吃自费", "纪念品"],
    note: "高原城市注意适应海拔；老城晚间部分区域建议随团行动。",
    guide: {"location":"墨西哥城中心索卡洛广场一带，历史中心与人类学博物馆（查普尔特佩克公园）分处城区两侧。","audience":"青年与文化历史游客；海拔较高，部分人初到有高原反应。","arrival":"历史中心步行可达；人类学博物馆乘公交 / 打车至查普尔特佩克公园，两区间建议车辆衔接。"},
    related: ["MX-02", "PA-01", "JO-02"], standalone: false
  },
  {
    id: "MX-02", name: "坎昆海滩与玛雅遗址奇琴伊察一日游",
    city: "坎昆", region: "墨西哥 · 墨西哥城", country: "墨西哥", continent: "北美", cat: "attraction",
    tags: { stars: 5, age: "couple", dur: "全天", slot: "allday" },
    price: { fixed: 680, unit: "每人", range: "¥520–1,180 / 人" },
    desc: "尤卡坦半岛玛雅遗址奇琴伊察一日往返，含圣井与库库尔坎金字塔讲解，回程可衔接海滩度假区域。",
    included: ["往返用车", "中文向导", "遗址门票"],
    excluded: ["午餐", "天然溶洞游泳", "导游小费"],
    note: "遗址露天炎热，注意防晒补水；车程较长。",
    guide: {"location":"坎昆海滩在加勒比海岸；奇琴伊察玛雅遗址位于尤卡坦半岛内陆，距坎昆约 2.5 小时车程。","audience":"情侣与度假游客；遗址一日游车程较长，注意防晒补水。","arrival":"海滩在酒店区步行 / 公交可达；奇琴伊察由跟团车 / 包车从坎昆往返，中途经 Valladolid。"},
    related: ["MX-01", "BR-01", "PA-01"], standalone: false
  },

  /* ---- 巴拿马 ---- */
  {
    id: "PA-01", name: "巴拿马运河船闸 · 老城城区半日游",
    city: "巴拿马城", region: "巴拿马 · 巴拿马城", country: "巴拿马", continent: "北美", cat: "attraction",
    tags: { stars: 4, age: "business", dur: "下午", slot: "afternoon" },
    price: { fixed: 460, unit: "每人", range: "¥360–720 / 人" },
    desc: "参观运河船闸观景台看巨轮过闸，午后走访老城彩色街区与海滨大道，中文讲解运河史与城市定位。",
    included: ["中文向导", "船闸观景台门票", "市内用车"],
    excluded: ["午餐", "老城购物", "咖啡消费"],
    note: "船闸观景受过闸班次影响，可按当日船期调整顺序。",
    guide: {"location":"巴拿马城运河船闸（米拉弗洛雷斯）在城区西南侧，老城 Casco Viejo 在半岛海岸。","audience":"商务与城市观光游客；船闸观景受通航时间影响。","arrival":"从巴拿马城酒店乘车前往米拉弗洛雷斯船闸，再转至老城片区，打车 / 包车衔接。"},
    related: ["PA-02", "MX-01", "JO-02"], standalone: false
  },
  {
    id: "PA-02", name: "巴拿马城机场接送",
    city: "巴拿马城", region: "巴拿马 · 巴拿马城", country: "巴拿马", continent: "北美", cat: "transfer",
    tags: { stars: 4, age: "all", dur: "每程", slot: "flexible" },
    price: { fixed: 320, unit: "每车", range: "¥260–480 / 车" },
    desc: "托库门国际机场（PTY）至市区酒店点对点接送，按航班到达时间等候，车型适配团队人数。",
    included: ["举牌接机", "私人车辆", "航班跟踪"],
    excluded: ["额外等候费", "行李超件", "深夜附加"],
    note: "巴拿马为中转枢纽，转机衔接请预留通关时间。",
    related: ["PA-01", "AE-03", "JO-02"], standalone: false
  },

  /* ==================== 南美 ==================== */

  /* ---- 秘鲁 ---- */
  {
    id: "PE-01", name: "马丘比丘经典一日（含山景火车）",
    city: "库斯科", region: "秘鲁 · 库斯科", country: "秘鲁", continent: "南美", cat: "attraction",
    tags: { stars: 5, age: "senior", dur: "全天", slot: "allday" },
    img: "assets/images/pe/pe01.jpg",
    price: { fixed: 1680, unit: "每人", range: "¥1,280–2,680 / 人" },
    desc: "库斯科晨起乘车前往圣谷热水镇，乘山景火车沿乌鲁班巴河谷进入马丘比丘峡谷；抵达后由中文向导沿指定步道登遗址，讲解印加石砌工艺、太阳观测台与梯田格局，按长者节奏安排登山口与停留时长，午后乘火车返程。",
    included: ["往返火车席位", "遗址门票", "中文向导", "接驳车"],
    excluded: ["山区步道附加票", "午餐", "旅行保险"],
    note: "高海拔地区请先在库斯科适应；火车票源紧张，需提前预订。",
    itinerary: [
      { phase: "库斯科出发", text: "清晨酒店接车，翻越安第斯山口前往圣谷热水镇，途中逐步适应海拔。" },
      { phase: "山景火车入谷", text: "乘观景火车沿乌鲁班巴河谷穿行，观峡谷云雾与沿岸山景。" },
      { phase: "遗址导览", text: "接驳车登山，中文向导按步道讲解印加梯田、石墙工艺与主要遗址，控制停留节奏。" },
      { phase: "返程安排", text: "午后按班次下山返热水镇，乘车返回库斯科，返程用车与晚餐可另行咨询。" },
    ],
    guide: {"location":"秘鲁库斯科以北乌鲁班巴河谷，马丘比丘遗址位于山脊，需乘山景火车进入热水镇再换巴士上山。","audience":"长者与经典观光客；高原+徒步+火车接驳，行程紧凑，需评估体力与高反。","arrival":"库斯科乘车至 Ollantaytambo 火车站，乘观景火车至热水镇（Aguas Calientes），再换景区巴士盘山抵达遗址入口。"},
    related: ["PE-02", "AR-01", "TR-03"], standalone: false
  },
  {
    id: "PE-02", name: "库斯科老城 · 彩虹山半日徒步",
    city: "库斯科", region: "秘鲁 · 库斯科", country: "秘鲁", continent: "南美", cat: "attraction",
    tags: { stars: 4, age: "young", dur: "上午", slot: "morning" },
    img: "assets/images/pe/pe02.jpg",
    price: { fixed: 580, unit: "每人", range: "¥420–980 / 人" },
    desc: "上午二选一安排：上彩虹山（Vinicunca）沿红色山谷步道徒步登顶，俯瞰七彩矿脉山体；或留在库斯科老城步行武器广场、太阳神庙与印加石墙街区。中文向导讲解高原印加文明、海拔适应与徒步注意事项，按青年体力调整节奏。",
    included: ["用车往返", "中文向导", "列明门票"],
    excluded: ["登山杖租赁", "午餐", "氧气瓶"],
    note: "彩虹山海拔约 5200 米，徒步强度较高；请勿剧烈活动。",
    itinerary: [
      { phase: "市区出发", text: "清晨库斯科酒店接车，沿高原公路前往徒步起点或老城方向。" },
      { phase: "徒步 / 老城", text: "彩虹山步道缓步上行至观景台，或老城步行串联广场、神庙与石墙遗迹。" },
      { phase: "向导讲解", text: "介绍安第斯矿脉地貌、印加历法与殖民时期建筑，并给出高原适应建议。" },
      { phase: "返程", text: "午前下山返库斯科，可衔接后续午餐或市区自由活动。" },
    ],
    guide: {"location":"库斯科老城在海拔约 3400 米高原；彩虹山（Vinicunca）在城区东南方向约 2–3 小时车程的高山。","audience":"青年与徒步爱好者；高海拔徒步强度大，长者与新手需量力。","arrival":"老城步行即可；彩虹山清晨由库斯科乘车出发，徒步上下约 3–4 小时，午后返程。"},
    related: ["PE-01", "GE-02", "IS-01"], standalone: false
  },

  /* ---- 阿根廷 ---- */
  {
    id: "AR-01", name: "博卡区 · 圣特尔莫 · 探戈之夜",
    city: "布宜诺斯艾利斯", region: "阿根廷 · 布宜诺斯艾利斯", country: "阿根廷", continent: "南美", cat: "attraction",
    tags: { stars: 5, age: "couple", dur: "傍晚", slot: "evening" },
    price: { fixed: 620, unit: "每人", range: "¥460–1,180 / 人" },
    desc: "下午走访博卡区彩色街区与圣特尔莫古董市集，晚间安排探戈表演餐厅晚餐体验，感受阿根廷夜生活。",
    included: ["市区用车", "探戈表演位", "表演套餐晚餐"],
    excluded: ["酒水", "小费", "市集购物"],
    note: "博卡区部分街区晚间不建议独行，全程随向导行动。",
    guide: {"location":"布宜诺斯艾利斯南部城区，博卡区（La Boca）与圣特尔莫（San Telmo）相邻，探戈演出多在南部老城区。","audience":"情侣与文化夜游客；部分街区夜间人流复杂，建议结伴或专车往返。","arrival":"城区打车 / 包车往返各片区，探戈演出结束后安排专车接送回酒店。"},
    related: ["AR-02", "BR-01", "AE-02"], standalone: false
  },
  {
    id: "AR-02", name: "布宜诺斯艾利斯市区包车半日",
    city: "布宜诺斯艾利斯", region: "阿根廷 · 布宜诺斯艾利斯", country: "阿根廷", continent: "南美", cat: "car",
    tags: { stars: 4, age: "business", dur: "半日", slot: "afternoon" },
    price: { fixed: 780, unit: "每车", range: "¥600–1,180 / 车" },
    desc: "下午半日包车按路线停靠港口区、住宅区与地标，适配商务拜访与自由观光，司机协助沟通。",
    included: ["包车半日", "司机服务", "市内里程"],
    excluded: ["超时费", "停车费", "门票消费"],
    note: "城市跨区距离较大，半日路线请提前与向导确认。",
    related: ["AR-01", "IS-04", "JP-04"], standalone: false
  },

  /* ---- 巴西 ---- */
  {
    id: "BR-01", name: "基督像 · 糖面包山双地标一日游",
    city: "里约热内卢", region: "巴西 · 里约热内卢", country: "巴西", continent: "南美", cat: "attraction",
    tags: { stars: 5, age: "family", dur: "半日", slot: "morning" },
    img: "assets/images/sa/br01.jpg",
    price: { fixed: 720, unit: "每人", range: "¥560–1,280 / 人" },
    desc: "登科尔科瓦多山俯瞰里约全景的基督像，再乘两段缆车登上糖面包山眺望瓜纳巴拉湾，途中经 Dona Marta 观景台取经典城市机位；持证双语导游安排上下山时段，空调用车往返酒店接送。",
    included: ["基督像门票", "糖面包山往返缆车门票", "双语持证导游", "空调往返用车"],
    excluded: ["午餐", "饮料与甜点", "小费", "海滩自费项目"],
    note: "山体天气多变，基督像视野以当日云量为准；雨天照常出行；前一日 18:00 前可改期或全额退款，当日不退。参观顺序由导游当日按交通与天气安排。",
    itinerary: [
      { phase: "酒店接车", text: "上午从市区酒店接车，空调用车前往科尔科瓦多山。" },
      { phase: "基督像", text: "登科尔科瓦多山参观基督像（约 45 分钟），俯瞰里约与瓜纳巴拉湾全景。" },
      { phase: "Dona Marta 观景台", text: "途经 Dona Marta 观景台停留（约 10 分钟），取基督像与糖面包山同框经典机位。" },
      { phase: "糖面包山", text: "乘两段缆车登上糖面包山（约 1 小时 30 分），眺望海湾、海滩与城市天际线。" },
      { phase: "返回市区", text: "行程结束，用车送回市区酒店或指定地点。" },
    ],
    reviews: [
      { name: "何女士", place: "上海", stars: 5, date: "2026-10-17", text: "基督像和面包山一次看完，缆车排队有导游领着，观景时间留得够，全景非常震撼。" },
      { name: "罗先生", place: "北京", stars: 5, date: "2026-10-05", text: "双地标经典组合，Dona Marta 机位拍到了两山同框，司机接送准时，行程轻松。" },
      { name: "梁女士", place: "广州", stars: 5, date: "2026-09-26", text: "带孩子登的山，路况平缓，导游讲解有趣，山上风大建议带件薄外套。" },
      { name: "谢先生", place: "成都", stars: 4, date: "2026-09-18", text: "视野以当天云量为准，我们去时天很晴；整体安排合理，午餐需自理。" }
    ],
    guide: {"location":"里约热内卢，基督像在科科瓦多山（蒂茹卡雨林内），面包山在瓜纳巴拉湾口，两地分处城区两侧。","audience":"亲子与经典观光；登山缆车 / 火车接驳，部分路段需步行。","arrival":"基督像乘观景火车（Cosme Velho 站）或专属登山车；面包山乘缆车（Urca 站）；两景点间由包车衔接。"},
    related: ["BR-02", "BR-26", "BR-28"], standalone: false
  },
  {
    id: "BR-02", name: "里约市区机场接送",
    city: "里约热内卢", region: "巴西 · 里约热内卢", country: "巴西", continent: "南美", cat: "transfer",
    tags: { stars: 4, age: "all", dur: "每程", slot: "flexible" },
    price: { fixed: 360, unit: "每车", range: "¥280–540 / 车" },
    desc: "加利昂（GIG）或桑托斯杜蒙（SDU）机场至市区酒店接送，按航班时间安排，车型按行李配置。",
    included: ["举牌接机", "私人车辆", "航班跟踪"],
    excluded: ["深夜附加费", "额外等候", "行李超件"],
    note: "里约市区道路高峰拥堵，跨区接送预留时间。",
    related: ["BR-01", "AR-02", "IS-03"], standalone: false
  },
  {
    id: "BR-26", name: "里约完整城市观光一日游（基督像 · 面包山 · 市区地标 · 烧烤午餐）",
    city: "里约热内卢", region: "巴西 · 里约热内卢", country: "巴西", continent: "南美", cat: "attraction",
    tags: { stars: 5, age: "family", dur: "全天", slot: "allday" },
    img: "assets/images/sa/br26.jpg",
    price: { fixed: 1080, unit: "每人", range: "¥880–1,580 / 人" },
    desc: "里约经典全日串联：基督像、糖面包山双地标入内参观，Dona Marta 观景台、两兄弟岩石公园、塞勒隆阶梯、圣塞巴斯蒂昂大教堂、马拉卡纳球场外观与桑巴大道一路串起，中途安排烧烤自助午餐；持证双语导游兼摄影师全程陪同，随团拍摄照片与视频赠送，空调用车往返酒店。",
    included: ["基督像门票", "糖面包山往返缆车门票", "烧烤自助午餐（不含饮料甜点）", "持证双语导游兼摄影师（随团拍照赠片）", "空调往返用车"],
    excluded: ["饮料与甜点", "小费", "个人购物与纪念品"],
    note: "全程约 9.5 小时（约 07:30 出发、17:00 返回）；参观顺序由导游当日按交通与天气安排；山体天气多变，视野以当日云量为准。老人、21 岁以下青少年、学生及儿童凭证享优惠，0–2 岁抱坐免费。",
    itinerary: [
      { phase: "酒店接车", text: "上午从市区酒店接车，空调用车出发。" },
      { phase: "基督像", text: "登科尔科瓦多山参观基督像（约 45 分钟），俯瞰里约全景。" },
      { phase: "Dona Marta 观景台", text: "Dona Marta 观景台停留（约 15 分钟），拍摄城市经典机位。" },
      { phase: "两兄弟岩石公园", text: "两兄弟岩石公园观景台停留（约 15 分钟），俯瞰伊帕内玛、莱布隆海滩与海湾。" },
      { phase: "糖面包山", text: "乘缆车登糖面包山（约 1 小时 30 分），眺望瓜纳巴拉湾。" },
      { phase: "烧烤自助午餐", text: "市区餐厅烧烤自助午餐（约 1 小时，饮料与甜点另计）。" },
      { phase: "市区地标", text: "马拉卡纳球场外观、圣塞巴斯蒂昂大教堂、塞勒隆阶梯依次停留（各约 15 分钟），桑巴大道途经外观。" },
      { phase: "海滩全景", text: "车行途经科帕卡巴纳、伊帕内玛等海滩观景，沿途不停留。" },
      { phase: "返回市区", text: "行程结束，用车送回市区酒店。" },
    ],
    reviews: [
      { name: "林女士", place: "上海", stars: 5, date: "2026-10-18", text: "一天把里约精华都走到了，基督像和面包山都进了内场，导游讲解很耐心，中午烧烤也吃得满意，照片拍得很出片。" },
      { name: "陈先生", place: "北京", stars: 5, date: "2026-10-06", text: "路线安排合理，上山时间避开了人流，两兄弟公园的海滩视角是意外惊喜，空调车也很舒服。" },
      { name: "王女士", place: "成都", stars: 5, date: "2026-09-27", text: "带父母一起去的，节奏不赶，导游会主动帮忙拍照，老人小孩都照顾到了，值得推荐。" },
      { name: "张先生", place: "广州", stars: 4, date: "2026-09-19", text: "城市地标串得很全，下午有点晒，建议做好防晒；整体行程顺畅，接送准时。" },
      { name: "刘女士", place: "杭州", stars: 5, date: "2026-09-11", text: "第一次来里约选这条全日线很省心，不用自己查路线买票，跟团走就行，风景和美食都安排到了。" }
    ],
    guide: {"location":"里约热内卢城区及周边地标，串联基督像、面包山、市区街区与餐厅。","audience":"亲子与首次到访游客；一日点位多，车程衔接为主。","arrival":"市区酒店集合，包车 / 跟团车逐点停靠，午餐安排在城区餐厅。"},
    related: ["BR-01", "BR-27", "BR-28"], standalone: false
  },
  {
    id: "BR-27", name: "安格拉多斯雷斯群岛帆船一日游（365 岛 · 三站海泳 · 海滩午餐）",
    city: "里约热内卢", region: "巴西 · 里约热内卢", country: "巴西", continent: "南美", cat: "attraction",
    tags: { stars: 5, age: "family", dur: "全天", slot: "allday" },
    img: "assets/images/sa/br27.jpg",
    price: { fixed: 980, unit: "每人", range: "¥780–1,480 / 人" },
    desc: "长途赴里约以西约 170 公里的安格拉多斯雷斯，穿越由 365 座岛屿组成的翡翠海湾；乘帆船巡游约 5 小时，三站下海游泳（含蓝湖 Lagoa Azul），午后在 Japariz 或 Ilha das Flechas 海滩享家常自助午餐，傍晚返回里约。",
    included: ["空调长途用车往返", "约 5 小时帆船巡游", "三站海泳停靠（含蓝湖）", "海滩家常自助午餐", "持证双语导游"],
    excluded: ["饮料与甜点", "船上酒吧消费", "浮潜装备租赁", "小费", "禁止自带冷藏箱与酒精饮料"],
    note: "全程约 15 小时（约 06:50 出发、22:30 返回），单程车程约 3 小时；建议备轻便衣物、泳衣、凉鞋、防晒与补水。停靠点与顺序视海况安排；0–4 岁抱坐免费，5–10 岁儿童半价。",
    itinerary: [
      { phase: "酒店接车", text: "清晨从市区酒店接车，长途前往安格拉多斯雷斯（约 3 小时车程）。" },
      { phase: "帆船巡游", text: "登帆船巡游翡翠海湾群岛（约 5 小时），穿行绿意岛屿与澄澈海面。" },
      { phase: "三站海泳", text: "三次下海游泳停靠，含蓝湖（Lagoa Azul）清澈水域，浮潜装备可现场租赁。" },
      { phase: "海滩午餐", text: "在 Japariz 海滩或 Ilha das Flechas 享家常自助午餐（饮料甜点另计）。" },
      { phase: "返回里约", text: "午后收船启程，长途返回里约市区酒店（约 22:30 抵达）。" },
    ],
    reviews: [
      { name: "周先生", place: "深圳", stars: 5, date: "2026-10-15", text: "海水比照片还清，三个停靠点都下水了，蓝湖特别漂亮，船上海鲜午餐家常可口。" },
      { name: "吴女士", place: "武汉", stars: 5, date: "2026-10-02", text: "群岛海湾碧绿一层叠一层，帆船很稳，不太会晕船；长途车程略久，但值得。" },
      { name: "郑先生", place: "南京", stars: 5, date: "2026-09-24", text: "浮潜装备现场租就行，鱼群很多，导游会提醒安全注意事项，亲子出海放心。" },
      { name: "黄女士", place: "重庆", stars: 4, date: "2026-09-15", text: "出海当天天气很好，岛上风大注意外套；整体性价比可以，午餐不含饮料记得自备。" },
      { name: "徐先生", place: "厦门", stars: 5, date: "2026-09-08", text: "从里约开过去三个多小时，到了海湾立刻值回票价，适合喜欢海岛和游泳的朋友。" }
    ],
    guide: {"location":"里约以西约 2 小时车程的安格拉多斯雷斯海湾，三百余岛屿之间乘船巡游。","audience":"亲子与海岛休闲游客；海上日晒强，需备防晒。","arrival":"里约市区乘车至安格拉港口登帆船，三站海泳停靠，傍晚返港后送回市区。"},
    related: ["BR-26", "BR-01", "PE-02"], standalone: false
  },
  {
    id: "BR-28", name: "基督像 · 里约城市半日游（市区地标串联）",
    city: "里约热内卢", region: "巴西 · 里约热内卢", country: "巴西", continent: "南美", cat: "attraction",
    tags: { stars: 4, age: "family", dur: "半日", slot: "morning" },
    img: "assets/images/sa/br28.jpg",
    price: { fixed: 560, unit: "每人", range: "¥460–880 / 人" },
    desc: "半日轻量城市线路：登科尔科瓦多山参观基督像，串联 Dona Marta 观景台、塞勒隆阶梯、圣塞巴斯蒂昂大教堂与马拉卡纳球场外观；不含糖面包山与午餐，适合行程紧凑或第二次到访里约的客人。",
    included: ["基督像门票", "双语持证导游", "空调往返用车"],
    excluded: ["糖面包山缆车门票", "午餐", "饮料与甜点", "小费"],
    note: "全程约 6 小时（约 07:30 出发、13:30 返回）；参观顺序由导游当日安排；桑巴大道平日仅途经外观；山体天气多变，视野以当日云量为准。",
    itinerary: [
      { phase: "酒店接车", text: "上午从市区酒店接车，空调用车前往科尔科瓦多山。" },
      { phase: "基督像", text: "登科尔科瓦多山参观基督像（约 45 分钟），俯瞰里约全景。" },
      { phase: "Dona Marta 观景台", text: "Dona Marta 观景台停留（约 15 分钟），拍摄城市观景机位。" },
      { phase: "塞勒隆阶梯", text: "参观塞勒隆彩色瓷砖阶梯（约 15 分钟）。" },
      { phase: "大教堂与球场外观", text: "圣塞巴斯蒂昂大教堂（约 15 分钟）、马拉卡纳球场外观（约 15 分钟），桑巴大道途经。" },
      { phase: "返回市区", text: "行程结束，用车送回市区酒店。" },
    ],
    reviews: [
      { name: "赵女士", place: "长沙", stars: 5, date: "2026-10-16", text: "半日时间刚好，基督像和市区地标走到了，不含面包山留给第二天单独安排，行程不紧张。" },
      { name: "孙先生", place: "西安", stars: 5, date: "2026-09-29", text: "导游熟悉路线，上车点集中，早上出发光线好，塞勒隆阶梯拍照很出片。" },
      { name: "马女士", place: "昆明", stars: 4, date: "2026-09-21", text: "轻量半日线，老人也能跟上；中午前就能回酒店休息，适合行程紧凑的人。" },
      { name: "朱先生", place: "合肥", stars: 5, date: "2026-09-13", text: "第二次来里约补打卡市区点位，这条半日线把之前漏掉的观景台和教堂都走到了。" }
    ],
    guide: {"location":"里约市区地标与科科瓦多山基督像，半日串联城区重点点位。","audience":"亲子与时间有限的游客；半日节奏较紧凑。","arrival":"市区酒店出发，包车走城区路线，经 Cosme Velho 上基督像，午后送返。"},
    related: ["BR-01", "BR-26", "AR-01"], standalone: false
  },
  {
    id: "BR-29", name: "阿拉亚尔-杜卡布清水白沙一日游（巴西加勒比 · 海湾浮潜）",
    city: "里约热内卢", region: "巴西 · 里约热内卢", country: "巴西", continent: "南美", cat: "attraction",
    tags: { stars: 5, age: "family", dur: "全天", slot: "allday" },
    img: "assets/images/sa/br29.jpg",
    price: { fixed: 880, unit: "每人", range: "¥680–1,380 / 人" },
    desc: "长途赴里约以东的 Arraial do Cabo，这里白沙绵细、海水澄澈分层，有“巴西加勒比”之称；沿木栈道下行直达海湾，可下海游泳、浮潜看鱼，沿岸岩滩与绿丘环绕，是里约周边经典清水海滩线路。",
    included: ["空调长途用车往返", "持证双语导游", "海湾海滩游览与游泳停靠", "浮潜场地引导"],
    excluded: ["午餐与饮料", "浮潜装备租赁", "小费", "个人购物"],
    note: "长途一日，车程约 2.5–3 小时；建议备泳衣、凉鞋、防晒、遮阳帽与补水。海况与停靠点视当日天气安排；儿童与老人凭证享优惠。",
    itinerary: [
      { phase: "酒店接车", text: "清晨从市区酒店接车，长途前往 Arraial do Cabo。" },
      { phase: "海湾抵达", text: "抵达白沙海湾，沿木栈道下行，熟悉海滩与安全区域。" },
      { phase: "海泳浮潜", text: "海湾下水游泳、浮潜看鱼群，装备可现场租赁。" },
      { phase: "沿岸游览", text: "沿岩滩与绿丘步道观景拍照，镇上自由用午餐（自理）。" },
      { phase: "返回里约", text: "午后启程返回里约市区酒店。" },
    ],
    reviews: [
      { name: "高女士", place: "上海", stars: 5, date: "2026-10-14", text: "白沙配碧海，水清澈见底，被称为巴西加勒比名不虚传，木栈道走下去就是海滩。" },
      { name: "唐先生", place: "深圳", stars: 5, date: "2026-10-01", text: "海湾风浪平缓，适合浮潜和游泳，沙滩细腻；从里约过去路程较远，建议早出发。" },
      { name: "冯女士", place: "杭州", stars: 5, date: "2026-09-23", text: "海水颜色分层很好看，拍照不用滤镜，导游熟悉海滩点位，安排的休息时间充足。" },
      { name: "曹先生", place: "武汉", stars: 4, date: "2026-09-14", text: "周末人稍多，下海注意防晒和补水；整体清水白沙很治愈，值得跑这一趟。" }
    ],
    guide: {"location":"里约北部海湾 Arraial do Cabo，白沙海滩与海湾浮潜区，距里约市区约 2 小时车程。","audience":"亲子与海岛度假游客；海域风浪与水深需按站点评估。","arrival":"里约市区乘车前往阿拉亚尔港口，乘船出海浮潜停靠各海湾，傍晚返程。"},
    related: ["BR-30", "BR-27", "BR-26"], standalone: false
  },
  {
    id: "BR-30", name: "布基亚斯半岛海湾一日游（碧绿浅湾 · 石板小镇）",
    city: "里约热内卢", region: "巴西 · 里约热内卢", country: "巴西", continent: "南美", cat: "attraction",
    tags: { stars: 5, age: "couple", dur: "全天", slot: "allday" },
    img: "assets/images/sa/br30.jpg",
    price: { fixed: 860, unit: "每人", range: "¥660–1,360 / 人" },
    desc: "赴里约以东的 Búzios 半岛，一串月牙形碧绿浅湾环抱小镇；小船停靠湾内，岩滩水清见底，Rua das Pedras 石板街两旁餐厅店铺错落，适合慢逛、下海与海滨用餐，是里约周边人气度假海湾。",
    included: ["空调长途用车往返", "持证双语导游", "海湾与小镇游览", "浅滩下海引导"],
    excluded: ["午餐与饮料", "水上项目消费", "小费", "个人购物"],
    note: "长途一日，车程约 2.5–3 小时；建议备泳衣、凉鞋、防晒与补水。小镇店铺较多，购物按需选择；海况与停靠点视当日天气安排。",
    itinerary: [
      { phase: "酒店接车", text: "清晨从市区酒店接车，长途前往 Búzios 半岛。" },
      { phase: "海湾抵达", text: "抵达碧绿浅湾，沿岩滩与海岸步道观景拍照。" },
      { phase: "浅滩下海", text: "浅滩下水走走、游泳，湾内小船随波停靠。" },
      { phase: "石板小镇", text: "逛 Rua das Pedras 石板街，餐厅店铺自由安排午餐（自理）。" },
      { phase: "返回里约", text: "午后启程返回里约市区酒店。" },
    ],
    reviews: [
      { name: "彭女士", place: "北京", stars: 5, date: "2026-10-13", text: "小镇海湾弯弯绕绕，碧绿浅湾停着小船，石板街很有风情，适合慢悠悠逛一天。" },
      { name: "董先生", place: "广州", stars: 5, date: "2026-09-30", text: "海岸线一段一景，浅滩可以下水走走，午餐在镇上解决选择不少，导游帮忙指路。" },
      { name: "袁女士", place: "成都", stars: 5, date: "2026-09-22", text: "比市区海滩更安静，海水透亮，适合情侣或家庭度假；长途车程记得备零食水。" },
      { name: "邓先生", place: "南京", stars: 4, date: "2026-09-12", text: "小镇店铺多，购物量力而行；海湾风光是最大亮点，天气好的时候特别出片。" }
    ],
    guide: {"location":"里约以北布基亚斯（Búzios）半岛，碧绿浅湾与石板小镇沿半岛海岸分布。","audience":"情侣与休闲游客；半岛上多以步行 / 电瓶车往返各海滩。","arrival":"里约市区乘车约 2 小时抵达布基亚斯小镇，半岛内步行或乘接驳电瓶车游览。"},
    related: ["BR-29", "BR-27", "BR-26"], standalone: false
  },
  {
    id: "BR-31", name: "里约日出私人城市观光（Dona Marta 日出 · 基督像 · 塞勒隆阶梯）",
    city: "里约热内卢", region: "巴西 · 里约热内卢", country: "巴西", continent: "南美", cat: "attraction",
    tags: { stars: 5, age: "couple", dur: "半日", slot: "morning" },
    featured: true,
    price: { fixed: 980, unit: "每人", range: "¥820–1,480 / 人" },
    desc: "私人小团专属：清晨赴 Dona Marta 观景台等候日出，霞光中俯瞰里约与糖面包山；随后登科尔科瓦多山参观基督像，停留塞勒隆彩色阶梯拍照。全程仅自家团体，双语持证导游陪同，节奏从容，适合情侣、蜜月与想避开人流的客人。",
    included: ["私人团空调用车", "双语持证导游", "基督像门票", "Dona Marta 日出观景停留", "塞勒隆阶梯停留"],
    excluded: ["早餐与饮料", "小费", "个人购物与纪念品"],
    note: "约 7 小时，清晨接车；日出时间随季节调整，出发时间以当日确认。私人团可按团体人数调整车型；山体天气多变，视野以当日云量为准。",
    itinerary: [
      { phase: "酒店接车", text: "清晨从市区酒店接车，赶在日出前前往 Dona Marta 观景台。" },
      { phase: "观景台日出", text: "Dona Marta 观景台等候日出，霞光中俯瞰城市与糖面包山全景。" },
      { phase: "基督像", text: "登科尔科瓦多山参观基督像，俯瞰里约与瓜纳巴拉湾。" },
      { phase: "塞勒隆阶梯", text: "参观塞勒隆彩色瓷砖阶梯，停留拍照。" },
      { phase: "返回市区", text: "行程结束，用车送回市区酒店。" },
    ],
    reviews: [
      { name: "林女士", place: "上海", stars: 5, date: "2026-10-20", text: "私人团节奏很从容，日出时分在观景台看到霞光铺满海湾，基督像人也还不多，导游讲解细致，适合情侣出行。" },
      { name: "陈先生", place: "北京", stars: 5, date: "2026-10-08", text: "特意选了这条私人线避开团队人流，早起值得，塞勒隆阶梯拍照光线很好，用车和接送都准时。" },
      { name: "苏女士", place: "杭州", stars: 5, date: "2026-09-28", text: "蜜月行程安排的这条，导游帮忙拍了不少日出和基督像的照片，全程只带我们一组，体验很私密舒服。" },
      { name: "周先生", place: "成都", stars: 4, date: "2026-09-16", text: "清晨出发稍早，建议备件薄外套；观景台日出视野开阔，整体行程顺畅，中文沟通顺畅。" }
    ],
    guide: {"location":"里约 Dona Marta 观景台、基督像与塞勒隆阶梯，沿南部山坡与老城分布。","audience":"情侣与摄影爱好者；凌晨出发赶日出，需早起。","arrival":"凌晨酒店专车接至 Dona Marta 观景台看日出，再沿山坡衔接基督像与老城阶梯。"},
    related: ["BR-28", "BR-01", "BR-26"], standalone: false
  },
  {
    id: "BR-32", name: "里约罗西尼亚社区步行导览（最大社区 · 生活与文化）",
    city: "里约热内卢", region: "巴西 · 里约热内卢", country: "巴西", continent: "南美", cat: "attraction",
    tags: { stars: 4, age: "all", dur: "半日", slot: "afternoon" },
    featured: false,
    price: { fixed: 380, unit: "每人", range: "¥300–560 / 人" },
    desc: "在本地持证导游带领下走进里约最大的社区罗西尼亚（Rocinha），沿上坡步道了解居民日常、社区商业与山地生活，登高俯瞰城区与海湾；导游讲解社区历史与文化，行程注重安全与对居民隐私的尊重。",
    included: ["本地持证导游", "社区步行导览", "安全讲解与注意事项说明"],
    excluded: ["小费", "自费餐饮与饮品", "个人购物", "特殊拍摄许可（如需）"],
    note: "短途约 2–3 小时；步道有坡度，建议穿舒适鞋、备水；请尊重居民隐私，未经同意不拍摄住户；集合点与出发时间由导游确认。",
    itinerary: [
      { phase: "集合接车", text: "市区集合点接车，前往罗西尼亚社区入口。" },
      { phase: "社区介绍", text: "导游介绍社区历史、规模与生活概况。" },
      { phase: "上坡步道", text: "沿步道上行，了解社区商铺、学校与日常设施。" },
      { phase: "观景俯瞰", text: "高处观景台俯瞰城区、群山与海湾。" },
      { phase: "返回", text: "行程结束，送回市区集合点。" },
    ],
    reviews: [
      { name: "吴女士", place: "广州", stars: 5, date: "2026-10-11", text: "导游讲得很实在，不是走马观花，能了解到社区居民的真实生活，高处俯瞰城区角度特别，行程安全有序。" },
      { name: "郑先生", place: "南京", stars: 4, date: "2026-09-25", text: "步道有几段坡度，穿好走的鞋；导游反复提醒拍照礼仪，整体是一次了解里约另一面的体验。" },
      { name: "冯女士", place: "武汉", stars: 4, date: "2026-09-18", text: "适合对当地文化感兴趣的客人，时间不长不累，讲解涵盖历史和现状，建议提前和导游确认集合地点。" }
    ],
    guide: {"location":"里约南部罗西尼亚（Rocinha）社区，位于圣康拉多与莱伯伦之间山坡，是拉美规模较大的社区之一。","audience":"全年龄文化体验；社区步行须由本地向导带领，遵守区域安全规范。","arrival":"市区专车送至社区入口，由本地向导步行讲解，结束后专车接回。"},
    related: ["BR-26", "BR-28", "BR-31"], standalone: false
  },
  {
    id: "BR-33", name: "里约历史城区文化步行（拉帕拱廊 · 主教座堂 · 老城街巷）",
    city: "里约热内卢", region: "巴西 · 里约热内卢", country: "巴西", continent: "南美", cat: "attraction",
    tags: { stars: 4, age: "all", dur: "半日", slot: "afternoon" },
    price: { fixed: 520, unit: "每人", range: "¥420–820 / 人" },
    desc: "沿里约老城区串联历史与文化点位：拉帕白色拱廊、圣塞巴斯蒂昂主教座堂、塞勒隆彩色阶梯与老城街巷，导游讲解城市殖民史与近代变迁，步行与用车结合，适合想了解里约人文另一面的客人。",
    included: ["持证双语导游", "城市用车串联", "历史城区步行导览", "点位讲解"],
    excluded: ["午餐与饮料", "门票中未列明项目", "小费", "个人购物"],
    note: "半日约 3–4 小时；老城步道有石板路与上下坡，建议穿舒适鞋；部分街巷需尊重周边居民与商铺，拍摄前留意提示。",
    itinerary: [
      { phase: "酒店接车", text: "下午从市区酒店接车，前往老城区。" },
      { phase: "拉帕拱廊", text: "参观拉帕白色拱廊，了解老城港口与节庆历史。" },
      { phase: "主教座堂", text: "参观现代造型的圣塞巴斯蒂昂主教座堂。" },
      { phase: "老城街巷", text: "步行老城街巷与塞勒隆阶梯，导游讲解城市历史与建筑。" },
      { phase: "返回市区", text: "行程结束，用车送回市区酒店。" },
    ],
    reviews: [
      { name: "蒋女士", place: "上海", stars: 5, date: "2026-10-18", text: "不是只看地标，导游把老城区的来历讲得很清楚，拱廊和教堂很有味道，步行节奏适中。" },
      { name: "沈先生", place: "北京", stars: 4, date: "2026-09-27", text: "石板路有几段坡，穿好走的鞋；老城街巷拍照很出片，讲解涵盖殖民时期到现代的城市脉络。" },
      { name: "韩女士", place: "杭州", stars: 4, date: "2026-09-19", text: "对历史文化感兴趣的客人会喜欢，时间不长不累，用车串联不用自己找路，集合点提前和导游确认。" }
    ],
    guide: {"location":"里约市中心历史城区，拉帕拱廊、主教座堂与老城街巷集中在下城（Centro）片区。","audience":"全年龄城市文化漫游；工作日街巷商业氛围浓，注意随身物品。","arrival":"市区乘车至下城 Centro 片区，步行串联拱廊与教堂，结束后打车 / 地铁返回。"},
    related: ["BR-28", "BR-26", "BR-32"], standalone: false
  },
  {
    id: "BR-34", name: "佩特罗波利斯帝王城一日游（山区皇家山城 · 皇宫博物馆）",
    city: "里约热内卢", region: "巴西 · 里约热内卢", country: "巴西", continent: "南美", cat: "attraction",
    tags: { stars: 4, age: "all", dur: "全天", slot: "allday" },
    price: { fixed: 880, unit: "每人", range: "¥680–1,380 / 人" },
    desc: "赴里约北面山区的 Petrópolis 帝王城，这座曾为巴西皇家避暑地的山城保留着皇宫博物馆、皇家老街与欧式建筑，气候凉爽、街道幽静，与里约海滨风情形成鲜明对照。",
    included: ["空调长途用车往返", "持证双语导游", "皇宫博物馆参观引导", "山城街区游览"],
    excluded: ["午餐与饮料", "博物馆内额外讲解 / 特展", "小费", "个人购物"],
    note: "长途一日，上山车程约 1.5 小时；山区气温较市区低，建议备薄外套；博物馆开放日与闭馆时间以当日为准，周一通常闭馆需避开。",
    itinerary: [
      { phase: "酒店接车", text: "清晨从市区酒店接车，沿山路前往 Petrópolis。" },
      { phase: "皇宫博物馆", text: "参观皇宫博物馆，了解巴西皇室历史与陈列。" },
      { phase: "皇家老街", text: "漫步皇家老街与欧式广场，浏览山城建筑与店铺。" },
      { phase: "午餐休整", text: "山城餐厅自由安排午餐（自理）。" },
      { phase: "返回里约", text: "午后启程下山，返回里约市区酒店。" },
    ],
    reviews: [
      { name: "曹女士", place: "广州", stars: 5, date: "2026-10-15", text: "山里凉快清爽，皇宫博物馆藏品丰富，老街安静有欧洲小城的感觉，和海边里约完全两种氛围。" },
      { name: "谢先生", place: "成都", stars: 4, date: "2026-09-29", text: "山路车程不短，到了很值得；导游提前说了博物馆闭馆日，行程安排妥当，建议备件薄外套。" },
      { name: "唐女士", place: "南京", stars: 4, date: "2026-09-21", text: "适合想避开海滩人潮、看看历史山城的客人，街区步行轻松，午餐选择在镇上，价格比市区温和。" }
    ],
    guide: {"location":"里约山区佩特罗波利斯（Petrópolis），距里约市区约 1.5 小时车程，皇宫博物馆与山城街道在海拔较高的山谷。","audience":"全年龄历史观光；山区气温较沿海低，建议备外套。","arrival":"里约市区包车 / 跟团车沿山区公路前往佩特罗波利斯，步行游览皇宫与老城，午后返程。"},
    related: ["BR-30", "BR-29", "BR-26"], standalone: false
  },
  {
    id: "BR-35", name: "蒂茹卡雨林生态徒步（城市雨林 · 瀑布与观景台）",
    city: "里约热内卢", region: "巴西 · 里约热内卢", country: "巴西", continent: "南美", cat: "attraction",
    tags: { stars: 4, age: "young", dur: "半日", slot: "morning" },
    price: { fixed: 480, unit: "每人", range: "¥380–720 / 人" },
    desc: "走进蒂茹卡国家森林公园——世界最大的城市雨林之一，向导带队沿步道穿越山林，途经溪流瀑布与观景台，观察大西洋沿岸植被与鸟类，在城市边缘体验原生雨林生态。",
    included: ["本地向导带队", "雨林步道导览", "观景台与瀑布停留", "安全提示与装备建议"],
    excluded: ["午餐与饮料", "徒步装备租赁", "小费", "个人摄影器材"],
    note: "半日约 3–4 小时，步道有坡度与泥泞路段，需一定体力；建议穿防滑徒步鞋、长袖、备防蚊与补水；雨天部分路段湿滑，行程视天气调整。",
    itinerary: [
      { phase: "集合接车", text: "上午市区集合点接车，前往蒂茹卡雨林入口。" },
      { phase: "雨林介绍", text: "向导介绍雨林生态、动植物与安全注意事项。" },
      { phase: "步道徒步", text: "沿山林步道上行，途经溪流与瀑布停留观景。" },
      { phase: "观景台", text: "高处观景台俯瞰城区与海岸方向。" },
      { phase: "下山返回", text: "行程结束，返回市区集合点。" },
    ],
    reviews: [
      { name: "冯先生", place: "深圳", stars: 5, date: "2026-10-16", text: "没想到里约市区边上就有这么大片雨林，步道穿过树林很凉快，瀑布和观景台都到位，向导认得不少植物鸟类。" },
      { name: "袁女士", place: "武汉", stars: 4, date: "2026-09-26", text: "步道有坡度，要穿防滑鞋、防蚊液带上；雨后有些泥泞，整体强度适中，体力一般的朋友量力而行。" },
      { name: "邓先生", place: "西安", stars: 4, date: "2026-09-17", text: "城市雨林体验很独特，上午出发气温舒适，向导全程留意路况；建议自备水和零食，山里补给点不多。" }
    ],
    guide: {"location":"里约蒂茹卡国家公园，城市雨林内瀑布与观景台沿山间步道分布。","audience":"青年与自然徒步爱好者；步道湿滑、蚊虫多，需穿徒步鞋。","arrival":"市区乘车至雨林公园入口，由向导带领步道徒步至瀑布与观景台，午后返回市区。"},
    related: ["BR-36", "BR-37", "BR-26"], standalone: false
  },
  {
    id: "BR-36", name: "里约双人滑翔翼体验（Asa Delta · 海湾上空飞行）",
    city: "里约热内卢", region: "巴西 · 里约热内卢", country: "巴西", continent: "南美", cat: "attraction",
    tags: { stars: 4, age: "young", dur: "半日", slot: "morning" },
    price: { fixed: 1280, unit: "每人", range: "¥980–1,880 / 人" },
    desc: "双人悬挂滑翔翼（Asa Delta）体验：在专业教练同乘下从山坡起飞，沿海湾、海滩与城市上空滑翔，俯瞰瓜纳巴拉湾与糖面包山方向，最终在海滩平缓降落，适合想挑战高空视野的客人。",
    included: ["双人滑翔翼飞行", "专业同乘教练", "飞行装备与护具", "起飞场往返接送"],
    excluded: ["运动相机 / 照片视频租赁", "保险（如需另购）", "小费", "个人餐饮"],
    note: "半日，含到场、装备讲解与飞行；对体重、身体状况有要求，孕妇、心血管 / 颈椎问题及近期伤病者不适合；飞行高度与时长视当日风况调整，天气不达标可能改期。",
    itinerary: [
      { phase: "前往起飞场", text: "上午接送前往山坡起飞场，登记与身体状况确认。" },
      { phase: "装备讲解", text: "教练讲解装备、起飞动作与空中注意事项。" },
      { phase: "双人起飞", text: "跟随教练助跑起飞，进入滑翔状态。" },
      { phase: "海湾翱翔", text: "沿海湾与海滩上空翱翔，俯瞰城市与海岸。" },
      { phase: "海滩降落", text: "教练操控在海滩平缓降落，行程结束送回。" },
    ],
    reviews: [
      { name: "廖先生", place: "北京", stars: 5, date: "2026-10-19", text: "起飞前有点紧张，上天之后很开阔，海湾和海滩尽收眼底，教练很稳，降落也平顺，是这次里约最难忘的项目。" },
      { name: "钟女士", place: "上海", stars: 4, date: "2026-09-30", text: "对体重和身体状况有要求，报名前先对照条件；风好的时候飞行时间更长，建议自备运动相机记录。" },
      { name: "石先生", place: "重庆", stars: 4, date: "2026-09-18", text: "等候和装备讲解占了一部分时间，飞行本身很值；天气不好会改期，行程留出弹性比较稳妥。" }
    ],
    guide: {"location":"里约 Pedro Bonita 山（Asa Delta 起飞场），俯瞰海湾与海滩上空。","audience":"青年与勇气体验者；受风力与天气影响，有体重与健康限制。","arrival":"市区专车送至 Pedro Bonita 起飞坡，双人滑翔起飞，海滩落点结束后接回。"},
    related: ["BR-37", "BR-35", "BR-31"], standalone: false
  },
  {
    id: "BR-37", name: "里约双人滑翔伞体验（Parapente · 海滩上空翱翔）",
    city: "里约热内卢", region: "巴西 · 里约热内卢", country: "巴西", continent: "南美", cat: "attraction",
    tags: { stars: 4, age: "young", dur: "半日", slot: "morning" },
    price: { fixed: 1280, unit: "每人", range: "¥980–1,880 / 人" },
    desc: "双人滑翔伞（Parapente）体验：与专业教练同乘，伞翼柔和升空，在里约海岸上空盘旋滑翔，俯瞰海滩、群山与城区，降落于海滩平地；相比滑翔翼，伞翼操控更舒缓，适合初次尝试高空飞行的客人。",
    included: ["双人滑翔伞飞行", "专业同乘教练", "飞行装备与护具", "起飞场往返接送"],
    excluded: ["运动相机 / 照片视频租赁", "保险（如需另购）", "小费", "个人餐饮"],
    note: "半日，含到场、装备讲解与飞行；对体重、身体状况有要求，孕妇、心血管 / 颈椎问题及近期伤病者不适合；伞翼飞行感受较滑翔翼更平缓，实际飞行时长视当日风况，天气不达标可能改期。",
    itinerary: [
      { phase: "前往起飞场", text: "上午接送前往山坡起飞场，登记与身体状况确认。" },
      { phase: "装备讲解", text: "教练讲解伞翼装备、起飞助跑与空中配合动作。" },
      { phase: "双人升空", text: "跟随教练助跑升空，伞翼展开进入滑翔。" },
      { phase: "海岸翱翔", text: "在海滩与城区上空盘旋，俯瞰海岸与群山。" },
      { phase: "海滩降落", text: "教练操控伞翼在海滩平缓降落，行程结束送回。" },
    ],
    reviews: [
      { name: "潘女士", place: "广州", stars: 5, date: "2026-10-17", text: "伞翼比想象中稳，升空后不晕，俯瞰海滩和城区角度特别，教练一路安抚，初次飞也能放心体验。" },
      { name: "魏先生", place: "杭州", stars: 4, date: "2026-09-28", text: "报名前先确认体重和身体条件；风况决定飞行时间，建议早上去，气流相对稳定，照片视频可另租运动相机。" },
      { name: "蒋先生", place: "长沙", stars: 4, date: "2026-09-15", text: "等候讲解时间不短，飞行体验轻松愉快；天气不佳会改期，别把它排在离开里约的最后半天。" }
    ],
    guide: {"location":"里约海滩上空滑翔伞航线，起飞场在南部山坡，落于海边沙滩。","audience":"青年与极限体验者；受风向天气制约，需现场评估。","arrival":"市区专车送至起飞坡，双人滑翔伞飞行，海滩落地后车辆接回。"},
    related: ["BR-36", "BR-35", "BR-31"], standalone: false
  },

  /* ---- 巴西 · 马瑙斯（亚马逊雨林） ---- */
  {
    id: "BR-03", name: "马瑙斯机场（MAO）私人接送",
    city: "马瑙斯", region: "巴西 · 马瑙斯", country: "巴西", continent: "南美", cat: "transfer",
    tags: { stars: 4, age: "all", dur: "每程", slot: "flexible" },
    img: "assets/images/manaus/br03.jpg",
    price: { fixed: 500, unit: "每车", range: "" },
    desc: "爱德华多·戈麦斯国际机场（MAO）至马瑙斯市区酒店点对点举牌接送，轿车（3 人）、8 座 Van、VIP 商务车可选，跟踪航班延误。",
    included: ["到达大厅举牌接机", "私人车辆", "航班跟踪", "基础等候时长"],
    excluded: ["深夜附加费", "行李超件附加", "超时等候费"],
    note: "请提供航班号、人数与行李件数；往返接送可享约 10% 优惠。",
    itinerary: [
      { phase: "航班跟踪", text: "提前查询航班动态，按实际落地时间安排接机，延误顺延等候。" },
      { phase: "到达大厅举牌", text: "司机在 MAO 到达大厅举牌等候，核对人数与行李件数。" },
      { phase: "点对点送抵", text: "私人车辆直达市区酒店，协助搬运行李。" },
      { phase: "后续用车", text: "往返接送、半日或全天包车可在询价时一并安排。" },
    ],
    related: ["BR-04", "BR-15", "NZ-02"], standalone: false
  },
  {
    id: "BR-04", name: "马瑙斯市区历史导览（亚马逊剧院 · 市集 · 博物馆）半日",
    city: "马瑙斯", region: "巴西 · 马瑙斯", country: "巴西", continent: "南美", cat: "attraction",
    tags: { stars: 4, age: "senior", dur: "半日", slot: "morning" },
    img: "assets/images/manaus/br04.jpg",
    price: { fixed: 880, unit: "每人", range: "" },
    desc: "亚马逊剧院、圣塞巴斯蒂昂广场、MUMA 博物馆、Adolpho Lisboa 手工市集与省长官邸外观串联，本地向导讲解橡胶繁荣时代的城市历史。",
    included: ["本地向导", "市区用车", "列明景点外观 / 入内项"],
    excluded: ["午餐", "博物馆付费特展", "小费"],
    note: "剧院周一闭馆、博物馆周末闭馆，行程顺序按开放日调整。",
    itinerary: [
      { phase: "酒店接车", text: "上午市区用车出发，前往亚马逊剧院片区。" },
      { phase: "剧院与广场", text: "参观亚马逊剧院外观/入内，圣塞巴斯蒂昂广场讲解橡胶繁荣时代城市历史。" },
      { phase: "博物馆与市集", text: "MUMA 博物馆、Adolpho Lisboa 手工市集、省长官邸外观串联。" },
      { phase: "送回市区", text: "行程结束返回市区酒店或指定地点。" },
    ],
    guide: {"location":"马瑙斯市中心，亚马逊剧院、传统市集与博物馆沿内格罗河岸边城区分布。","audience":"长者与城市文化游客；半日步行节奏较缓。","arrival":"酒店步行 / 短途打车至市中心片区，步行串联剧院与市集，半日结束返回。"},
    related: ["BR-03", "BR-05", "AR-01"], standalone: false
  },
  {
    id: "BR-05", name: "两河交汇 · 原住民村 · 粉海豚一日游船",
    city: "马瑙斯", region: "巴西 · 马瑙斯", country: "巴西", continent: "南美", cat: "attraction",
    tags: { stars: 5, age: "family", dur: "全天", slot: "allday" },
    img: "assets/images/manaus/br05.jpg",
    price: { fixed: 1400, unit: "每人", range: "" },
    desc: "内格罗河与索利蒙伊斯河交汇奇观、Janauari 生态公园王莲与巨人树、粉海豚平台与原住民村落探访，含区域自助午餐。",
    included: ["全天游船", "往返用车", "本地向导", "自助午餐", "饮用水"],
    excluded: ["酒水", "小费", "纪念品消费"],
    note: "洪水季（1–6 月）与旱季（7–12 月）停靠点不同，景观以出行当日为准。",
    itinerary: [
      { phase: "酒店接车", text: "上午集合，前往内格罗河码头登船。" },
      { phase: "两河交汇", text: "观赏黑水与白水交汇分界线，Janauari 生态公园王莲与巨人树。" },
      { phase: "海豚与原住民村", text: "停靠粉海豚平台互动，探访原住民村落了解当地生活。" },
      { phase: "自助午餐", text: "区域餐厅自助午餐（含）。" },
      { phase: "返回马瑙斯", text: "下午收船，用车送回市区酒店。" },
    ],
    guide: {"location":"马瑙斯附近内格罗河与亚马逊河交汇水域，乘船进入支流与村落。","audience":"亲子与自然观光；全天船上活动，日晒与蚊虫需防护。","arrival":"马瑙斯港口登船，沿两河交汇水域航行停靠原住民村与观豚点，傍晚返港。"},
    related: ["BR-06", "BR-07", "MX-02"], standalone: false
  },
  {
    id: "BR-06", name: "内格罗河 Safari 半日（丛林徒步 · 垂钓 · 船游）",
    city: "马瑙斯", region: "巴西 · 马瑙斯", country: "巴西", continent: "南美", cat: "attraction",
    tags: { stars: 4, age: "young", dur: "下午", slot: "afternoon" },
    img: "assets/images/manaus/br06.jpg",
    price: { fixed: 880, unit: "每人", range: "" },
    desc: "内格罗河雨林边缘徒步、钓食人鱼体验与独木舟 / 游船穿行洪泛森林，观察猴群、鸟类与岸边野生动物。",
    included: ["船游", "本地向导", "钓具体验", "徒步装备协助"],
    excluded: ["午餐", "旅行保险", "丛林涉水装备"],
    note: "蚊虫较多，建议自备长袖长裤与防蚊液。",
    itinerary: [
      { phase: "码头登船", text: "下午集合前往内格罗河码头。" },
      { phase: "船游洪泛森林", text: "游船穿行黑水雨林边缘，观察猴群、鸟类与岸边野生动物。" },
      { phase: "徒步与垂钓", text: "雨林边缘短途徒步，钓食人鱼体验。" },
      { phase: "返程", text: "傍晚返回码头，用车送回市区。" },
    ],
    guide: {"location":"马瑙斯周边内格罗河黑水雨林，丛林步道、垂钓点与船游河段分布于河湾岛屿。","audience":"青年与户外爱好者；半日丛林步行与船行，需防蚊与穿防滑鞋。","arrival":"马瑙斯乘车 / 船行至雨林河段，向导带领徒步与垂钓，半日结束返回市区。"},
    related: ["BR-05", "BR-09", "PE-02"], standalone: false
  },
  {
    id: "BR-07", name: "阿纳维利亚纳斯群岛一日游（国家公园 · 黑河水浴）",
    city: "马瑙斯", region: "巴西 · 马瑙斯", country: "巴西", continent: "南美", cat: "attraction",
    tags: { stars: 5, age: "all", dur: "全天", slot: "allday" },
    img: "assets/images/manaus/br07.jpg",
    price: { fixed: 1580, unit: "每人", range: "" },
    desc: "内格罗河阿纳维利亚纳斯群岛国家公园航行，途经洪泛森林 / 沙洲、河畔社区与手工艺作坊，停靠黑河水浴与海豚互动。",
    included: ["全天游船", "往返用车", "本地向导", "午餐"],
    excluded: ["酒水", "公园门票附加", "小费"],
    note: "旱季为沙洲海滩、洪水季为洪泛森林，两种景观体验不同。",
    itinerary: [
      { phase: "出发登船", text: "上午用车送至码头，进入阿纳维利亚纳斯群岛国家公园水域。" },
      { phase: "群岛航行", text: "途经洪泛森林/沙洲、河畔社区与手工艺作坊停靠参观。" },
      { phase: "水浴与海豚", text: "停靠开阔河段黑河水浴，与海豚近距离互动。" },
      { phase: "午餐返程", text: "区域午餐后乘船返回，傍晚送回市区。" },
    ],
    guide: {"location":"马瑙斯以北内格罗河上的阿纳维利亚纳斯国家公园群岛，黑水泻湖与林间水道。","audience":"全年龄自然观光；航程较长，全天在船上与群岛间活动。","arrival":"马瑙斯港口乘快艇 / 游船前往群岛，停靠黑河水浴与步道，傍晚返回。"},
    related: ["BR-05", "BR-13", "NZ-01"], standalone: false
  },
  {
    id: "BR-08", name: "总统菲格雷多瀑布一日游（洞穴 · 水晶湖 · 步道）",
    city: "马瑙斯", region: "巴西 · 马瑙斯", country: "巴西", continent: "南美", cat: "attraction",
    tags: { stars: 4, age: "family", dur: "全天", slot: "allday" },
    img: "assets/images/manaus/br08.jpg",
    price: { fixed: 920, unit: "每人", range: "" },
    desc: "前往内陆瀑布群地区，Maroaga 洞穴与 Judéia 石窟、水晶湖、红河与 Iracema 瀑布短途步道，含往返用车与区域午餐。",
    included: ["往返用车", "本地向导", "列明瀑布 / 洞穴项", "午餐"],
    excluded: ["酒水", "涉水装备", "旅行保险"],
    note: "车程约 1.5–2 小时，步道湿滑，建议穿防滑鞋。",
    itinerary: [
      { phase: "车程出发", text: "上午用车前往 Presidente Figueiredo 瀑布群（车程约 1.5–2 小时）。" },
      { phase: "洞穴与石窟", text: "探访 Maroaga 洞穴、Judéia 石窟步道。" },
      { phase: "水晶湖与瀑布", text: "水晶湖、红河与 Iracema 瀑布短途步道，可临水休憩。" },
      { phase: "午餐返程", text: "区域午餐后返回马瑙斯市区。" },
    ],
    guide: {"location":"马瑙斯近郊雨林，瀑布、洞穴与水晶湖沿步道串联。","audience":"亲子与自然爱好者；步道涉水路段需穿防滑鞋。","arrival":"马瑙斯市区乘车至雨林景区入口，步行 / 涉水串联瀑布与湖泊，午后返程。"},
    related: ["BR-09", "IS-01", "PE-02"], standalone: false
  },
  {
    id: "BR-09", name: "丛林冒险一日（树攀 · 射箭 · 滑索 · 独木舟 · 粉海豚游泳）",
    city: "马瑙斯", region: "巴西 · 马瑙斯", country: "巴西", continent: "南美", cat: "attraction",
    tags: { stars: 5, age: "young", dur: "全天", slot: "allday" },
    img: "assets/images/manaus/br09.jpg",
    price: { fixed: 1800, unit: "每人", range: "" },
    desc: "深度雨林一日：粉海豚同泳、雨林徒步、树攀 / 射箭 / 滑索与独木舟穿行，本地向导讲解药用植物与丛林生存知识。",
    included: ["往返用车", "本地向导", "列明体验项目", "简餐 / 饮用水"],
    excluded: ["午餐加餐", "旅行保险", "防水袋租赁"],
    note: "项目强度较高，不建议孕妇与心血管不适者参加树攀 / 滑索段。",
    itinerary: [
      { phase: "接车出发", text: "上午集合进入雨林保护区。" },
      { phase: "雨林徒步", text: "向导带领徒步，讲解药用植物与丛林生存知识。" },
      { phase: "体验项目", text: "树攀/射箭/滑索、独木舟穿行洪泛森林。" },
      { phase: "海豚同泳", text: "停靠河段与粉海豚同泳。" },
      { phase: "简餐后返程", text: "简餐/饮用水后返回市区。" },
    ],
    guide: {"location":"马瑙斯周边雨林营地，树攀、射箭、滑索、独木舟与粉海豚游泳项目集中在营地河段。","audience":"青年与活跃亲子；项目强度不一，需评估体能。","arrival":"马瑙斯乘车 / 船行至雨林营地，全天向导带领各项活动，傍晚返回市区。"},
    related: ["BR-06", "BR-11", "IS-01"], standalone: false
  },
  {
    id: "BR-10", name: "内格罗河夜间寻鳄之旅",
    city: "马瑙斯", region: "巴西 · 马瑙斯", country: "巴西", continent: "南美", cat: "attraction",
    tags: { stars: 4, age: "couple", dur: "夜间", slot: "night" },
    img: "assets/images/manaus/br10.jpg",
    price: { fixed: 2040, unit: "每人", range: "" },
    desc: "傍晚至夜间内河船游，手电搜寻岸边凯门鳄，观察夜间雨林虫鸣与星空，向导讲解河流生态。",
    included: ["夜间游船", "本地向导", "往返用车", "饮用水"],
    excluded: ["晚餐", "酒水", "小费"],
    note: "夜间河面气温下降，建议备薄外套；观鳄为自然观察，不保证所见数量。",
    itinerary: [
      { phase: "傍晚接车", text: "傍晚集合前往内格罗河码头。" },
      { phase: "夜间游船", text: "乘船进入内河，手电搜寻岸边凯门鳄。" },
      { phase: "生态讲解", text: "向导讲解夜间雨林虫鸣、星空与河流生态。" },
      { phase: "返程", text: "夜间返回码头，用车送回市区酒店。" },
    ],
    guide: {"location":"马瑙斯周边内格罗河支流，夜间乘船沿岸观察凯门鳄。","audience":"情侣与自然爱好者；夜间河面湿热、蚊虫多。","arrival":"傍晚马瑙斯港口登船，入夜沿支流寻鳄，约 2 小时后返港。"},
    related: ["BR-05", "AE-02", "IS-02"], standalone: false
  },
  {
    id: "BR-11", name: "亚马逊丛林 2 日 1 夜木屋体验",
    city: "马瑙斯", region: "巴西 · 马瑙斯", country: "巴西", continent: "南美", cat: "attraction",
    tags: { stars: 4, age: "family", dur: "2 天", slot: "allday" },
    img: "assets/images/manaus/br11.jpg",
    price: { fixed: 3460, unit: "每人", range: "" },
    desc: "马瑙斯出发渡过内格罗河 / 索利蒙伊斯河进入雨林木屋，含丛林徒步、夜宿营地 / 木屋、三餐与向导，体验雨林夜色与黎明。",
    included: ["往返车船", "1 晚木屋 / 营地住宿", "列明餐食", "本地向导", "列明体验项目"],
    excluded: ["酒水", "旅行保险", "单人房差"],
    note: "木屋条件简朴，蚊虫与湿度较高；儿童年龄与餐食需在询价时说明。",
    itinerary: [
      { phase: "第 1 天上午", text: "马瑙斯集合，渡过内格罗河/索利蒙伊斯河进入雨林。" },
      { phase: "第 1 天下午", text: "抵达木屋办理入住，熟悉营地环境与安全须知，下午丛林徒步观察动植物。" },
      { phase: "第 1 天夜晚", text: "雨林晚餐，夜间观察丛林声响与星空。" },
      { phase: "第 2 天清晨", text: "早起看雨林黎明与河上晨雾。" },
      { phase: "第 2 天上午", text: "早餐后车船返回马瑙斯，行程结束。" },
    ],
    guide: {"location":"马瑙斯周边雨林深处木屋营地，临内格罗河支流，需乘船进入。","audience":"亲子与深度自然体验；营地条件简朴，无城市配套。","arrival":"马瑙斯乘车至河畔码头，换船进入雨林木屋，次日原路返回市区。"},
    related: ["BR-12", "BR-13", "AU-01"], standalone: false
  },
  {
    id: "BR-12", name: "亚马逊丛林 3 日 2 夜深度木屋",
    city: "马瑙斯", region: "巴西 · 马瑙斯", country: "巴西", continent: "南美", cat: "attraction",
    tags: { stars: 5, age: "young", dur: "3 天", slot: "allday" },
    img: "assets/images/manaus/br12.jpg",
    price: { fixed: 3460, unit: "每人", range: "" },
    desc: "3 天 2 夜雨林深度行程：多次河道穿行、夜宿木屋 / 吊床营地、垂钓、丛林徒步与原住民社区交流，餐食与向导全程安排。",
    included: ["往返车船", "2 晚住宿", "列明餐食", "本地向导", "列明体验项目"],
    excluded: ["酒水", "旅行保险", "个人装备"],
    note: "行程含吊床营地夜宿选项，体力要求高于常规观光团。",
    itinerary: [
      { phase: "第 1 天", text: "上午集合渡河进入雨林，入住木屋/吊床营地，傍晚河道穿行观察野生动物。" },
      { phase: "第 2 天", text: "丛林徒步、垂钓体验，走访原住民社区交流，夜间营地活动。" },
      { phase: "第 3 天", text: "清晨河上晨雾活动，早餐后车船返回马瑙斯。" },
    ],
    guide: {"location":"马瑙斯周边雨林纵深营地，覆盖多段河道与步道。","audience":"青年与深度探险者；连续户外行程，需体力与适应丛林环境。","arrival":"马瑙斯码头乘船进入雨林营地，行程含多次河上接驳，第 3 日原路返回。"},
    related: ["BR-11", "BR-13", "MA-02"], standalone: false
  },
  {
    id: "BR-13", name: "内格罗河 4–5 日包船 / 长线探险（含马瑙斯 → 贝伦航线）",
    city: "马瑙斯", region: "巴西 · 马瑙斯", country: "巴西", continent: "南美", cat: "attraction",
    tags: { stars: 5, age: "couple", dur: "4–5 天", slot: "allday" },
    img: "assets/images/manaus/br13.jpg",
    price: { fixed: 14172, unit: "每人", range: "" },
    desc: "内格罗河长线包船或 4–5 日雨林探险，可衔接马瑙斯至贝伦亚马逊河 5 日河轮；航线、舱型与包船人数按行程单独报价。",
    included: ["船 / 营地安排", "本地向导", "列明餐食", "行程规划"],
    excluded: ["国际段机票", "旅行 / 医疗撤离保险", "酒水与小费", "舱型差价"],
    note: "长线受水位与天气影响停靠点，包船可按团队需求定制航线。",
    itinerary: [
      { phase: "航线确认", text: "按团队需求定制航线、舱型与包船人数，单独核算报价。" },
      { phase: "登船出发", text: "马瑙斯登船/入营，沿内格罗河或亚马逊河长线航行。" },
      { phase: "沿岸停靠", text: "雨林徒步、村落探访、野生动物观察，餐食与向导全程安排。" },
      { phase: "长线衔接", text: "可衔接马瑙斯→贝伦 5 日河轮航线。" },
      { phase: "抵达返程", text: "按航线终点送抵，后续用车另行安排。" },
    ],
    guide: {"location":"内格罗河长线，马瑙斯至贝伦方向的河道与支流流域。","audience":"情侣与长线探险团；全程在船上活动，航程受水位与天气影响。","arrival":"马瑙斯码头登包船，沿内格罗河长线航行，中途停靠营地与村落，终点贝伦或原路返回。"},
    related: ["BR-12", "AQ-02", "PE-01"], standalone: false
  },
  {
    id: "BR-14", name: "亚马逊丛林木屋（按晚挂）",
    city: "马瑙斯", region: "巴西 · 马瑙斯", country: "巴西", continent: "南美", cat: "hotel",
    tags: { stars: 4, age: "family", dur: "每晚", slot: "flexible" },
    img: "assets/images/manaus/br14.jpg",
    price: { fixed: 0, unit: "每晚", range: "按木屋套餐与晚数单独报价" },
    desc: "雨林河畔木屋 / 营地房型按晚挂入行程，含床位 / 营地寝具；木屋单间、双人木屋、吊床营地等房型按营地档期确认。",
    included: ["住宿安排", "行程内按晚记账"],
    excluded: ["餐食", "木屋内消费", "单人房差"],
    note: "雨林房源旺季紧张，需随行程一并锁定营地与晚数。",
    itinerary: [
      { phase: "房型确认", text: "按营地档期确认单间/双人木屋/吊床营床位。" },
      { phase: "按晚挂入", text: "随行程将木屋按晚挂入，营地基建与寝具包含。" },
      { phase: "餐食安排", text: "餐食按套餐或单点另行安排。" },
    ],
    related: ["BR-11", "BR-12", "TR-04"], standalone: false
  },
  {
    id: "BR-15", name: "马瑙斯市区 / 近郊包车半日",
    city: "马瑙斯", region: "巴西 · 马瑙斯", country: "巴西", continent: "南美", cat: "car",
    tags: { stars: 4, age: "business", dur: "半日", slot: "afternoon" },
    img: "assets/images/manaus/br15.jpg",
    price: { fixed: 1180, unit: "每车", range: "" },
    desc: "市区历史区或近郊河道半日包车，轿车 / 8 座 Van 可选，司机协助沟通，适配自由观光与小团体出行。",
    included: ["包车半日", "司机服务", "市内里程"],
    excluded: ["超时费", "停车费", "门票与消费"],
    note: "半日按 4 小时计；跨城或长线行程另行报价。",
    itinerary: [
      { phase: "需求确认", text: "确认市区历史区或近郊河道方向、车型（轿车/8 座 Van）与半日 4 小时时段。" },
      { phase: "司机候客", text: "司机按约定地点候客，协助沟通与行程衔接。" },
      { phase: "自由观光", text: "包车范围内按商定路线观光，停车随行程安排。" },
      { phase: "行程结束", text: "送抵指定地点，超时与停车费按规则另计。" },
    ],
    related: ["BR-03", "AR-02", "IS-04"], standalone: false
  },

  /* ---- 南美 · 院校参访 ---- */
  {
    id: "AR-03", name: "布宜诺斯艾利斯大学校园参访",
    city: "布宜诺斯艾利斯", region: "阿根廷 · 布宜诺斯艾利斯", country: "阿根廷", continent: "南美", cat: "univ",
    tags: { stars: 4, age: "family", dur: "半日", slot: "flexible" },
    img: "assets/images/sa/ar03.jpg",
    price: { nego: true },
    desc: "布宜诺斯艾利斯大学是阿根廷历史最悠久、学术声誉最高的公立学府，校园散布于城市经典街区，古典柱廊教学楼与林荫步道相连。行程安排校园开放区域参观、校史与学科分布中文讲解，适合亲子留学了解、家长同行与人文青年探访；如需院系交流须按校方访客政策另行预约。",
    included: ["校园开放区域参观", "中文讲解", "市区交通衔接"],
    excluded: ["院系官方接待", "校内讲解牌 / 礼品店消费", "午餐"],
    note: "校园开放政策随校方安排变化，热门学期需提前预约。",
    itinerary: [
      { phase: "需求确认", text: "确认参访院校、出行日期与同行人群（亲子/留学/交流）。" },
      { phase: "交通衔接", text: "市区用车抵达校园开放区域，中文向导陪同。" },
      { phase: "开放区域参观", text: "参观主楼、图书馆外观与校园步道，讲解校史、学科与周边生活。" },
      { phase: "行程结束", text: "送抵指定地点；如需院系交流另行预约。" },
    ],
    related: ["AR-02", "AR-04", "JP-06"], standalone: false
  },
  {
    id: "BR-16", name: "圣保罗大学校园参访",
    city: "圣保罗", region: "巴西 · 圣保罗", country: "巴西", continent: "南美", cat: "univ",
    tags: { stars: 4, age: "young", dur: "半日", slot: "flexible" },
    img: "assets/images/sa/br16.jpg",
    price: { nego: true },
    desc: "圣保罗大学是巴西规模最大、综合排名领先的公立名校，大学城绿树成荫，图书馆与博物馆毗邻成片。开放区域参观结合巴西科研环境与留学专业介绍，适合留学考察、学术交流与青年学生提前感受拉美顶尖校园氛围；院系接待须按校方政策预约。",
    included: ["校园开放区域参观", "中文讲解", "交通衔接"],
    excluded: ["院系官方接待", "校内活动门票", "餐饮"],
    note: "大学城范围较大，开放区域以校方公告为准，热门学期提前预约。",
    itinerary: [
      { phase: "需求确认", text: "确认参访院校、出行日期与同行人群（留学/学术/青年）。" },
      { phase: "交通衔接", text: "用车抵达校园开放区域，中文向导陪同。" },
      { phase: "开放区域参观", text: "参观主楼与林荫校区，讲解学科分布、科研环境与留学信息。" },
      { phase: "行程结束", text: "送抵指定地点；院系交流须另行预约。" },
    ],
    related: ["BR-19", "US-03", "JP-06"], standalone: false
  },
  {
    id: "BR-17", name: "里约热内卢联邦大学校园参访",
    city: "里约热内卢", region: "巴西 · 里约热内卢", country: "巴西", continent: "南美", cat: "univ",
    tags: { stars: 4, age: "family", dur: "半日", slot: "flexible" },
    img: "assets/images/sa/br17.jpg",
    price: { nego: true },
    desc: "里约热内卢联邦大学（UFRJ）是巴西规模最大、历史最悠久的公立大学之一，主校区临瓜纳巴拉湾而建，红瓦白墙的百年主楼与滨海步道、校园绿地相连。参访沿开放区域步行参观，介绍校史沿革、学科布局与里约城市文教氛围，沿途可看历史建筑外观、图书馆与教学楼；结合周边滨海街区讲解，适合亲子家庭、留学考察与教育交流。校内活动、院系实验室参观与官方接待，须按校方访客政策提前另行预约；部分教学区受安保管理，开放范围以现场公告为准。",
    included: ["校园开放区域参观", "中文讲解", "交通衔接"],
    excluded: ["院系官方接待", "校内活动", "餐饮"],
    note: "部分教学区受安保管理，开放范围以现场为准。",
    itinerary: [
      { phase: "需求确认", text: "确认参访院校、出行日期与同行人群（亲子/留学）。" },
      { phase: "交通衔接", text: "用车抵达老校区开放区域，中文向导陪同。" },
      { phase: "开放区域参观", text: "参观百年主楼外观与校园步道，讲解学科与周边街区。" },
      { phase: "行程结束", text: "送抵指定地点；院系参观须另行预约。" },
    ],
    related: ["BR-01", "BR-18", "US-03"], standalone: false
  },
  {
    id: "CL-01", name: "智利天主教大学校园参访",
    city: "圣地亚哥", region: "智利 · 圣地亚哥", country: "智利", continent: "南美", cat: "univ",
    tags: { stars: 4, age: "business", dur: "半日", slot: "flexible" },
    img: "assets/images/sa/cl01.jpg",
    price: { nego: true },
    desc: "智利天主教大学（UC）是拉美排名领先的私立名校，圣地亚哥主校区历史主楼庄重典雅，古典教学区与现代教学楼、城市商圈相邻，学术氛围浓厚。参访沿开放区域步行参观，介绍校史、优势学科与留学环境，沿途可看历史主楼、图书馆外观与校园步道；结合圣地亚哥城市文教与商务环境讲解，适合留学考察、商务青年与文化探访。院系交流、招生面谈与官方接待须按校方安排提前预约；考试季与开学季部分区域受限。",
    included: ["校园开放区域参观", "中文讲解", "交通衔接"],
    excluded: ["院系官方接待", "校内活动", "餐饮"],
    note: "考试季与开学季部分区域受限，开放政策以校方公告为准。",
    itinerary: [
      { phase: "需求确认", text: "确认参访院校、出行日期与同行人群（留学/商务/文化）。" },
      { phase: "交通衔接", text: "用车抵达主校区开放区域，中文向导陪同。" },
      { phase: "开放区域参观", text: "参观历史主楼与校园步道，讲解学术氛围、学科与留学环境。" },
      { phase: "行程结束", text: "送抵指定地点；院系交流须另行预约。" },
    ],
    related: ["CL-02", "US-06", "JP-06"], standalone: false
  },
  {
    id: "CO-01", name: "洛斯安第斯大学校园参访",
    city: "波哥大", region: "哥伦比亚 · 波哥大", country: "哥伦比亚", continent: "南美", cat: "univ",
    tags: { stars: 4, age: "young", dur: "半日", slot: "flexible" },
    img: "assets/images/sa/co01.jpg",
    price: { nego: true },
    desc: "洛斯安第斯大学（Universidad de los Andes）是哥伦比亚顶尖私立大学，校园依波哥大山城地形而建，现代教学楼、空中花园与山城步道错落相连，商科、法学与人文学科见长。参访沿开放区域步行参观，介绍校史沿革、学科特色与校园生活氛围，沿途可看现代教学楼、花园步道与校区景观；结合波哥大高海拔山城环境讲解，适合留学考察、商务交流与青年研学。正式进入教学区、院系交流与官方接待以校方公告为准；波哥大海拔较高，入校步行宜缓步适应。",
    included: ["校园开放区域参观", "中文讲解", "交通衔接"],
    excluded: ["院系官方接待", "校内活动", "餐饮"],
    note: "波哥大海拔较高，入校步行请缓步适应；教学区开放以现场为准。",
    itinerary: [
      { phase: "需求确认", text: "确认参访院校、出行日期与同行人群（留学/商务）。" },
      { phase: "交通衔接", text: "用车抵达山城校园开放区域，中文向导陪同。" },
      { phase: "开放区域参观", text: "参观现代教学楼与花园步道，讲解商科法学氛围与校园生活。" },
      { phase: "行程结束", text: "送抵指定地点；院系交流须另行预约。" },
    ],
    related: ["CL-01", "US-03", "JP-06"], standalone: false
  },
  {
    id: "PE-03", name: "秘鲁天主教大学校园参访",
    city: "利马", region: "秘鲁 · 利马", country: "秘鲁", continent: "南美", cat: "univ",
    tags: { stars: 4, age: "family", dur: "半日", slot: "flexible" },
    img: "assets/images/sa/pe03.jpg",
    price: { nego: true },
    desc: "秘鲁天主教大学（PUCP）是利马历史最久、学术排名领先的私立名校，主校区现代玻璃主楼与安第斯城市景观相映，人文社科与工程学科见长。参访沿开放区域步行参观，介绍校史、学科分布与秘鲁留学环境，沿途可看现代主楼、图书馆外观与校园绿地步道；结合利马滨海城市文教氛围讲解，适合亲子家庭、留学考察与教育交流。校内活动、院系接待与官方参观须另行预约；校园开放政策随校方安排变化，建议提前确认。",
    included: ["校园开放区域参观", "中文讲解", "交通衔接"],
    excluded: ["院系官方接待", "校内活动", "餐饮"],
    note: "校园开放政策随校方安排变化，建议提前预约确认。",
    itinerary: [
      { phase: "需求确认", text: "确认参访院校、出行日期与同行人群（亲子/留学）。" },
      { phase: "交通衔接", text: "用车抵达利马校区开放区域，中文向导陪同。" },
      { phase: "开放区域参观", text: "参观主楼外观与校园广场，讲解学科分布、留学环境与城市风貌。" },
      { phase: "行程结束", text: "送抵指定地点；院系接待须另行预约。" },
    ],
    related: ["PE-01", "PE-04", "US-03"], standalone: false
  },

  /* ---- 南美 · 企业参访 ---- */
  {
    id: "BR-18", name: "巴西石油 Petrobras 总部参访（按审批）",
    city: "里约热内卢", region: "巴西 · 里约热内卢", country: "巴西", continent: "南美", cat: "corp",
    tags: { stars: 4, age: "business", dur: "半日", slot: "flexible" },
    img: "assets/images/sa/br18.jpg",
    price: { nego: true },
    desc: "巴西石油是巴西最大能源企业，深海油气开采技术全球领先，总部大楼位于里约市中心。行程安排总部园区与外观开放区域参观、能源行业讲解与商务对接沟通协助，适合商务考察与行业交流；正式进入办公区或官方接待须按对方安保与档期审批。",
    included: ["参访行程规划", "交通衔接", "商务沟通协助"],
    excluded: ["企业官方接待函", "翻译同传（如需另计）", "商务餐叙"],
    note: "企业参访受对方安保与档期限制，需提前提交访客信息。",
    itinerary: [
      { phase: "需求确认", text: "确认参访企业方向、来访身份与商务对接诉求，提前提交访客信息。" },
      { phase: "交通衔接", text: "用车抵达总部外观开放区域，向导陪同。" },
      { phase: "开放区域参访", text: "参观总部外观或展厅开放区域，讲解能源业务与行业生态，协助商务沟通。" },
      { phase: "行程结束", text: "送抵指定地点；正式接待与办公区进入以对方审批为准。" },
    ],
    related: ["BR-17", "BR-20", "US-02"], standalone: false
  },
  {
    id: "BR-19", name: "巴西航空工业 Embraer 总部参访（按审批）",
    city: "圣保罗", region: "巴西 · 圣保罗", country: "巴西", continent: "南美", cat: "corp",
    tags: { stars: 4, age: "business", dur: "半日", slot: "flexible" },
    img: "assets/images/sa/br19.jpg",
    price: { nego: true },
    desc: "巴西航空工业是全球第三大民用飞机制造商、支线航空龙头，总部及厂区位于圣保罗州。行程安排总部园区与厂区外观参观、航空制造主题讲解与商务对接协助，适合商务考察与工业交流；车间及正式接待须按企业审批安排，访客信息需提前提交。",
    included: ["参访行程规划", "交通衔接", "商务沟通协助"],
    excluded: ["企业官方接待函", "翻译同传（如需另计）", "商务餐叙"],
    note: "厂区与车间受安保管理，正式进入须提前审批；本行程默认开放区域外观参观。",
    itinerary: [
      { phase: "需求确认", text: "确认参访企业方向、来访身份与对接诉求，提前提交访客信息。" },
      { phase: "交通衔接", text: "用车抵达总部/厂区外观开放区域，向导陪同。" },
      { phase: "开放区域参访", text: "参观总部或厂区外观，讲解航空制造业务与产业链，协助商务沟通。" },
      { phase: "行程结束", text: "送抵指定地点；车间与正式接待以企业审批为准。" },
    ],
    related: ["BR-16", "US-02", "JP-06"], standalone: false
  },
  {
    id: "BR-20", name: "淡水河谷 Vale 总部参访（按审批）",
    city: "里约热内卢", region: "巴西 · 里约热内卢", country: "巴西", continent: "南美", cat: "corp",
    tags: { stars: 4, age: "business", dur: "半日", slot: "flexible" },
    img: "assets/images/sa/br20.jpg",
    price: { nego: true },
    desc: "淡水河谷（Vale）是全球第二大矿业集团、全球主要铁矿石生产商之一，总部位于里约热内卢，业务覆盖采矿、物流、能源与资源开发。行程安排总部开放区域外观参观、矿业与物流业务讲解，结合巴西铁矿产业链与国际出口格局介绍，并协助商务对接沟通，适合矿业、贸易与物流行业考察交流。正式进入办公区、生产区或矿山实地行程，须按对方安保与接待政策审批，单独提交访客信息；企业官方接待函、同传翻译与商务餐叙如需可另行安排。",
    included: ["参访行程规划", "交通衔接", "商务沟通协助"],
    excluded: ["企业官方接待函", "翻译同传（如需另计）", "商务餐叙"],
    note: "企业参访受安保与档期限制，矿山实地行程须单独申请审批。",
    itinerary: [
      { phase: "需求确认", text: "确认参访企业方向、来访身份与对接诉求，提前提交访客信息。" },
      { phase: "交通衔接", text: "用车抵达总部开放区域，向导陪同。" },
      { phase: "开放区域参访", text: "参观总部外观，讲解矿业、物流与资源业务，协助商务沟通。" },
      { phase: "行程结束", text: "送抵指定地点；正式接待与矿区进入以审批为准。" },
    ],
    related: ["BR-18", "US-02", "AR-04"], standalone: false
  },
  {
    id: "AR-04", name: "美客多 MercadoLibre 总部参访（按审批）",
    city: "布宜诺斯艾利斯", region: "阿根廷 · 布宜诺斯艾利斯", country: "阿根廷", continent: "南美", cat: "corp",
    tags: { stars: 4, age: "business", dur: "半日", slot: "flexible" },
    img: "assets/images/sa/ar04.jpg",
    price: { nego: true },
    desc: "美客多（MercadoLibre）是拉美最大电商与金融科技公司，已登陆纳斯达克，总部位于布宜诺斯艾利斯。行程安排总部园区外观与开放区域参观、拉美电商科技生态讲解及商务对接协助，适合商务考察与科技交流；正式进入办公区须按企业接待审批。",
    included: ["参访行程规划", "交通衔接", "商务沟通协助"],
    excluded: ["企业官方接待函", "翻译同传（如需另计）", "商务餐叙"],
    note: "办公区受安保管理，正式接待须提前提交访客信息并获审批。",
    itinerary: [
      { phase: "需求确认", text: "确认参访企业方向、来访身份与对接诉求，提前提交访客信息。" },
      { phase: "交通衔接", text: "用车抵达总部外观开放区域，向导陪同。" },
      { phase: "开放区域参访", text: "参观总部外观，讲解拉美电商与金融科技生态，协助商务沟通。" },
      { phase: "行程结束", text: "送抵指定地点；办公区进入与正式接待以审批为准。" },
    ],
    related: ["AR-02", "BR-20", "US-02"], standalone: false
  },
  {
    id: "CL-02", name: "智利国家铜业 Codelco 总部参访（按审批）",
    city: "圣地亚哥", region: "智利 · 圣地亚哥", country: "智利", continent: "南美", cat: "corp",
    tags: { stars: 4, age: "business", dur: "半日", slot: "flexible" },
    img: "assets/images/sa/cl02.jpg",
    price: { nego: true },
    desc: "智利国家铜业（Codelco）是全球最大铜生产企业之一、智利国营矿业公司，总部位于圣地亚哥。行程安排总部开放区域外观参观、铜矿业与南美资源经济讲解，结合智利铜矿产业链与出口格局介绍，并协助商务对接沟通，适合矿业、贸易行业考察与商务交流。正式进入办公区、研发中心或矿山实地参访，须按国企安保与档期政策审批，提前提交访客信息；企业官方接待函、同传翻译与商务餐叙如需可另行安排。",
    included: ["参访行程规划", "交通衔接", "商务沟通协助"],
    excluded: ["企业官方接待函", "翻译同传（如需另计）", "商务餐叙"],
    note: "国企参访受安保与档期限制，矿区行程须单独申请审批。",
    itinerary: [
      { phase: "需求确认", text: "确认参访企业方向、来访身份与对接诉求，提前提交访客信息。" },
      { phase: "交通衔接", text: "用车抵达总部外观开放区域，向导陪同。" },
      { phase: "开放区域参访", text: "参观总部外观，讲解铜矿业与资源经济，协助商务沟通。" },
      { phase: "行程结束", text: "送抵指定地点；办公区与矿区进入以审批为准。" },
    ],
    related: ["CL-01", "US-02", "BR-18"], standalone: false
  },
  {
    id: "PE-04", name: "Credicorp 金融集团总部参访（按审批）",
    city: "利马", region: "秘鲁 · 利马", country: "秘鲁", continent: "南美", cat: "corp",
    tags: { stars: 4, age: "business", dur: "半日", slot: "flexible" },
    img: "assets/images/sa/pe04.jpg",
    price: { nego: true },
    desc: "Credicorp 是秘鲁领先金融集团，旗下银行、保险与养老金平台覆盖秘鲁各客群，总部位于利马。行程安排总部开放区域外观参观、拉美金融业务讲解及商务对接协助，适合商务考察与金融交流；正式进入须按企业接待政策审批。",
    included: ["参访行程规划", "交通衔接", "商务沟通协助"],
    excluded: ["企业官方接待函", "翻译同传（如需另计）", "商务餐叙"],
    note: "金融机构办公区受安保管理，正式接待须提前提交访客信息并获审批。",
    itinerary: [
      { phase: "需求确认", text: "确认参访企业方向、来访身份与对接诉求，提前提交访客信息。" },
      { phase: "交通衔接", text: "用车抵达总部开放区域，向导陪同。" },
      { phase: "开放区域参访", text: "参观总部外观，讲解银行、保险与金融业务，协助商务沟通。" },
      { phase: "行程结束", text: "送抵指定地点；办公区进入与正式接待以审批为准。" },
    ],
    related: ["PE-03", "US-02", "AR-04"], standalone: false
  },

  /* ---- 巴西 · 补充企业 / 港口 / 院校 ---- */
  {
    id: "BR-21", name: "安贝夫 Ambev 啤酒饮料集团参访（按审批）",
    city: "圣保罗", region: "巴西 · 圣保罗", country: "巴西", continent: "南美", cat: "corp",
    tags: { stars: 4, age: "business", dur: "半日", slot: "flexible" },
    img: "assets/images/sa/br21.jpg",
    price: { nego: true },
    desc: "安贝夫（Ambev，Companhia de Bebidas das Américas）是南美领先的啤酒与饮料集团，旗下拥有多个巴西国民啤酒品牌，总部位于圣保罗 Itaim Bibi 商务区。行程安排总部商务区外观与开放区域参观、啤酒饮料产业与拉美消费市场讲解，并协助商务对接沟通，适合商务考察与快消行业交流；正式进入办公区或安排企业座谈须按对方安保与档期审批。",
    included: ["参访行程规划", "交通衔接", "商务沟通协助"],
    excluded: ["企业官方接待函", "翻译同传（如需另计）", "商务餐叙"],
    note: "办公区受安保管理，正式接待须提前提交访客信息并获审批。",
    itinerary: [
      { phase: "需求确认", text: "确认参访方向、来访身份与商务对接诉求，提前提交访客信息。" },
      { phase: "交通衔接", text: "用车抵达圣保罗总部商务区外观开放区域，向导陪同。" },
      { phase: "开放区域参访", text: "参观总部外观或展厅开放区域，讲解啤酒饮料业务与拉美消费市场，协助商务沟通。" },
      { phase: "行程结束", text: "送抵指定地点；办公区进入与正式接待以企业审批为准。" },
    ],
    related: ["BR-19", "BR-18", "US-02"], standalone: false
  },
  {
    id: "BR-22", name: "桑托斯港港区参访（按审批）",
    city: "桑托斯", region: "巴西 · 桑托斯", country: "巴西", continent: "南美", cat: "corp",
    tags: { stars: 4, age: "business", dur: "半日", slot: "flexible" },
    img: "assets/images/sa/br22.jpg",
    price: { nego: true },
    desc: "桑托斯港（Porto de Santos）位于圣保罗州桑托斯市，距圣保罗约 70 公里，是巴西规模最大、拉美第一大综合性港口，承担全国约四成集装箱吞吐与过半货物转运，也是糖、大豆、玉米等农产品的主要出口港。行程安排港区外观与码头观景区域参观、港口物流与外贸产业讲解，协助对接航运与贸易相关资源，适合物流、外贸方向商务考察；码头作业区与正式进入须按港方安保与接待政策审批。",
    included: ["参访行程规划", "交通衔接", "港口产业讲解"],
    excluded: ["码头作业区进入", "官方接待函", "商务餐叙"],
    note: "港区作业区受安保管理，观景与开放区域参观须提前预约。",
    itinerary: [
      { phase: "需求确认", text: "确认参访方向、来访身份与行业关注点（物流 / 外贸 / 航运）。" },
      { phase: "交通衔接", text: "用车从圣保罗或桑托斯市区前往港区观景开放区域。" },
      { phase: "港区参观", text: "参观码头观景与港区外观，讲解集装箱、散货吞吐与农产品出口格局。" },
      { phase: "行程结束", text: "协助对接航运贸易资源；作业码头进入以港方审批为准。" },
    ],
    related: ["BR-19", "BR-23", "US-02"], standalone: false
  },
  {
    id: "BR-23", name: "里约热内卢港港区参访（按审批）",
    city: "里约热内卢", region: "巴西 · 里约热内卢", country: "巴西", continent: "南美", cat: "corp",
    tags: { stars: 4, age: "business", dur: "半日", slot: "flexible" },
    img: "assets/images/sa/br23.jpg",
    price: { nego: true },
    desc: "里约热内卢港位于瓜纳巴拉湾西岸，是巴西东南沿海历史悠久的重要商港，连接里约工业区与外贸航线，散货、集装箱与油品码头沿湾分布。行程安排港湾观景与港区外观参观、港口城市经济与航运格局讲解，协助商务对接，适合城市经济与物流方向考察；码头作业区进入须按港方审批安排。",
    included: ["参访行程规划", "交通衔接", "港口产业讲解"],
    excluded: ["码头作业区进入", "官方接待函", "商务餐叙"],
    note: "港湾天气与班次影响观景安排，码头作业区须按港方管理规定进入。",
    itinerary: [
      { phase: "需求确认", text: "确认参访方向、来访身份与行业关注点。" },
      { phase: "交通衔接", text: "用车抵达瓜纳巴拉湾畔港区观景开放区域。" },
      { phase: "港区参观", text: "参观港湾与码头外观，讲解里约港口经济与东南沿海航运格局。" },
      { phase: "行程结束", text: "协助对接本地商贸资源；作业码头进入以港方审批为准。" },
    ],
    related: ["BR-18", "BR-20", "BR-22"], standalone: false
  },
  {
    id: "BR-24", name: "马瑙斯港亚马孙河港参访（按审批）",
    city: "马瑙斯", region: "巴西 · 马瑙斯", country: "巴西", continent: "南美", cat: "corp",
    tags: { stars: 4, age: "business", dur: "半日", slot: "flexible" },
    img: "assets/images/sa/br24.jpg",
    price: { nego: true },
    desc: "马瑙斯港地处亚马逊河黑河与索利蒙伊斯河交汇处，是亚马逊雨林上游最重要的河港与自由贸易区水运门户，内河货轮、驳船与旅游游船在此集散。行程安排河畔港区外观与码头观景参观、亚马逊航运与自贸区经济讲解，协助对接本地商贸资源，适合亚马孙产业与生态考察；作业码头进入须按港方管理规定安排。",
    included: ["参访行程规划", "交通衔接", "港口产业讲解"],
    excluded: ["作业码头进入", "官方接待函", "商务餐叙"],
    note: "河港水位随季节变化，观景与开放区域参观须提前预约确认。",
    itinerary: [
      { phase: "需求确认", text: "确认参访方向、来访身份与考察重点（航运 / 自贸区 / 生态）。" },
      { phase: "交通衔接", text: "用车抵达马瑙斯河畔港区观景开放区域。" },
      { phase: "港区参观", text: "参观河畔码头外观，讲解内河航运、驳船集散与自贸区经济。" },
      { phase: "行程结束", text: "协助对接本地商贸资源；作业码头进入以港方规定为准。" },
    ],
    related: ["BR-15", "BR-20", "US-02"], standalone: false
  },
  {
    id: "BR-25", name: "坎皮纳斯州立大学 Unicamp 校园参访",
    city: "坎皮纳斯", region: "巴西 · 坎皮纳斯", country: "巴西", continent: "南美", cat: "univ",
    tags: { stars: 4, age: "young", dur: "半日", slot: "flexible" },
    img: "assets/images/sa/br25.jpg",
    price: { nego: true },
    desc: "坎皮纳斯州立大学（Unicamp）位于圣保罗州坎皮纳斯市，是巴西顶尖研究型公立大学之一，理工科与科研产出长期位居全国前列，校园以现代教学科研楼、图书馆与植物园步道为特色。开放区域参观结合学科分布、科研氛围与留学环境讲解，适合亲子家庭与留学考察；院系交流、实验室与正式接待须按校方访客政策另行预约。",
    included: ["校园开放区域参观", "中文讲解", "交通衔接"],
    excluded: ["院系官方接待", "校内活动", "餐饮"],
    note: "校园开放政策随校方安排变化，考试与科研期间部分区域受限，建议提前预约确认。",
    itinerary: [
      { phase: "需求确认", text: "确认参访院校、出行日期与同行人群（留学 / 亲子 / 商务）。" },
      { phase: "交通衔接", text: "用车从圣保罗或坎皮纳斯市区抵达校园开放区域，中文向导陪同。" },
      { phase: "开放区域参观", text: "参观教学科研楼外观、图书馆与校园步道，讲解学科分布与科研氛围。" },
      { phase: "行程结束", text: "送抵指定地点；院系交流与实验室参观须另行预约。" },
    ],
    related: ["BR-16", "BR-17", "US-03"], standalone: false
  },

  /* ==================== 大洋洲 ==================== */

  /* ---- 澳大利亚 · 悉尼 ---- */
  {
    id: "AU-01", name: "悉尼歌剧院 · 海港大桥 · 邦迪海滩一日游",
    city: "悉尼", region: "澳大利亚 · 悉尼", country: "澳大利亚", continent: "大洋洲", cat: "attraction",
    tags: { stars: 5, age: "family", dur: "全天", slot: "allday" },
    price: { fixed: 760, unit: "每人", range: "¥580–1,380 / 人" },
    desc: "环形码头、歌剧院外观与内部导览、海港大桥步行及邦迪海滩海岸栈道，中文讲解城市与海岸生活。",
    included: ["中文向导", "歌剧院导览票", "市区交通"],
    excluded: ["午餐", "大桥攀登项目", "海滩消费"],
    note: "海岸栈道步行较长，注意防晒与饮水。",
    guide: {"location":"悉尼悉尼港，歌剧院、海港大桥在环形码头一带，邦迪海滩在城东海岸。","audience":"亲子与城市观光；港湾与海滩分处不同片区，需车辆衔接。","arrival":"环形码头乘渡轮 / 步行可达歌剧院与大桥；至邦迪海滩乘公交或包车沿海岸前往。"},
    related: ["AU-02", "US-01", "NZ-01"], standalone: false
  },
  {
    id: "AU-02", name: "悉尼大学参访",
    city: "悉尼", region: "澳大利亚 · 悉尼", country: "澳大利亚", continent: "大洋洲", cat: "univ",
    tags: { stars: 4, age: "family", dur: "半日", slot: "flexible" },
    img: "assets/images/au/au02.jpg",
    price: { nego: true },
    desc: "悉尼大学位于悉尼市中心西南侧，是澳大利亚历史最悠久的大学，以哥特复兴式主楼、四方院与深厚人文理工传统闻名。参访沿开放校园步行，介绍校史沿革、学科布局与留学脉络，沿途可看哥特式主楼、图书馆、钟楼与绿地庭院外观，结合周边街区与文教氛围讲解，适合亲子游学、留学了解与教育交流。考试期间与校园活动时部分区域受限，开放政策以校方公告为准；院系官方接待、校内活动与餐饮如需可另行安排。",
    included: ["校园开放区域参观", "中文讲解", "交通衔接"],
    excluded: ["院系官方接待", "校内活动", "餐饮"],
    note: "校园开放政策随校方安排，考试期间部分区域受限。",
    itinerary: [
      { phase: "需求确认", text: "确认来访人数、年龄结构与游学 / 留学了解诉求。" },
      { phase: "交通衔接", text: "用车抵达悉尼大学主校区，向导陪同入园。" },
      { phase: "校园参观", text: "步行参观开放区域，讲解校史、学科布局与哥特式校园建筑。" },
      { phase: "行程结束", text: "送抵指定地点；院系接待与活动参与以校方安排为准。" },
    ],
    related: ["AU-01", "US-03", "JP-06"], standalone: false
  },

  /* ---- 新西兰 · 皇后镇 ---- */
  {
    id: "NZ-01", name: "瓦纳卡湖 · 米尔福德峡湾一日游",
    city: "皇后镇", region: "新西兰 · 皇后镇", country: "新西兰", continent: "大洋洲", cat: "attraction",
    tags: { stars: 5, age: "couple", dur: "全天", slot: "allday" },
    price: { fixed: 980, unit: "每人", range: "¥760–1,680 / 人" },
    desc: "峡湾国家公园一日：环湖公路停靠、镜湖与峡湾游船，中文向导安排观景与休息节奏，适配情侣与小团。",
    included: ["往返用车", "峡湾船票", "中文向导"],
    excluded: ["午餐", "步道附加票", "保险"],
    note: "峡湾地区多雨，游船照常运行；请备防水外套。",
    guide: {"location":"新西兰南岛，瓦纳卡在南岛中南部，米尔福德峡湾在 Fiordland 国家公园，距皇后镇约 4 小时车程。","audience":"情侣与自然观光；峡湾日游车程长，天气多变。","arrival":"皇后镇出发，由跟团车 / 包车沿高山公路往返米尔福德峡湾，峡湾段换乘游船；瓦纳卡为沿途停靠。"},
    related: ["NZ-02", "AU-01", "JP-07"], standalone: false
  },
  {
    id: "NZ-02", name: "皇后镇机场接送",
    city: "皇后镇", region: "新西兰 · 皇后镇", country: "新西兰", continent: "大洋洲", cat: "transfer",
    tags: { stars: 4, age: "all", dur: "每程", slot: "flexible" },
    price: { fixed: 300, unit: "每车", range: "¥240–440 / 车" },
    desc: "皇后镇机场（ZQN）至镇区或湖边酒店接送，举牌等候，行李空间充足。",
    included: ["举牌接机", "私人车辆", "航班跟踪"],
    excluded: ["额外等候费", "行李超件", "雪季附加"],
    note: "冬季雪季行李与装备较多，请提前告知滑雪板数量。",
    related: ["NZ-01", "IS-03", "BR-02"], standalone: false
  },

  /* ==================== 非洲 ==================== */

  /* ---- 摩洛哥 ---- */
  {
    id: "MA-01", name: "老城麦地那 · 马约尔花园 · 夜市半日游",
    city: "马拉喀什", region: "摩洛哥 · 马拉喀什", country: "摩洛哥", continent: "非洲", cat: "attraction",
    tags: { stars: 5, age: "all", dur: "下午", slot: "afternoon" },
    price: { fixed: 480, unit: "每人", range: "¥360–760 / 人" },
    desc: "午后穿行老城麦地那巷弄、皮革染坊与马约尔花园，傍晚抵达德吉玛广场夜市，中文向导讲解当地习俗与砍价技巧。",
    included: ["中文向导", "列明门票", "老城交通衔接"],
    excluded: ["晚餐", "市集购物", "薄荷茶消费"],
    note: "麦地那巷道复杂，请勿脱离向导；广场晚间人流密集。",
    guide: {"location":"马拉喀什麦地那老城，市集、马约尔花园与德吉玛广场夜市相邻。","audience":"全年龄文化漫游；老城巷道曲折，注意随身财物。","arrival":"城区步行进入麦地那，马约尔花园可打车前往；傍晚步行至德吉玛广场看夜市。"},
    related: ["MA-02", "MA-03", "TR-01"], standalone: false
  },
  {
    id: "MA-02", name: "撒哈拉沙漠骆驼营地之夜（含晚餐住宿）",
    city: "马拉喀什", region: "摩洛哥 · 马拉喀什", country: "摩洛哥", continent: "非洲", cat: "attraction",
    tags: { stars: 5, age: "couple", dur: "夜间", slot: "night" },
    price: { fixed: 880, unit: "每人", range: "¥680–1,480 / 人" },
    desc: "自驾 / 用车进入沙漠边缘，骑骆驼抵达沙丘营地，柏柏尔晚餐与星空帐篷住宿，次日清晨看沙海日出。",
    included: ["骆驼骑行", "营地晚餐", "帐篷住宿", "早餐"],
    excluded: ["沙漠长途用车分段", "酒精饮品", "个人睡袋"],
    note: "沙漠昼夜温差大，帐篷条件简朴；长者请评估住宿舒适度。",
    guide: {"location":"马拉喀什以南沙漠边缘（梅尔祖卡），距马拉喀什约 6–7 小时车程，沙丘营地在绿洲之后。","audience":"情侣与探险游客；长途车程+骑骆驼进沙，夜间营地住宿简朴。","arrival":"马拉喀什乘车长途前往梅尔祖卡，换乘骆驼进入沙丘营地，次日原路返回。"},
    related: ["MA-01", "AE-02", "JP-08"], standalone: false
  },
  {
    id: "MA-03", name: "马拉喀什机场接送",
    city: "马拉喀什", region: "摩洛哥 · 马拉喀什", country: "摩洛哥", continent: "非洲", cat: "transfer",
    tags: { stars: 4, age: "all", dur: "每程", slot: "flexible" },
    price: { fixed: 260, unit: "每车", range: "¥200–380 / 车" },
    desc: "马拉喀什梅纳拉机场（RAK）至老城或酒店点对点接送，举牌等候，支持夜间到达。",
    included: ["举牌接机", "私人车辆", "基础等候"],
    excluded: ["深夜附加费", "行李超件", "跨城转场"],
    note: "老城部分街巷车辆不可直达，步行段由向导衔接。",
    related: ["MA-01", "PA-02", "IS-03"], standalone: false
  },

  /* ---- 埃及 ---- */
  {
    id: "EG-01", name: "吉萨金字塔 · 狮身人面像 · 埃及博物馆一日游",
    city: "开罗", region: "埃及 · 开罗", country: "埃及", continent: "非洲", cat: "attraction",
    tags: { stars: 5, age: "senior", dur: "全天", slot: "allday" },
    price: { fixed: 620, unit: "每人", range: "¥480–1,180 / 人" },
    desc: "吉萨金字塔群、狮身人面像与埃及博物馆一日导览，中文讲解古埃及文明脉络，含市区用车与门票安排。",
    included: ["中文导游", "列明门票", "全程用车", "饮用水"],
    excluded: ["金字塔内部墓室票", "午餐", "骑骆驼 / 马车"],
    note: "露天遗址日晒强；博物馆藏品分区开放以当日公告为准。",
    guide: {"location":"开罗西南郊吉萨高原金字塔群；埃及博物馆位于开罗市中心解放广场。","audience":"长者与历史观光；骆驼 / 沙地与博物馆步行，注意防晒与防暑。","arrival":"开罗市中心乘车约 30–40 分钟至吉萨金字塔；返回市区后前往解放广场埃及博物馆，打车衔接。"},
    related: ["JO-01", "AE-01", "TR-01"], standalone: false
  },

  /* ==================== 南极 ==================== */

  {
    id: "AQ-01", name: "乌斯怀亚市区 · 比格尔海峡游船",
    city: "乌斯怀亚", region: "南美 · 乌斯怀亚门户", country: "阿根廷", continent: "南美", cat: "attraction",
    tags: { stars: 4, age: "all", dur: "全天", slot: "allday" },
    price: { fixed: 520, unit: "每人", range: "¥400–860 / 人" },
    desc: "南极门户乌斯怀亚市区游览与比格尔海峡游船，看灯塔、海鸟与海豹岛，作为登船前的适应与衔接安排。",
    included: ["市区用车", "海峡船票", "中文向导"],
    excluded: ["午餐", "登船前保险", "纪念品"],
    note: "南极航线登船前需完成安全说明会，本产品为门户衔接安排。",
    guide: {"location":"阿根廷火地岛乌斯怀亚，比格尔海峡游船从城市港口出发，往返海峡岛屿与灯塔。","audience":"全年龄极地前站观光；海峡风大浪高，需备防风外套。","arrival":"乌斯怀亚市区步行 / 短途打车至码头登船，游船半日往返，停靠海狮岛与灯塔。"},
    related: ["AQ-02", "AR-01", "NZ-01"], standalone: false
  },
  {
    id: "AQ-02", name: "南极半岛探险邮轮（5–10 晚，按航次）",
    city: "南极半岛", region: "南极 · 乌斯怀亚门户", country: "南极", continent: "南极", cat: "attraction",
    img: "assets/images/commons/antarctica/an03.jpg",
    tags: { stars: 5, age: "senior", dur: "5–10 晚", slot: "allday" },
    price: { fixed: 18800, unit: "每人", range: "¥16,800–48,000 / 人（按航次与舱型）" },
    desc: "乌斯怀亚登船的南极半岛探险邮轮，含船上探险讲座、冲锋舟巡游与登陆安排，舱型与航次按季节报价。",
    included: ["邮轮船票（列明舱型）", "船上餐饮与公共设施", "探险活动安排", "港口税费"],
    excluded: ["往返国际机票", "旅行 / 医疗撤离保险", "船上小费", "酒精饮品"],
    note: "南极航次受海冰与天气影响调整靠岸点；报名需提供健康信息并签署探险告知。",
    guide: {"location":"南极半岛周边海域与岛屿，从乌斯怀亚起航穿越德雷克海峡，沿半岛北岸巡航。","audience":"长者与极地探险游客；长航次、低温与晕船风险，需提前评估健康状况。","arrival":"乌斯怀亚邮轮码头登船，按航次穿越德雷克海峡前往南极半岛，航次结束返抵乌斯怀亚。"},
    related: ["AQ-01", "PE-01", "NZ-01"], standalone: false
  },

  /* ==================== 参访扩充：知名院校 / 头部企业（开放区域口径，价格面议） ==================== */

  {
    id: "FR-04", name: "索邦大学 / 巴黎政治学院校园参访",
    city: "巴黎", region: "法国 · 巴黎", country: "法国", continent: "欧洲", cat: "univ",
    tags: { stars: 4, age: "young", dur: "半日", slot: "flexible" },
    price: { nego: true },
    desc: "索邦大学前身可追溯至 12 世纪，是巴黎最具代表性的老牌学府；巴黎政治学院则以社会科学与公共事务见长。两校校区分布于巴黎拉丁区与第七区一带，开放区域参观结合校史沿革、学科布局与留学申请脉络，适合留学考察、学术交流与青年访学；进入院系、参加招生说明会或安排师生座谈，须按校方访客政策提前预约。",
    included: ["校园开放区域参观", "中文讲解", "市区交通衔接"],
    excluded: ["院系官方接待", "校内活动门票", "餐饮"],
    note: "校园开放政策随校方安排变化，考试季与假期开放范围以现场公告为准。",
    itinerary: [
      { phase: "需求确认", text: "确认参访院校、来访身份与留学/交流诉求，核对校方开放政策。" },
      { phase: "交通衔接", text: "用车抵达巴黎拉丁区校园区域，中文向导陪同。" },
      { phase: "校园参观", text: "步行参观开放区域，讲解校史、学科布局与周边文教街区。" },
      { phase: "行程结束", text: "送抵指定地点；院系交流与官方接待以校方预约为准。" },
    ],
    related: ["FR-01", "US-03", "JP-06"], standalone: false
  },
  {
    id: "FR-05", name: "拉德芳斯商务区头部企业集群外观参访",
    city: "巴黎", region: "法国 · 巴黎", country: "法国", continent: "欧洲", cat: "corp",
    tags: { stars: 4, age: "business", dur: "半日", slot: "flexible" },
    price: { nego: true },
    desc: "拉德芳斯是巴黎西郊的中央商务区，聚集金融、咨询、能源与跨国企业总部及高层写字楼群。参访围绕商务区街区、总部大楼外观与公共广场展开，介绍法国产业格局与商务环境，行程含商务沟通协助与交通衔接，适合商务考察、行业交流与团队顺访；正式进入企业办公区、展厅或安排会谈，须按对方安保与接待审批提前提交访客信息。",
    included: ["参访行程规划", "交通衔接", "商务沟通协助"],
    excluded: ["企业官方接待函", "翻译同传（如需另计）", "商务餐叙"],
    note: "企业参访受对方安保与档期限制，需提前提交访客信息。",
    itinerary: [
      { phase: "需求确认", text: "确认参访方向、来访身份与商务对接诉求，提前提交访客信息。" },
      { phase: "交通衔接", text: "用车抵达拉德芳斯商务片区，向导陪同。" },
      { phase: "开放区域参访", text: "参观商务区街区与总部外观，讲解产业集群生态与商务环境。" },
      { phase: "行程结束", text: "送抵指定地点；办公区进入与正式接待以企业审批为准。" },
    ],
    related: ["US-02", "FR-03", "OT-02"], standalone: false
  },
  {
    id: "IT-03", name: "博科尼大学 / 米兰理工大学校园参访",
    city: "米兰", region: "意大利 · 米兰", country: "意大利", continent: "欧洲", cat: "univ",
    tags: { stars: 4, age: "young", dur: "半日", slot: "flexible" },
    price: { nego: true },
    desc: "博科尼大学是意大利知名的商科与经济院校，米兰理工大学则以工程、建筑与设计学科著称，两校校区位于米兰市中心与北部大学城一带。开放区域参观结合校史、优势学科与留学方向介绍，适合商科、设计与工程方向的留学了解和学术交流；院系接待与校内活动须按校方政策另行预约。",
    included: ["校园开放区域参观", "中文讲解", "市区交通衔接"],
    excluded: ["院系官方接待", "校内活动门票", "餐饮"],
    note: "部分校区周末与假期开放时间不同，出发前以校方公告为准。",
    itinerary: [
      { phase: "需求确认", text: "确认意向院校、专业方向与同行人群，核对校园开放安排。" },
      { phase: "交通衔接", text: "用车抵达米兰大学校区，中文向导陪同。" },
      { phase: "校园参观", text: "步行参观开放区域，讲解学科特色与留学方向。" },
      { phase: "行程结束", text: "送抵指定地点；院系交流须另行预约。" },
    ],
    related: ["IT-01", "FR-04", "US-06"], standalone: false
  },
  {
    id: "GB-01", name: "牛津大学 / 剑桥大学校园参访",
    city: "牛津", region: "英国 · 牛津", country: "英国", continent: "欧洲", cat: "univ",
    tags: { stars: 4, age: "young", dur: "半日", slot: "flexible" },
    price: { nego: true },
    desc: "牛津与剑桥是英语世界历史最悠久的两所大学，学院制庭院、图书馆与古街巷构成典型的大学城风貌。沿开放学院与公共区域步行参观，介绍学院沿革、学科传统与留学申请脉络，适合亲子留学了解、青年访学与人文漫游；进入特定学院、教堂或参加导览团，须按校方开放安排购票或预约。",
    included: ["校园开放区域参观", "中文讲解", "交通衔接"],
    excluded: ["特定学院内部门票", "官方导览团费用", "餐饮"],
    note: "热门学院与学期中开放限制较多，建议提前确认当日可进入区域。",
    itinerary: [
      { phase: "需求确认", text: "确认意向学院、来访身份与留学了解诉求，核对开放安排。" },
      { phase: "交通衔接", text: "用车抵达牛津 / 剑桥大学城，向导陪同入园。" },
      { phase: "校园参观", text: "步行参观开放学院与街巷，讲解学院传统与学科脉络。" },
      { phase: "行程结束", text: "送抵指定地点；特定学院参观以校方安排为准。" },
    ],
    related: ["US-03", "JP-06", "FR-04"], standalone: false
  },
  {
    id: "GB-02", name: "伦敦金融城与科技企业集群外观参访",
    city: "伦敦", region: "英国 · 伦敦", country: "英国", continent: "欧洲", cat: "corp",
    tags: { stars: 4, age: "business", dur: "半日", slot: "flexible" },
    price: { nego: true },
    desc: "伦敦金融城与国王十字科技区聚集银行、保险、专业服务与科技企业总部，是英国商务与创新的核心区域。参访围绕金融城街区、总部大楼外观与科技园区公共区域展开，介绍英国产业生态与商务环境，含交通衔接与商务沟通协助；正式进入办公区、安排企业会谈或参观展厅，须按对方安保审批提前预约。",
    included: ["参访行程规划", "交通衔接", "商务沟通协助"],
    excluded: ["企业官方接待函", "翻译同传（如需另计）", "商务餐叙"],
    note: "企业办公区进入需访客审批，周末部分楼宇不开放内部区域。",
    itinerary: [
      { phase: "需求确认", text: "确认行业方向、来访身份与对接诉求，提前提交访客信息。" },
      { phase: "交通衔接", text: "用车抵达金融城 / 科技片区，向导陪同。" },
      { phase: "开放区域参访", text: "参观街区与总部外观，讲解产业生态与商务环境。" },
      { phase: "行程结束", text: "送抵指定地点；办公区进入与正式会谈以审批为准。" },
    ],
    related: ["US-02", "GB-01", "OT-02"], standalone: false
  },
  {
    id: "DE-01", name: "慕尼黑工业大学校园参访",
    city: "慕尼黑", region: "德国 · 慕尼黑", country: "德国", continent: "欧洲", cat: "univ",
    tags: { stars: 4, age: "young", dur: "半日", slot: "flexible" },
    price: { nego: true },
    desc: "慕尼黑工业大学是德国顶尖理工院校，以工程、自然科学与工科研究闻名，主校区位于慕尼黑市区与近郊一带。开放区域参观结合校史、工科优势与德国留学申请脉络，适合理工方向留学了解与学术交流；院系实验室参观与官方接待须按校方政策另行预约。",
    included: ["校园开放区域参观", "中文讲解", "市区交通衔接"],
    excluded: ["院系实验室参观", "官方接待", "餐饮"],
    note: "实验室与教学区受安保管理，开放范围以校方现场公告为准。",
    itinerary: [
      { phase: "需求确认", text: "确认意向专业、来访身份与交流诉求，核对校园开放安排。" },
      { phase: "交通衔接", text: "用车抵达慕尼黑工业大学校区，向导陪同。" },
      { phase: "校园参观", text: "步行参观开放区域，讲解工科优势与留学方向。" },
      { phase: "行程结束", text: "送抵指定地点；院系接待与实验室参观须另行预约。" },
    ],
    related: ["DE-02", "US-03", "IT-03"], standalone: false
  },
  {
    id: "DE-02", name: "慕尼黑工业与汽车企业园区外观参访",
    city: "慕尼黑", region: "德国 · 慕尼黑", country: "德国", continent: "欧洲", cat: "corp",
    tags: { stars: 4, age: "business", dur: "半日", slot: "flexible" },
    price: { nego: true },
    desc: "慕尼黑是德国南部工业与汽车制造重镇，周边聚集汽车、机械、电子与科技企业总部及研发园区。参访围绕产业园区与企业总部外观、公共区域展开，介绍德国制造业格局与创新文化，含商务沟通协助与交通衔接；进入厂区、车间或办公内部，须按对方安保与接待审批安排。",
    included: ["参访行程规划", "交通衔接", "商务沟通协助"],
    excluded: ["厂区车间内部进入", "企业官方接待函", "商务餐叙"],
    note: "工业厂区安保要求严格，访客信息与参观范围须提前报批。",
    itinerary: [
      { phase: "需求确认", text: "确认行业方向、来访身份与对接诉求，提前提交访客信息。" },
      { phase: "交通衔接", text: "用车抵达慕尼黑产业园区片区，向导陪同。" },
      { phase: "开放区域参访", text: "参观园区与总部外观，讲解制造业格局与创新文化。" },
      { phase: "行程结束", text: "送抵指定地点；车间与办公区进入以企业审批为准。" },
    ],
    related: ["DE-01", "US-02", "BR-19"], standalone: false
  },
  {
    id: "SG-01", name: "新加坡国立大学 / 南洋理工大学校园参访",
    city: "新加坡", region: "新加坡 · 新加坡", country: "新加坡", continent: "亚洲", cat: "univ",
    tags: { stars: 4, age: "young", dur: "半日", slot: "flexible" },
    price: { nego: true },
    desc: "新加坡国立大学与南洋理工大学是东南亚排名领先的综合性研究型大学，校园现代、绿地与实验室园区连片。开放区域参观结合校史、优势学科与留学方向介绍，适合亲子留学了解、青年访学与教育交流；院系接待、实验室参观与招生说明会须按校方政策预约。",
    included: ["校园开放区域参观", "中文讲解", "市区交通衔接"],
    excluded: ["院系官方接待", "实验室参观", "餐饮"],
    note: "校园公共区域与教学区开放范围不同，节假日以校方公告为准。",
    itinerary: [
      { phase: "需求确认", text: "确认意向院校、同行人群与留学了解诉求，核对开放安排。" },
      { phase: "交通衔接", text: "用车抵达大学校区，中文向导陪同。" },
      { phase: "校园参观", text: "步行参观开放区域，讲解学科优势与留学方向。" },
      { phase: "行程结束", text: "送抵指定地点；院系交流与实验室参观须另行预约。" },
    ],
    related: ["JP-06", "US-03", "AU-02"], standalone: false
  },
  {
    id: "SG-02", name: "滨海湾金融科技企业集群外观参访",
    city: "新加坡", region: "新加坡 · 新加坡", country: "新加坡", continent: "亚洲", cat: "corp",
    tags: { stars: 4, age: "business", dur: "半日", slot: "flexible" },
    price: { nego: true },
    desc: "新加坡滨海湾与裕廊片区聚集金融、科技、航运与跨国企业区域总部，是东南亚商务与创新枢纽。参访围绕商务区街区、总部大楼外观与园区公共区域展开，介绍新加坡产业生态与商务环境，含交通衔接与商务沟通协助；正式进入办公区或安排会谈，须按对方安保审批提前预约。",
    included: ["参访行程规划", "交通衔接", "商务沟通协助"],
    excluded: ["企业官方接待函", "翻译同传（如需另计）", "商务餐叙"],
    note: "区域总部办公区进入需访客审批，建议随行程提前提交信息。",
    itinerary: [
      { phase: "需求确认", text: "确认行业方向、来访身份与对接诉求，提前提交访客信息。" },
      { phase: "交通衔接", text: "用车抵达滨海湾商务片区，向导陪同。" },
      { phase: "开放区域参访", text: "参观街区与总部外观，讲解产业生态与商务环境。" },
      { phase: "行程结束", text: "送抵指定地点；办公区进入与正式会谈以审批为准。" },
    ],
    related: ["US-02", "AE-07", "OT-02"], standalone: false
  },
  {
    id: "AE-06", name: "哈利法大学校园参访",
    city: "阿布扎比", region: "阿联酋 · 阿布扎比", country: "阿联酋", continent: "亚洲", cat: "univ",
    tags: { stars: 4, age: "young", dur: "半日", slot: "flexible" },
    price: { nego: true },
    desc: "哈利法大学是阿联酋本土重点研究型大学，侧重工程、能源与信息技术，主校区位于阿布扎比近郊。开放区域参观结合校史、优势学科与海湾地区留学方向介绍，适合理工留学了解与教育交流；院系接待与校内活动须按校方政策另行预约。",
    included: ["校园开放区域参观", "中文讲解", "交通衔接"],
    excluded: ["院系官方接待", "校内活动门票", "餐饮"],
    note: "大学校园位置距市区有一定车程，建议随行程一并安排用车。",
    itinerary: [
      { phase: "需求确认", text: "确认来访身份、专业方向与交流诉求，核对校园开放安排。" },
      { phase: "交通衔接", text: "用车从市区前往阿布扎比大学校区，向导陪同。" },
      { phase: "校园参观", text: "步行参观开放区域，讲解学科优势与留学方向。" },
      { phase: "行程结束", text: "送返市区或下一站点；院系接待须另行预约。" },
    ],
    related: ["AE-01", "SG-01", "JP-06"], standalone: false
  },
  {
    id: "AE-07", name: "迪拜智慧城市与龙头企业总部园区外观参访",
    city: "迪拜", region: "阿联酋 · 迪拜", country: "阿联酋", continent: "亚洲", cat: "corp",
    tags: { stars: 4, age: "business", dur: "半日", slot: "flexible" },
    price: { nego: true },
    desc: "迪拜凭借区位与开放政策聚集贸易、物流、金融科技与地产企业区域总部，滨海与谢赫扎耶德路一带总部楼宇连片。参访围绕商务区街区、总部大楼外观与公共区域展开，介绍海湾产业环境与商务机会，含交通衔接与商务沟通协助；进入企业办公区或安排会谈，须按对方安保审批提前提交访客信息。",
    included: ["参访行程规划", "交通衔接", "商务沟通协助"],
    excluded: ["企业官方接待函", "翻译同传（如需另计）", "商务餐叙"],
    note: "企业总部办公区进入需访客审批，周五部分机构不接待。",
    itinerary: [
      { phase: "需求确认", text: "确认行业方向、来访身份与对接诉求，提前提交访客信息。" },
      { phase: "交通衔接", text: "用车抵达迪拜商务片区，向导陪同。" },
      { phase: "开放区域参访", text: "参观街区与总部外观，讲解海湾产业环境与商务机会。" },
      { phase: "行程结束", text: "送抵指定地点；办公区进入与正式会谈以审批为准。" },
    ],
    related: ["SG-02", "US-02", "AE-04"], standalone: false
  },
  {
    id: "TR-05", name: "海峡大学校园参访",
    city: "伊斯坦布尔", region: "土耳其 · 伊斯坦布尔", country: "土耳其", continent: "亚洲", cat: "univ",
    tags: { stars: 4, age: "young", dur: "半日", slot: "flexible" },
    price: { nego: true },
    desc: "海峡大学坐落于伊斯坦布尔博斯普鲁斯海峡欧洲岸坡地，是土耳其知名的公立研究型大学，校园临海、林木茂密。开放区域参观结合校史、学科布局与当地高等教育环境介绍，适合学术交流与人文顺访；院系接待须按校方政策另行预约。",
    included: ["校园开放区域参观", "中文讲解", "市区交通衔接"],
    excluded: ["院系官方接待", "校内活动门票", "餐饮"],
    note: "校区临海坡路较多，建议穿舒适鞋；开放范围以校方公告为准。",
    itinerary: [
      { phase: "需求确认", text: "确认来访身份与交流诉求，核对校园开放安排。" },
      { phase: "交通衔接", text: "用车抵达海峡大学校区，向导陪同入园。" },
      { phase: "校园参观", text: "步行参观开放区域，讲解校史与学科布局。" },
      { phase: "行程结束", text: "送抵指定地点；院系接待须另行预约。" },
    ],
    related: ["TR-01", "SG-01", "JP-06"], standalone: false
  },
  {
    id: "US-07", name: "哈佛大学 / 麻省理工学院校园参访",
    city: "波士顿", region: "美国 · 波士顿", country: "美国", continent: "北美", cat: "univ",
    tags: { stars: 4, age: "young", dur: "半日", slot: "flexible" },
    price: { nego: true },
    desc: "哈佛大学与麻省理工学院位于波士顿剑桥区，分别以文理法学与工程科技学科闻名，查尔斯河两岸校园相邻。开放区域步行参观，介绍校史沿革、优势学科与留学申请脉络，适合留学考察、青年访学与亲子教育了解；进入特定学院、图书馆或参加官方导览，须按校方开放安排预约或购票。",
    included: ["校园开放区域参观", "中文讲解", "交通衔接"],
    excluded: ["特定学院 / 图书馆进入", "官方导览团费用", "餐饮"],
    note: "部分学院与图书馆受安保管理，开放区域以校方现场公告为准。",
    itinerary: [
      { phase: "需求确认", text: "确认留学方向、来访身份与同行人群，核对校园开放安排。" },
      { phase: "交通衔接", text: "用车抵达波士顿剑桥区校园，向导陪同。" },
      { phase: "校园参观", text: "步行参观开放区域，讲解校史、学科优势与留学脉络。" },
      { phase: "行程结束", text: "送抵指定地点；特定学院与官方导览以校方安排为准。" },
    ],
    related: ["US-03", "US-06", "JP-06"], standalone: false
  },
  {
    id: "US-08", name: "硅谷科技企业集群外观参访",
    city: "旧金山湾区", region: "美国 · 旧金山湾区", country: "美国", continent: "北美", cat: "corp",
    tags: { stars: 4, age: "business", dur: "半日", slot: "flexible" },
    price: { nego: true },
    desc: "旧金山湾区南部的硅谷聚集全球知名科技企业总部与研发园区，是电子信息与创新产业的标杆区域。参访围绕科技园区、企业总部外观与公共街区展开，介绍科技产业集群生态与创新文化，含商务对接沟通协助与交通衔接，适合商务考察、行业交流与团队研学；正式进入办公区、展厅或安排企业交流，须按对方安保与接待审批提前提交访客信息。",
    included: ["参访行程规划", "交通衔接", "商务沟通协助"],
    excluded: ["企业官方接待函", "办公区 / 展厅内部进入", "商务餐叙"],
    note: "科技企业办公区安保严格，访客信息与参观范围须提前报批。",
    itinerary: [
      { phase: "需求确认", text: "确认行业方向、来访身份与对接诉求，提前提交访客信息。" },
      { phase: "交通衔接", text: "用车前往旧金山湾区南部科技园区，向导陪同。" },
      { phase: "开放区域参访", text: "参观园区与总部外观，讲解科技集群生态与创新文化。" },
      { phase: "行程结束", text: "送抵指定地点；办公区进入与正式交流以企业审批为准。" },
    ],
    related: ["US-02", "US-07", "BR-19"], standalone: false
  },

  /* ==================== 全球加项 ==================== */

  {
    id: "OT-01", name: "目的地中文地陪 / 向导（按天）",
    city: "全球通用", region: "全球加项", country: "全球", continent: "全球加项", cat: "other",
    tags: { stars: 4, age: "business", dur: "每日", slot: "flexible" },
    price: { fixed: 600, unit: "每天", range: "¥480–1,200 / 天（按城市与语种）" },
    desc: "目的地中文地陪或向导按天陪同，景点讲解、沟通协助与行程节奏把控，可与用车、酒店打包安排。",
    included: ["当日向导服务", "行程内沟通协助"],
    excluded: ["向导交通与餐补", "门票", "超时服务费"],
    note: "热门城市与旺季向导档期紧张，建议随行程一并确认。",
    related: ["OT-02", "OT-06", "JP-01"], standalone: false
  },
  {
    id: "OT-02", name: "专业翻译（商务 / 陪同，按天）",
    city: "全球通用", region: "全球加项", country: "全球", continent: "全球加项", cat: "other",
    tags: { stars: 4, age: "business", dur: "每日", slot: "flexible" },
    price: { fixed: 900, unit: "每天", range: "¥680–1,800 / 天（按语种与场合）" },
    desc: "商务拜访、展会与陪同口译翻译，按语种与场合安排；同传、笔译与正式合同翻译另行报价。",
    included: ["当日陪同翻译", "沟通记录协助"],
    excluded: ["同传设备", "笔译文件", "差旅费用"],
    note: "小语种与专业领域翻译需提前排期。",
    related: ["OT-01", "US-02", "OT-03"], standalone: false
  },
  {
    id: "OT-03", name: "目的地签证协助",
    city: "全球通用", region: "全球加项", country: "全球", continent: "全球加项", cat: "other",
    tags: { stars: 4, age: "all", dur: "灵活", slot: "flexible" },
    price: { fixed: 200, unit: "每人", range: "¥150–600 / 人（按国别与类型）" },
    desc: "目的地签证材料清单核对、填表协助与流程跟进；使领馆规费与快递费按实际发生另计。",
    included: ["材料清单梳理", "填表协助", "流程进度跟进"],
    excluded: ["使领馆规费", "公证认证费", "快递与保险"],
    note: "签证结果由使领馆决定，本项为协助办理，不承诺出签。",
    related: ["OT-02", "OT-06", "EG-01"], standalone: false
  },
  {
    id: "OT-04", name: "机场贵宾厅预约",
    city: "全球通用", region: "全球加项", country: "全球", continent: "全球加项", cat: "other",
    tags: { stars: 4, age: "all", dur: "灵活", slot: "flexible" },
    price: { fixed: 320, unit: "每人", range: "¥260–680 / 人次（按机场与厅房）" },
    desc: "出发或中转机场贵宾厅预约，含休息位、简餐与饮品，按机场与航班时段安排。",
    included: ["贵宾厅入场", "基础餐饮"],
    excluded: ["酒精饮品", "淋浴间 / 会议室", "超时费"],
    note: "部分厅房按登机牌时段准入，请提供航班信息。",
    related: ["OT-05", "OT-01", "JP-03"], standalone: false
  },
  {
    id: "OT-05", name: "航班提前选座协助",
    city: "全球通用", region: "全球加项", country: "全球", continent: "全球加项", cat: "other",
    tags: { stars: 4, age: "all", dur: "灵活", slot: "flexible" },
    price: { fixed: 0, unit: "每人", range: "免费协助；航司收的选座费按实另计" },
    desc: "航班出票后协助提前选座，邻座安排与特殊需求（婴儿篮、轮椅）一并备注；航司收取的选座费用按实际另计。",
    included: ["选座需求备注", "座位安排跟进"],
    excluded: ["航司选座费", "升舱费用"],
    note: "座位最终以航司值机系统为准，热门航班不保证相邻。",
    related: ["OT-04", "OT-03", "OT-06"], standalone: false
  },
  {
    id: "OT-06", name: "全程行程规划定制",
    city: "全球通用", region: "全球加项", country: "全球", continent: "全球加项", cat: "other",
    tags: { stars: 5, age: "all", dur: "灵活", slot: "flexible" },
    price: { fixed: 0, unit: "每项", range: "规划咨询免费；确认后的产品单独报价" },
    desc: "按出行日期、人数、偏好与预算，规划目的地串联、节奏与资源清单；规划阶段不收费，确认预订后按产品单独报价。",
    included: ["行程框架建议", "资源清单梳理", "报价对比说明"],
    excluded: ["确认后的地接与门票费用", "机票与保险"],
    note: "可在搭建器中先组草稿，再发给管家获取定制报价。",
    related: ["OT-01", "OT-03", "AQ-02"], standalone: false
  },
  {
    id: "OT-07", name: "特色餐厅 / 地标餐饮预订",
    city: "全球通用", region: "全球加项", country: "全球", continent: "全球加项", cat: "other",
    tags: { stars: 4, age: "couple", dur: "傍晚", slot: "evening" },
    price: { fixed: 200, unit: "每桌", range: "¥150–800 / 桌（按餐厅档次）" },
    desc: "目的地特色餐厅、地标景观位或当地美食预约协助，可标注忌口与用餐时段；餐费按菜单实际另计。",
    included: ["餐位预订", "忌口备注", "到店指引"],
    excluded: ["餐费", "酒水", "服务费"],
    note: "热门餐厅与观景位需提前订位，周末与节假日档期紧张。",
    related: ["OT-01", "AR-01", "AE-02"], standalone: false
  },
{
  "id": "ANT-001",
  "name": "福克兰群岛、南乔治亚岛与南极半岛",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "22 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "福克兰群岛、南乔治亚岛与南极半岛，22 天 · Oct 2026。搭乘 Douglas Mawson、Greg Mortimer 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：Aurora优质客舱、阳台客舱C类、阳台客舱B类、阳台客舱A类、阳台客舱优质版、阳台客舱C类单人 等 10 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-003",
    "ANT-006"
  ],
  "standalone": false
},
{
  "id": "ANT-002",
  "name": "南极探险巡航亮点",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "12 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极探险巡航亮点，12 天 · Oct 2026 · +23 个班期。搭乘 南森号、阿蒙森号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：MA | 超大型套房、MB | 超大型套房、MC | 转角套房、MD | 大型套房、ME | 带阳台套房、MF | 转角套房 等 13 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-236",
    "ANT-001"
  ],
  "standalone": false
},
{
  "id": "ANT-003",
  "name": "循沙克尔顿的足迹",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "20 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "循沙克尔顿的足迹，20 天 · Nov 2026 · +1 个班期。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：Aurora优质客舱、阳台客舱C类、阳台客舱B类、阳台客舱A类、阳台客舱优质版、阳台客舱C类单人 等 10 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-001",
    "ANT-006"
  ],
  "standalone": false
},
{
  "id": "ANT-004",
  "name": "南极奇观：从乌斯怀亚出发的往返巡游",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "10 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极奇观：从乌斯怀亚出发的往返巡游，10 天 · Nov 2026 · +36 个班期。搭乘 智慧女神号、月亮女神号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：海景D4、海景M4、阳台D5、阳台M5、阳台D6、豪华套房 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-009",
    "ANT-027"
  ],
  "standalone": false
},
{
  "id": "ANT-005",
  "name": "30天智利峡湾、南极、南乔治亚岛与福克兰群岛之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "30 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "30天智利峡湾、南极、南乔治亚岛与福克兰群岛之旅，30 天 · Nov 2026。搭乘 Seabourn Encore、Seabourn Ovation 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房（OB）、露台套房（V1）、露台套房（V2）、露台套房（V3）、露台套房（V4）、顶层套房（PH） 等 12 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-007",
    "ANT-112"
  ],
  "standalone": false
},
{
  "id": "ANT-006",
  "name": "穿越南极圈",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "13 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "穿越南极圈，13 天 · Nov 2026 · +7 个班期。搭乘 Douglas Mawson、Greg Mortimer 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：Aurora优质客舱、阳台客舱C类、阳台客舱B类、阳台客舱A类、阳台客舱优质版、阳台客舱C类单人 等 10 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-001",
    "ANT-003"
  ],
  "standalone": false
},
{
  "id": "ANT-007",
  "name": "21天南极洲、南乔治亚与福克兰群岛",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "21 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "21天南极洲、南乔治亚与福克兰群岛，21 天 · Nov 2026 · +2 个班期。搭乘 Seabourn Encore、Seabourn Ovation 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房（OB）、露台套房（V1）、露台套房（V2）、露台套房（V3）、露台套房（V4）、顶层套房（PH） 等 12 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-005",
    "ANT-112"
  ],
  "standalone": false
},
{
  "id": "ANT-008",
  "name": "终极南乔治亚、福克兰群岛及南极半岛巡游",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "22 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "终极南乔治亚、福克兰群岛及南极半岛巡游，22 天 · Nov 2026 · +2 个班期。搭乘 传承发现者号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：3号甲板单人客舱、3号甲板豪华客舱、4号甲板豪华客舱、4号甲板豪华单人客舱、豪华阳台客舱、领航者套房 等 9 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-061",
    "ANT-170"
  ],
  "standalone": false
},
{
  "id": "ANT-009",
  "name": "追寻沙克尔顿的足迹：福克兰群岛、南乔治亚岛与南极半岛",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "19 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "追寻沙克尔顿的足迹：福克兰群岛、南乔治亚岛与南极半岛，19 天 · Nov 2026 · +4 个班期。搭乘 智慧女神号、月亮女神号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：海景D4、海景M4、阳台D5、阳台M5、阳台D6、豪华套房 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-004",
    "ANT-027"
  ],
  "standalone": false
},
{
  "id": "ANT-010",
  "name": "南极——大本营——免费露营、皮划艇、雪鞋徒步、登山、摄影工作坊",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "13 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极——大本营——免费露营、皮划艇、雪鞋徒步、登山、摄影工作坊，13 天 · Nov 2026 · +3 个班期。搭乘 奥特陆斯号、普兰修斯号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：四人舷窗、三人舷窗、双人舷窗、双人方窗、双人高级、双人豪华",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-011",
    "ANT-013"
  ],
  "standalone": false
},
{
  "id": "ANT-011",
  "name": "福克兰群岛 — 南乔治亚岛 — 南极半岛",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "19 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "福克兰群岛 — 南乔治亚岛 — 南极半岛，19 天 · Nov 2026。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：四人舷窗、三人舷窗、双人舷窗、双人方窗、双人高级、双人豪华",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-010",
    "ANT-013"
  ],
  "standalone": false
},
{
  "id": "ANT-012",
  "name": "活力南极：全包活动",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "14 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "活力南极：全包活动，14 天 · Nov 2026 · +5 个班期。搭乘 摩森号、阁默号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：Aurora优质客舱、Aurora单人客舱、阳台客舱C类、阳台客舱B类、阳台客舱A类、阳台客舱优质版 等 9 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-001",
    "ANT-003"
  ],
  "standalone": false
},
{
  "id": "ANT-013",
  "name": "威德尔海——寻觅帝企鹅之旅，含直升机",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "11 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "威德尔海——寻觅帝企鹅之旅，含直升机，11 天 · Nov 2026 · +1 个班期。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：四人舷窗、三人舷窗、双人舷窗、双人方窗、双人高级、双人豪华",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-010",
    "ANT-011"
  ],
  "standalone": false
},
{
  "id": "ANT-014",
  "name": "巴塔哥尼亚探险与南极洲威德尔海 - 邮轮与陆地之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "23 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "巴塔哥尼亚探险与南极洲威德尔海 - 邮轮与陆地之旅，23 天 · Nov 2026。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房、豪华露台套房、豪华大露台套房、全景套房、豪华全景套房、SPA套房 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-017",
    "ANT-052"
  ],
  "standalone": false
},
{
  "id": "ANT-015",
  "name": "南极探索",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "10 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极探索，10 天 · Nov 2026 · +11 个班期。搭乘 世界旅行者号、世界领航者号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：领航者套房、探索套房、旅途套房、尊选保证价、豪华地平线套房、豪华露台套房 等 14 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-016",
    "ANT-020"
  ],
  "standalone": false
},
{
  "id": "ANT-016",
  "name": "德雷克飞行与航行之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "10 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "德雷克飞行与航行之旅，10 天 · Nov 2026 · +2 个班期。搭乘 世界旅行者号、世界领航者号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：领航者套房、探索套房、旅途套房、尊选保证价、豪华地平线套房、豪华露台套房 等 14 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-015",
    "ANT-020"
  ],
  "standalone": false
},
{
  "id": "ANT-017",
  "name": "Antarctica (南极洲) and the Weddell Sea (威德尔海)",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "16 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "Antarctica (南极洲) and the Weddell Sea (威德尔海)，16 天 · Dec 2026。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房、豪华露台套房、豪华大露台套房、全景套房、豪华全景套房、SPA套房 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-014",
    "ANT-052"
  ],
  "standalone": false
},
{
  "id": "ANT-018",
  "name": "韦德尔海 - 大本营",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "13 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "韦德尔海 - 大本营，13 天 · Dec 2026。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：四人舷窗、三人舷窗、双人舷窗、双人方窗、双人高级、双人豪华 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-010",
    "ANT-011"
  ],
  "standalone": false
},
{
  "id": "ANT-019",
  "name": "南极航程",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "12 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极航程，12 天 · Dec 2026 · +40 个班期。搭乘 国家地理决心号、国家地理坚忍号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：类别01、类别02、类别03、04类别、类别05、类别06 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-022",
    "ANT-033"
  ],
  "standalone": false
},
{
  "id": "ANT-020",
  "name": "德雷克快线",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "8 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "德雷克快线，8 天 · Dec 2026 · +5 个班期。搭乘 世界旅行者号、世界领航者号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：领航者套房、探索套房、旅途套房、尊选保证价、豪华地平线套房、豪华露台套房 等 14 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-015",
    "ANT-016"
  ],
  "standalone": false
},
{
  "id": "ANT-021",
  "name": "南极探险者：与 New Scientist Discovery Tours 合作呈献",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "12 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极探险者：与 New Scientist Discovery Tours 合作呈献，12 天 · Dec 2026。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：Aurora优质客舱、Aurora单人客舱、阳台客舱C类、阳台客舱B类、阳台客舱A类、阳台客舱优质版 等 9 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-001",
    "ANT-003"
  ],
  "standalone": false
},
{
  "id": "ANT-022",
  "name": "直抵南极：航行与飞越德雷克海峡",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "10 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "直抵南极：航行与飞越德雷克海峡，10 天 · Dec 2026 · +19 个班期。搭乘 国家地理探索者号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：01类舱房、类别02、类别 03、04类、05类、06类舱房 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-019",
    "ANT-033"
  ],
  "standalone": false
},
{
  "id": "ANT-023",
  "name": "乔治王岛至乔治王岛",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "6 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "乔治王岛至乔治王岛，6 天 · Dec 2026 · +35 个班期。搭乘 银海奋进号、银风号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：船东套房、豪华套房、银色套房、主套房、签名套房、尊享露台套房 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-026",
    "ANT-030"
  ],
  "standalone": false
},
{
  "id": "ANT-024",
  "name": "南极半岛：经典航程",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "12 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极半岛：经典航程，12 天 · Dec 2026 · +9 个班期。搭乘 发现者号、海洋信天翁号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：独行旅客景观客舱、舷窗客房、海景客房、景观客舱、领航者客舱、阳台客舱 等 9 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-039",
    "ANT-045"
  ],
  "standalone": false
},
{
  "id": "ANT-025",
  "name": "企鹅与冰山的国度",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "12 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "企鹅与冰山的国度，12 天 · Dec 2026 · +8 个班期。搭乘 海精灵号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：三人套房、主甲板套房、单人套房、经典套房、优质套房、豪华套房 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-040",
    "ANT-053"
  ],
  "standalone": false
},
{
  "id": "ANT-026",
  "name": "波多威廉斯（Puerto Williams）至波多威廉斯（Puerto Williams）",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "12 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "波多威廉斯（Puerto Williams）至波多威廉斯（Puerto Williams），12 天 · Dec 2026 · +3 个班期。搭乘 银云号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：船东套房（双卧室）、豪华套房（双卧室）、皇家套房（双卧室）、船东套房、豪华套房、皇家套房 等 11 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-023",
    "ANT-030"
  ],
  "standalone": false
},
{
  "id": "ANT-027",
  "name": "南极半岛奥德赛巡游",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "11 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极半岛奥德赛巡游，11 天 · Dec 2026 · +9 个班期。搭乘 智慧女神号、月亮女神号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：海景D4、海景M4、阳台D5、阳台M5、阳台D6、豪华套房 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-004",
    "ANT-009"
  ],
  "standalone": false
},
{
  "id": "ANT-028",
  "name": "标志性南极",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "12 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "标志性南极，12 天 · Dec 2026 · +30 个班期。搭乘 北风号、南冠号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：窗景或舷窗客舱、下甲板阳台客舱、上层甲板阳台客舱、豪华套房、尊贵套房、船东套房",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-041",
    "ANT-067"
  ],
  "standalone": false
},
{
  "id": "ANT-029",
  "name": "福克兰群岛 - 南乔治亚岛 - 南极半岛 - 观鸟",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "19 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "福克兰群岛 - 南乔治亚岛 - 南极半岛 - 观鸟，19 天 · Dec 2026。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：四人舷窗、三人舷窗、双人舷窗、双人方窗、双人高级、双人豪华",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-010",
    "ANT-011"
  ],
  "standalone": false
},
{
  "id": "ANT-030",
  "name": "波多威廉斯（Puerto Williams）至波多威廉斯（Puerto Williams）",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "10 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "波多威廉斯（Puerto Williams）至波多威廉斯（Puerto Williams），10 天 · Dec 2026 · +7 个班期。搭乘 银云号、银风号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：船东套房（双卧室）、豪华套房（双卧室）、皇家套房（双卧室）、船东套房、豪华套房、皇家套房 等 11 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-023",
    "ANT-026"
  ],
  "standalone": false
},
{
  "id": "ANT-031",
  "name": "探险南极：威德尔海深度之旅（圣诞航行）",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "22 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "探险南极：威德尔海深度之旅（圣诞航行），22 天 · Dec 2026。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-043",
    "ANT-071"
  ],
  "standalone": false
},
{
  "id": "ANT-032",
  "name": "罗斯海奥德赛之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "26 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "罗斯海奥德赛之旅，26 天 · Dec 2026。搭乘 Greg Mortimer 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：阳台客舱C类、阳台客舱B类、阳台客舱A类、阳台客舱优质版、阳台客舱C类单人、阳台客舱B类单人 等 9 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-001",
    "ANT-003"
  ],
  "standalone": false
},
{
  "id": "ANT-033",
  "name": "南极直飞：8天飞越德雷克海峡",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "8 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极直飞：8天飞越德雷克海峡，8 天 · Dec 2026 · +9 个班期。搭乘 国家地理探索者号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：01类舱房、类别02、类别 03、04类、05类、06类舱房 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-019",
    "ANT-022"
  ],
  "standalone": false
},
{
  "id": "ANT-034",
  "name": "穿越南极圈",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "12 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "穿越南极圈，12 天 · Dec 2026 · +3 个班期。搭乘 世界旅行者号、世界领航者号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：领航者套房、探索套房、旅途套房、尊选保证价、豪华地平线套房、豪华露台套房 等 14 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-015",
    "ANT-016"
  ],
  "standalone": false
},
{
  "id": "ANT-035",
  "name": "探索南极半岛",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "13 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "探索南极半岛，13 天 · Dec 2026。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：舷窗客舱、4号甲板前向窗景舱、5号甲板前向窗景舱、4号甲板中船窗景舱、5号甲板中船窗景舱、阳台客舱 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-051",
    "ANT-123"
  ],
  "standalone": false
},
{
  "id": "ANT-036",
  "name": "南极全览",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "23 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极全览，23 天 · Dec 2026 · +3 个班期。搭乘 Douglas Mawson、Greg Mortimer 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：Aurora优质客舱、Aurora单人客舱、阳台客舱C类、阳台客舱B类、阳台客舱A类、阳台客舱优质版 等 9 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-001",
    "ANT-003"
  ],
  "standalone": false
},
{
  "id": "ANT-037",
  "name": "南极探险家:探索第七大陆",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "12 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极探险家:探索第七大陆，12 天 · Dec 2026 · +17 个班期。搭乘 无极号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：Solo全景舱、探险三人舱、阳台套房、探险者套房、豪华阳台套房、露台套房 等 9 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-038",
    "ANT-074"
  ],
  "standalone": false
},
{
  "id": "ANT-038",
  "name": "南极探险家:探索第七大陆",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "11 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极探险家:探索第七大陆，11 天 · Dec 2026 · +26 个班期。搭乘 世界航海家号、海洋探索者号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：单人工作室、单人露台工作室、豪华露台前向舱、阳台客舱、露台套房、顶层套房 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-037",
    "ANT-074"
  ],
  "standalone": false
},
{
  "id": "ANT-039",
  "name": "南极圣诞季",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "11 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极圣诞季，11 天 · Dec 2026。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：单人客舱（G类）、舷窗客舱（D类）、三人客舱（F类）、法式阳台客舱（E类）、单人法式阳台客舱、阳台客舱（C类） 等 11 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-024",
    "ANT-045"
  ],
  "standalone": false
},
{
  "id": "ANT-040",
  "name": "南极圣诞之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "12 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极圣诞之旅，12 天 · Dec 2026 · +1 个班期。搭乘 海精灵号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：三人套房、主甲板套房、单人套房、经典套房、优质套房、豪华套房 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-025",
    "ANT-053"
  ],
  "standalone": false
},
{
  "id": "ANT-041",
  "name": "南方大环线",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "19 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南方大环线，19 天 · Dec 2026 · +8 个班期。搭乘 北风号、天琴号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：窗景或舷窗客舱、下甲板阳台客舱、上层甲板阳台客舱、豪华套房、尊贵套房、船东套房",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-028",
    "ANT-067"
  ],
  "standalone": false
},
{
  "id": "ANT-042",
  "name": "南极直飞：飞越德雷克海峡",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "10 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极直飞：飞越德雷克海峡，10 天 · Dec 2026。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：01类舱房、02类舱房、03号舱房、04类舱房、类别05、06类套房",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-019",
    "ANT-022"
  ],
  "standalone": false
},
{
  "id": "ANT-043",
  "name": "从海角到海角的南极探险（圣诞巡航）：两大洲之间的终极冒险",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "22 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "从海角到海角的南极探险（圣诞巡航）：两大洲之间的终极冒险，22 天 · Dec 2026。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：带阳台豪华套房、豪华套房",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-031",
    "ANT-071"
  ],
  "standalone": false
},
{
  "id": "ANT-044",
  "name": "波多威廉斯（Puerto Williams）至波多威廉斯（Puerto Williams）",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "15 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "波多威廉斯（Puerto Williams）至波多威廉斯（Puerto Williams），15 天 · Dec 2026 · +3 个班期。搭乘 银云号、银风号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：船东套房（双卧室）、豪华套房（双卧室）、皇家套房（双卧室）、船东套房、豪华套房、皇家套房 等 11 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-023",
    "ANT-026"
  ],
  "standalone": false
},
{
  "id": "ANT-045",
  "name": "福克兰群岛、南乔治亚岛与南极圈延展之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "23 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "福克兰群岛、南乔治亚岛与南极圈延展之旅，23 天 · Dec 2026 · +1 个班期。搭乘 海洋信天翁号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：单人客舱（G类）、舷窗客舱（D类）、三人客舱（F类）、法式阳台客舱（E类）、单人法式阳台客舱、阳台客舱（C类） 等 12 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-024",
    "ANT-039"
  ],
  "standalone": false
},
{
  "id": "ANT-046",
  "name": "航向南极圈",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "14 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "航向南极圈，14 天 · Dec 2026 · +7 个班期。搭乘 月亮女神号、织女星号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：海景D4、海景M4、阳台D5、阳台M5、阳台D6、豪华套房 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-004",
    "ANT-009"
  ],
  "standalone": false
},
{
  "id": "ANT-047",
  "name": "跨越南极圈的新年之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "13 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "跨越南极圈的新年之旅，13 天 · Dec 2026。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：单人客舱（G类）、舷窗客舱（D类）、三人客舱（F类）、法式阳台客舱（E类）、单人法式阳台客舱、阳台客舱（C类） 等 11 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-024",
    "ANT-039"
  ],
  "standalone": false
},
{
  "id": "ANT-048",
  "name": "南极——探索与学习之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "11 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极——探索与学习之旅，11 天 · Dec 2026 · +1 个班期。搭乘 宏迪斯号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：四人舷窗、三人舷窗、双人舷窗、双人方窗、双人高级、双人豪华 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-010",
    "ANT-011"
  ],
  "standalone": false
},
{
  "id": "ANT-049",
  "name": "福克兰群岛 - 南乔治亚 - 南极洲",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "19 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "福克兰群岛 - 南乔治亚 - 南极洲，19 天 · Dec 2026 · +4 个班期。搭乘 奥特陆斯号、宏迪斯号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：四人舷窗、三人舷窗、双人舷窗、双人方窗、双人高级、双人豪华",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-010",
    "ANT-011"
  ],
  "standalone": false
},
{
  "id": "ANT-050",
  "name": "直达南极：飞越德雷克海峡",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "9 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "直达南极：飞越德雷克海峡，9 天 · Dec 2026 · +23 个班期。搭乘 国家地理猎户座号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：01类舱房、02类舱房、03号舱房、04类舱房、类别05、06类套房",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-019",
    "ANT-022"
  ],
  "standalone": false
},
{
  "id": "ANT-051",
  "name": "穿越南极圈：探索极境之南，深入南极半岛与长城站",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "14 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "穿越南极圈：探索极境之南，深入南极半岛与长城站，14 天 · Dec 2026 · +5 个班期。搭乘 海神号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：舷窗客舱、4号甲板前向窗景舱、5号甲板前向窗景舱、4号甲板中船窗景舱、5号甲板中船窗景舱、阳台客舱 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-035",
    "ANT-123"
  ],
  "standalone": false
},
{
  "id": "ANT-052",
  "name": "南极深度之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "13 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极深度之旅，13 天 · Dec 2026 · +13 个班期。搭乘 圣境艾肯号、日月合朔Ⅰ号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房、豪华露台套房、豪华大露台套房、全景套房、豪华全景套房、SPA套房 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-014",
    "ANT-017"
  ],
  "standalone": false
},
{
  "id": "ANT-053",
  "name": "南极跨年之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "12 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极跨年之旅，12 天 · Dec 2026 · +1 个班期。搭乘 海精灵号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：三人套房、主甲板套房、单人套房、经典套房、优质套房、豪华套房 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-025",
    "ANT-040"
  ],
  "standalone": false
},
{
  "id": "ANT-054",
  "name": "延长版跨越南极圈",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "14 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "延长版跨越南极圈，14 天 · Dec 2026。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：独行旅客景观客舱、舷窗客房、海景客房、景观客舱、领航者客舱、阳台客舱 等 9 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-024",
    "ANT-039"
  ],
  "standalone": false
},
{
  "id": "ANT-055",
  "name": "南极精神",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "12 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极精神，12 天 · Dec 2026 · +3 个班期。搭乘 Douglas Mawson、Greg Mortimer 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：Aurora优质客舱、阳台客舱C类、阳台客舱B类、阳台客舱A类、阳台客舱优质版、阳台客舱C类单人 等 10 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-001",
    "ANT-003"
  ],
  "standalone": false
},
{
  "id": "ANT-056",
  "name": "南极洲 - 探险与学习 + 长距离远足",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "11 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极洲 - 探险与学习 + 长距离远足，11 天 · Dec 2026 · +1 个班期。搭乘 普兰修斯号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：四人舷窗、三人舷窗、双人舷窗、双人方窗、双人高级、双人豪华",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-010",
    "ANT-011"
  ],
  "standalone": false
},
{
  "id": "ANT-057",
  "name": "乔治王岛至威廉姆斯港",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "9 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "乔治王岛至威廉姆斯港，9 天 · Dec 2026 · +17 个班期。搭乘 银云号、银海奋进号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：船东套房（双卧室）、豪华套房（双卧室）、皇家套房（双卧室）、船东套房、豪华套房、皇家套房 等 11 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-023",
    "ANT-026"
  ],
  "standalone": false
},
{
  "id": "ANT-058",
  "name": "乔治王岛至威廉姆斯港",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "13 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "乔治王岛至威廉姆斯港，13 天 · Jan 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：船东套房、豪华套房、银色套房、主套房、签名套房、尊享露台套房 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-023",
    "ANT-026"
  ],
  "standalone": false
},
{
  "id": "ANT-059",
  "name": "南极大冒险",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "19 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极大冒险，19 天 · Jan 2027。搭乘 世界旅行者号、世界领航者号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：领航者套房、探索套房、旅途套房、尊选保证价、豪华地平线套房、豪华露台套房 等 14 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-015",
    "ANT-016"
  ],
  "standalone": false
},
{
  "id": "ANT-060",
  "name": "经典南极空海之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "8 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "经典南极空海之旅，8 天 · Jan 2027 · +92 个班期。搭乘 麦哲伦发现者号、麦哲伦探索者号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：豪华露台套房、单人露台舱",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-096",
    "ANT-118"
  ],
  "standalone": false
},
{
  "id": "ANT-061",
  "name": "追随斯科特与沙克尔顿的足迹",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "28 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "追随斯科特与沙克尔顿的足迹，28 天 · Jan 2027 · +3 个班期。搭乘 传承冒险者号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：主甲板三人舱、主甲板单人舱、豪华三人舱、4号甲板豪华舱、5号甲板豪华舱、豪华单人舱 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-008",
    "ANT-170"
  ],
  "standalone": false
},
{
  "id": "ANT-062",
  "name": "威廉姆斯港至乔治王岛",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "9 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "威廉姆斯港至乔治王岛，9 天 · Jan 2027 · +15 个班期。搭乘 银风号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：船东套房（双卧室）、豪华套房（双卧室）、皇家套房（双卧室）、船东套房、豪华套房、皇家套房 等 11 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-023",
    "ANT-026"
  ],
  "standalone": false
},
{
  "id": "ANT-063",
  "name": "南极、福克兰群岛与南乔治亚往返游轮",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "18 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极、福克兰群岛与南乔治亚往返游轮，18 天 · Jan 2027 · +1 个班期。搭乘 智慧女神号、织女星号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：海景D4、海景M4、阳台D5、阳台M5、阳台D6、豪华套房 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-004",
    "ANT-009"
  ],
  "standalone": false
},
{
  "id": "ANT-064",
  "name": "南极野生动物探险之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "21 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极野生动物探险之旅，21 天 · Jan 2027 · +2 个班期。搭乘 海精灵号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：三人套房、主甲板套房、单人套房、经典套房、优质套房、豪华套房 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-025",
    "ANT-040"
  ],
  "standalone": false
},
{
  "id": "ANT-065",
  "name": "南极探险者快线",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "9 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极探险者快线，9 天 · Jan 2027。搭乘 Douglas Mawson、Greg Mortimer 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：Aurora优质客舱、Aurora单人客舱、阳台客舱C类、阳台客舱B类、阳台客舱A类、阳台客舱优质版 等 9 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-001",
    "ANT-003"
  ],
  "standalone": false
},
{
  "id": "ANT-066",
  "name": "史诗南极:穿越第七大陆",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "33 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "史诗南极:穿越第七大陆，33 天 · Jan 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：阳台客舱C类、阳台客舱B类、阳台客舱A类、阳台客舱优质版、阳台客舱C类单人、阳台客舱B类单人 等 9 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-001",
    "ANT-003"
  ],
  "standalone": false
},
{
  "id": "ANT-067",
  "name": "标志性南极洲",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "11 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "标志性南极洲，11 天 · Jan 2027 · +2 个班期。搭乘 南冠号、天琴号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：窗景或舷窗客舱、下甲板阳台客舱、上层甲板阳台客舱、豪华套房、尊贵套房、船东套房",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-028",
    "ANT-041"
  ],
  "standalone": false
},
{
  "id": "ANT-068",
  "name": "南极洲、南乔治亚与福克兰群岛",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "20 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极洲、南乔治亚与福克兰群岛，20 天 · Jan 2027 · +3 个班期。搭乘 日月合朔Ⅰ号、日月合朔Ⅱ号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房、豪华露台套房、豪华大露台套房、全景套房、豪华全景套房、SPA套房 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-014",
    "ANT-017"
  ],
  "standalone": false
},
{
  "id": "ANT-069",
  "name": "福克兰群岛、南乔治亚与南极洲",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "20 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "福克兰群岛、南乔治亚与南极洲，20 天 · Jan 2027 · +3 个班期。搭乘 发现者号、海洋信天翁号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：独行旅客景观客舱、舷窗客房、海景客房、景观客舱、领航者客舱、阳台客舱 等 9 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-024",
    "ANT-039"
  ],
  "standalone": false
},
{
  "id": "ANT-070",
  "name": "追寻南极圈",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "16 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "追寻南极圈，16 天 · Jan 2027 · +7 个班期。搭乘 国家地理决心号、国家地理坚忍号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：类别01、类别02、类别03、04类别、类别05、类别06 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-019",
    "ANT-022"
  ],
  "standalone": false
},
{
  "id": "ANT-071",
  "name": "南极探险：南极圈",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "20 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极探险：南极圈，20 天 · Jan 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-031",
    "ANT-043"
  ],
  "standalone": false
},
{
  "id": "ANT-072",
  "name": "南极半岛:探险家的远征",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "11 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极半岛:探险家的远征，11 天 · Jan 2027 · +8 个班期。搭乘 海洋信天翁号、海洋胜利号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：单人客舱（G类）、舷窗客舱（D类）、三人客舱（F类）、法式阳台客舱（E类）、单人法式阳台客舱、阳台客舱（C类） 等 12 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-024",
    "ANT-039"
  ],
  "standalone": false
},
{
  "id": "ANT-073",
  "name": "南极半岛：飞越德雷克海峡",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "10 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极半岛：飞越德雷克海峡，10 天 · Jan 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：Aurora优质客舱、Aurora单人客舱、阳台客舱C类、阳台客舱B类、阳台客舱A类、阳台客舱优质版 等 9 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-001",
    "ANT-003"
  ],
  "standalone": false
},
{
  "id": "ANT-074",
  "name": "南极半岛：穿越南极圈",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "14 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极半岛：穿越南极圈，14 天 · Jan 2027 · +3 个班期。搭乘 世界航海家号、海洋探索者号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房、无限套房、优质套房、豪华套房、船东套房",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-037",
    "ANT-038"
  ],
  "standalone": false
},
{
  "id": "ANT-075",
  "name": "别林斯高晋海／彼得一世岛 + 埃尔斯沃思地——含直升机",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "25 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "别林斯高晋海／彼得一世岛 + 埃尔斯沃思地——含直升机，25 天 · Jan 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：四人舷窗、三人舷窗、双人舷窗、双人方窗、双人高级、双人豪华",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-010",
    "ANT-011"
  ],
  "standalone": false
},
{
  "id": "ANT-076",
  "name": "南极快线：南下乘船，北归乘机",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "10 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极快线：南下乘船，北归乘机，10 天 · Jan 2027 · +8 个班期。搭乘 世界航海家号、海洋探索者号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：单人工作室、单人露台工作室、豪华露台前向舱、阳台客舱、露台套房、顶层套房 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-037",
    "ANT-038"
  ],
  "standalone": false
},
{
  "id": "ANT-077",
  "name": "巴塔哥尼亚、福克兰群岛、南乔治亚岛与南极探索之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "25 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "巴塔哥尼亚、福克兰群岛、南乔治亚岛与南极探索之旅，25 天 · Jan 2027 · +2 个班期。搭乘 国家地理决心号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：类别01、类别02、类别03、类别04、类别05、类别06 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-019",
    "ANT-022"
  ],
  "standalone": false
},
{
  "id": "ANT-078",
  "name": "史诗南极：福克兰群岛、南乔治亚岛与穿越南极圈",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "23 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "史诗南极：福克兰群岛、南乔治亚岛与穿越南极圈，23 天 · Jan 2027 · +2 个班期。搭乘 无极号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：Solo全景舱、探险三人舱、阳台套房、探险者套房、豪华阳台套房、露台套房 等 9 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-037",
    "ANT-038"
  ],
  "standalone": false
},
{
  "id": "ANT-079",
  "name": "南极：白色大陆——携手 Smithsonian Journeys",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "12 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极：白色大陆——携手 Smithsonian Journeys，12 天 · Jan 2027 · +2 个班期。搭乘 L'Austral、北风号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：窗景或舷窗客舱、下甲板阳台客舱、上层甲板阳台客舱、豪华套房、尊贵套房、船东套房",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-028",
    "ANT-041"
  ],
  "standalone": false
},
{
  "id": "ANT-080",
  "name": "南极远征：威德尔海航程",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "12 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极远征：威德尔海航程，12 天 · Jan 2027 · +5 个班期。搭乘 智慧女神号、月亮女神号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：海景D4、海景M4、阳台D5、阳台M5、阳台D6、豪华套房 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-004",
    "ANT-009"
  ],
  "standalone": false
},
{
  "id": "ANT-081",
  "name": "南极洲、阿根廷和巴西精华之旅 - 邮轮与陆地行程",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "21 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极洲、阿根廷和巴西精华之旅 - 邮轮与陆地行程，21 天 · Jan 2027 · +2 个班期。搭乘 圣境艾肯号、日月合朔Ⅰ号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房、豪华露台套房、豪华大露台套房、全景套房、豪华全景套房、SPA套房 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-014",
    "ANT-017"
  ],
  "standalone": false
},
{
  "id": "ANT-082",
  "name": "威廉斯港至蓬塔阿雷纳斯",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "15 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "威廉斯港至蓬塔阿雷纳斯，15 天 · Jan 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：船东套房（双卧室）、豪华套房（双卧室）、皇家套房（双卧室）、船东套房、豪华套房、皇家套房 等 11 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-023",
    "ANT-026"
  ],
  "standalone": false
},
{
  "id": "ANT-083",
  "name": "穿越南极圈",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "13 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "穿越南极圈，13 天 · Jan 2027 · +4 个班期。搭乘 发现者号、海洋信天翁号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：单人客舱（G类）、舷窗客舱（D类）、三人客舱（F类）、法式阳台客舱（E类）、单人法式阳台客舱、阳台客舱（C类） 等 12 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-024",
    "ANT-039"
  ],
  "standalone": false
},
{
  "id": "ANT-084",
  "name": "南极特快：跨越南极圈",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "11 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极特快：跨越南极圈，11 天 · Jan 2027 · +2 个班期。搭乘 世界航海家号、海洋探索者号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：单人工作室、单人露台工作室、豪华露台前向舱、阳台客舱、露台套房、顶层套房 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-037",
    "ANT-038"
  ],
  "standalone": false
},
{
  "id": "ANT-085",
  "name": "南极探险：野生动物世界(深度版)",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "20 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极探险：野生动物世界(深度版)，20 天 · Jan 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-031",
    "ANT-043"
  ],
  "standalone": false
},
{
  "id": "ANT-086",
  "name": "斯科特与沙克尔顿的南极 - 罗斯海探险",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "22 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "斯科特与沙克尔顿的南极 - 罗斯海探险，22 天 · Jan 2027 · +2 个班期。搭乘 Le Soléal、日丽号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：窗景或舷窗客舱、下甲板阳台客舱、上层甲板阳台客舱、豪华套房、尊贵套房、船东套房",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-028",
    "ANT-041"
  ],
  "standalone": false
},
{
  "id": "ANT-087",
  "name": "南极洲：镜头之下",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "12 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极洲：镜头之下，12 天 · Jan 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：Aurora优质客舱、阳台客舱C类、阳台客舱B类、阳台客舱A类、阳台客舱优质版、阳台客舱C类单人 等 10 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-001",
    "ANT-003"
  ],
  "standalone": false
},
{
  "id": "ANT-088",
  "name": "跨越南纬 66º",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "15 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "跨越南纬 66º，15 天 · Jan 2027 · +1 个班期。搭乘 海精灵号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：三人套房、主甲板套房、单人套房、经典套房、优质套房、豪华套房 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-025",
    "ANT-040"
  ],
  "standalone": false
},
{
  "id": "ANT-089",
  "name": "终极南极圈穿越",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "15 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "终极南极圈穿越，15 天 · Jan 2027 · +2 个班期。搭乘 发现者号、海洋信天翁号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：独行旅客景观客舱、舷窗客房、海景客房、景观客舱、领航者客舱、阳台客舱 等 9 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-024",
    "ANT-039"
  ],
  "standalone": false
},
{
  "id": "ANT-090",
  "name": "终极之旅：巴塔哥尼亚、阿根廷、巴西与南极——巡游与陆地之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "29 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "终极之旅：巴塔哥尼亚、阿根廷、巴西与南极——巡游与陆地之旅，29 天 · Jan 2027 · +4 个班期。搭乘 圣境艾肯号、日月合朔Ⅰ号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房、豪华露台套房、豪华大露台套房、全景套房、豪华全景套房、SPA套房 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-014",
    "ANT-017"
  ],
  "standalone": false
},
{
  "id": "ANT-091",
  "name": "巴塔哥尼亚与南极奇观 - 邮轮与陆地之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "20 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "巴塔哥尼亚与南极奇观 - 邮轮与陆地之旅，20 天 · Jan 2027 · +1 个班期。搭乘 日月合朔Ⅰ号、日月合朔Ⅱ号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房、豪华露台套房、豪华大露台套房、全景套房、豪华全景套房、SPA套房 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-014",
    "ANT-017"
  ],
  "standalone": false
},
{
  "id": "ANT-092",
  "name": "南极半环航探险：当代最伟大的壮举之一",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "31 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极半环航探险：当代最伟大的壮举之一，31 天 · Feb 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-031",
    "ANT-043"
  ],
  "standalone": false
},
{
  "id": "ANT-093",
  "name": "蓬塔阿雷纳斯至威廉姆斯港",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "10 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "蓬塔阿雷纳斯至威廉姆斯港，10 天 · Feb 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：船东套房（双卧室）、豪华套房（双卧室）、皇家套房（双卧室）、船东套房、豪华套房、皇家套房 等 11 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-023",
    "ANT-026"
  ],
  "standalone": false
},
{
  "id": "ANT-094",
  "name": "南极快线：飞往南方，扬帆北归",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "9 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极快线：飞往南方，扬帆北归，9 天 · Feb 2027 · +9 个班期。搭乘 世界航海家号、海洋探索者号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：单人工作室、单人露台工作室、豪华露台前向舱、阳台客舱、露台套房、顶层套房 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-037",
    "ANT-038"
  ],
  "standalone": false
},
{
  "id": "ANT-095",
  "name": "从乌斯怀亚至但尼丁的终极南极冒险",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "34 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "从乌斯怀亚至但尼丁的终极南极冒险，34 天 · Feb 2027 · +1 个班期。搭乘 智慧女神号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：海景D4、海景M4、阳台D5、阳台M5、阳台D6、豪华套房 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-004",
    "ANT-009"
  ],
  "standalone": false
},
{
  "id": "ANT-096",
  "name": "极地圈空海联游",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "10 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "极地圈空海联游，10 天 · Feb 2027 · +5 个班期。搭乘 麦哲伦发现者号、麦哲伦探索者号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：豪华露台舱、豪华露台套房",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-060",
    "ANT-118"
  ],
  "standalone": false
},
{
  "id": "ANT-097",
  "name": "南极、阿根廷与巴西精华之旅 - 邮轮与陆地行程",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "22 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极、阿根廷与巴西精华之旅 - 邮轮与陆地行程，22 天 · Feb 2027 · +1 个班期。搭乘 圣境艾肯号、日月合朔Ⅰ号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房、豪华露台套房、豪华大露台套房、全景套房、豪华全景套房、SPA套房 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-014",
    "ANT-017"
  ],
  "standalone": false
},
{
  "id": "ANT-098",
  "name": "遥远的威德尔海探索者——含直升机",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "28 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "遥远的威德尔海探索者——含直升机，28 天 · Feb 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：四人舷窗、三人舷窗、双人舷窗、双人方窗、双人高级、双人豪华",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-010",
    "ANT-011"
  ],
  "standalone": false
},
{
  "id": "ANT-099",
  "name": "南极洲、南乔治亚岛与福克兰群岛",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "22 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极洲、南乔治亚岛与福克兰群岛，22 天 · Feb 2027 · +2 个班期。搭乘 国家地理决心号、国家地理坚忍号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：类别01、类别02、类别03、04类别、类别05、类别06 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-019",
    "ANT-022"
  ],
  "standalone": false
},
{
  "id": "ANT-100",
  "name": "极南之地的企鹅:福克兰群岛、南乔治亚与南极洲",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "20 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "极南之地的企鹅:福克兰群岛、南乔治亚与南极洲，20 天 · Feb 2027 · +2 个班期。搭乘 海洋探索者号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：单人工作室、单人露台工作室、豪华露台前向舱、阳台客舱、露台套房、顶层套房 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-037",
    "ANT-038"
  ],
  "standalone": false
},
{
  "id": "ANT-101",
  "name": "南极快线：飞越德雷克海峡",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "8 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极快线：飞越德雷克海峡，8 天 · Feb 2027 · +12 个班期。搭乘 世界航海家号、海洋探索者号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房、无限套房、优质套房、豪华套房、船东套房",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-037",
    "ANT-038"
  ],
  "standalone": false
},
{
  "id": "ANT-102",
  "name": "远征南极洲：南极圈（深度之旅）",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "20 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "远征南极洲：南极圈（深度之旅），20 天 · Feb 2027 · +1 个班期。搭乘 汉萨灵感号、汉萨精神号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-031",
    "ANT-043"
  ],
  "standalone": false
},
{
  "id": "ANT-103",
  "name": "福克兰群岛——南乔治亚岛——象岛——南极——极圈",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "23 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "福克兰群岛——南乔治亚岛——象岛——南极——极圈，23 天 · Feb 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：四人舷窗、三人舷窗、双人舷窗、双人方窗、双人高级、双人豪华 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-010",
    "ANT-011"
  ],
  "standalone": false
},
{
  "id": "ANT-104",
  "name": "直升机探索南极：跨越南极圈与南极半岛",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "14 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "直升机探索南极：跨越南极圈与南极半岛，14 天 · Feb 2027 · +3 个班期。搭乘 无极号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：Solo全景舱、探险三人舱、阳台套房、探险者套房、豪华阳台套房、露台套房 等 9 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-037",
    "ANT-038"
  ],
  "standalone": false
},
{
  "id": "ANT-105",
  "name": "终极南极洲与智利南部峡湾",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "29 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "终极南极洲与智利南部峡湾，29 天 · Feb 2027 · +1 个班期。搭乘 圣境艾肯号、日月合朔Ⅰ号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房、豪华露台套房、豪华大露台套房、全景套房、豪华全景套房、SPA套房 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-014",
    "ANT-017"
  ],
  "standalone": false
},
{
  "id": "ANT-106",
  "name": "南极洲与巴塔哥尼亚：传奇冰川与史诗峡湾",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "18 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极洲与巴塔哥尼亚：传奇冰川与史诗峡湾，18 天 · Feb 2027 · +2 个班期。搭乘 国家地理决心号、国家地理探索者号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：类别01、类别02、类别03、类别04、类别05、类别06 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-019",
    "ANT-022"
  ],
  "standalone": false
},
{
  "id": "ANT-107",
  "name": "布宜诺斯艾利斯至瓦尔帕莱索",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "16 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "布宜诺斯艾利斯至瓦尔帕莱索，16 天 · Feb 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：船东套房（双卧室）、Otium套房、船东套房、豪华套房、银色套房、主套房 等 14 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-023",
    "ANT-026"
  ],
  "standalone": false
},
{
  "id": "ANT-108",
  "name": "探索最后一片大陆",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "12 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "探索最后一片大陆，12 天 · Feb 2027 · +7 个班期。搭乘 世界旅行者号、世界领航者号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：领航者套房、探索套房、旅途套房、尊选保证价、豪华地平线套房、豪华露台套房 等 14 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-015",
    "ANT-016"
  ],
  "standalone": false
},
{
  "id": "ANT-109",
  "name": "南极女性探险:飞越德雷克海峡",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "10 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极女性探险:飞越德雷克海峡，10 天 · Feb 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：Aurora优质客舱、阳台客舱C类、阳台客舱B类、阳台客舱A类、阳台客舱优质版、阳台客舱C类单人 等 10 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-001",
    "ANT-003"
  ],
  "standalone": false
},
{
  "id": "ANT-110",
  "name": "The Great Austral Loop（南方大环线）",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "20 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "The Great Austral Loop（南方大环线），20 天 · Feb 2027 · +2 个班期。搭乘 L'Austral、北风号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：窗景或舷窗客舱、下甲板阳台客舱、上层甲板阳台客舱、豪华套房、尊贵套房、船东套房",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-028",
    "ANT-041"
  ],
  "standalone": false
},
{
  "id": "ANT-111",
  "name": "南极半岛：探险家的探索之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "11 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极半岛：探险家的探索之旅，11 天 · Feb 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：单人客舱（G类）、舷窗客舱（D类）、三人客舱（F类）、法式阳台客舱（E类）、单人法式阳台客舱、阳台客舱（C类） 等 12 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-024",
    "ANT-039"
  ],
  "standalone": false
},
{
  "id": "ANT-112",
  "name": "66 天从斯科舍弧到富有传奇色彩的西班牙   海岸",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "66 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "66 天从斯科舍弧到富有传奇色彩的西班牙   海岸，66 天 · Mar 2027。搭乘 Seabourn Encore、Seabourn Ovation 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房（OB）、露台套房（V1）、露台套房（V2）、露台套房（V3）、露台套房（V4）、顶层套房（PH） 等 12 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-005",
    "ANT-007"
  ],
  "standalone": false
},
{
  "id": "ANT-113",
  "name": "56天斯科舍弧、加那利群岛与西班牙之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "56 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "56天斯科舍弧、加那利群岛与西班牙之旅，56 天 · Mar 2027。搭乘 Seabourn Encore、Seabourn Ovation 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房（OB）、露台套房（V1）、露台套房（V2）、露台套房（V3）、露台套房（V4）、顶层套房（PH） 等 12 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-005",
    "ANT-007"
  ],
  "standalone": false
},
{
  "id": "ANT-114",
  "name": "21天终极南极洲、福克兰群岛与南乔治亚",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "21 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "21天终极南极洲、福克兰群岛与南乔治亚，21 天 · Mar 2027 · +10 个班期。搭乘 Seabourn Encore、Seabourn Ovation 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房（OB）、露台套房（V1）、露台套房（V2）、露台套房（V3）、露台套房（V4）、顶层套房（PH） 等 12 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-005",
    "ANT-007"
  ],
  "standalone": false
},
{
  "id": "ANT-115",
  "name": "野性南极——威德尔海之旅：与 New Scientist Discovery Tours 合作",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "13 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "野性南极——威德尔海之旅：与 New Scientist Discovery Tours 合作，13 天 · Mar 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：Aurora优质客舱、阳台客舱C类、阳台客舱B类、阳台客舱A类、阳台客舱优质版、阳台客舱C类单人 等 10 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-001",
    "ANT-003"
  ],
  "standalone": false
},
{
  "id": "ANT-116",
  "name": "南极——威德尔海探索者",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "11 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极——威德尔海探索者，11 天 · Mar 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：四人舷窗、三人舷窗、双人舷窗、双人方窗、双人高级、双人豪华",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-010",
    "ANT-011"
  ],
  "standalone": false
},
{
  "id": "ANT-117",
  "name": "35 天史诗南极、福克兰群岛及南乔治亚岛",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "35 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "35 天史诗南极、福克兰群岛及南乔治亚岛，35 天 · Mar 2027。搭乘 Seabourn Encore、Seabourn Ovation 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房（OB）、露台套房（V1）、露台套房（V2）、露台套房（V3）、露台套房（V4）、顶层套房（PH） 等 12 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-005",
    "ANT-007"
  ],
  "standalone": false
},
{
  "id": "ANT-118",
  "name": "南极特快空海之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "7 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极特快空海之旅，7 天 · Mar 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-060",
    "ANT-096"
  ],
  "standalone": false
},
{
  "id": "ANT-119",
  "name": "南极观鲸季之最",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "12 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极观鲸季之最，12 天 · Mar 2027。搭乘 发现者号、海洋信天翁号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：独行旅客景观客舱、舷窗客房、海景客房、景观客舱、领航者客舱、阳台客舱 等 9 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-024",
    "ANT-039"
  ],
  "standalone": false
},
{
  "id": "ANT-120",
  "name": "威廉斯港至布宜诺斯艾利斯",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "21 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "威廉斯港至布宜诺斯艾利斯，21 天 · Mar 2027 · +1 个班期。搭乘 银海奋进号、银风号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：船东套房、豪华套房、银色套房、主套房、签名套房、尊享露台套房 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-023",
    "ANT-026"
  ],
  "standalone": false
},
{
  "id": "ANT-121",
  "name": "南极海洋哺乳动物：鲸与海豹的世界",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "11 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极海洋哺乳动物：鲸与海豹的世界，11 天 · Mar 2027 · +1 个班期。搭乘 世界航海家号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房、无限套房、优质套房、豪华套房、船东套房",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-037",
    "ANT-038"
  ],
  "standalone": false
},
{
  "id": "ANT-122",
  "name": "南极——极圈——深入南方探索之旅——南极光/南方极光",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "13 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极——极圈——深入南方探索之旅——南极光/南方极光，13 天 · Mar 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：四人舷窗、三人舷窗、双人舷窗、双人方窗、双人高级、双人豪华",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-010",
    "ANT-011"
  ],
  "standalone": false
},
{
  "id": "ANT-123",
  "name": "南极三岛季末远征：极地日落与鲸鱼季的深度探险",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "21 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极三岛季末远征：极地日落与鲸鱼季的深度探险，21 天 · Mar 2027 · +1 个班期。搭乘 海神号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：舷窗客舱、4号甲板前向窗景舱、5号甲板前向窗景舱、4号甲板中船窗景舱、5号甲板中船窗景舱、阳台客舱 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-035",
    "ANT-051"
  ],
  "standalone": false
},
{
  "id": "ANT-124",
  "name": "南极洲与南乔治亚空中巡航",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "18 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极洲与南乔治亚空中巡航，18 天 · Mar 2027 · +2 个班期。搭乘 麦哲伦发现者号、麦哲伦探索者号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：豪华露台舱",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-060",
    "ANT-096"
  ],
  "standalone": false
},
{
  "id": "ANT-125",
  "name": "南极——观鲸探索与学习之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "11 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极——观鲸探索与学习之旅，11 天 · Mar 2027 · +2 个班期。搭乘 奥特陆斯号、宏迪斯号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：四人舷窗、三人舷窗、双人舷窗、双人方窗、双人高级、双人豪华 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-010",
    "ANT-011"
  ],
  "standalone": false
},
{
  "id": "ANT-126",
  "name": "南乔治亚、福克兰群岛与南极奥德赛之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "21 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南乔治亚、福克兰群岛与南极奥德赛之旅，21 天 · Mar 2027 · +2 个班期。搭乘 摩森号、阁默号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：Aurora优质客舱、Aurora单人客舱、阳台客舱C类、阳台客舱B类、阳台客舱A类、阳台客舱优质版 等 9 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-001",
    "ANT-003"
  ],
  "standalone": false
},
{
  "id": "ANT-127",
  "name": "南大西洋游轮：从南极到南非",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "21 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南大西洋游轮：从南极到南非，21 天 · Mar 2027 · +2 个班期。搭乘 月亮女神号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：海景D4、海景M4、阳台D5、阳台M5、阳台D6、豪华套房 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-004",
    "ANT-009"
  ],
  "standalone": false
},
{
  "id": "ANT-128",
  "name": "南极鲸鱼季",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "11 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极鲸鱼季，11 天 · Mar 2027 · +1 个班期。搭乘 发现者号、海洋信天翁号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：单人客舱（G类）、舷窗客舱（D类）、三人客舱（F类）、法式阳台客舱（E类）、单人法式阳台客舱、阳台客舱（C类） 等 12 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-024",
    "ANT-039"
  ],
  "standalone": false
},
{
  "id": "ANT-129",
  "name": "南极野生动物探险之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "22 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极野生动物探险之旅，22 天 · Mar 2027 · +1 个班期。搭乘 海精灵号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：三人套房、主甲板套房、单人套房、经典套房、优质套房、豪华套房 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-025",
    "ANT-040"
  ],
  "standalone": false
},
{
  "id": "ANT-130",
  "name": "南极——象岛——威德尔海——极圈",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "15 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极——象岛——威德尔海——极圈，15 天 · Mar 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：四人舷窗、三人舷窗、双人舷窗、双人方窗、双人高级、双人豪华",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-010",
    "ANT-011"
  ],
  "standalone": false
},
{
  "id": "ANT-131",
  "name": "南极之魂：鲸鱼迁徙",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "12 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极之魂：鲸鱼迁徙，12 天 · Mar 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：Aurora优质客舱、阳台客舱C类、阳台客舱B类、阳台客舱A类、阳台客舱优质版、阳台客舱C类单人 等 10 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-001",
    "ANT-003"
  ],
  "standalone": false
},
{
  "id": "ANT-132",
  "name": "南极与福克兰群岛探险",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "17 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极与福克兰群岛探险，17 天 · Mar 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：领航者套房、探索套房、旅途套房、尊选保证价、豪华地平线套房、豪华露台套房 等 14 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-015",
    "ANT-016"
  ],
  "standalone": false
},
{
  "id": "ANT-133",
  "name": "巴塔哥尼亚精华：智利峡湾与百内国家公园",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "15 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "巴塔哥尼亚精华：智利峡湾与百内国家公园，15 天 · Mar 2027 · +2 个班期。搭乘 无极号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：Solo全景舱、探险三人舱、阳台套房、探险者套房、豪华阳台套房、露台套房 等 9 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-037",
    "ANT-038"
  ],
  "standalone": false
},
{
  "id": "ANT-134",
  "name": "36天福克兰群岛、南美洲、加那利群岛与西班牙",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "36 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "36天福克兰群岛、南美洲、加那利群岛与西班牙，36 天 · Mar 2027。搭乘 Seabourn Encore、Seabourn Ovation 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房（OB）、露台套房（V1）、露台套房（V2）、露台套房（V3）、露台套房（V4）、顶层套房（PH） 等 12 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-005",
    "ANT-007"
  ],
  "standalone": false
},
{
  "id": "ANT-135",
  "name": "46天福克兰群岛至法国",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "46 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "46天福克兰群岛至法国，46 天 · Mar 2027。搭乘 Seabourn Encore、Seabourn Ovation 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房（OB）、露台套房（V1）、露台套房（V2）、露台套房（V3）、露台套房（V4）、顶层套房（PH） 等 12 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-005",
    "ANT-007"
  ],
  "standalone": false
},
{
  "id": "ANT-136",
  "name": "15天福克兰群岛荒野与南美之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "15 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "15天福克兰群岛荒野与南美之旅，15 天 · Mar 2027。搭乘 Seabourn Encore、Seabourn Ovation 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房（OB）、露台套房（V1）、露台套房（V2）、露台套房（V3）、露台套房（V4）、顶层套房（PH） 等 12 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-005",
    "ANT-007"
  ],
  "standalone": false
},
{
  "id": "ANT-137",
  "name": "巴塔哥尼亚与狂野大西洋：福克兰群岛之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "15 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "巴塔哥尼亚与狂野大西洋：福克兰群岛之旅，15 天 · Mar 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：海景D4、海景M4、阳台D5、阳台M5、阳台D6、豪华套房 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-004",
    "ANT-009"
  ],
  "standalone": false
},
{
  "id": "ANT-138",
  "name": "南极洲——观鲸之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "10 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极洲——观鲸之旅，10 天 · Mar 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：四人舷窗、三人舷窗、双人舷窗、双人方窗、双人高级、双人豪华",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-010",
    "ANT-011"
  ],
  "standalone": false
},
{
  "id": "ANT-139",
  "name": "大西洋奥德赛，含南极半岛，前往圣赫勒拿",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "33 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "大西洋奥德赛，含南极半岛，前往圣赫勒拿，33 天 · Mar 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：四人舷窗、三人舷窗、双人舷窗、双人方窗、双人高级、双人豪华",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-010",
    "ANT-011"
  ],
  "standalone": false
},
{
  "id": "ANT-140",
  "name": "大西洋奥德赛,含南极半岛至佛得角",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "43 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "大西洋奥德赛,含南极半岛至佛得角，43 天 · Mar 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：四人舷窗、三人舷窗、双人舷窗、双人方窗、双人高级、双人豪华",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-010",
    "ANT-011"
  ],
  "standalone": false
},
{
  "id": "ANT-141",
  "name": "大西洋奥德赛(不含南极半岛)",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "24 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "大西洋奥德赛(不含南极半岛)，24 天 · Apr 2027 · +1 个班期。搭乘 普兰修斯号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：四人舷窗、三人舷窗、双人舷窗、双人方窗、双人高级、双人豪华",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-010",
    "ANT-011"
  ],
  "standalone": false
},
{
  "id": "ANT-142",
  "name": "大西洋奥德赛（不含南极半岛）至佛得角",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "34 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "大西洋奥德赛（不含南极半岛）至佛得角，34 天 · Apr 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：四人舷窗、三人舷窗、双人舷窗、双人方窗、双人高级、双人豪华",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-010",
    "ANT-011"
  ],
  "standalone": false
},
{
  "id": "ANT-143",
  "name": "94天宏大探险之旅：极地到极地",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "94 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "94天宏大探险之旅：极地到极地，94 天 · Aug 2027。搭乘 Seabourn Encore、Seabourn Ovation 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房（OB）、露台套房（V1）、露台套房（V2）、露台套房（V3）、露台套房（V4）、顶层套房（PH） 等 12 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-005",
    "ANT-007"
  ],
  "standalone": false
},
{
  "id": "ANT-144",
  "name": "82天宏大探险之旅：从北极到南极",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "82 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "82天宏大探险之旅：从北极到南极，82 天 · Aug 2027 · +1 个班期。搭乘 Seabourn Encore、Seabourn Ovation 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房（OB）、露台套房（V1）、露台套房（V2）、露台套房（V3）、露台套房（V4）、顶层套房（PH） 等 12 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-005",
    "ANT-007"
  ],
  "standalone": false
},
{
  "id": "ANT-145",
  "name": "49 天加勒比海、南美洲与斯科舍弧(Scotia Arc)探险之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "49 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "49 天加勒比海、南美洲与斯科舍弧(Scotia Arc)探险之旅，49 天 · Oct 2027。搭乘 Seabourn Encore、Seabourn Ovation 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房（OB）、露台套房（V1）、露台套房（V2）、露台套房（V3）、露台套房（V4）、顶层套房（PH） 等 12 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-005",
    "ANT-007"
  ],
  "standalone": false
},
{
  "id": "ANT-146",
  "name": "福克兰群岛(马尔维纳斯)与南乔治亚岛",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "17 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "福克兰群岛(马尔维纳斯)与南乔治亚岛，17 天 · Oct 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：豪华露台舱、单人露台舱",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-060",
    "ANT-096"
  ],
  "standalone": false
},
{
  "id": "ANT-147",
  "name": "41 天南美探险之旅：斯科舍弧（Scotia Arc）",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "41 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "41 天南美探险之旅：斯科舍弧（Scotia Arc），41 天 · Oct 2027。搭乘 Seabourn Encore、Seabourn Ovation 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房（OB）、露台套房（V1）、露台套房（V2）、露台套房（V3）、露台套房（V4）、顶层套房（PH） 等 12 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-005",
    "ANT-007"
  ],
  "standalone": false
},
{
  "id": "ANT-148",
  "name": "波多威廉斯至乔治王岛",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "13 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "波多威廉斯至乔治王岛，13 天 · Oct 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：船东套房、豪华套房、银色套房、主套房、签名套房、尊享露台套房 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-023",
    "ANT-026"
  ],
  "standalone": false
},
{
  "id": "ANT-149",
  "name": "福克兰群岛与南乔治亚岛：20 天野生动物冒险",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "20 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "福克兰群岛与南乔治亚岛：20 天野生动物冒险，20 天 · Oct 2027 · +2 个班期。搭乘 无极号、海洋探索者号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：Solo全景舱、探险三人舱、阳台套房、探险者套房、豪华阳台套房、露台套房 等 9 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-037",
    "ANT-038"
  ],
  "standalone": false
},
{
  "id": "ANT-150",
  "name": "南大洋精华之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "19 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南大洋精华之旅，19 天 · Oct 2027。搭乘 M/v Sea Spirit 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：三人套房、主甲板套房、单人套房、经典套房、优质套房、豪华套房 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-025",
    "ANT-040"
  ],
  "standalone": false
},
{
  "id": "ANT-151",
  "name": "25 天斯科舍弧：南极洲、福克兰群岛与南乔治亚岛",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "25 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "25 天斯科舍弧：南极洲、福克兰群岛与南乔治亚岛，25 天 · Oct 2027。搭乘 Seabourn Encore、Seabourn Ovation 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房（OB）、露台套房（V1）、露台套房（V2）、露台套房（V3）、露台套房（V4）、顶层套房（PH） 等 12 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-005",
    "ANT-007"
  ],
  "standalone": false
},
{
  "id": "ANT-152",
  "name": "南乔治亚岛与南极半岛：企鹅探索之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "18 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南乔治亚岛与南极半岛：企鹅探索之旅，18 天 · Oct 2027 · +3 个班期。搭乘 世界航海家号、海洋探索者号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：单人工作室、单人露台工作室、豪华露台前向舱、阳台客舱、露台套房、顶层套房 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-037",
    "ANT-038"
  ],
  "standalone": false
},
{
  "id": "ANT-153",
  "name": "启航前往神话般的威德尔海的冰雪世界",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "14 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "启航前往神话般的威德尔海的冰雪世界，14 天 · Oct 2027 · +3 个班期。搭乘 Le Commandant Charcot、夏古指挥官号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：下甲板阳台客舱、上层甲板阳台客舱、豪华套房、尊贵套房、复式套房、船东套房",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-028",
    "ANT-041"
  ],
  "standalone": false
},
{
  "id": "ANT-154",
  "name": "南大西洋游轮：从南非到南极",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "21 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南大西洋游轮：从南非到南极，21 天 · Oct 2027。搭乘 月亮女神号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：海景D4、海景M4、阳台D5、阳台M5、阳台D6、豪华套房 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-004",
    "ANT-009"
  ],
  "standalone": false
},
{
  "id": "ANT-155",
  "name": "探索最后一块大陆",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "13 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "探索最后一块大陆，13 天 · Oct 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：领航者套房、探索套房、旅途套房、尊选保证价、豪华地平线套房、豪华露台套房 等 14 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-015",
    "ANT-016"
  ],
  "standalone": false
},
{
  "id": "ANT-156",
  "name": "南极——探索与学习",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "11 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极——探索与学习，11 天 · Oct 2027 · +7 个班期。搭乘 奥特陆斯号、宏迪斯号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：四人舷窗、三人舷窗、双人舷窗、双人方窗、双人高级、双人豪华",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-010",
    "ANT-011"
  ],
  "standalone": false
},
{
  "id": "ANT-157",
  "name": "福克兰群岛、南乔治亚岛与南极半岛——摄影特辑",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "21 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "福克兰群岛、南乔治亚岛与南极半岛——摄影特辑，21 天 · Nov 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：四人舷窗、三人舷窗、双人舷窗、双人方窗、双人高级、双人豪华",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-010",
    "ANT-011"
  ],
  "standalone": false
},
{
  "id": "ANT-158",
  "name": "福克兰群岛、南乔治亚岛与南极半岛",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "21 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "福克兰群岛、南乔治亚岛与南极半岛，21 天 · Nov 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：四人舷窗、三人舷窗、双人舷窗、双人方窗、双人高级、双人豪华 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-010",
    "ANT-011"
  ],
  "standalone": false
},
{
  "id": "ANT-159",
  "name": "发现南极半岛：探访第七大陆的白色世界",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "11 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "发现南极半岛：探访第七大陆的白色世界，11 天 · Nov 2027 · +2 个班期。搭乘 海神号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：舷窗客舱、4号甲板前向窗景舱、5号甲板前向窗景舱、4号甲板中船窗景舱、5号甲板中船窗景舱、阳台客舱 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-035",
    "ANT-051"
  ],
  "standalone": false
},
{
  "id": "ANT-160",
  "name": "南极洲 - 帝企鹅与雪丘岛 - 直升机",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "11 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极洲 - 帝企鹅与雪丘岛 - 直升机，11 天 · Nov 2027 · +1 个班期。搭乘 奥特陆斯号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：四人舷窗、三人舷窗、双人舷窗、双人方窗、双人高级、双人豪华",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-010",
    "ANT-011"
  ],
  "standalone": false
},
{
  "id": "ANT-161",
  "name": "极致智利峡湾与南极威德尔海",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "24 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "极致智利峡湾与南极威德尔海，24 天 · Nov 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房、豪华露台套房、豪华大露台套房、全景套房、豪华全景套房、SPA套房 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-014",
    "ANT-017"
  ],
  "standalone": false
},
{
  "id": "ANT-162",
  "name": "瓦尔帕莱索至威廉斯港",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "20 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "瓦尔帕莱索至威廉斯港，20 天 · Nov 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：船东套房（双卧室）、豪华套房（双卧室）、皇家套房（双卧室）、船东套房、豪华套房、皇家套房 等 11 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-023",
    "ANT-026"
  ],
  "standalone": false
},
{
  "id": "ANT-163",
  "name": "帝企鹅探寻：远征雪丘岛",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "14 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "帝企鹅探寻：远征雪丘岛，14 天 · Nov 2027 · +1 个班期。搭乘 无极号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：Solo全景舱、探险三人舱、阳台套房、探险者套房、豪华阳台套房、露台套房 等 9 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-037",
    "ANT-038"
  ],
  "standalone": false
},
{
  "id": "ANT-164",
  "name": "寻访南极半岛：探访白色大陆与长城站",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "12 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "寻访南极半岛：探访白色大陆与长城站，12 天 · Nov 2027 · +1 个班期。搭乘 海神号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：舷窗客舱、4号甲板前向窗景舱、5号甲板前向窗景舱、4号甲板中船窗景舱、5号甲板中船窗景舱、阳台客舱 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-035",
    "ANT-051"
  ],
  "standalone": false
},
{
  "id": "ANT-165",
  "name": "发现南极半岛：探访第七大陆的白色世界",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "12 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "发现南极半岛：探访第七大陆的白色世界，12 天 · Nov 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：舷窗客舱、4号甲板前向窗景舱、5号甲板前向窗景舱、4号甲板中船窗景舱、5号甲板中船窗景舱、阳台客舱 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-035",
    "ANT-051"
  ],
  "standalone": false
},
{
  "id": "ANT-166",
  "name": "南极特快空海之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "6 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极特快空海之旅，6 天 · Nov 2027 · +1 个班期。搭乘 麦哲伦探索者号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：豪华露台舱",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-060",
    "ANT-096"
  ],
  "standalone": false
},
{
  "id": "ANT-167",
  "name": "直抵南极：航行与飞越德雷克海峡",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "11 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "直抵南极：航行与飞越德雷克海峡，11 天 · Nov 2027 · +24 个班期。搭乘 国家地理探索者号、国家地理猎户座号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：01类舱房、02类舱房、03号舱房、04类舱房、类别05、06类套房",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-019",
    "ANT-022"
  ],
  "standalone": false
},
{
  "id": "ANT-168",
  "name": "探索最后一块大陆",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "11 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "探索最后一块大陆，11 天 · Nov 2027 · +1 个班期。搭乘 世界旅行者号、世界领航者号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：领航者套房、探索套房、旅途套房、尊选保证价、豪华地平线套房、豪华露台套房 等 14 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-015",
    "ANT-016"
  ],
  "standalone": false
},
{
  "id": "ANT-169",
  "name": "南极探险：亲历精华",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "22 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极探险：亲历精华，22 天 · Nov 2027 · +2 个班期。搭乘 汉萨灵感号、汉萨精神号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：外景舱、法式阳台舱、阳台舱、带阳台豪华套房、豪华套房",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-031",
    "ANT-043"
  ],
  "standalone": false
},
{
  "id": "ANT-170",
  "name": "南极半岛探险邮轮之旅(含南设得兰群岛)",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "12 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极半岛探险邮轮之旅(含南设得兰群岛)，12 天 · Nov 2027 · +3 个班期。搭乘 传承发现者号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：3号甲板单人客舱、3号甲板豪华客舱、4号甲板豪华客舱、4号甲板豪华单人客舱、豪华阳台客舱、领航者套房 等 9 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-008",
    "ANT-061"
  ],
  "standalone": false
},
{
  "id": "ANT-171",
  "name": "福克兰群岛、南乔治亚岛与南极洲 - 观鸟特辑",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "19 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "福克兰群岛、南乔治亚岛与南极洲 - 观鸟特辑，19 天 · Nov 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：四人舷窗、三人舷窗、双人舷窗、双人方窗、双人高级、双人豪华",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-010",
    "ANT-011"
  ],
  "standalone": false
},
{
  "id": "ANT-172",
  "name": "深度探访南极洲与威德尔海",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "13 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "深度探访南极洲与威德尔海，13 天 · Nov 2027。搭乘 日月合朔Ⅰ号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房、豪华露台套房、豪华大露台套房、全景套房、豪华全景套房、SPA套房 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-014",
    "ANT-017"
  ],
  "standalone": false
},
{
  "id": "ANT-173",
  "name": "Antarctica Basecamp: Ultimate Activity-Focused Adventure",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "13 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "Antarctica Basecamp: Ultimate Activity-Focused Adventure，13 天 · Nov 2027 · +4 个班期。搭乘 奥特陆斯号、宏迪斯号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：四人舷窗、三人舷窗、双人舷窗、双人方窗、双人高级、双人豪华 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-010",
    "ANT-011"
  ],
  "standalone": false
},
{
  "id": "ANT-174",
  "name": "直升机游南极：冰山、群山与偏远之地",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "12 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "直升机游南极：冰山、群山与偏远之地，12 天 · Nov 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：Solo全景舱、探险三人舱、阳台套房、探险者套房、豪华阳台套房、露台套房 等 9 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-037",
    "ANT-038"
  ],
  "standalone": false
},
{
  "id": "ANT-175",
  "name": "跨越南极圈",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "13 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "跨越南极圈，13 天 · Dec 2027 · +3 个班期。搭乘 世界旅行者号、世界领航者号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：领航者套房、探索套房、旅途套房、尊选保证价、豪华地平线套房、豪华露台套房 等 14 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-015",
    "ANT-016"
  ],
  "standalone": false
},
{
  "id": "ANT-176",
  "name": "跨越南极圈——追随让-巴蒂斯特·夏尔科的航迹",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "16 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "跨越南极圈——追随让-巴蒂斯特·夏尔科的航迹，16 天 · Dec 2027 · +2 个班期。搭乘 夏古指挥官号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：下甲板阳台客舱、上层甲板阳台客舱、豪华套房、尊贵套房、复式套房、船东套房",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-028",
    "ANT-041"
  ],
  "standalone": false
},
{
  "id": "ANT-177",
  "name": "Spirit of Antarctica（南极精神）：与New Scientist Discovery Tours合作",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "11 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "Spirit of Antarctica（南极精神）：与New Scientist Discovery Tours合作，11 天 · Dec 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：Aurora优质客舱、Aurora单人客舱、阳台客舱C类、阳台客舱B类、阳台客舱A类、阳台客舱优质版 等 9 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-001",
    "ANT-003"
  ],
  "standalone": false
},
{
  "id": "ANT-178",
  "name": "寻访南极半岛：探访第七大陆的白色世界",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "11 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "寻访南极半岛：探访第七大陆的白色世界，11 天 · Dec 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：舷窗客舱、4号甲板前向窗景舱、5号甲板前向窗景舱、4号甲板中船窗景舱、5号甲板中船窗景舱、阳台客舱 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-035",
    "ANT-051"
  ],
  "standalone": false
},
{
  "id": "ANT-179",
  "name": "直抵南极：航行与飞越德雷克海峡",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "12 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "直抵南极：航行与飞越德雷克海峡，12 天 · Dec 2027 · +3 个班期。搭乘 国家地理猎户座号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：01类舱房、02类舱房、03号舱房、04类舱房、类别05、06类套房",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-019",
    "ANT-022"
  ],
  "standalone": false
},
{
  "id": "ANT-180",
  "name": "南极精神",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "11 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极精神，11 天 · Dec 2027 · +4 个班期。搭乘 摩森号、曦珥号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：Aurora优质客舱、Aurora单人客舱、阳台客舱C类、阳台客舱B类、阳台客舱A类、阳台客舱优质版 等 9 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-001",
    "ANT-003"
  ],
  "standalone": false
},
{
  "id": "ANT-181",
  "name": "南极洲探索之旅:威德尔海(强化版,圣诞航次)",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "20 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极洲探索之旅:威德尔海(强化版,圣诞航次)，20 天 · Dec 2027 · +3 个班期。搭乘 汉萨灵感号、汉萨精神号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：外景舱、全景舱、法式阳台舱、阳台舱、带阳台豪华套房、豪华套房",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-031",
    "ANT-043"
  ],
  "standalone": false
},
{
  "id": "ANT-182",
  "name": "史诗般的南极三岛远征：一次航程，看见最完整的南极世界",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "19 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "史诗般的南极三岛远征：一次航程，看见最完整的南极世界，19 天 · Dec 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：舷窗客舱、4号甲板前向窗景舱、5号甲板前向窗景舱、4号甲板中船窗景舱、5号甲板中船窗景舱、阳台客舱 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-035",
    "ANT-051"
  ],
  "standalone": false
},
{
  "id": "ANT-183",
  "name": "南乔治亚岛、福克兰群岛与南极奥德赛",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "20 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南乔治亚岛、福克兰群岛与南极奥德赛，20 天 · Dec 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：Aurora优质客舱、阳台客舱C类、阳台客舱B类、阳台客舱A类、阳台客舱优质版、阳台客舱C类单人 等 10 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-001",
    "ANT-003"
  ],
  "standalone": false
},
{
  "id": "ANT-184",
  "name": "南极半岛：威德尔海的罕见探索",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "12 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极半岛：威德尔海的罕见探索，12 天 · Dec 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：单人工作室、单人露台工作室、豪华露台前向舱、阳台客舱、露台套房、顶层套房 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-037",
    "ANT-038"
  ],
  "standalone": false
},
{
  "id": "ANT-185",
  "name": "越过南极圈 - 圣诞与新年航程",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "16 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "越过南极圈 - 圣诞与新年航程，16 天 · Dec 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房、豪华露台套房、豪华大露台套房、全景套房、豪华全景套房、SPA套房 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-014",
    "ANT-017"
  ],
  "standalone": false
},
{
  "id": "ANT-186",
  "name": "南极圈深度探索",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "15 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极圈深度探索，15 天 · Dec 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：Aurora优质客舱、Aurora单人客舱、阳台客舱C类、阳台客舱B类、阳台客舱A类、阳台客舱优质版 等 9 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-001",
    "ANT-003"
  ],
  "standalone": false
},
{
  "id": "ANT-187",
  "name": "在南极欢庆新年",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "11 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "在南极欢庆新年，11 天 · Dec 2027。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：单人客舱（G类）、舷窗客舱（D类）、三人客舱（F类）、法式阳台客舱（E类）、单人法式阳台客舱、阳台客舱（C类） 等 12 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-024",
    "ANT-039"
  ],
  "standalone": false
},
{
  "id": "ANT-188",
  "name": "穿越南极圈",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "12 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "穿越南极圈，12 天 · Jan 2028 · +1 个班期。搭乘 曦珥号、阁默号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：Aurora优质客舱、阳台客舱C类、阳台客舱B类、阳台客舱A类、阳台客舱优质版、阳台客舱C类单人 等 10 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-001",
    "ANT-003"
  ],
  "standalone": false
},
{
  "id": "ANT-189",
  "name": "南极探险者",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "10 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极探险者，10 天 · Jan 2028。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：Aurora优质客舱、Aurora单人客舱、阳台客舱C类、阳台客舱B类、阳台客舱A类、阳台客舱优质版 等 9 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-001",
    "ANT-003"
  ],
  "standalone": false
},
{
  "id": "ANT-190",
  "name": "南极探险：南乔治亚与南极半岛",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "14 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极探险：南乔治亚与南极半岛，14 天 · Jan 2028 · +2 个班期。搭乘 汉萨灵感号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：全景舱、阳台舱、豪华套房",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-031",
    "ANT-043"
  ],
  "standalone": false
},
{
  "id": "ANT-191",
  "name": "120天海角至海角环球邮轮之旅：从迈阿密到南安普敦",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "120 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "120天海角至海角环球邮轮之旅：从迈阿密到南安普敦，120 天 · Jan 2028。搭乘 Seabourn Encore、Seabourn Ovation 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：海景套房（OS）、海景套房（A）、海景套房（A1）、露台套房（OB）、露台套房（V1）、露台套房（V2） 等 16 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-005",
    "ANT-007"
  ],
  "standalone": false
},
{
  "id": "ANT-192",
  "name": "82 天南美洲、南极洲、南大西洋与非洲之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "82 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "82 天南美洲、南极洲、南大西洋与非洲之旅，82 天 · Jan 2028。搭乘 Seabourn Encore、Seabourn Ovation 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：海景套房（OS）、海景套房（A）、海景套房（A1）、露台套房（OB）、露台套房（V1）、露台套房（V2） 等 16 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-005",
    "ANT-007"
  ],
  "standalone": false
},
{
  "id": "ANT-193",
  "name": "112天海角至海角环球航行：迈阿密至里斯本",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "112 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "112天海角至海角环球航行：迈阿密至里斯本，112 天 · Jan 2028。搭乘 Seabourn Encore、Seabourn Ovation 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：海景套房（OS）、海景套房（A）、海景套房（A1）、露台套房（OB）、露台套房（V1）、露台套房（V2） 等 16 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-005",
    "ANT-007"
  ],
  "standalone": false
},
{
  "id": "ANT-194",
  "name": "57天巴拿马运河、智利峡湾、南极与福克兰群岛之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "57 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "57天巴拿马运河、智利峡湾、南极与福克兰群岛之旅，57 天 · Jan 2028。搭乘 Seabourn Encore、Seabourn Ovation 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：海景套房（OS）、海景套房（A）、海景套房（A1）、露台套房（OB）、露台套房（V1）、露台套房（V2） 等 16 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-005",
    "ANT-007"
  ],
  "standalone": false
},
{
  "id": "ANT-195",
  "name": "南极半岛：飞越德雷克海峡",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "8 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极半岛：飞越德雷克海峡，8 天 · Jan 2028。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：Aurora优质客舱、Aurora单人客舱、阳台客舱C类、阳台客舱B类、阳台客舱A类、阳台客舱优质版 等 9 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-001",
    "ANT-003"
  ],
  "standalone": false
},
{
  "id": "ANT-196",
  "name": "两大洲之间未经探索的西南极洲",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "31 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "两大洲之间未经探索的西南极洲，31 天 · Jan 2028 · +1 个班期。搭乘 夏古指挥官号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：下甲板阳台客舱、上层甲板阳台客舱、豪华套房、尊贵套房、复式套房、船东套房",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-028",
    "ANT-041"
  ],
  "standalone": false
},
{
  "id": "ANT-197",
  "name": "巴塔哥尼亚与南极洲奇观 - 邮轮与陆地之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "20 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "巴塔哥尼亚与南极洲奇观 - 邮轮与陆地之旅，20 天 · Jan 2028 · +1 个班期。搭乘 圣境艾肯号、日月合朔Ⅰ号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房、豪华露台套房、豪华大露台套房、全景套房、豪华全景套房、SPA套房 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-014",
    "ANT-017"
  ],
  "standalone": false
},
{
  "id": "ANT-198",
  "name": "完整南极：航海入、飞机出",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "11 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "完整南极：航海入、飞机出，11 天 · Jan 2028。搭乘 发现者号、海洋新星号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：单人客舱、双人客舱、经典双床舱房、探险者双床舱房、探索者双人客舱、舒适双床舱房 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-024",
    "ANT-039"
  ],
  "standalone": false
},
{
  "id": "ANT-199",
  "name": "南极探险者",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "9 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极探险者，9 天 · Jan 2028。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：Aurora优质客舱、Aurora单人客舱、阳台客舱C类、阳台客舱B类、阳台客舱A类、阳台客舱优质版 等 9 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-001",
    "ANT-003"
  ],
  "standalone": false
},
{
  "id": "ANT-200",
  "name": "从乌斯怀亚往返的南极巡航",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "10 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "从乌斯怀亚往返的南极巡航，10 天 · Jan 2028。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：海景D4、海景M4、阳台D5、阳台M5、阳台D6、豪华套房 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-004",
    "ANT-009"
  ],
  "standalone": false
},
{
  "id": "ANT-201",
  "name": "南极：飞越德雷克海峡",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "9 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极：飞越德雷克海峡，9 天 · Jan 2028 · +1 个班期。搭乘 发现者号、海洋新星号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：单人客舱、双人客舱、经典双床舱房、探险者双床舱房、探索者双人客舱、舒适双床舱房 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-024",
    "ANT-039"
  ],
  "standalone": false
},
{
  "id": "ANT-202",
  "name": "南极探险:南极圈(深度探索)",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "21 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极探险:南极圈(深度探索)，21 天 · Jan 2028。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：全景舱、阳台舱、豪华套房",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-031",
    "ANT-043"
  ],
  "standalone": false
},
{
  "id": "ANT-203",
  "name": "南极洲半环航探索之旅:极少人完成的航线",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "31 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极洲半环航探索之旅:极少人完成的航线，31 天 · Jan 2028。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：外景舱、全景舱、法式阳台舱、阳台舱",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-031",
    "ANT-043"
  ],
  "standalone": false
},
{
  "id": "ANT-204",
  "name": "利马（卡亚俄）至布宜诺斯艾利斯",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "21 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "利马（卡亚俄）至布宜诺斯艾利斯，21 天 · Jan 2028。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：船东套房（双卧室）、Otium套房、船东套房、豪华套房、银色套房、主套房 等 14 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-023",
    "ANT-026"
  ],
  "standalone": false
},
{
  "id": "ANT-205",
  "name": "瓦尔帕莱索至布宜诺斯艾利斯",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "17 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "瓦尔帕莱索至布宜诺斯艾利斯，17 天 · Jan 2028。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：船东套房（双卧室）、豪华套房（双卧室）、皇家套房（双卧室）、船东套房、豪华套房、皇家套房 等 12 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-023",
    "ANT-026"
  ],
  "standalone": false
},
{
  "id": "ANT-206",
  "name": "南极探险之旅：与New Scientist Discovery Tours合作",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "10 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极探险之旅：与New Scientist Discovery Tours合作，10 天 · Jan 2028。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：Aurora优质客舱、Aurora单人客舱、阳台客舱C类、阳台客舱B类、阳台客舱A类、阳台客舱优质版 等 9 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-001",
    "ANT-003"
  ],
  "standalone": false
},
{
  "id": "ANT-207",
  "name": "完整南极：飞入航出",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "9 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "完整南极：飞入航出，9 天 · Feb 2028。搭乘 发现者号、海洋新星号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：单人客舱、双人客舱、经典双床舱房、探险者双床舱房、探索者双人客舱、舒适双床舱房 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-024",
    "ANT-039"
  ],
  "standalone": false
},
{
  "id": "ANT-208",
  "name": "穿越南极圈",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "11 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "穿越南极圈，11 天 · Feb 2028。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：Aurora优质客舱、Aurora单人客舱、阳台客舱C类、阳台客舱B类、阳台客舱A类、阳台客舱优质版 等 9 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-001",
    "ANT-003"
  ],
  "standalone": false
},
{
  "id": "ANT-209",
  "name": "穿越两大洲之间的未探索东南极洲 (Eastern Antarctica)",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "31 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "穿越两大洲之间的未探索东南极洲 (Eastern Antarctica)，31 天 · Feb 2028 · +1 个班期。搭乘 夏古指挥官号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：下甲板阳台客舱、上层甲板阳台客舱、豪华套房、尊贵套房、复式套房、船东套房",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-028",
    "ANT-041"
  ],
  "standalone": false
},
{
  "id": "ANT-210",
  "name": "南极——威德尔海探索者",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "12 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极——威德尔海探索者，12 天 · Feb 2028。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：四人舷窗、三人舷窗、双人舷窗、双人方窗、双人高级、双人豪华",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-010",
    "ANT-011"
  ],
  "standalone": false
},
{
  "id": "ANT-211",
  "name": "探秘南极鲸鱼季：在鲸鱼活跃的季节探访第七大陆",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "11 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "探秘南极鲸鱼季：在鲸鱼活跃的季节探访第七大陆，11 天 · Feb 2028 · +1 个班期。搭乘 海神号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：舷窗客舱、4号甲板前向窗景舱、5号甲板前向窗景舱、4号甲板中船窗景舱、5号甲板中船窗景舱、阳台客舱 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-035",
    "ANT-051"
  ],
  "standalone": false
},
{
  "id": "ANT-212",
  "name": "野性南极：威德尔海之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "11 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "野性南极：威德尔海之旅，11 天 · Feb 2028。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：Aurora优质客舱、Aurora单人客舱、阳台客舱C类、阳台客舱B类、阳台客舱A类、阳台客舱优质版 等 9 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-001",
    "ANT-003"
  ],
  "standalone": false
},
{
  "id": "ANT-213",
  "name": "Weddell Sea Basecamp: Activity-Focused Antarctic Expedition",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "13 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "Weddell Sea Basecamp: Activity-Focused Antarctic Expedition，13 天 · Feb 2028。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：四人舷窗、三人舷窗、双人舷窗、双人方窗、双人高级、双人豪华",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-010",
    "ANT-011"
  ],
  "standalone": false
},
{
  "id": "ANT-214",
  "name": "福克兰群岛、南乔治亚、象岛、南极——极圈",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "23 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "福克兰群岛、南乔治亚、象岛、南极——极圈，23 天 · Feb 2028。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：四人舷窗、三人舷窗、双人舷窗、双人方窗、双人高级、双人豪华 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-010",
    "ANT-011"
  ],
  "standalone": false
},
{
  "id": "ANT-215",
  "name": "波多威廉斯（Puerto Williams）至波多威廉斯（Puerto Williams）",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "11 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "波多威廉斯（Puerto Williams）至波多威廉斯（Puerto Williams），11 天 · Feb 2028。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：船东套房（双卧室）、豪华套房（双卧室）、皇家套房（双卧室）、船东套房、豪华套房、皇家套房 等 11 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-023",
    "ANT-026"
  ],
  "standalone": false
},
{
  "id": "ANT-216",
  "name": "南极——象岛、威德尔海、南极圈",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "15 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极——象岛、威德尔海、南极圈，15 天 · Feb 2028。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：四人舷窗、三人舷窗、双人舷窗、双人方窗、双人高级、双人豪华",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-010",
    "ANT-011"
  ],
  "standalone": false
},
{
  "id": "ANT-217",
  "name": "南极南部之境：南极圈与威德尔海",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "17 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极南部之境：南极圈与威德尔海，17 天 · Feb 2028。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：Aurora优质客舱、Aurora单人客舱、阳台客舱C类、阳台客舱B类、阳台客舱A类、阳台客舱优质版 等 9 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-001",
    "ANT-003"
  ],
  "standalone": false
},
{
  "id": "ANT-218",
  "name": "南乔治亚与南极洲：透过镜头",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "20 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南乔治亚与南极洲：透过镜头，20 天 · Feb 2028。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：阳台客舱C类、阳台客舱B类、阳台客舱A类、阳台客舱优质版、阳台客舱C类单人、阳台客舱B类单人 等 9 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-001",
    "ANT-003"
  ],
  "standalone": false
},
{
  "id": "ANT-219",
  "name": "福克兰群岛、南乔治亚岛与瓦尔德斯半岛：荒野之心",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "20 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "福克兰群岛、南乔治亚岛与瓦尔德斯半岛：荒野之心，20 天 · Mar 2028 · +1 个班期。搭乘 北风号、天琴号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：窗景或舷窗客舱、下甲板阳台客舱、上层甲板阳台客舱、豪华套房、尊贵套房、豪华特权套房 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-028",
    "ANT-041"
  ],
  "standalone": false
},
{
  "id": "ANT-220",
  "name": "Puerto Williams (威廉姆斯港) 至 Dakar (达喀尔)",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "37 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "Puerto Williams (威廉姆斯港) 至 Dakar (达喀尔)，37 天 · Mar 2028。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：船东套房、豪华套房、银色套房、主套房、签名套房、尊享露台套房 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-023",
    "ANT-026"
  ],
  "standalone": false
},
{
  "id": "ANT-221",
  "name": "威廉姆斯港至特马(阿克拉)",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "25 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "威廉姆斯港至特马(阿克拉)，25 天 · Mar 2028。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：船东套房、豪华套房、银色套房、主套房、签名套房、尊享露台套房 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-023",
    "ANT-026"
  ],
  "standalone": false
},
{
  "id": "ANT-222",
  "name": "南极洲——观鲸之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "11 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极洲——观鲸之旅，11 天 · Mar 2028 · +3 个班期。搭乘 奥特陆斯号、宏迪斯号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：四人舷窗、三人舷窗、双人舷窗、双人方窗、双人高级、双人豪华 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-010",
    "ANT-011"
  ],
  "standalone": false
},
{
  "id": "ANT-223",
  "name": "南极洲与南极圈——深入南方探索之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "13 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极洲与南极圈——深入南方探索之旅，13 天 · Mar 2028。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：四人舷窗、三人舷窗、双人舷窗、双人方窗、双人高级、双人豪华",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-010",
    "ANT-011"
  ],
  "standalone": false
},
{
  "id": "ANT-224",
  "name": "南极洲——穿越南极圈——观鲸之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "13 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极洲——穿越南极圈——观鲸之旅，13 天 · Mar 2028。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：四人舷窗、三人舷窗、双人舷窗、双人方窗、双人高级、双人豪华",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-010",
    "ANT-011"
  ],
  "standalone": false
},
{
  "id": "ANT-225",
  "name": "44 天南极洲、南乔治亚、中大西洋群岛与西班牙",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "44 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "44 天南极洲、南乔治亚、中大西洋群岛与西班牙，44 天 · Mar 2028。搭乘 Seabourn Encore、Seabourn Ovation 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房（OB）、露台套房（V1）、露台套房（V2）、露台套房（V3）、露台套房（V4）、顶层套房（PH） 等 12 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-005",
    "ANT-007"
  ],
  "standalone": false
},
{
  "id": "ANT-226",
  "name": "南方壮丽航道：世界尽头至布宜诺斯艾利斯",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "18 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南方壮丽航道：世界尽头至布宜诺斯艾利斯，18 天 · Mar 2028 · +1 个班期。搭乘 织女星号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：海景D4、海景M4、阳台D5、阳台M5、阳台D6、豪华套房 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-004",
    "ANT-009"
  ],
  "standalone": false
},
{
  "id": "ANT-227",
  "name": "大西洋奥德赛,含南极半岛至圣赫勒拿岛",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "34 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "大西洋奥德赛,含南极半岛至圣赫勒拿岛，34 天 · Mar 2028。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：四人舷窗、三人舷窗、双人舷窗、双人方窗、双人高级、双人豪华",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-010",
    "ANT-011"
  ],
  "standalone": false
},
{
  "id": "ANT-228",
  "name": "大西洋奥德赛之旅，含南极半岛至佛得角",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "44 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "大西洋奥德赛之旅，含南极半岛至佛得角，44 天 · Mar 2028。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：四人舷窗、三人舷窗、双人舷窗、双人方窗、双人高级、双人豪华",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-010",
    "ANT-011"
  ],
  "standalone": false
},
{
  "id": "ANT-229",
  "name": "71天史诗大西洋：南乔治亚岛、不列颠群岛与冰岛",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "71 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "71天史诗大西洋：南乔治亚岛、不列颠群岛与冰岛，71 天 · Mar 2028。搭乘 Seabourn Encore、Seabourn Ovation 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房（OB）、露台套房（V1）、露台套房（V2）、露台套房（V3）、露台套房（V4）、顶层套房（PH） 等 12 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-005",
    "ANT-007"
  ],
  "standalone": false
},
{
  "id": "ANT-230",
  "name": "57 天史诗大西洋：从南乔治亚到不列颠群岛",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "57 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "57 天史诗大西洋：从南乔治亚到不列颠群岛，57 天 · Mar 2028。搭乘 Seabourn Encore、Seabourn Ovation 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房（OB）、露台套房（V1）、露台套房（V2）、露台套房（V3）、露台套房（V4）、顶层套房（PH） 等 12 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-005",
    "ANT-007"
  ],
  "standalone": false
},
{
  "id": "ANT-231",
  "name": "34天南乔治亚岛、中大西洋群岛及马德拉之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "34 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "34天南乔治亚岛、中大西洋群岛及马德拉之旅，34 天 · Mar 2028。搭乘 Seabourn Encore、Seabourn Ovation 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房（OB）、露台套房（V1）、露台套房（V2）、露台套房（V3）、露台套房（V4）、顶层套房（PH） 等 12 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-005",
    "ANT-007"
  ],
  "standalone": false
},
{
  "id": "ANT-232",
  "name": "86天大西洋中部群岛、格陵兰与拉布拉多海岸之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "86 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "86天大西洋中部群岛、格陵兰与拉布拉多海岸之旅，86 天 · Mar 2028。搭乘 Seabourn Encore、Seabourn Ovation 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房（OB）、露台套房（V1）、露台套房（V2）、露台套房（V3）、露台套房（V4）、顶层套房（PH） 等 12 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-005",
    "ANT-007"
  ],
  "standalone": false
},
{
  "id": "ANT-233",
  "name": "46天荒野岛屿探索：从南乔治亚岛到爱尔兰",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "46 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "46天荒野岛屿探索：从南乔治亚岛到爱尔兰，46 天 · Mar 2028。搭乘 Seabourn Encore、Seabourn Ovation 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房（OB）、露台套房（V1）、露台套房（V2）、露台套房（V3）、露台套房（V4）、顶层套房（PH） 等 12 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-005",
    "ANT-007"
  ],
  "standalone": false
},
{
  "id": "ANT-234",
  "name": "48 天斯科舍弧探险与加那利群岛跨越",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "48 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "48 天斯科舍弧探险与加那利群岛跨越，48 天 · Mar 2028。搭乘 Seabourn Encore、Seabourn Ovation 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房（OB）、露台套房（V1）、露台套房（V2）、露台套房（V3）、露台套房（V4）、顶层套房（PH） 等 12 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-005",
    "ANT-007"
  ],
  "standalone": false
},
{
  "id": "ANT-235",
  "name": "26 天斯科舍弧：南极洲、福克兰群岛与南乔治亚岛",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "26 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "26 天斯科舍弧：南极洲、福克兰群岛与南乔治亚岛，26 天 · Mar 2028。搭乘 Seabourn Encore、Seabourn Ovation 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房（OB）、露台套房（V1）、露台套房（V2）、露台套房（V3）、露台套房（V4）、顶层套房（PH） 等 12 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-005",
    "ANT-007"
  ],
  "standalone": false
},
{
  "id": "ANT-236",
  "name": "南极洲与福克兰群岛探险巡航",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "17 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极洲与福克兰群岛探险巡航，17 天 · Mar 2028。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：MA | 超大型套房、MB | 超大型套房、MC | 转角套房、MD | 大型套房、ME | 带阳台套房、MF | 转角套房 等 13 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-002",
    "ANT-235"
  ],
  "standalone": false
},
{
  "id": "ANT-237",
  "name": "大西洋奥德赛，不含南极半岛，至佛得角",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "34 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "大西洋奥德赛，不含南极半岛，至佛得角，34 天 · Mar 2028。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：四人舷窗、三人舷窗、双人舷窗、双人方窗、双人高级、双人豪华",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-010",
    "ANT-011"
  ],
  "standalone": false
},
{
  "id": "ANT-238",
  "name": "福克兰群岛探险",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "10 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "福克兰群岛探险，10 天 · Apr 2028。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：舷窗舱、豪华露台舱、露台舱、单人露台舱、豪华套房、顶层套房",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-060",
    "ANT-096"
  ],
  "standalone": false
},
{
  "id": "ANT-239",
  "name": "96 天宏大探险：从极地到极地",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "96 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "96 天宏大探险：从极地到极地，96 天 · Aug 2028。搭乘 Seabourn Encore、Seabourn Ovation 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房（OB）、露台套房（V1）、露台套房（V2）、露台套房（V3）、露台套房（V4）、顶层套房（PH） 等 12 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-005",
    "ANT-007"
  ],
  "standalone": false
},
{
  "id": "ANT-240",
  "name": "41天南美洲与斯科舍弧探险之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "41 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "41天南美洲与斯科舍弧探险之旅，41 天 · Oct 2028。搭乘 Seabourn Encore、Seabourn Ovation 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房（OB）、露台套房（V1）、露台套房（V2）、露台套房（V3）、露台套房（V4）、顶层套房（PH） 等 12 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-005",
    "ANT-007"
  ],
  "standalone": false
},
{
  "id": "ANT-241",
  "name": "Papeete (帕皮提，塔希提) 至 Puerto Williams (威廉姆斯港)",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "44 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "Papeete (帕皮提，塔希提) 至 Puerto Williams (威廉姆斯港)，44 天 · Oct 2028。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：船东套房（双卧室）、豪华套房（双卧室）、皇家套房（双卧室）、船东套房、豪华套房、皇家套房 等 11 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-023",
    "ANT-026"
  ],
  "standalone": false
},
{
  "id": "ANT-242",
  "name": "南极洲、南乔治亚岛和福克兰群岛",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "21 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极洲、南乔治亚岛和福克兰群岛，21 天 · Oct 2028 · +1 个班期。搭乘 国家地理探索者号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：01类舱房、类别02、类别 03、04类、05类、06类舱房 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-019",
    "ANT-022"
  ],
  "standalone": false
},
{
  "id": "ANT-243",
  "name": "Puerto Williams (威廉姆斯港) to King George Island (乔治王岛)",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "14 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "Puerto Williams (威廉姆斯港) to King George Island (乔治王岛)，14 天 · Oct 2028 · +1 个班期。搭乘 银海奋进号、银风号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：船东套房、豪华套房、银色套房、主套房、签名套房、尊享露台套房 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-023",
    "ANT-026"
  ],
  "standalone": false
},
{
  "id": "ANT-244",
  "name": "25 天斯科舍弧:南极洲、福克兰群岛与南乔治亚岛",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "25 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "25 天斯科舍弧:南极洲、福克兰群岛与南乔治亚岛，25 天 · Oct 2028。搭乘 Seabourn Encore、Seabourn Ovation 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房（OB）、露台套房（V1）、露台套房（V2）、露台套房（V3）、露台套房（V4）、顶层套房（PH） 等 12 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-005",
    "ANT-007"
  ],
  "standalone": false
},
{
  "id": "ANT-245",
  "name": "从雪丘岛到南极半岛：沙克尔顿的帝企鹅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "18 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "从雪丘岛到南极半岛：沙克尔顿的帝企鹅，18 天 · Oct 2028。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：Solo全景舱、探险三人舱、阳台套房、探险者套房、豪华阳台套房、露台套房 等 9 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-037",
    "ANT-038"
  ],
  "standalone": false
},
{
  "id": "ANT-246",
  "name": "终极大西洋奥德赛：从非洲到南极洲",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "28 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "终极大西洋奥德赛：从非洲到南极洲，28 天 · Nov 2028。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：豪华露台套房、豪华大露台套房、豪华单卧室套房、地平线套房、Scenic游艇套房、Ikon顶层套房 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-014",
    "ANT-017"
  ],
  "standalone": false
},
{
  "id": "ANT-247",
  "name": "南极、福克兰群岛、阿根廷与巴西 - 邮轮与陆地之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "25 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极、福克兰群岛、阿根廷与巴西 - 邮轮与陆地之旅，25 天 · Nov 2028。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：豪华露台套房、豪华大露台套房、豪华单卧室套房、地平线套房、Scenic游艇套房、Ikon顶层套房 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-014",
    "ANT-017"
  ],
  "standalone": false
},
{
  "id": "ANT-248",
  "name": "Antarctica, the Falklands and South Georgia",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "18 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "Antarctica, the Falklands and South Georgia，18 天 · Nov 2028。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：海景M4、海景D4、阳台D5、阳台M5、阳台D6、豪华套房 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-004",
    "ANT-009"
  ],
  "standalone": false
},
{
  "id": "ANT-249",
  "name": "南极洲与福克兰群岛",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "16 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极洲与福克兰群岛，16 天 · Nov 2028。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：豪华露台套房、豪华大露台套房、豪华单卧室套房、地平线套房、Scenic游艇套房、Ikon顶层套房 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-014",
    "ANT-017"
  ],
  "standalone": false
},
{
  "id": "ANT-250",
  "name": "Valparaiso (瓦尔帕莱索) to Puerto Williams (威廉斯港)",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "21 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "Valparaiso (瓦尔帕莱索) to Puerto Williams (威廉斯港)，21 天 · Nov 2028。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：船东套房（双卧室）、豪华套房（双卧室）、皇家套房（双卧室）、船东套房、豪华套房、皇家套房 等 11 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-023",
    "ANT-026"
  ],
  "standalone": false
},
{
  "id": "ANT-251",
  "name": "南方远征：南极洲与马丘比丘——巡游与陆上之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "29 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南方远征：南极洲与马丘比丘——巡游与陆上之旅，29 天 · Nov 2028。搭乘 日月合朔Ⅰ号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房、豪华露台套房、豪华大露台套房、全景套房、豪华全景套房、SPA套房 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-014",
    "ANT-017"
  ],
  "standalone": false
},
{
  "id": "ANT-252",
  "name": "南极洲、南乔治亚、阿根廷与巴西 - 巡游与陆地之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "28 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极洲、南乔治亚、阿根廷与巴西 - 巡游与陆地之旅，28 天 · Nov 2028。搭乘 日月合朔Ⅰ号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房、豪华露台套房、豪华大露台套房、全景套房、豪华全景套房、SPA套房 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-014",
    "ANT-017"
  ],
  "standalone": false
},
{
  "id": "ANT-253",
  "name": "南极洲探索之旅:近距离体验精华",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "20 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极洲探索之旅:近距离体验精华，20 天 · Nov 2028。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：外景舱、全景舱、法式阳台舱、阳台舱、带阳台豪华套房、豪华套房",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-031",
    "ANT-043"
  ],
  "standalone": false
},
{
  "id": "ANT-254",
  "name": "秘鲁与南极洲的绚丽奇观——邮轮与陆地之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "22 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "秘鲁与南极洲的绚丽奇观——邮轮与陆地之旅，22 天 · Dec 2028 · +3 个班期。搭乘 圣境艾肯号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：豪华露台套房、豪华大露台套房、豪华单卧室套房、地平线套房、Scenic游艇套房、Ikon顶层套房 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-014",
    "ANT-017"
  ],
  "standalone": false
},
{
  "id": "ANT-255",
  "name": "南极罗斯海、库克山与基督城 - 邮轮与陆地之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "27 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极罗斯海、库克山与基督城 - 邮轮与陆地之旅，27 天 · Dec 2028。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：豪华露台套房、豪华大露台套房、露台套房、全景套房、豪华全景套房、SPA套房 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-014",
    "ANT-017"
  ],
  "standalone": false
},
{
  "id": "ANT-256",
  "name": "南极洲罗斯海：雄伟冰川与野生动物",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "24 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极洲罗斯海：雄伟冰川与野生动物，24 天 · Dec 2028 · +1 个班期。搭乘 日月合朔Ⅱ号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：豪华露台套房、豪华大露台套房、露台套房、全景套房、豪华全景套房、SPA套房 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-014",
    "ANT-017"
  ],
  "standalone": false
},
{
  "id": "ANT-257",
  "name": "威德尔海与拉森冰架",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "14 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "威德尔海与拉森冰架，14 天 · Dec 2028。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：下甲板阳台客舱、上层甲板阳台客舱、豪华套房、尊贵套房、复式套房、船东套房",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-028",
    "ANT-041"
  ],
  "standalone": false
},
{
  "id": "ANT-258",
  "name": "南极半岛奥德赛之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "11 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极半岛奥德赛之旅，11 天 · Dec 2028 · +5 个班期。搭乘 智慧女神号、织女星号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：海景D4、海景M4、阳台D5、阳台M5、阳台D6、豪华套房 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-004",
    "ANT-009"
  ],
  "standalone": false
},
{
  "id": "ANT-259",
  "name": "越过南极圈：圣诞与新年航程",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "16 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "越过南极圈：圣诞与新年航程，16 天 · Dec 2028。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：豪华露台套房、豪华大露台套房、豪华单卧室套房、地平线套房、Scenic游艇套房、Ikon顶层套房 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-014",
    "ANT-017"
  ],
  "standalone": false
},
{
  "id": "ANT-260",
  "name": "Expedition Antarctica: Antarctic Circle in depth",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "20 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "Expedition Antarctica: Antarctic Circle in depth，20 天 · Jan 2029。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：外景舱、全景舱、法式阳台舱、阳台舱、带阳台豪华套房、豪华套房",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-031",
    "ANT-043"
  ],
  "standalone": false
},
{
  "id": "ANT-261",
  "name": "南极洲与伊瓜苏瀑布之悦——邮轮与陆地之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "17 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极洲与伊瓜苏瀑布之悦——邮轮与陆地之旅，17 天 · Jan 2029 · +2 个班期。搭乘 圣境艾肯号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：豪华露台套房、豪华大露台套房、豪华单卧室套房、地平线套房、Scenic游艇套房、Ikon顶层套房 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-014",
    "ANT-017"
  ],
  "standalone": false
},
{
  "id": "ANT-262",
  "name": "Expedition Antarctica: South Georgia and the Antarctic Peninsula",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "14 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "Expedition Antarctica: South Georgia and the Antarctic Peninsula，14 天 · Jan 2029。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：全景舱、法式阳台舱、阳台舱、豪华套房",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-031",
    "ANT-043"
  ],
  "standalone": false
},
{
  "id": "ANT-263",
  "name": "终极之旅：秘鲁、阿根廷、巴西与南极洲",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "31 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "终极之旅：秘鲁、阿根廷、巴西与南极洲，31 天 · Jan 2029。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：豪华露台套房、豪华大露台套房、豪华单卧室套房、地平线套房、Scenic游艇套房、Ikon顶层套房 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-014",
    "ANT-017"
  ],
  "standalone": false
},
{
  "id": "ANT-264",
  "name": "南极洲、南乔治亚岛与福克兰群岛",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "20 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极洲、南乔治亚岛与福克兰群岛，20 天 · Jan 2029 · +1 个班期。搭乘 日月合朔Ⅰ号 等探险邮轮；航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房、豪华露台套房、豪华大露台套房、全景套房、豪华全景套房、SPA套房 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-014",
    "ANT-017"
  ],
  "standalone": false
},
{
  "id": "ANT-265",
  "name": "巴塔哥尼亚冒险，含南极洲、南乔治亚 - 巡游与陆地之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "28 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "巴塔哥尼亚冒险，含南极洲、南乔治亚 - 巡游与陆地之旅，28 天 · Jan 2029。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房、豪华露台套房、豪华大露台套房、全景套房、豪华全景套房、SPA套房 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-014",
    "ANT-017"
  ],
  "standalone": false
},
{
  "id": "ANT-266",
  "name": "Expedition Antarctica with Chile's fjord world",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "22 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "Expedition Antarctica with Chile's fjord world，22 天 · Jan 2029。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：外景舱、全景舱、法式阳台舱、阳台舱、豪华套房",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-031",
    "ANT-043"
  ],
  "standalone": false
},
{
  "id": "ANT-267",
  "name": "Expedition Antarctica and South America: Between Ice and the Tropics",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "36 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "Expedition Antarctica and South America: Between Ice and the Tropics，36 天 · Jan 2029。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：外景舱、全景舱、法式阳台舱、阳台舱、豪华套房",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-031",
    "ANT-043"
  ],
  "standalone": false
},
{
  "id": "ANT-268",
  "name": "秘鲁的绚丽奇观及南极圈之外——巡游与陆上之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "25 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "秘鲁的绚丽奇观及南极圈之外——巡游与陆上之旅，25 天 · Jan 2029。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房、豪华露台套房、豪华大露台套房、全景套房、豪华全景套房、SPA套房 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-014",
    "ANT-017"
  ],
  "standalone": false
},
{
  "id": "ANT-269",
  "name": "Expedition Semi-Circumnavigation of Antarctica: a legendary route through the Southern Ocean",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "31 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "Expedition Semi-Circumnavigation of Antarctica: a legendary route through the Southern Ocean，31 天 · Jan 2029。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：外景舱、全景舱、法式阳台舱、阳台舱、带阳台豪华套房",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-031",
    "ANT-043"
  ],
  "standalone": false
},
{
  "id": "ANT-270",
  "name": "波多威廉斯（Puerto Williams）至波多威廉斯（Puerto Williams）",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "18 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "波多威廉斯（Puerto Williams）至波多威廉斯（Puerto Williams），18 天 · Jan 2029。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：船东套房（双卧室）、豪华套房（双卧室）、皇家套房（双卧室）、船东套房、豪华套房、皇家套房 等 11 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-023",
    "ANT-026"
  ],
  "standalone": false
},
{
  "id": "ANT-271",
  "name": "穿越南极圈之外",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "16 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "穿越南极圈之外，16 天 · Jan 2029。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房、豪华露台套房、豪华大露台套房、全景套房、豪华全景套房、SPA套房 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-014",
    "ANT-017"
  ],
  "standalone": false
},
{
  "id": "ANT-272",
  "name": "King George Island (乔治王岛) to Puerto Williams (威廉姆斯港)",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "15 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "King George Island (乔治王岛) to Puerto Williams (威廉姆斯港)，15 天 · Feb 2029。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：船东套房、豪华套房、银色套房、主套房、签名套房、尊享露台套房 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-023",
    "ANT-026"
  ],
  "standalone": false
},
{
  "id": "ANT-273",
  "name": "马丘比丘、亚马逊与南极奇观 - 巡航与陆上之旅",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "26 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "马丘比丘、亚马逊与南极奇观 - 巡航与陆上之旅，26 天 · Feb 2029。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：露台套房、豪华露台套房、豪华大露台套房、全景套房、豪华全景套房、SPA套房 等 7 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-014",
    "ANT-017"
  ],
  "standalone": false
},
{
  "id": "ANT-274",
  "name": "Expedition to Antarctica: Weddell Sea",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "12 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "Expedition to Antarctica: Weddell Sea，12 天 · Feb 2029。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：海景M4、海景D4、阳台D5、阳台M5、阳台D6、豪华套房 等 8 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an05.jpg",
  "related": [
    "ANT-004",
    "ANT-009"
  ],
  "standalone": false
},
{
  "id": "ANT-275",
  "name": "布宜诺斯艾利斯至瓦尔帕莱索",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "18 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "布宜诺斯艾利斯至瓦尔帕莱索，18 天 · Feb 2029。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：船东套房（双卧室）、Otium套房、船东套房、豪华套房、银色套房、主套房 等 14 类",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an06.jpg",
  "related": [
    "ANT-023",
    "ANT-026"
  ],
  "standalone": false
},
{
  "id": "ANT-276",
  "name": "From the Atlantic to the icy realms of Antarctica",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "34 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "From the Atlantic to the icy realms of Antarctica，34 天 · Nov 2029。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：全景舱、外景舱、法式阳台舱、阳台舱、豪华套房",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an07.jpg",
  "related": [
    "ANT-031",
    "ANT-043"
  ],
  "standalone": false
},
{
  "id": "ANT-277",
  "name": "Expedition Antarctica: Highlights in Depth",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "22 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "Expedition Antarctica: Highlights in Depth，22 天 · Nov 2029。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。 可选舱型：全景舱、外景舱、法式阳台舱、阳台舱、豪华套房",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an02.jpg",
  "related": [
    "ANT-031",
    "ANT-043"
  ],
  "standalone": false
},
{
  "id": "ANT-278",
  "name": "南极探险：威德尔海深度探险（圣诞航程）",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "20 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "南极探险：威德尔海深度探险（圣诞航程），20 天 · Dec 2029。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an03.jpg",
  "related": [
    "ANT-031",
    "ANT-043"
  ],
  "standalone": false
},
{
  "id": "ANT-279",
  "name": "Expedition Antarctica: Highlights in Depth (Christmas voyage)",
  "city": "南极",
  "region": "南极 · 极地邮轮",
  "country": "南极",
  "continent": "南极",
  "cat": "cruise",
  "tags": {
    "stars": 0,
    "age": "all",
    "dur": "20 天",
    "slot": "allday"
  },
  "price": {},
  "desc": "Expedition Antarctica: Highlights in Depth (Christmas voyage)，20 天 · Dec 2029。航线以南美门户港为起点，深入南极半岛与周边极地海域，沿途可见漂浮冰山、层叠冰川与覆雪半岛，安排冲锋舟巡游与海岸登陆探访，随队探险专家进行极地讲解，船上亦设观景休息区与主题分享；全程节奏围绕极地景观、海岸野生动物与登陆体验展开，适合想一次性体验南极旷野与海上巡航的旅行者。具体出发日期、舱位与报价，以咨询确认结果为准。",
  "included": [
    "邮轮舱位住宿",
    "船上公共活动空间使用",
    "行程内登陆与冲锋舟活动协助",
    "随队探险讲解与活动安排建议"
  ],
  "excluded": [
    "国际往返机票",
    "南极证件与签证",
    "旅行保险",
    "个人消费",
    "港务税及船上小费（以最终报价为准）"
  ],
  "note": "单人房附加费、儿童登船年龄限制及舱位余位，以下单时确认结果为准；本产品报价未含港务税。",
  "guide": {
    "location": "极地邮轮航线，主要活动于南极半岛、南极圈、南设得兰群岛及周边海域；通常以南美乌斯怀亚或航次指定港口为登船门户。",
    "audience": "适合对极地探险与远洋巡航感兴趣的旅行者；长者、亲子建议选择天数适中、节奏宽松的航线，晕船敏感者可提前了解抗颠簸安排。",
    "arrival": "先飞抵登船港所在城市，再由港口登船；国际段交通、证件签证与旅行保险需另行安排，建议预留至少一天港口缓冲。"
  },
  "img": "assets/images/commons/antarctica/an04.jpg",
  "related": [
    "ANT-031",
    "ANT-043"
  ],
  "standalone": false
}
];

/* ============================================================
   全球主要旅游城市占位目录（仅用于目录筛选展示）
   结构：[大洲, 国家, 城市]；以下条目尚未对应真实产品，
   补充产品时在上方 PRODUCTS 中按既有字段新增即可。
   ============================================================ */
window.DESTINATIONS = [

  /* ---- 亚洲 ---- */
  ["亚洲", "日本", "京都"], ["亚洲", "日本", "大阪"], ["亚洲", "日本", "冲绳"], ["亚洲", "日本", "福冈"],
  ["亚洲", "韩国", "首尔"], ["亚洲", "韩国", "济州岛"],
  ["亚洲", "泰国", "曼谷"], ["亚洲", "泰国", "清迈"], ["亚洲", "泰国", "普吉岛"], ["亚洲", "泰国", "苏梅岛"],
  ["亚洲", "马来西亚", "吉隆坡"], ["亚洲", "马来西亚", "柔佛"], ["亚洲", "马来西亚", "兰卡威"],
  ["亚洲", "新加坡", "新加坡"],
  ["亚洲", "印度尼西亚", "巴厘岛"], ["亚洲", "印度尼西亚", "雅加达"],
  ["亚洲", "越南", "河内"], ["亚洲", "越南", "胡志明市"], ["亚洲", "越南", "岘港"], ["亚洲", "越南", "下龙湾"],
  ["亚洲", "柬埔寨", "暹粒"],
  ["亚洲", "老挝", "琅勃拉邦"],
  ["亚洲", "菲律宾", "马尼拉"], ["亚洲", "菲律宾", "长滩岛"],
  ["亚洲", "印度", "德里"], ["亚洲", "印度", "孟买"], ["亚洲", "印度", "斋普尔"], ["亚洲", "印度", "果阿"],
  ["亚洲", "马尔代夫", "马累"],
  ["亚洲", "斯里兰卡", "科伦坡"], ["亚洲", "斯里兰卡", "努沃勒埃利耶"],
  ["亚洲", "阿联酋", "阿布扎比"], ["亚洲", "阿联酋", "沙迦"],
  ["亚洲", "卡塔尔", "多哈"],
  ["亚洲", "阿曼", "马斯喀特"],
  ["亚洲", "以色列", "特拉维夫"], ["亚洲", "以色列", "耶路撒冷"],
  ["亚洲", "格鲁吉亚", "巴统"],
  ["亚洲", "土耳其", "安塔利亚"], ["亚洲", "土耳其", "棉花堡"],
  ["亚洲", "尼泊尔", "加德满都"], ["亚洲", "尼泊尔", "博卡拉"],
  ["亚洲", "中国香港", "香港"], ["亚洲", "中国澳门", "澳门"], ["亚洲", "中国台湾", "台北"],

  /* ---- 欧洲 ---- */
  ["欧洲", "法国", "尼斯"], ["欧洲", "法国", "里昂"], ["欧洲", "法国", "普罗旺斯"],
  ["欧洲", "意大利", "威尼斯"], ["欧洲", "意大利", "佛罗伦萨"], ["欧洲", "意大利", "米兰"], ["欧洲", "意大利", "阿马尔菲"],
  ["欧洲", "西班牙", "巴塞罗那"], ["欧洲", "西班牙", "马德里"], ["欧洲", "西班牙", "塞维利亚"], ["欧洲", "西班牙", "马拉加"],
  ["欧洲", "葡萄牙", "里斯本"], ["欧洲", "葡萄牙", "波尔图"], ["欧洲", "葡萄牙", "阿尔加维"],
  ["欧洲", "英国", "伦敦"], ["欧洲", "英国", "爱丁堡"], ["欧洲", "英国", "曼彻斯特"],
  ["欧洲", "爱尔兰", "都柏林"],
  ["欧洲", "德国", "柏林"], ["欧洲", "德国", "慕尼黑"], ["欧洲", "德国", "法兰克福"],
  ["欧洲", "奥地利", "维也纳"], ["欧洲", "奥地利", "萨尔茨堡"],
  ["欧洲", "瑞士", "苏黎世"], ["欧洲", "瑞士", "日内瓦"], ["欧洲", "瑞士", "卢塞恩"], ["欧洲", "瑞士", "因特拉肯"],
  ["欧洲", "荷兰", "阿姆斯特丹"],
  ["欧洲", "比利时", "布鲁塞尔"], ["欧洲", "比利时", "布鲁日"],
  ["欧洲", "丹麦", "哥本哈根"],
  ["欧洲", "瑞典", "斯德哥尔摩"], ["欧洲", "瑞典", "基律纳"],
  ["欧洲", "挪威", "奥斯陆"], ["欧洲", "挪威", "卑尔根"], ["欧洲", "挪威", "特罗姆瑟"], ["欧洲", "挪威", "罗弗敦"],
  ["欧洲", "芬兰", "赫尔辛基"], ["欧洲", "芬兰", "罗瓦涅米"],
  ["欧洲", "俄罗斯", "莫斯科"], ["欧洲", "俄罗斯", "圣彼得堡"],
  ["欧洲", "波兰", "华沙"], ["欧洲", "波兰", "克拉科夫"],
  ["欧洲", "捷克", "布拉格"], ["欧洲", "捷克", "克鲁姆洛夫"],
  ["欧洲", "匈牙利", "布达佩斯"],
  ["欧洲", "希腊", "雅典"], ["欧洲", "希腊", "圣托里尼"], ["欧洲", "希腊", "米科诺斯"],
  ["欧洲", "克罗地亚", "杜布罗夫尼克"], ["欧洲", "克罗地亚", "斯普利特"],
  ["欧洲", "黑山", "科托尔"],
  ["欧洲", "马耳他", "瓦莱塔"],
  ["欧洲", "摩纳哥", "摩纳哥"],

  /* ---- 北美 ---- */
  ["北美", "美国", "洛杉矶"], ["北美", "美国", "旧金山"], ["北美", "美国", "拉斯维加斯"],
  ["北美", "美国", "檀香山"], ["北美", "美国", "奥兰多"], ["北美", "美国", "迈阿密"],
  ["北美", "美国", "波士顿"], ["北美", "美国", "芝加哥"], ["北美", "美国", "华盛顿"],
  ["北美", "美国", "安克雷奇"], ["北美", "美国", "黄石"],
  ["北美", "加拿大", "多伦多"], ["北美", "加拿大", "温哥华"], ["北美", "加拿大", "蒙特利尔"],
  ["北美", "加拿大", "卡尔加里"], ["北美", "加拿大", "班夫"], ["北美", "加拿大", "魁北克城"],
  ["北美", "墨西哥", "梅里达"], ["北美", "墨西哥", "瓜纳华托"],
  ["北美", "哥斯达黎加", "圣何塞"],
  ["北美", "古巴", "哈瓦那"],
  ["北美", "牙买加", "蒙特哥贝"],
  ["北美", "巴哈马", "拿骚"],
  ["北美", "多米尼加", "蓬塔卡纳"],

  /* ---- 南美 ---- */
  ["南美", "巴西", "圣保罗"], ["南美", "巴西", "伊瓜苏"], ["南美", "巴西", "萨尔瓦多"],
  ["南美", "阿根廷", "门多萨"], ["南美", "阿根廷", "埃尔卡拉法特"], ["南美", "阿根廷", "巴里洛切"],
  ["南美", "秘鲁", "利马"], ["南美", "秘鲁", "普诺"], ["南美", "秘鲁", "阿雷基帕"],
  ["南美", "智利", "圣地亚哥"], ["南美", "智利", "瓦尔帕莱索"], ["南美", "智利", "蓬塔阿雷纳斯"], ["南美", "智利", "复活节岛"],
  ["南美", "厄瓜多尔", "基多"], ["南美", "厄瓜多尔", "加拉帕戈斯"],
  ["南美", "哥伦比亚", "波哥大"], ["南美", "哥伦比亚", "麦德林"], ["南美", "哥伦比亚", "卡塔赫纳"],
  ["南美", "玻利维亚", "拉巴斯"], ["南美", "玻利维亚", "乌尤尼"],
  ["南美", "乌拉圭", "蒙得维的亚"], ["南美", "乌拉圭", "埃斯特角"],

  /* ---- 大洋洲 ---- */
  ["大洋洲", "澳大利亚", "墨尔本"], ["大洋洲", "澳大利亚", "布里斯班"], ["大洋洲", "澳大利亚", "黄金海岸"],
  ["大洋洲", "澳大利亚", "凯恩斯"], ["大洋洲", "澳大利亚", "珀斯"], ["大洋洲", "澳大利亚", "塔斯马尼亚"],
  ["大洋洲", "新西兰", "奥克兰"], ["大洋洲", "新西兰", "基督城"], ["大洋洲", "新西兰", "罗托鲁瓦"],
  ["大洋洲", "斐济", "楠迪"],
  ["大洋洲", "法属波利尼西亚", "大溪地"],

  /* ---- 非洲 ---- */
  ["非洲", "摩洛哥", "卡萨布兰卡"], ["非洲", "摩洛哥", "菲斯"], ["非洲", "摩洛哥", "舍夫沙万"],
  ["非洲", "埃及", "卢克索"], ["非洲", "埃及", "阿斯旺"], ["非洲", "埃及", "沙姆沙伊赫"],
  ["非洲", "南非", "开普敦"], ["非洲", "南非", "约翰内斯堡"], ["非洲", "南非", "克鲁格"],
  ["非洲", "肯尼亚", "内罗毕"], ["非洲", "肯尼亚", "马赛马拉"],
  ["非洲", "坦桑尼亚", "阿鲁沙"], ["非洲", "坦桑尼亚", "桑给巴尔"],
  ["非洲", "纳米比亚", "温得和克"], ["非洲", "纳米比亚", "斯瓦科普蒙德"],
  ["非洲", "赞比亚", "利文斯顿"],
  ["非洲", "津巴布韦", "维多利亚瀑布城"],
  ["非洲", "毛里求斯", "路易港"],
  ["非洲", "塞舌尔", "维多利亚"],
  ["非洲", "马达加斯加", "塔那那利佛"],
  ["非洲", "突尼斯", "突尼斯市"]
];
