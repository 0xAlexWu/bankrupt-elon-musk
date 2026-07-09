const STARTING_BALANCE = 50_000_000_000;
const STORAGE_KEY = "spend-musk-money-state-v2";
const WARNING_LTV = 0.5;
const LIQUIDATION_LTV = 0.99;
const BASE_BORROW_APR = 0.065;
const RISK_APR_SPREAD = 0.24;
const LEVERAGE_APR_SPREAD = 0.0012;
const MS_PER_YEAR = 365 * 24 * 60 * 60 * 1000;
const PRICE_REFRESH_CHECK_INTERVAL_MS = 60 * 1000;
const SETTLEMENT_WINDOW_MS = 30 * 60 * 1000;
const TRADE_FRACTIONS = [1 / 4, 1 / 8, 1 / 16, 1 / 32];
const HONG_KONG_TZ = "Asia/Hong_Kong";
const MARKET_CLOSE_HOUR_HKT = 17;
const MARKET_CLOSE_MINUTE_HKT = 30;
const SERVER_PLAYER_COUNT = 10_000_000;
const FALLBACK_FX = {
  USD: 1,
  HKD: 0.128,
  CNY: 0.138,
  KRW: 0.00072,
  TWD: 0.031,
  JPY: 0.0064,
  EUR: 1.08,
  DKK: 0.145,
  CHF: 1.1,
  GBP: 1.27,
  GBp: 0.0127,
};

const FX_SYMBOLS = {
  HKD: "HKDUSD=X",
  CNY: "CNYUSD=X",
  KRW: "KRWUSD=X",
  TWD: "TWDUSD=X",
  JPY: "JPYUSD=X",
  EUR: "EURUSD=X",
  DKK: "DKKUSD=X",
  CHF: "CHFUSD=X",
  GBP: "GBPUSD=X",
};

const FX_DISPLAY_ORDER = [
  ["CNY", { zh: "人民币", en: "Chinese yuan" }],
  ["HKD", { zh: "港币", en: "Hong Kong dollar" }],
  ["TWD", { zh: "新台币", en: "Taiwan dollar" }],
  ["JPY", { zh: "日元", en: "Japanese yen" }],
  ["KRW", { zh: "韩元", en: "Korean won" }],
  ["EUR", { zh: "欧元", en: "Euro" }],
  ["GBP", { zh: "英镑", en: "British pound" }],
  ["GBp", { zh: "英股便士", en: "UK pence quote" }],
  ["CHF", { zh: "瑞郎", en: "Swiss franc" }],
  ["DKK", { zh: "丹麦克朗", en: "Danish krone" }],
];

const MOCK_PLAYER_ADDRESSES = [
  "0xA91f4d7b88c3e5b6251aa0f417822af00b7d91f2",
  "0xB28c6e23f0da54e948aa21f69f4c55a6d8e0c114",
  "0xC72b9d4f08aa6a6b5e1218bb9aafe4474fbc83d8",
  "0xD03f5c9a41b7d605f17a6717e18b3d0ef31aa972",
  "0xE64a7bde7051fa2840fb06bc78314dd6928ad66c",
  "0xF19d20ca6bb6a12907da23c92324cd1b776a8e90",
  "0x8D7b2a881d74c31f079fd53f6d1845673dd2090a",
  "0x6B2a6d5a9cde84b8c62f91374a1e2d82777ac351",
  "0x5E3f9b1e4df4bb7aa83a2b4e94d8dd9f51a30c09",
  "0x3C9af002de7785fd0e19cd7f42d7c4079a57e4b5",
  "0x2A6cded813a9c405a4f812057e5df83fbfe04931",
  "0x1F8e7756fc4d9e6804098a06fe3d5a2f6d58f0bd",
];

const MOCK_ACTIVITY_TICKERS = [
  "NVDA",
  "BTC",
  "INJ",
  "ETH",
  "AVGO",
  "TSM",
  "SMCI",
  "VRT",
  "CRWV",
  "DOGE",
  "LINK",
  "GC=F",
  "CL=F",
  "000660.KS",
  "2330.TW",
  "0700.HK",
];

const products = [
  {
    id: "mars-latte-card",
    name: "火星拿铁终身卡",
    category: "日常",
    price: 7_000,
    unit: "张",
    icon: "☕",
    accent: "#8a613c",
    description: "把每一次深夜改需求都配上双份浓缩。",
  },
  {
    id: "diamond-badge",
    name: "镶钻工牌",
    category: "日常",
    price: 30_000,
    unit: "块",
    icon: "💎",
    accent: "#3797a4",
    description: "门禁刷不开，但仪式感刷满。",
  },
  {
    id: "titanium-chair",
    name: "纯钛办公椅",
    category: "日常",
    price: 75_000,
    unit: "把",
    icon: "🪑",
    accent: "#676f77",
    description: "坐下像开董事会，站起像要发射。",
  },
  {
    id: "donut-options",
    name: "全球甜甜圈期权",
    category: "日常",
    price: 120_000,
    unit: "份",
    icon: "🍩",
    accent: "#bc5f81",
    description: "给每个办公室都配一个甜度风险池。",
  },
  {
    id: "meme-coin-crate",
    name: "迷因币纪念金币",
    category: "日常",
    price: 250_000,
    unit: "箱",
    icon: "🪙",
    accent: "#b88921",
    description: "买的不是金币，是董事会表情管理训练。",
  },
  {
    id: "breakfast-fleet",
    name: "硅谷早餐车队",
    category: "日常",
    price: 450_000,
    unit: "队",
    icon: "🥐",
    accent: "#c17a35",
    description: "每个会议室门口都有刚出炉的动力学。",
  },
  {
    id: "nutrition-team",
    name: "私人营养师团队",
    category: "日常",
    price: 900_000,
    unit: "组",
    icon: "🥗",
    accent: "#4d9a55",
    description: "为每一次通宵制定不那么离谱的补给方案。",
  },
  {
    id: "coffee-station",
    name: "24小时灵感咖啡站",
    category: "日常",
    price: 1_500_000,
    unit: "座",
    icon: "⚡",
    accent: "#d58a28",
    description: "从产品评审到火箭复盘，全程保持清醒。",
  },
  {
    id: "watch-vault",
    name: "限量机械表保险柜",
    category: "奢侈品",
    price: 2_400_000,
    unit: "柜",
    icon: "⌚",
    accent: "#27343d",
    description: "时间管理大师的实体 DLC。",
  },
  {
    id: "diamond-bathtub",
    name: "钻石浴缸",
    category: "奢侈品",
    price: 2_800_000,
    unit: "个",
    icon: "🛁",
    accent: "#47a5b4",
    description: "洗掉压力，留下折旧。",
  },
  {
    id: "couture-spacesuits",
    name: "高定宇航服衣帽间",
    category: "奢侈品",
    price: 6_500_000,
    unit: "间",
    icon: "🧑‍🚀",
    accent: "#6e63a7",
    description: "商务、晚宴、近地轨道，各有各的剪裁。",
  },
  {
    id: "antarctic-dinner",
    name: "南极晚餐包场",
    category: "奢侈品",
    price: 15_000_000,
    unit: "晚",
    icon: "🍽️",
    accent: "#5e9fb3",
    description: "冷启动创业项目的字面版本。",
  },
  {
    id: "black-gold-banquet",
    name: "千人黑金晚宴",
    category: "奢侈品",
    price: 25_000_000,
    unit: "场",
    icon: "🥂",
    accent: "#a17224",
    description: "把现金流做成会发光的餐桌。",
  },
  {
    id: "floating-cellar",
    name: "浮空香槟酒窖",
    category: "奢侈品",
    price: 45_000_000,
    unit: "座",
    icon: "🍾",
    accent: "#96702b",
    description: "每瓶都拥有比多数项目更清晰的上升曲线。",
  },
  {
    id: "classic-garage",
    name: "古董跑车收藏库",
    category: "奢侈品",
    price: 85_000_000,
    unit: "库",
    icon: "🏎️",
    accent: "#c94d3f",
    description: "速度不一定更快，故事肯定更贵。",
  },
  {
    id: "yacht-party",
    name: "超级游艇甲板派对",
    category: "奢侈品",
    price: 180_000_000,
    unit: "艘",
    icon: "🛥️",
    accent: "#176a78",
    description: "每一层甲板都能开一次产品发布会。",
  },
  {
    id: "watch-brand-collab",
    name: "名表品牌联名收购",
    category: "奢侈品",
    price: 600_000_000,
    unit: "笔",
    icon: "🏷️",
    accent: "#8f5d3f",
    description: "从戴表变成定义表。",
  },
  {
    id: "private-gallery",
    name: "私人艺术馆开幕夜",
    category: "奢侈品",
    price: 12_000_000,
    unit: "夜",
    icon: "🖼️",
    accent: "#9a6d3a",
    description: "让资产负债表短暂拥有审美价值。",
  },
  {
    id: "model-s",
    name: "Tesla Model S Plaid",
    category: "交通",
    price: 110_000,
    unit: "辆",
    icon: "🚘",
    accent: "#343c42",
    description: "三秒上头，五分钟想买一排。",
  },
  {
    id: "cybertruck",
    name: "Cybertruck 车库补货",
    category: "交通",
    price: 100_000,
    unit: "辆",
    icon: "🛻",
    accent: "#6c7375",
    description: "把停车场变成几何学作业。",
  },
  {
    id: "roadster",
    name: "Roadster 收藏版",
    category: "交通",
    price: 250_000,
    unit: "辆",
    icon: "🏁",
    accent: "#b1332b",
    description: "给未来留一个速度很快的占位符。",
  },
  {
    id: "semi-fleet",
    name: "电动重卡车队",
    category: "交通",
    price: 25_000_000,
    unit: "队",
    icon: "🚚",
    accent: "#365f5d",
    description: "把物流路线改成安静的直线。",
  },
  {
    id: "private-jet",
    name: "湾流私人飞机",
    category: "交通",
    price: 75_000_000,
    unit: "架",
    icon: "✈️",
    accent: "#2f6f8f",
    description: "会议从地面转移到云层。",
  },
  {
    id: "supersonic-prototype",
    name: "超音速公务机原型",
    category: "交通",
    price: 350_000_000,
    unit: "架",
    icon: "🛫",
    accent: "#735d9d",
    description: "用声浪替代日程提醒。",
  },
  {
    id: "superyacht",
    name: "旗舰级超级游艇",
    category: "交通",
    price: 500_000_000,
    unit: "艘",
    icon: "⛵",
    accent: "#0c7b83",
    description: "海上总部，带董事会泳池。",
  },
  {
    id: "hyperloop-corridor",
    name: "Hyperloop 走廊",
    category: "交通",
    price: 8_000_000_000,
    unit: "条",
    icon: "🚄",
    accent: "#7b4e65",
    description: "让通勤听起来像科幻片分镜。",
  },
  {
    id: "robotaxi-fleet",
    name: "无人出租车舰队",
    category: "交通",
    price: 2_400_000_000,
    unit: "队",
    icon: "🚖",
    accent: "#b88921",
    description: "每个城市都拥有一张会移动的资产表。",
  },
  {
    id: "drone-highway",
    name: "低空无人机高速网",
    category: "交通",
    price: 3_200_000_000,
    unit: "网",
    icon: "🛸",
    accent: "#3f7f90",
    description: "把最后一公里搬到天上。",
  },
  {
    id: "malibu-mansion",
    name: "马里布海景豪宅",
    category: "地产",
    price: 90_000_000,
    unit: "栋",
    icon: "🏖️",
    accent: "#2c7b69",
    description: "阳台足够大，可以俯瞰一轮融资。",
  },
  {
    id: "tokyo-micro-palace",
    name: "东京微型宫殿",
    category: "地产",
    price: 140_000_000,
    unit: "座",
    icon: "🏯",
    accent: "#8f3f5f",
    description: "小到精致，贵到清醒。",
  },
  {
    id: "nyc-tower-floor",
    name: "纽约塔楼整层",
    category: "地产",
    price: 250_000_000,
    unit: "层",
    icon: "🏙️",
    accent: "#364d5d",
    description: "把 skyline 当作状态栏。",
  },
  {
    id: "ski-resort",
    name: "阿尔卑斯滑雪度假村",
    category: "地产",
    price: 650_000_000,
    unit: "座",
    icon: "⛷️",
    accent: "#538aa5",
    description: "坡道、雪线、现金流，全都很陡。",
  },
  {
    id: "hawaii-island",
    name: "夏威夷私人岛",
    category: "地产",
    price: 900_000_000,
    unit: "座",
    icon: "🏝️",
    accent: "#18856f",
    description: "岛屿级静音模式。",
  },
  {
    id: "undersea-villa",
    name: "海底玻璃别墅群",
    category: "地产",
    price: 1_200_000_000,
    unit: "群",
    icon: "🌊",
    accent: "#14799a",
    description: "把房产证签在海平面以下。",
  },
  {
    id: "football-club",
    name: "顶级足球俱乐部",
    category: "地产",
    price: 4_800_000_000,
    unit: "家",
    icon: "⚽",
    accent: "#2d7b46",
    description: "每个周末都能看到现金流踢传控。",
  },
  {
    id: "desert-gigacampus",
    name: "沙漠超级工厂园区",
    category: "地产",
    price: 5_000_000_000,
    unit: "座",
    icon: "🏭",
    accent: "#9a6a2f",
    description: "一眼望不到头的产能和空调账单。",
  },
  {
    id: "private-airport-city",
    name: "私人机场城",
    category: "地产",
    price: 7_000_000_000,
    unit: "座",
    icon: "🛬",
    accent: "#5b6374",
    description: "从安检到董事会全程自营。",
  },
  {
    id: "floating-city-block",
    name: "漂浮城市街区",
    category: "地产",
    price: 12_000_000_000,
    unit: "片",
    icon: "🌁",
    accent: "#3f7f90",
    description: "地产不再受地面情绪影响。",
  },
  {
    id: "falcon-launch",
    name: "猎鹰火箭发射",
    category: "太空",
    price: 67_000_000,
    unit: "次",
    icon: "🚀",
    accent: "#c94d3f",
    description: "最硬核的烟花账单。",
  },
  {
    id: "starship-party",
    name: "Starship 发射派对",
    category: "太空",
    price: 120_000_000,
    unit: "场",
    icon: "🛰️",
    accent: "#605b70",
    description: "火箭负责升空，嘉宾负责鼓掌。",
  },
  {
    id: "moon-billboard",
    name: "月面巨型广告牌",
    category: "太空",
    price: 3_000_000_000,
    unit: "块",
    icon: "🌕",
    accent: "#b88921",
    description: "品牌曝光做到字面意义上的全球可见。",
  },
  {
    id: "moon-rover-garage",
    name: "月球车库",
    category: "太空",
    price: 1_600_000_000,
    unit: "座",
    icon: "🛞",
    accent: "#6d747b",
    description: "停车难问题，扩展到 38 万公里外。",
  },
  {
    id: "space-telescope-net",
    name: "深空望远镜网络",
    category: "太空",
    price: 10_000_000_000,
    unit: "网",
    icon: "🔭",
    accent: "#514a8c",
    description: "把宇宙当成一份高清尽调报告。",
  },
  {
    id: "asteroid-license",
    name: "小行星采矿许可证",
    category: "太空",
    price: 18_000_000_000,
    unit: "张",
    icon: "🪨",
    accent: "#74675c",
    description: "把矿业报表推进轨道经济。",
  },
  {
    id: "mars-base-kit",
    name: "火星基地首付",
    category: "太空",
    price: 25_000_000_000,
    unit: "套",
    icon: "🪐",
    accent: "#b14f36",
    description: "红色星球上的第一笔装修预算。",
  },
  {
    id: "space-elevator-fund",
    name: "太空电梯概念基金",
    category: "太空",
    price: 32_000_000_000,
    unit: "支",
    icon: "🧬",
    accent: "#2e8479",
    description: "把不可能拆成分期付款。",
  },
  {
    id: "orbital-hotel",
    name: "近地轨道酒店",
    category: "太空",
    price: 60_000_000_000,
    unit: "座",
    icon: "🏨",
    accent: "#7c5d9f",
    description: "每间套房都带地球景观。",
  },
  {
    id: "terraforming-fog",
    name: "火星造雾机计划",
    category: "太空",
    price: 80_000_000_000,
    unit: "期",
    icon: "🌫️",
    accent: "#9b5d48",
    description: "让星球改造先从氛围感开始。",
  },
  {
    id: "ai-cluster",
    name: "AI 训练超算集群",
    category: "科技",
    price: 10_000_000_000,
    unit: "组",
    icon: "🧠",
    accent: "#0b7c77",
    description: "电费像瀑布，参数像海。",
  },
  {
    id: "autopilot-datacenter",
    name: "自动驾驶数据中心",
    category: "科技",
    price: 4_000_000_000,
    unit: "座",
    icon: "🖥️",
    accent: "#415b65",
    description: "让每一公里都变成训练样本。",
  },
  {
    id: "quantum-lab",
    name: "量子计算实验室",
    category: "科技",
    price: 6_000_000_000,
    unit: "座",
    icon: "⚛️",
    accent: "#6f5ca8",
    description: "预算处于花掉和没花掉的叠加态。",
  },
  {
    id: "battery-city",
    name: "电池研发城市",
    category: "科技",
    price: 8_000_000_000,
    unit: "座",
    icon: "🔋",
    accent: "#2d7b46",
    description: "让能量密度拥有自己的邮编。",
  },
  {
    id: "satellite-extension",
    name: "全球卫星互联网扩容",
    category: "科技",
    price: 15_000_000_000,
    unit: "期",
    icon: "📡",
    accent: "#2f6f8f",
    description: "让信号覆盖到每一个偏执的想法。",
  },
  {
    id: "chip-fab",
    name: "先进芯片工厂",
    category: "科技",
    price: 20_000_000_000,
    unit: "座",
    icon: "💾",
    accent: "#555d69",
    description: "把供应链焦虑压进硅片里。",
  },
  {
    id: "robot-workforce",
    name: "人形机器人军团",
    category: "科技",
    price: 3_000_000_000,
    unit: "批",
    icon: "🤖",
    accent: "#8f5d3f",
    description: "一半在搬箱子，一半在学开会。",
  },
  {
    id: "neural-clinics",
    name: "脑机接口诊所连锁",
    category: "科技",
    price: 12_000_000_000,
    unit: "网",
    icon: "🧩",
    accent: "#0b7c77",
    description: "把升级提示写进神经科门诊。",
  },
  {
    id: "personal-agi-lab",
    name: "私人 AGI 管家实验室",
    category: "科技",
    price: 35_000_000_000,
    unit: "座",
    icon: "🧪",
    accent: "#7562aa",
    description: "先让它学会订会议室，再讨论世界模型。",
  },
  {
    id: "fusion-battery",
    name: "聚变电池豪赌",
    category: "科技",
    price: 55_000_000_000,
    unit: "轮",
    icon: "☢️",
    accent: "#c17d27",
    description: "成功会改写能源，失败会改写财报。",
  },
  {
    id: "social-platform",
    name: "社交平台大收购",
    category: "影响力",
    price: 44_000_000_000,
    unit: "笔",
    icon: "📣",
    accent: "#22282d",
    description: "买下广场，然后亲自调扩音器。",
  },
  {
    id: "world-tour-keynote",
    name: "全球巡回演讲",
    category: "影响力",
    price: 500_000_000,
    unit: "轮",
    icon: "🎤",
    accent: "#864d78",
    description: "每一站都把路线图讲到下一站。",
  },
  {
    id: "meme-command",
    name: "全球迷因指挥中心",
    category: "影响力",
    price: 750_000_000,
    unit: "座",
    icon: "🕹️",
    accent: "#c94d3f",
    description: "24 小时响应互联网情绪波动。",
  },
  {
    id: "superbowl-ads",
    name: "超级碗全时段广告",
    category: "影响力",
    price: 900_000_000,
    unit: "套",
    icon: "📺",
    accent: "#315b7c",
    description: "把中场休息变成资本开支。",
  },
  {
    id: "esports-league",
    name: "电竞联赛冠名权",
    category: "影响力",
    price: 1_200_000_000,
    unit: "季",
    icon: "🎮",
    accent: "#7752a1",
    description: "年轻注意力的年度订阅。",
  },
  {
    id: "city-naming",
    name: "城市命名权",
    category: "影响力",
    price: 2_000_000_000,
    unit: "份",
    icon: "🏛️",
    accent: "#8c6c3a",
    description: "地图软件更新一次，品牌资产涨一次。",
  },
  {
    id: "film-studio",
    name: "好莱坞电影公司",
    category: "影响力",
    price: 3_500_000_000,
    unit: "家",
    icon: "🎬",
    accent: "#8f3f5f",
    description: "把传记片预算提前并表。",
  },
  {
    id: "news-network",
    name: "全球新闻频道",
    category: "影响力",
    price: 5_000_000_000,
    unit: "家",
    icon: "📰",
    accent: "#3d4b56",
    description: "控制叙事之前，先控制广告库存。",
  },
  {
    id: "university-endowment",
    name: "未来大学捐赠基金",
    category: "影响力",
    price: 15_000_000_000,
    unit: "支",
    icon: "🎓",
    accent: "#1d6f68",
    description: "让每门课都从第一性原理开始。",
  },
  {
    id: "mars-constitution",
    name: "火星宪章委员会",
    category: "影响力",
    price: 250_000_000,
    unit: "届",
    icon: "📜",
    accent: "#b45b41",
    description: "先写章程，再决定谁负责带打印机。",
  },
  {
    id: "moon-laser-pointer",
    name: "月球激光指针",
    category: "奇想",
    price: 9_000_000_000,
    unit: "套",
    icon: "🔦",
    accent: "#b88921",
    description: "演示 PPT 时终于不用找光标。",
  },
  {
    id: "volcano-office",
    name: "私人火山办公室",
    category: "奇想",
    price: 700_000_000,
    unit: "座",
    icon: "🌋",
    accent: "#bf4c32",
    description: "热情管理，从地质层面开始。",
  },
  {
    id: "gold-rocket-paint",
    name: "可回收金色火箭漆",
    category: "奇想",
    price: 2_200_000_000,
    unit: "批",
    icon: "🎨",
    accent: "#b88921",
    description: "不提高推力，但提高所有人抬头概率。",
  },
  {
    id: "clock-tower",
    name: "折叠时区钟楼",
    category: "奇想",
    price: 1_500_000_000,
    unit: "座",
    icon: "🕰️",
    accent: "#735b3a",
    description: "所有跨国会议都在同一秒开始后悔。",
  },
  {
    id: "standup-arena",
    name: "AI 脱口秀竞技场",
    category: "奇想",
    price: 600_000_000,
    unit: "座",
    icon: "🎭",
    accent: "#704f9c",
    description: "笑点来自模型，冷场来自训练集。",
  },
  {
    id: "coin-toss-machine",
    name: "巨型投币决策机",
    category: "奇想",
    price: 900_000_000,
    unit: "台",
    icon: "🪙",
    accent: "#a87325",
    description: "把拍脑袋流程升级为工业设备。",
  },
  {
    id: "chocolate-asteroid",
    name: "巧克力小行星雕塑",
    category: "奇想",
    price: 4_000_000_000,
    unit: "件",
    icon: "🍫",
    accent: "#6b4939",
    description: "甜品台进入天体物理时代。",
  },
  {
    id: "private-aurora",
    name: "私人极光开关",
    category: "奇想",
    price: 11_000_000_000,
    unit: "套",
    icon: "🌌",
    accent: "#347c7b",
    description: "把天空做成可调光会议室。",
  },
  {
    id: "ocean-chessboard",
    name: "海面巨型棋盘",
    category: "奇想",
    price: 14_000_000_000,
    unit: "盘",
    icon: "♟️",
    accent: "#2e5f76",
    description: "战略游戏终于配得上战略预算。",
  },
  {
    id: "weather-button",
    name: "天气按钮原型",
    category: "奇想",
    price: 28_000_000_000,
    unit: "期",
    icon: "⛅",
    accent: "#5a86a2",
    description: "按下去不一定变晴，但一定变贵。",
  },
  {
    id: "malaria-moonshot",
    name: "终结疟疾登月计划",
    category: "公益",
    price: 25_000_000_000,
    unit: "项",
    icon: "🛟",
    accent: "#2d7b46",
    description: "把大目标写进公共卫生账本。",
  },
  {
    id: "clean-water-decade",
    name: "清洁饮水十年计划",
    category: "公益",
    price: 40_000_000_000,
    unit: "项",
    icon: "💧",
    accent: "#0f7f9a",
    description: "让资本终于有了特别清澈的理由。",
  },
  {
    id: "public-transit",
    name: "全球公交升级",
    category: "公益",
    price: 75_000_000_000,
    unit: "轮",
    icon: "🚇",
    accent: "#346c5e",
    description: "把城市早高峰改成一份可读报表。",
  },
  {
    id: "education-cloud",
    name: "开源教育云",
    category: "公益",
    price: 18_000_000_000,
    unit: "期",
    icon: "📚",
    accent: "#7a5a30",
    description: "让好课程像卫星信号一样覆盖。",
  },
  {
    id: "ocean-cleanup",
    name: "海洋清理舰队",
    category: "公益",
    price: 10_000_000_000,
    unit: "队",
    icon: "♻️",
    accent: "#087c75",
    description: "把漂浮问题变成项目管理问题。",
  },
  {
    id: "reforest-continent",
    name: "大陆级造林计划",
    category: "公益",
    price: 60_000_000_000,
    unit: "期",
    icon: "🌱",
    accent: "#3d8544",
    description: "用资本密度换树冠密度。",
  },
  {
    id: "disaster-drones",
    name: "灾害响应无人机网",
    category: "公益",
    price: 8_000_000_000,
    unit: "网",
    icon: "🚁",
    accent: "#b06328",
    description: "把黄金救援时间做成自动化流程。",
  },
  {
    id: "hospital-network",
    name: "公共医院网络",
    category: "公益",
    price: 80_000_000_000,
    unit: "网",
    icon: "🏥",
    accent: "#b43f4b",
    description: "这可能是全场最值得买的奢侈品。",
  },
  {
    id: "ev-buses",
    name: "免费电动公交城市包",
    category: "公益",
    price: 35_000_000_000,
    unit: "包",
    icon: "🚌",
    accent: "#c08b25",
    description: "把出行成本从市民表格里删掉。",
  },
  {
    id: "climate-prize",
    name: "气候技术大奖基金",
    category: "公益",
    price: 20_000_000_000,
    unit: "支",
    icon: "🏆",
    accent: "#2d7b46",
    description: "让最难的问题拥有最响亮的奖金池。",
  },
  {
    id: "bitcoin-coin",
    name: "比特币 BTC",
    category: "金融",
    subCategory: "加密货币",
    ticker: "BTC",
    price: 100_000,
    unit: "枚",
    icon: "₿",
    accent: "#b88921",
    description: "董事会最熟悉的数字黄金波动练习。",
  },
  {
    id: "ethereum-coin",
    name: "以太坊 ETH",
    category: "金融",
    subCategory: "加密货币",
    ticker: "ETH",
    price: 3_500,
    unit: "枚",
    icon: "◆",
    accent: "#5d6ea6",
    description: "把智能合约当成购物小票一起打包。",
  },
  {
    id: "dogecoin-pack",
    name: "狗狗币 DOGE",
    category: "金融",
    subCategory: "加密货币",
    ticker: "DOGE",
    price: 0.18,
    unit: "枚",
    unitEn: "coin",
    icon: "Ð",
    accent: "#c7952d",
    description: "迷因经济的散装快乐，按单枚计价交易。",
  },
  {
    id: "litecoin-coin",
    name: "莱特币 LTC",
    category: "金融",
    subCategory: "加密货币",
    ticker: "LTC",
    price: 110,
    unit: "枚",
    icon: "Ł",
    accent: "#7a828b",
    description: "买起来轻巧，重仓之后波动就不轻了。",
  },
  {
    id: "solana-coin",
    name: "Solana SOL",
    category: "金融",
    subCategory: "加密货币",
    ticker: "SOL",
    price: 150,
    unit: "枚",
    icon: "◎",
    accent: "#735d9d",
    description: "速度型链上资产，适合测试高波动仓位。",
  },
  {
    id: "nvidia-basket",
    name: "英伟达股票篮",
    category: "金融",
    subCategory: "芯片股票",
    ticker: "NVDA",
    price: 1_500_000,
    unit: "篮",
    icon: "📈",
    accent: "#4d9a55",
    description: "一篮 GPU 想象力，连同估值一起起飞。",
  },
  {
    id: "micron-basket",
    name: "美光股票篮",
    category: "金融",
    subCategory: "芯片股票",
    ticker: "MU",
    price: 1_200_000,
    unit: "篮",
    icon: "💾",
    accent: "#315b7c",
    description: "把内存周期装进购物车里。",
  },
  {
    id: "sandisk-basket",
    name: "闪迪股票篮",
    category: "金融",
    subCategory: "芯片股票",
    ticker: "SNDK",
    price: 700_000,
    unit: "篮",
    icon: "🧱",
    accent: "#c94d3f",
    description: "从存储卡到资本卡，全都能刷。",
  },
  {
    id: "amd-basket",
    name: "AMD 股票篮",
    category: "金融",
    subCategory: "芯片股票",
    ticker: "AMD",
    price: 1_600_000,
    unit: "篮",
    icon: "🧩",
    accent: "#b43f4b",
    description: "给算力竞赛再添一条红色曲线。",
  },
  {
    id: "broadcom-basket",
    name: "博通股票篮",
    category: "金融",
    subCategory: "芯片股票",
    ticker: "AVGO",
    price: 2_300_000,
    unit: "篮",
    icon: "🔌",
    accent: "#8a613c",
    description: "连接器、芯片、收购传说一起打包。",
  },
  {
    id: "tsmc-basket",
    name: "台积电股票篮",
    category: "金融",
    subCategory: "芯片股票",
    ticker: "TSM",
    price: 2_100_000,
    unit: "篮",
    icon: "🏭",
    accent: "#3f7f90",
    description: "买的是股票，心里想的是先进制程。",
  },
  {
    id: "asml-basket",
    name: "ASML 股票篮",
    category: "金融",
    subCategory: "芯片股票",
    ticker: "ASML",
    price: 8_000_000,
    unit: "篮",
    icon: "🔬",
    accent: "#6e63a7",
    description: "光刻机级别的购物车奢侈感。",
  },
  {
    id: "microsoft-basket",
    name: "微软股票篮",
    category: "金融",
    subCategory: "科技股票",
    ticker: "MSFT",
    price: 5_000_000,
    unit: "篮",
    icon: "🪟",
    accent: "#2f6f8f",
    description: "云、办公套件和现金牛的经典组合。",
  },
  {
    id: "apple-basket",
    name: "苹果股票篮",
    category: "金融",
    subCategory: "科技股票",
    ticker: "AAPL",
    price: 2_000_000,
    unit: "篮",
    icon: "🍎",
    accent: "#343c42",
    description: "把生态系统也买成一项收藏。",
  },
  {
    id: "alphabet-basket",
    name: "谷歌股票篮",
    category: "金融",
    subCategory: "科技股票",
    ticker: "GOOGL",
    price: 1_850_000,
    unit: "篮",
    icon: "🔎",
    accent: "#0b7c77",
    description: "搜索、广告和 AI 的大号指数零食。",
  },
  {
    id: "amazon-basket",
    name: "亚马逊股票篮",
    category: "金融",
    subCategory: "科技股票",
    ticker: "AMZN",
    price: 2_200_000,
    unit: "篮",
    icon: "📦",
    accent: "#c17a35",
    description: "从云到快递，把购物车买进购物车。",
  },
  {
    id: "meta-basket",
    name: "Meta 股票篮",
    category: "金融",
    subCategory: "科技股票",
    ticker: "META",
    price: 6_000_000,
    unit: "篮",
    icon: "∞",
    accent: "#315b7c",
    description: "社交网络、广告机器和元宇宙票根。",
  },
  {
    id: "tesla-basket",
    name: "特斯拉股票篮",
    category: "金融",
    subCategory: "汽车能源",
    ticker: "TSLA",
    price: 3_200_000,
    unit: "篮",
    icon: "⚡",
    accent: "#c94d3f",
    description: "自己买自己的波动，循环经济完成闭环。",
  },
  {
    id: "spacex-secondary",
    name: "SpaceX 私募份额",
    nameEn: "SpaceX private shares",
    category: "金融",
    subCategory: "汽车能源",
    ticker: "SPACE",
    quoteSymbol: null,
    price: 50_000_000,
    unit: "份",
    unitEn: "lot",
    icon: "🚀",
    accent: "#26302b",
    description: "一份通往轨道经济的非公开入场券。",
    descriptionEn: "Private secondary exposure to orbital economics.",
  },
  {
    id: "openai-private",
    name: "OpenAI 私募份额",
    nameEn: "OpenAI private shares",
    category: "金融",
    subCategory: "AI 私募",
    assetClass: "私募",
    ticker: "OPENAI",
    quoteSymbol: null,
    price: 25_000_000,
    unit: "份",
    unitEn: "lot",
    icon: "◎",
    accent: "#0b7c77",
    description: "非上市 AI 龙头估值份额，用内置估值计价。",
    descriptionEn: "Private AI leader exposure marked with a fallback valuation.",
  },
  {
    id: "anthropic-private",
    name: "Anthropic 私募份额",
    nameEn: "Anthropic private shares",
    category: "金融",
    subCategory: "AI 私募",
    assetClass: "私募",
    ticker: "ANTHROPIC",
    quoteSymbol: null,
    price: 18_000_000,
    unit: "份",
    unitEn: "lot",
    icon: "🧠",
    accent: "#8f5d3f",
    description: "Claude 背后的非上市 AI 仓位。",
    descriptionEn: "Private exposure to the company behind Claude.",
  },
  {
    id: "xai-private",
    name: "xAI 私募份额",
    nameEn: "xAI private shares",
    category: "金融",
    subCategory: "AI 私募",
    assetClass: "私募",
    ticker: "XAI",
    quoteSymbol: null,
    price: 12_000_000,
    unit: "份",
    unitEn: "lot",
    icon: "𝕏",
    accent: "#22282d",
    description: "马斯克自己的 AI 票仓，估值波动全靠想象力。",
    descriptionEn: "Musk-flavored private AI exposure.",
  },
  {
    id: "neuralink-private",
    name: "Neuralink 脑机接口份额",
    nameEn: "Neuralink brain-computer shares",
    category: "金融",
    subCategory: "脑机接口",
    assetClass: "私募",
    ticker: "NEURALINK",
    quoteSymbol: null,
    price: 8_000_000,
    unit: "份",
    unitEn: "lot",
    icon: "🧬",
    accent: "#6e63a7",
    description: "脑机接口 IPO 想象力仓位。",
    descriptionEn: "Brain-computer-interface IPO optionality.",
  },
  {
    id: "brain-ipo",
    name: "Brain IPO 申购份额",
    nameEn: "Brain IPO allocation",
    category: "金融",
    subCategory: "IPO 份额",
    assetClass: "私募",
    ticker: "BRAIN-IPO",
    quoteSymbol: null,
    price: 5_000_000,
    unit: "份",
    unitEn: "lot",
    icon: "🧫",
    accent: "#b43f4b",
    description: "还没上市的脑科学概念申购位。",
    descriptionEn: "Pre-listing brain-tech IPO allocation.",
  },
  {
    id: "databricks-private",
    name: "Databricks 私募份额",
    nameEn: "Databricks private shares",
    category: "金融",
    subCategory: "AI 私募",
    assetClass: "私募",
    ticker: "DATABRICKS",
    quoteSymbol: null,
    price: 10_000_000,
    unit: "份",
    unitEn: "lot",
    icon: "🧱",
    accent: "#c94d3f",
    description: "数据湖仓和 AI 工作流的非上市仓位。",
    descriptionEn: "Private data and AI workflow exposure.",
  },
  {
    id: "scale-ai-private",
    name: "Scale AI 私募份额",
    nameEn: "Scale AI private shares",
    category: "金融",
    subCategory: "AI 私募",
    assetClass: "私募",
    ticker: "SCALEAI",
    quoteSymbol: null,
    price: 6_500_000,
    unit: "份",
    unitEn: "lot",
    icon: "🏷️",
    accent: "#7a5a30",
    description: "数据标注和模型评测基础设施仓位。",
    descriptionEn: "Data labeling and model evaluation infrastructure.",
  },
  {
    id: "perplexity-private",
    name: "Perplexity 私募份额",
    nameEn: "Perplexity private shares",
    category: "金融",
    subCategory: "AI 应用",
    assetClass: "私募",
    ticker: "PERPLEXITY",
    quoteSymbol: null,
    price: 7_500_000,
    unit: "份",
    unitEn: "lot",
    icon: "?",
    accent: "#14799a",
    description: "AI 搜索和答案引擎的非上市仓位。",
    descriptionEn: "Private exposure to AI search and answer engines.",
  },
  {
    id: "mistral-private",
    name: "Mistral AI 私募份额",
    nameEn: "Mistral AI private shares",
    category: "金融",
    subCategory: "AI 私募",
    assetClass: "私募",
    ticker: "MISTRAL",
    quoteSymbol: null,
    price: 6_800_000,
    unit: "份",
    unitEn: "lot",
    icon: "🇫🇷",
    accent: "#315b7c",
    description: "欧洲大模型牌桌上的非上市筹码。",
    descriptionEn: "Private exposure to a European frontier-model player.",
  },
  {
    id: "cerebras-ipo",
    name: "Cerebras IPO 申购份额",
    nameEn: "Cerebras IPO allocation",
    category: "金融",
    subCategory: "IPO 份额",
    assetClass: "私募",
    ticker: "CEREBRAS-IPO",
    quoteSymbol: null,
    price: 4_500_000,
    unit: "份",
    unitEn: "lot",
    icon: "◈",
    accent: "#8f3f5f",
    description: "AI 晶圆级芯片公司的准 IPO 想象力。",
    descriptionEn: "Pre-listing allocation for wafer-scale AI chips.",
  },
  {
    id: "anduril-private",
    name: "Anduril 私募份额",
    nameEn: "Anduril private shares",
    category: "金融",
    subCategory: "国防科技",
    assetClass: "私募",
    ticker: "ANDURIL",
    quoteSymbol: null,
    price: 9_000_000,
    unit: "份",
    unitEn: "lot",
    icon: "🛡️",
    accent: "#5b6374",
    description: "AI 防务、无人系统和政府订单组合。",
    descriptionEn: "Private AI defense, autonomy, and government-contract exposure.",
  },
  {
    id: "figure-ai-private",
    name: "Figure AI 机器人份额",
    nameEn: "Figure AI robotics shares",
    category: "金融",
    subCategory: "机器人",
    assetClass: "私募",
    ticker: "FIGUREAI",
    quoteSymbol: null,
    price: 4_200_000,
    unit: "份",
    unitEn: "lot",
    icon: "🤖",
    accent: "#6e63a7",
    description: "人形机器人赛道的非上市仓位。",
    descriptionEn: "Private humanoid-robotics exposure.",
  },
  {
    id: "lambda-cloud-private",
    name: "Lambda GPU 云份额",
    nameEn: "Lambda GPU cloud shares",
    category: "金融",
    subCategory: "AI 云",
    assetClass: "私募",
    ticker: "LAMBDA",
    quoteSymbol: null,
    price: 5_800_000,
    unit: "份",
    unitEn: "lot",
    icon: "λ",
    accent: "#2f6f8f",
    description: "GPU 租赁和训练云的私募仓位。",
    descriptionEn: "Private GPU rental and training-cloud exposure.",
  },
  {
    id: "vast-data-private",
    name: "VAST Data 私募份额",
    nameEn: "VAST Data private shares",
    category: "金融",
    subCategory: "AI 基建",
    assetClass: "私募",
    ticker: "VASTDATA",
    quoteSymbol: null,
    price: 5_200_000,
    unit: "份",
    unitEn: "lot",
    icon: "▣",
    accent: "#087c75",
    description: "AI 数据存储和企业数据平台仓位。",
    descriptionEn: "Private AI storage and enterprise data-platform exposure.",
  },
  {
    id: "stripe-private",
    name: "Stripe 私募份额",
    nameEn: "Stripe private shares",
    category: "金融",
    subCategory: "金融平台",
    assetClass: "私募",
    ticker: "STRIPE",
    quoteSymbol: null,
    price: 14_000_000,
    unit: "份",
    unitEn: "lot",
    icon: "💳",
    accent: "#735d9d",
    description: "支付基础设施老牌独角兽仓位。",
    descriptionEn: "Private payments-infrastructure unicorn exposure.",
  },
  {
    id: "cloudflare-stock",
    name: "Cloudflare 正股",
    nameEn: "Cloudflare common stock",
    category: "金融",
    subCategory: "云计算",
    assetClass: "美股",
    ticker: "NET",
    price: 95,
    unit: "股",
    unitEn: "share",
    icon: "☁️",
    accent: "#c17a35",
    description: "边缘网络、CDN 和安全云仓位。",
    descriptionEn: "Edge network, CDN, and security cloud exposure.",
  },
  {
    id: "coreweave-stock",
    name: "CoreWeave 正股",
    nameEn: "CoreWeave common stock",
    category: "金融",
    subCategory: "AI 云",
    assetClass: "美股",
    ticker: "CRWV",
    price: 35,
    unit: "股",
    unitEn: "share",
    icon: "🖥️",
    accent: "#2f6f8f",
    description: "AI GPU 云算力仓位。",
    descriptionEn: "AI GPU cloud infrastructure exposure.",
  },
  {
    id: "oracle-stock",
    name: "Oracle 正股",
    nameEn: "Oracle common stock",
    category: "金融",
    subCategory: "云计算",
    assetClass: "美股",
    ticker: "ORCL",
    price: 140,
    unit: "股",
    unitEn: "share",
    icon: "🏛️",
    accent: "#c94d3f",
    description: "数据库老钱和 AI 云合同一起打包。",
    descriptionEn: "Database cash flow plus AI cloud contracts.",
  },
  {
    id: "snowflake-stock",
    name: "Snowflake 正股",
    nameEn: "Snowflake common stock",
    category: "金融",
    subCategory: "云计算",
    assetClass: "美股",
    ticker: "SNOW",
    price: 150,
    unit: "股",
    unitEn: "share",
    icon: "❄️",
    accent: "#5e9fb3",
    description: "云数据仓库和 AI 数据平台仓位。",
    descriptionEn: "Cloud data warehouse and AI data platform exposure.",
  },
  {
    id: "servicenow-stock",
    name: "ServiceNow 正股",
    nameEn: "ServiceNow common stock",
    category: "金融",
    subCategory: "软件",
    assetClass: "美股",
    ticker: "NOW",
    price: 800,
    unit: "股",
    unitEn: "share",
    icon: "🧩",
    accent: "#2d7b46",
    description: "企业流程自动化里的高估值成长票。",
    descriptionEn: "High-multiple enterprise workflow automation.",
  },
  {
    id: "arm-stock",
    name: "Arm 正股",
    nameEn: "Arm common stock",
    category: "金融",
    subCategory: "芯片股票",
    assetClass: "美股",
    ticker: "ARM",
    price: 120,
    unit: "股",
    unitEn: "share",
    icon: "💪",
    accent: "#6e63a7",
    description: "CPU 架构授权和 AI 终端想象力。",
    descriptionEn: "CPU IP licensing and edge AI optionality.",
  },
  {
    id: "marvell-stock",
    name: "Marvell 正股",
    nameEn: "Marvell common stock",
    category: "金融",
    subCategory: "芯片股票",
    assetClass: "美股",
    ticker: "MRVL",
    price: 70,
    unit: "股",
    unitEn: "share",
    icon: "📡",
    accent: "#315b7c",
    description: "数据中心 ASIC 和连接芯片仓位。",
    descriptionEn: "Data-center ASIC and connectivity chip exposure.",
  },
  {
    id: "supermicro-stock",
    name: "超微电脑正股",
    nameEn: "Super Micro Computer stock",
    category: "金融",
    subCategory: "AI 硬件",
    assetClass: "美股",
    ticker: "SMCI",
    price: 45,
    unit: "股",
    unitEn: "share",
    icon: "🗄️",
    accent: "#676f77",
    description: "AI 服务器高波动仓位。",
    descriptionEn: "High-volatility AI server exposure.",
  },
  {
    id: "vertiv-stock",
    name: "Vertiv 正股",
    nameEn: "Vertiv common stock",
    category: "金融",
    subCategory: "AI 基建",
    assetClass: "美股",
    ticker: "VRT",
    price: 95,
    unit: "股",
    unitEn: "share",
    icon: "🔌",
    accent: "#8a613c",
    description: "数据中心电力和散热基建仓位。",
    descriptionEn: "Data-center power and cooling infrastructure.",
  },
  {
    id: "dell-stock",
    name: "戴尔正股",
    nameEn: "Dell common stock",
    category: "金融",
    subCategory: "AI 硬件",
    assetClass: "美股",
    ticker: "DELL",
    price: 120,
    unit: "股",
    unitEn: "share",
    icon: "💻",
    accent: "#14799a",
    description: "服务器、PC 和 AI 订单周期。",
    descriptionEn: "Servers, PCs, and AI order-cycle exposure.",
  },
  {
    id: "datadog-stock",
    name: "Datadog 正股",
    nameEn: "Datadog common stock",
    category: "金融",
    subCategory: "云计算",
    assetClass: "美股",
    ticker: "DDOG",
    price: 120,
    unit: "股",
    unitEn: "share",
    icon: "📈",
    accent: "#6e63a7",
    description: "云监控、日志和可观测性平台仓位。",
    descriptionEn: "Cloud observability, logs, and monitoring exposure.",
  },
  {
    id: "mongodb-stock",
    name: "MongoDB 正股",
    nameEn: "MongoDB common stock",
    category: "金融",
    subCategory: "云计算",
    assetClass: "美股",
    ticker: "MDB",
    price: 260,
    unit: "股",
    unitEn: "share",
    icon: "🍃",
    accent: "#2d7b46",
    description: "开发者数据库云和 AI 应用数据底座。",
    descriptionEn: "Developer database cloud and AI application data layer.",
  },
  {
    id: "crowdstrike-stock",
    name: "CrowdStrike 正股",
    nameEn: "CrowdStrike common stock",
    category: "金融",
    subCategory: "网络安全",
    assetClass: "美股",
    ticker: "CRWD",
    price: 330,
    unit: "股",
    unitEn: "share",
    icon: "🛡️",
    accent: "#c94d3f",
    description: "端点安全、云安全和安全运营仓位。",
    descriptionEn: "Endpoint, cloud, and security-operations exposure.",
  },
  {
    id: "zscaler-stock",
    name: "Zscaler 正股",
    nameEn: "Zscaler common stock",
    category: "金融",
    subCategory: "网络安全",
    assetClass: "美股",
    ticker: "ZS",
    price: 180,
    unit: "股",
    unitEn: "share",
    icon: "🔐",
    accent: "#176a78",
    description: "零信任安全和企业云网络仓位。",
    descriptionEn: "Zero-trust security and enterprise cloud-network exposure.",
  },
  {
    id: "arista-stock",
    name: "Arista Networks 正股",
    nameEn: "Arista Networks common stock",
    category: "金融",
    subCategory: "AI 基建",
    assetClass: "美股",
    ticker: "ANET",
    price: 95,
    unit: "股",
    unitEn: "share",
    icon: "🌐",
    accent: "#14799a",
    description: "AI 数据中心交换机和高速网络仓位。",
    descriptionEn: "AI data-center switching and high-speed networking.",
  },
  {
    id: "astera-labs-stock",
    name: "Astera Labs 正股",
    nameEn: "Astera Labs common stock",
    category: "金融",
    subCategory: "AI 基建",
    assetClass: "美股",
    ticker: "ALAB",
    price: 75,
    unit: "股",
    unitEn: "share",
    icon: "🔗",
    accent: "#8f5d3f",
    description: "AI 服务器互联芯片和高速连接仓位。",
    descriptionEn: "AI server connectivity and high-speed interconnect exposure.",
  },
  {
    id: "constellation-energy-stock",
    name: "Constellation Energy 正股",
    nameEn: "Constellation Energy common stock",
    category: "金融",
    subCategory: "AI 电力",
    assetClass: "美股",
    ticker: "CEG",
    price: 220,
    unit: "股",
    unitEn: "share",
    icon: "⚛️",
    accent: "#b88921",
    description: "数据中心电力需求和核电现金流仓位。",
    descriptionEn: "Data-center power demand and nuclear cash-flow exposure.",
  },
  {
    id: "ge-vernova-stock",
    name: "GE Vernova 正股",
    nameEn: "GE Vernova common stock",
    category: "金融",
    subCategory: "AI 电力",
    assetClass: "美股",
    ticker: "GEV",
    price: 320,
    unit: "股",
    unitEn: "share",
    icon: "⚡",
    accent: "#c17a35",
    description: "电网、燃机和新能源设备的 AI 电力代理。",
    descriptionEn: "Grid, gas-turbine, and renewable-equipment power proxy.",
  },
  {
    id: "coinbase-basket",
    name: "Coinbase 股票篮",
    category: "金融",
    subCategory: "金融平台",
    ticker: "COIN",
    price: 2_400_000,
    unit: "篮",
    icon: "🏦",
    accent: "#2f6f8f",
    description: "把交易所的手续费想象成节拍器。",
  },
  {
    id: "paypal-basket",
    name: "PayPal 股票篮",
    category: "金融",
    subCategory: "金融平台",
    ticker: "PYPL",
    price: 700_000,
    unit: "篮",
    icon: "💳",
    accent: "#176a78",
    description: "付款按钮背后的老派互联网金融肌肉。",
  },
  {
    id: "palantir-basket",
    name: "Palantir 股票篮",
    nameEn: "Palantir stock basket",
    category: "金融",
    subCategory: "科技股票",
    ticker: "PLTR",
    price: 1_100_000,
    unit: "篮",
    icon: "🛰️",
    accent: "#5b6374",
    description: "把数据分析买成一份神秘感。",
    descriptionEn: "A basket of data analytics mystique.",
  },
  {
    id: "mstr-stock",
    name: "微策略 MSTR 正股",
    nameEn: "Strategy MSTR common stock",
    category: "金融",
    subCategory: "正股",
    assetClass: "美股",
    ticker: "MSTR",
    price: 380,
    unit: "股",
    unitEn: "share",
    icon: "₿",
    accent: "#b88921",
    description: "比特币代理股，波动比咖啡因还猛。",
    descriptionEn: "A bitcoin proxy stock with serious volatility.",
  },
  {
    id: "sprc-stock",
    name: "SPRC 正股",
    nameEn: "SPRC common stock",
    category: "金融",
    subCategory: "正股",
    assetClass: "美股",
    ticker: "SPRC",
    price: 3,
    unit: "股",
    unitEn: "share",
    icon: "⚕️",
    accent: "#8f3f5f",
    description: "小盘高波动仓位，适合放在风险角落。",
    descriptionEn: "A small-cap high-volatility position for the risk corner.",
  },
  {
    id: "spy-etf",
    name: "标普 500 ETF",
    nameEn: "S&P 500 ETF",
    category: "金融",
    subCategory: "指数 ETF",
    assetClass: "ETF",
    ticker: "SPY",
    price: 550,
    unit: "份",
    unitEn: "share",
    icon: "🇺🇸",
    accent: "#315b7c",
    description: "美国大盘的一键组合。",
    descriptionEn: "One-click exposure to the US large-cap market.",
  },
  {
    id: "qqq-etf",
    name: "纳指 100 ETF",
    nameEn: "Nasdaq 100 ETF",
    category: "金融",
    subCategory: "指数 ETF",
    assetClass: "ETF",
    ticker: "QQQ",
    price: 480,
    unit: "份",
    unitEn: "share",
    icon: "🧠",
    accent: "#6e63a7",
    description: "科技股浓度很高的一篮成长。",
    descriptionEn: "A tech-heavy growth basket.",
  },
  {
    id: "tlt-bond",
    name: "20 年以上美国国债 ETF",
    nameEn: "20+ Year US Treasury ETF",
    category: "金融",
    subCategory: "美国国债",
    assetClass: "债券",
    ticker: "TLT",
    price: 92,
    unit: "份",
    unitEn: "share",
    icon: "🏛️",
    accent: "#5b6374",
    description: "久期很长，利率一动它先抖。",
    descriptionEn: "Long duration treasury exposure.",
  },
  {
    id: "ief-bond",
    name: "7-10 年美国国债 ETF",
    nameEn: "7-10 Year US Treasury ETF",
    category: "金融",
    subCategory: "美国国债",
    assetClass: "债券",
    ticker: "IEF",
    price: 94,
    unit: "份",
    unitEn: "share",
    icon: "📜",
    accent: "#7a5a30",
    description: "中长期国债，稳一点但仍然有脾气。",
    descriptionEn: "Intermediate treasury exposure with duration risk.",
  },
  {
    id: "shy-bond",
    name: "1-3 年美国国债 ETF",
    nameEn: "1-3 Year US Treasury ETF",
    category: "金融",
    subCategory: "美国国债",
    assetClass: "债券",
    ticker: "SHY",
    price: 82,
    unit: "份",
    unitEn: "share",
    icon: "🧾",
    accent: "#346c5e",
    description: "短债仓位，银行风控最爱看的那种。",
    descriptionEn: "Short-duration treasury exposure.",
  },
  {
    id: "hyg-bond",
    name: "高收益公司债 ETF",
    nameEn: "High-yield corporate bond ETF",
    category: "金融",
    subCategory: "公司债",
    assetClass: "债券",
    ticker: "HYG",
    price: 78,
    unit: "份",
    unitEn: "share",
    icon: "💵",
    accent: "#8a613c",
    description: "收益率更高，信用风险也更有存在感。",
    descriptionEn: "Higher yield with more credit risk.",
  },
  {
    id: "lqd-bond",
    name: "投资级公司债 ETF",
    nameEn: "Investment-grade corporate bond ETF",
    category: "金融",
    subCategory: "公司债",
    assetClass: "债券",
    ticker: "LQD",
    price: 108,
    unit: "份",
    unitEn: "share",
    icon: "🏦",
    accent: "#176a78",
    description: "大公司债券组合，利差和利率一起看。",
    descriptionEn: "Investment-grade credit exposure.",
  },
  {
    id: "mstr-convertible",
    name: "微策略可转债篮",
    nameEn: "Strategy convertible bond basket",
    category: "金融",
    subCategory: "可转债",
    assetClass: "债券",
    ticker: "MSTR",
    price: 100_000,
    unit: "篮",
    unitEn: "basket",
    icon: "🧾",
    accent: "#b88921",
    description: "用正股价格做代理标记的可转债篮。",
    descriptionEn: "A convertible-bond proxy marked from MSTR stock.",
    quoteMultiplier: 250,
  },
  {
    id: "xiaomi-hk",
    name: "小米集团",
    nameEn: "Xiaomi",
    category: "金融",
    subCategory: "科技制造",
    assetClass: "港股",
    ticker: "1810.HK",
    currency: "HKD",
    price: 18,
    unit: "股",
    unitEn: "share",
    icon: "📱",
    accent: "#c17a35",
    description: "手机、汽车和生态链一起进组合。",
    descriptionEn: "Phones, EVs, and ecosystem hardware exposure.",
  },
  {
    id: "tencent-hk",
    name: "腾讯控股",
    nameEn: "Tencent",
    category: "金融",
    subCategory: "互联网",
    assetClass: "港股",
    ticker: "0700.HK",
    currency: "HKD",
    price: 380,
    unit: "股",
    unitEn: "share",
    icon: "💬",
    accent: "#2f6f8f",
    description: "社交、游戏、云和投资组合的巨型拼盘。",
    descriptionEn: "Social, gaming, cloud, and investment exposure.",
  },
  {
    id: "alibaba-hk",
    name: "阿里巴巴港股",
    nameEn: "Alibaba HK",
    category: "金融",
    subCategory: "互联网",
    assetClass: "港股",
    ticker: "9988.HK",
    currency: "HKD",
    price: 75,
    unit: "股",
    unitEn: "share",
    icon: "🛒",
    accent: "#b06328",
    description: "电商、云和回购叙事混合体。",
    descriptionEn: "E-commerce, cloud, and buyback narrative.",
  },
  {
    id: "meituan-hk",
    name: "美团",
    nameEn: "Meituan",
    category: "金融",
    subCategory: "互联网",
    assetClass: "港股",
    ticker: "3690.HK",
    currency: "HKD",
    price: 115,
    unit: "股",
    unitEn: "share",
    icon: "🥡",
    accent: "#c08b25",
    description: "本地生活现金流和补贴战一起买。",
    descriptionEn: "Local services exposure with subsidy-war optionality.",
  },
  {
    id: "byd-hk",
    name: "比亚迪港股",
    nameEn: "BYD HK",
    category: "金融",
    subCategory: "新能源车",
    assetClass: "港股",
    ticker: "1211.HK",
    currency: "HKD",
    price: 230,
    unit: "股",
    unitEn: "share",
    icon: "🔋",
    accent: "#2d7b46",
    description: "电池和整车双线作战。",
    descriptionEn: "Battery and EV exposure in one line.",
  },
  {
    id: "maotai-a",
    name: "贵州茅台",
    nameEn: "Kweichow Moutai",
    category: "金融",
    subCategory: "消费",
    assetClass: "A股",
    ticker: "600519.SS",
    currency: "CNY",
    price: 1500,
    unit: "股",
    unitEn: "share",
    icon: "🍶",
    accent: "#a17224",
    description: "A 股现金流图腾。",
    descriptionEn: "A-share consumer cash-flow icon.",
  },
  {
    id: "catl-a",
    name: "宁德时代",
    nameEn: "CATL",
    category: "金融",
    subCategory: "新能源",
    assetClass: "A股",
    ticker: "300750.SZ",
    currency: "CNY",
    price: 200,
    unit: "股",
    unitEn: "share",
    icon: "🔋",
    accent: "#3d8544",
    description: "全球电池供应链的重要仓位。",
    descriptionEn: "Battery supply-chain exposure.",
  },
  {
    id: "byd-a",
    name: "比亚迪 A 股",
    nameEn: "BYD A-share",
    category: "金融",
    subCategory: "新能源车",
    assetClass: "A股",
    ticker: "002594.SZ",
    currency: "CNY",
    price: 250,
    unit: "股",
    unitEn: "share",
    icon: "🚗",
    accent: "#087c75",
    description: "A 股新能源车核心资产。",
    descriptionEn: "Core China EV exposure.",
  },
  {
    id: "pingan-a",
    name: "中国平安",
    nameEn: "Ping An Insurance",
    category: "金融",
    subCategory: "金融",
    assetClass: "A股",
    ticker: "601318.SS",
    currency: "CNY",
    price: 42,
    unit: "股",
    unitEn: "share",
    icon: "🛡️",
    accent: "#315b7c",
    description: "保险、银行和地产周期的混合仓。",
    descriptionEn: "Insurance and financial-cycle exposure.",
  },
  {
    id: "wuliangye-a",
    name: "五粮液",
    nameEn: "Wuliangye",
    category: "金融",
    subCategory: "消费",
    assetClass: "A股",
    ticker: "000858.SZ",
    currency: "CNY",
    price: 130,
    unit: "股",
    unitEn: "share",
    icon: "🥃",
    accent: "#8a613c",
    description: "白酒板块的另一张大票。",
    descriptionEn: "Another major China spirits name.",
  },
  {
    id: "samsung-kr",
    name: "三星电子",
    nameEn: "Samsung Electronics",
    category: "金融",
    subCategory: "半导体",
    assetClass: "韩股",
    ticker: "005930.KS",
    currency: "KRW",
    price: 75000,
    unit: "股",
    unitEn: "share",
    icon: "📱",
    accent: "#315b7c",
    description: "存储、手机和韩国指数权重核心。",
    descriptionEn: "Memory, mobile, and Korea index heavyweight.",
  },
  {
    id: "sk-hynix-kr",
    name: "SK 海力士",
    nameEn: "SK Hynix",
    category: "金融",
    subCategory: "半导体",
    assetClass: "韩股",
    ticker: "000660.KS",
    currency: "KRW",
    price: 180000,
    unit: "股",
    unitEn: "share",
    icon: "🧠",
    accent: "#b43f4b",
    description: "HBM 周期里的高弹性仓位。",
    descriptionEn: "High-beta HBM cycle exposure.",
  },
  {
    id: "hyundai-kr",
    name: "现代汽车",
    nameEn: "Hyundai Motor",
    category: "金融",
    subCategory: "汽车",
    assetClass: "韩股",
    ticker: "005380.KS",
    currency: "KRW",
    price: 250000,
    unit: "股",
    unitEn: "share",
    icon: "🚙",
    accent: "#2f6f8f",
    description: "韩国汽车出口链核心票。",
    descriptionEn: "Core Korean auto export exposure.",
  },
  {
    id: "tsmc-tw",
    name: "台积电台股",
    nameEn: "TSMC Taiwan",
    category: "金融",
    subCategory: "半导体",
    assetClass: "台股",
    ticker: "2330.TW",
    currency: "TWD",
    price: 900,
    unit: "股",
    unitEn: "share",
    icon: "🏭",
    accent: "#3f7f90",
    description: "全球先进制程的核心按钮。",
    descriptionEn: "Core advanced-node foundry exposure.",
  },
  {
    id: "honhai-tw",
    name: "鸿海精密",
    nameEn: "Hon Hai Precision",
    category: "金融",
    subCategory: "电子制造",
    assetClass: "台股",
    ticker: "2317.TW",
    currency: "TWD",
    price: 180,
    unit: "股",
    unitEn: "share",
    icon: "🧰",
    accent: "#6c7375",
    description: "消费电子和服务器代工仓位。",
    descriptionEn: "Electronics and server manufacturing exposure.",
  },
  {
    id: "mediatek-tw",
    name: "联发科",
    nameEn: "MediaTek",
    category: "金融",
    subCategory: "半导体",
    assetClass: "台股",
    ticker: "2454.TW",
    currency: "TWD",
    price: 1200,
    unit: "股",
    unitEn: "share",
    icon: "📶",
    accent: "#735d9d",
    description: "移动芯片和边缘 AI 的台股代表。",
    descriptionEn: "Mobile chips and edge AI exposure.",
  },
  {
    id: "toyota-jp",
    name: "丰田汽车",
    nameEn: "Toyota Motor",
    category: "金融",
    subCategory: "汽车",
    assetClass: "日股",
    ticker: "7203.T",
    currency: "JPY",
    price: 3000,
    unit: "股",
    unitEn: "share",
    icon: "🚘",
    accent: "#c94d3f",
    description: "全球汽车利润机器。",
    descriptionEn: "Global auto profit machine.",
  },
  {
    id: "sony-jp",
    name: "索尼集团",
    nameEn: "Sony Group",
    category: "金融",
    subCategory: "科技娱乐",
    assetClass: "日股",
    ticker: "6758.T",
    currency: "JPY",
    price: 13000,
    unit: "股",
    unitEn: "share",
    icon: "🎮",
    accent: "#26302b",
    description: "游戏、影像传感器和娱乐版权组合。",
    descriptionEn: "Games, image sensors, and entertainment IP.",
  },
  {
    id: "softbank-jp",
    name: "软银集团",
    nameEn: "SoftBank Group",
    category: "金融",
    subCategory: "科技投资",
    assetClass: "日股",
    ticker: "9984.T",
    currency: "JPY",
    price: 9000,
    unit: "股",
    unitEn: "share",
    icon: "🧪",
    accent: "#6e63a7",
    description: "愿景基金味道很浓的投资仓。",
    descriptionEn: "A venture-style public-market proxy.",
  },
  {
    id: "asml-eu",
    name: "ASML 欧股",
    nameEn: "ASML Amsterdam",
    category: "金融",
    subCategory: "半导体设备",
    assetClass: "欧股",
    ticker: "ASML.AS",
    currency: "EUR",
    price: 850,
    unit: "股",
    unitEn: "share",
    icon: "🔬",
    accent: "#6e63a7",
    description: "欧洲最硬的半导体设备仓位。",
    descriptionEn: "Europe's critical semiconductor equipment exposure.",
  },
  {
    id: "sap-eu",
    name: "SAP 欧股",
    nameEn: "SAP",
    category: "金融",
    subCategory: "软件",
    assetClass: "欧股",
    ticker: "SAP.DE",
    currency: "EUR",
    price: 180,
    unit: "股",
    unitEn: "share",
    icon: "💼",
    accent: "#2f6f8f",
    description: "企业软件里的老钱现金流。",
    descriptionEn: "Enterprise software cash-flow exposure.",
  },
  {
    id: "lvmh-eu",
    name: "LVMH 欧股",
    nameEn: "LVMH",
    category: "金融",
    subCategory: "奢侈品",
    assetClass: "欧股",
    ticker: "MC.PA",
    currency: "EUR",
    price: 700,
    unit: "股",
    unitEn: "share",
    icon: "👜",
    accent: "#8f5d3f",
    description: "奢侈品消费周期的欧洲代表。",
    descriptionEn: "European luxury-cycle exposure.",
  },
  {
    id: "novo-eu",
    name: "诺和诺德",
    nameEn: "Novo Nordisk",
    category: "金融",
    subCategory: "医药",
    assetClass: "欧股",
    ticker: "NOVO-B.CO",
    currency: "DKK",
    price: 900,
    unit: "股",
    unitEn: "share",
    icon: "💉",
    accent: "#0b7c77",
    description: "减重药时代的欧洲医药核心仓。",
    descriptionEn: "European pharma exposure for the GLP-1 era.",
  },
];

const MARKET_ACCENTS = [
  "#315b7c",
  "#0b7c77",
  "#6e63a7",
  "#c17a35",
  "#2d7b46",
  "#b43f4b",
  "#5b6374",
  "#8a613c",
  "#14799a",
  "#b88921",
];

const ASSET_CLASS_SLUGS = {
  加密货币: "crypto",
  美股: "us",
  港股: "hk",
  A股: "cn",
  韩股: "kr",
  台股: "tw",
  日股: "jp",
  欧股: "eu",
  贵金属: "metals",
  大宗商品: "commodities",
  ETF: "etf",
  债券: "bond",
  私募: "private",
};

const REMOVED_ASSET_CLASSES = new Set(["A股", "欧股", "ETF", "债券", "私募"]);
const CORE_CRYPTO_TICKERS = new Set([
  "BTC",
  "ETH",
  "DOGE",
  "LTC",
  "SOL",
  "XRP",
  "BNB",
  "ADA",
  "LINK",
  "AVAX",
  "DOT",
  "INJ",
]);
const CORE_US_STOCK_TICKERS = new Set([
  "NVDA",
  "AMD",
  "AVGO",
  "TSM",
  "ASML",
  "MU",
  "SNDK",
  "ARM",
  "MRVL",
  "SMCI",
  "VRT",
  "DELL",
  "ANET",
  "ALAB",
  "CRWV",
  "ORCL",
  "MSFT",
  "GOOGL",
  "AMZN",
  "META",
  "PLTR",
  "MSTR",
  "COIN",
  "NET",
  "INTC",
  "QCOM",
  "TXN",
  "AMAT",
  "LRCX",
  "KLAC",
  "ADI",
  "MCHP",
  "ON",
  "MPWR",
  "NXPI",
  "TER",
  "LSCC",
  "COHR",
]);

const US_EQUITY_GROUPS = [
  ["科技软件", "ADBE CRM INTU NOW PANW DDOG MDB SNOW SHOP TEAM WDAY ADSK ANSS CDNS SNPS APP FICO RBLX U PATH CFLT DOCU BILL OKTA HUBS TWLO DBX"],
  ["半导体", "INTC QCOM TXN AMAT LRCX KLAC ADI MCHP ON MPWR NXPI TER SWKS QRVO LSCC ENTG COHR ACLS AEHR FORM"],
  ["互联网平台", "NFLX DIS CMCSA TMUS VZ T SPOT PINS SNAP RDDT DASH UBER LYFT ABNB BKNG EXPE MELI SE BIDU JD PDD TME IQ"],
  ["金融", "JPM BAC WFC C GS MS BX BLK SCHW COF AXP V MA SQ FI ICE CME MCO SPGI MSCI NDAQ HOOD IBKR PGR TRV ALL CB AON MMC MET PRU AFL"],
  ["医药", "LLY UNH JNJ ABBV MRK PFE TMO ABT DHR AMGN GILD REGN VRTX ISRG SYK MDT BSX BMY ZTS CI HUM CVS ELV HCA MCK COR GEHC DXCM MRNA BIIB"],
  ["消费", "WMT COST HD LOW MCD SBUX NKE LULU TGT TJX ROST PG KO PEP MDLZ CL EL PM MO DECK CMG YUM DPZ ORLY AZO TSCO DG DLTR"],
  ["工业", "GE RTX LMT NOC GD BA CAT DE HON ETN EMR ITW PH MMM UPS FDX CSX NSC UNP LUV DAL UAL AAL CPRT URI TT CARR OTIS ROK"],
  ["能源", "XOM CVX COP EOG SLB HAL OXY MPC VLO PSX KMI WMB LNG FANG DVN APA EQT CTRA BKR HES"],
  ["原材料", "LIN APD SHW ECL FCX NUE STLD AA ALB SCCO NEM GOLD MOS CF DOW DD PPG IFF FMC CE VMC MLM"],
  ["公用事业", "NEE SO DUK AEP EXC SRE PEG D DTE ED XEL WEC PCG CEG VST NRG AES PPL"],
  ["房地产", "EQIX PLD AMT CCI PSA O VICI SPG WELL AVB EQR DLR IRM ARE WY MAA ESS INVH"],
  ["通信传媒", "CHTR FOXA PARA WBD EA TTWO MTCH IAC NWSA LSXMA FWONA MSGS SIRI"],
  ["零售餐饮", "KR WBA BBY KMX WSM RH BURL FIVE ULTA DRI QSR WEN JACK TXRH CAVA CART"],
  ["航空运输", "CHRW JBHT XPO EXPD ODFL SAIA KNX R CSX NSC UAL DAL LUV ALK AAL"],
  ["美股蓝筹", "BRK-B JCI IBM ACN TXRH GPN PAYX ROP APH FTNT KEYS HPE NTAP ZBRA GRMN TDG HEI"],
];

const HK_EQUITY_GROUPS = [
  ["互联网", "0700 9988 3690 9999 1024 9618 9888 9626 0772 9899"],
  ["消费科技", "1810 0241 6618 6690 2013"],
  ["新能源车", "1211 2015 9868 9866 0175"],
];

const A_SHARE_GROUPS = [
  ["白酒消费", "600519.SS 000858.SZ 600887.SS 000333.SZ 000651.SZ 603288.SS 000568.SZ 603345.SS"],
  ["银行保险", "000001.SZ 600036.SS 601398.SS 601288.SS 601939.SS 601166.SS 600000.SS 601318.SS 601601.SS 601628.SS"],
  ["券商", "600030.SS 000776.SZ 600837.SS 600958.SS 601688.SS 601211.SS"],
  ["新能源", "300750.SZ 002594.SZ 601012.SS 600438.SS 300274.SZ 002466.SZ 002812.SZ 002460.SZ"],
  ["半导体", "002415.SZ 002475.SZ 603501.SS 688981.SS 688111.SS 688012.SS 600584.SS 002371.SZ"],
  ["医药", "600276.SS 300760.SZ 603259.SS 300015.SZ 000538.SZ 600196.SS 000661.SZ"],
  ["工业制造", "600031.SS 601668.SS 601186.SS 600406.SS 600690.SS 002352.SZ 002714.SZ 601766.SS"],
  ["能源材料", "601857.SS 600028.SS 600900.SS 601899.SS 601088.SS 601225.SS 600111.SS 601600.SS 600585.SS 600019.SS"],
  ["军工", "600893.SS 600760.SS 000768.SZ 600150.SS 600482.SS"],
  ["互联网科技", "300059.SZ 000063.SZ 000725.SZ 600050.SS 601728.SS 002230.SZ"],
];

const KOREA_EQUITY_GROUPS = [
  ["半导体", "005930.KS 000660.KS 006400.KS 066570.KS"],
  ["互联网", "035420.KS 035720.KS 259960.KS 036570.KS"],
  ["新能源车", "005380.KS 000270.KS 012330.KS 373220.KS 051910.KS"],
  ["金融", "105560.KS 055550.KS 086790.KS"],
  ["工业", "005490.KS 028260.KS 015760.KS 096770.KS 034020.KS"],
  ["医药", "068270.KS 207940.KS"],
];

const TAIWAN_EQUITY_GROUPS = [
  ["半导体", "2330.TW 2454.TW 2303.TW 3711.TW 3034.TW"],
  ["电子制造", "2317.TW 2382.TW 2357.TW 3231.TW 6669.TW"],
  ["金融", "2882.TW 2881.TW 2891.TW 5880.TW"],
  ["消费", "1216.TW 1301.TW 1303.TW 1326.TW"],
  ["电讯公用", "2412.TW 3045.TW"],
  ["工业", "2308.TW 2002.TW 5871.TW"],
];

const JAPAN_EQUITY_GROUPS = [
  ["汽车", "7203.T 7267.T 7201.T"],
  ["半导体", "8035.T 6857.T 4063.T 7741.T 6273.T 6981.T"],
  ["金融", "8306.T 8316.T 8411.T 8766.T"],
  ["科技娱乐", "6758.T 7974.T 6098.T"],
  ["工业", "6861.T 6954.T 6501.T 8058.T 8001.T 8031.T"],
  ["医药", "4519.T 4568.T 4502.T"],
  ["消费", "9983.T 2914.T"],
  ["电讯公用", "9432.T 9433.T"],
  ["运输", "9020.T 9022.T"],
];

const EUROPE_EQUITY_GROUPS = [
  ["半导体设备", "ASML.AS"],
  ["软件", "SAP.DE PRX.AS"],
  ["医药", "NOVO-B.CO NESN.SW ROG.SW NOVN.SW SAN.PA AZN.L GSK.L"],
  ["金融", "UBSG.SW ZURN.SW ALV.DE BNP.PA ISP.MI UCG.MI INGA.AS SAN.MC BBVA.MC HSBA.L"],
  ["工业", "SIE.DE AIR.PA SU.PA ASRNL.AS REL.L"],
  ["汽车", "BMW.DE MBG.DE VOW3.DE RACE.MI STLAM.MI"],
  ["消费", "MC.PA OR.PA RMS.PA KER.PA AD.AS ITX.MC ULVR.L"],
  ["能源", "TTE.PA ENEL.MI ENI.MI SHEL.AS BP.L IBE.MC"],
  ["原材料", "BAS.DE BAYN.DE RIO.L BHP.L"],
  ["通信传媒", "DTE.DE ADS.DE"],
];

const MARKET_NAME_OVERRIDES = {
  "0700": ["腾讯控股", "Tencent"],
  "9988": ["阿里巴巴", "Alibaba"],
  "3690": ["美团", "Meituan"],
  "9999": ["网易", "NetEase"],
  "1024": ["快手", "Kuaishou"],
  "9618": ["京东集团", "JD.com"],
  "9888": ["百度集团", "Baidu"],
  "9626": ["哔哩哔哩", "Bilibili"],
  "0772": ["阅文集团", "China Literature"],
  "9899": ["网易云音乐", "Cloud Music"],
  "1810": ["小米集团", "Xiaomi"],
  "9868": ["小鹏汽车", "XPeng"],
  "2013": ["微盟集团", "Weimob"],
  "2018": ["瑞声科技", "AAC Technologies"],
  "0780": ["同程旅行", "Tongcheng Travel"],
  "0241": ["阿里健康", "Alibaba Health"],
  "0005": ["汇丰控股", "HSBC"],
  "1299": ["友邦保险", "AIA"],
  "0388": ["香港交易所", "HKEX"],
  "0939": ["建设银行", "China Construction Bank"],
  "1398": ["工商银行", "ICBC"],
  "3988": ["中国银行", "Bank of China"],
  "2318": ["中国平安", "Ping An Insurance"],
  "2628": ["中国人寿", "China Life"],
  "0011": ["恒生银行", "Hang Seng Bank"],
  "2388": ["中银香港", "BOC Hong Kong"],
  "3328": ["交通银行", "Bank of Communications"],
  "3968": ["招商银行", "China Merchants Bank"],
  "0016": ["新鸿基地产", "Sun Hung Kai Properties"],
  "1109": ["华润置地", "China Resources Land"],
  "0823": ["领展房产基金", "Link REIT"],
  "1113": ["长实集团", "CK Asset"],
  "0688": ["中国海外发展", "China Overseas Land"],
  "0960": ["龙湖集团", "Longfor Group"],
  "1997": ["九龙仓置业", "Wharf REIC"],
  "1209": ["华润万象生活", "China Resources Mixc"],
  "2020": ["安踏体育", "ANTA Sports"],
  "2319": ["蒙牛乳业", "Mengniu Dairy"],
  "2331": ["李宁", "Li Ning"],
  "6862": ["海底捞", "Haidilao"],
  "1928": ["金沙中国", "Sands China"],
  "1876": ["百威亚太", "Budweiser APAC"],
  "9633": ["农夫山泉", "Nongfu Spring"],
  "9922": ["九毛九", "Jiumaojiu"],
  "2269": ["药明生物", "WuXi Biologics"],
  "1093": ["石药集团", "CSPC Pharma"],
  "1177": ["中国生物制药", "Sino Biopharm"],
  "9926": ["康方生物", "Akeso"],
  "2359": ["药明康德", "WuXi AppTec"],
  "6160": ["百济神州", "BeiGene"],
  "1801": ["信达生物", "Innovent Biologics"],
  "0883": ["中国海洋石油", "CNOOC"],
  "0857": ["中国石油股份", "PetroChina"],
  "0386": ["中国石化", "Sinopec"],
  "1088": ["中国神华", "China Shenhua"],
  "1898": ["中煤能源", "China Coal Energy"],
  "1171": ["兖矿能源", "Yankuang Energy"],
  "0941": ["中国移动", "China Mobile"],
  "0003": ["香港中华煤气", "HK & China Gas"],
  "0002": ["中电控股", "CLP Holdings"],
  "0006": ["电能实业", "Power Assets"],
  "0762": ["中国联通", "China Unicom"],
  "0267": ["中信股份", "CITIC"],
  "1211": ["比亚迪股份", "BYD"],
  "0175": ["吉利汽车", "Geely Auto"],
  "9866": ["蔚来", "NIO"],
  "2015": ["理想汽车", "Li Auto"],
  "2333": ["长城汽车", "Great Wall Motor"],
  "6690": ["海尔智家", "Haier Smart Home"],
  "6618": ["京东物流", "JD Logistics"],
  "1347": ["华虹半导体", "Hua Hong Semiconductor"],
  "1766": ["中国中车", "CRRC"],
  "0669": ["创科实业", "Techtronic Industries"],
  "0027": ["银河娱乐", "Galaxy Entertainment"],
  "2282": ["美高梅中国", "MGM China"],
  "0880": ["澳博控股", "SJM Holdings"],
  "600519.SS": ["贵州茅台", "Kweichow Moutai"],
  "000858.SZ": ["五粮液", "Wuliangye"],
  "600887.SS": ["伊利股份", "Yili"],
  "000333.SZ": ["美的集团", "Midea Group"],
  "000651.SZ": ["格力电器", "Gree Electric"],
  "603288.SS": ["海天味业", "Haitian Flavouring"],
  "000568.SZ": ["泸州老窖", "Luzhou Laojiao"],
  "603345.SS": ["安井食品", "Anjoy Foods"],
  "000001.SZ": ["平安银行", "Ping An Bank"],
  "600036.SS": ["招商银行", "China Merchants Bank"],
  "601398.SS": ["工商银行", "ICBC"],
  "601288.SS": ["农业银行", "Agricultural Bank of China"],
  "601939.SS": ["建设银行", "China Construction Bank"],
  "601166.SS": ["兴业银行", "Industrial Bank"],
  "600000.SS": ["浦发银行", "SPD Bank"],
  "601318.SS": ["中国平安", "Ping An Insurance"],
  "601601.SS": ["中国太保", "CPIC"],
  "601628.SS": ["中国人寿", "China Life"],
  "600030.SS": ["中信证券", "CITIC Securities"],
  "000776.SZ": ["广发证券", "GF Securities"],
  "600837.SS": ["海通证券", "Haitong Securities"],
  "600958.SS": ["Orient Securities", "Orient Securities"],
  "601688.SS": ["华泰证券", "Huatai Securities"],
  "601211.SS": ["国泰君安", "Guotai Junan"],
  "300750.SZ": ["宁德时代", "CATL"],
  "002594.SZ": ["比亚迪", "BYD"],
  "601012.SS": ["隆基绿能", "LONGi Green Energy"],
  "600438.SS": ["通威股份", "Tongwei"],
  "300274.SZ": ["阳光电源", "Sungrow"],
  "002466.SZ": ["天齐锂业", "Tianqi Lithium"],
  "002812.SZ": ["恩捷股份", "Yunnan Energy New Material"],
  "002460.SZ": ["赣锋锂业", "Ganfeng Lithium"],
  "002415.SZ": ["海康威视", "Hikvision"],
  "002475.SZ": ["立讯精密", "Luxshare Precision"],
  "603501.SS": ["韦尔股份", "Will Semiconductor"],
  "688981.SS": ["中芯国际", "SMIC"],
  "688111.SS": ["金山办公", "Kingsoft Office"],
  "688012.SS": ["中微公司", "AMEC"],
  "600584.SS": ["长电科技", "JCET"],
  "002371.SZ": ["北方华创", "NAURA"],
  "600276.SS": ["恒瑞医药", "Hengrui Medicine"],
  "300760.SZ": ["迈瑞医疗", "Mindray"],
  "603259.SS": ["药明康德", "WuXi AppTec"],
  "300015.SZ": ["爱尔眼科", "Aier Eye Hospital"],
  "000538.SZ": ["云南白药", "Yunnan Baiyao"],
  "600196.SS": ["复星医药", "Fosun Pharma"],
  "000661.SZ": ["长春高新", "Changchun High-Tech"],
  "600031.SS": ["三一重工", "Sany Heavy Industry"],
  "601668.SS": ["中国建筑", "China State Construction"],
  "601186.SS": ["中国铁建", "China Railway Construction"],
  "600406.SS": ["国电南瑞", "NARI Technology"],
  "600690.SS": ["海尔智家", "Haier Smart Home"],
  "002352.SZ": ["顺丰控股", "SF Holding"],
  "002714.SZ": ["牧原股份", "Muyuan Foods"],
  "601766.SS": ["中国中车", "CRRC"],
  "601857.SS": ["中国石油", "PetroChina"],
  "600028.SS": ["中国石化", "Sinopec"],
  "600900.SS": ["长江电力", "Yangtze Power"],
  "601899.SS": ["紫金矿业", "Zijin Mining"],
  "601088.SS": ["中国神华", "China Shenhua"],
  "601225.SS": ["陕西煤业", "Shaanxi Coal"],
  "600111.SS": ["北方稀土", "China Northern Rare Earth"],
  "601600.SS": ["中国铝业", "Aluminum Corp of China"],
  "600585.SS": ["海螺水泥", "Conch Cement"],
  "600019.SS": ["宝钢股份", "Baoshan Iron & Steel"],
  "600893.SS": ["航发动力", "AECC Aviation Power"],
  "600760.SS": ["中航沈飞", "AVIC Shenyang Aircraft"],
  "000768.SZ": ["中航西飞", "AVIC Xi'an Aircraft"],
  "600150.SS": ["中国船舶", "China CSSC"],
  "600482.SS": ["中国动力", "China Shipbuilding Power"],
  "300059.SZ": ["East Money", "East Money"],
  "000063.SZ": ["中兴通讯", "ZTE"],
  "000725.SZ": ["BOE A", "BOE Technology"],
  "600050.SS": ["中国联通", "China Unicom"],
  "601728.SS": ["中国电信", "China Telecom"],
  "002230.SZ": ["科大讯飞", "iFlytek"],
  "005930.KS": ["三星电子", "Samsung Electronics"],
  "000660.KS": ["SK 海力士", "SK hynix"],
  "006400.KS": ["三星 SDI", "Samsung SDI"],
  "066570.KS": ["LG 电子", "LG Electronics"],
  "035420.KS": ["NAVER", "NAVER"],
  "035720.KS": ["Kakao", "Kakao"],
  "259960.KS": ["Krafton", "Krafton"],
  "036570.KS": ["NCsoft", "NCsoft"],
  "005380.KS": ["现代汽车", "Hyundai Motor"],
  "000270.KS": ["起亚", "Kia"],
  "012330.KS": ["现代摩比斯", "Hyundai Mobis"],
  "373220.KS": ["LG 新能源", "LG Energy Solution"],
  "051910.KS": ["LG 化学", "LG Chem"],
  "105560.KS": ["KB 金融", "KB Financial"],
  "055550.KS": ["新韩金融", "Shinhan Financial"],
  "086790.KS": ["韩亚金融", "Hana Financial"],
  "005490.KS": ["浦项控股", "POSCO Holdings"],
  "028260.KS": ["三星物产", "Samsung C&T"],
  "015760.KS": ["韩国电力", "KEPCO"],
  "096770.KS": ["SK Innovation", "SK Innovation"],
  "034020.KS": ["斗山能源", "Doosan Enerbility"],
  "068270.KS": ["Celltrion", "Celltrion"],
  "207940.KS": ["三星生物", "Samsung Biologics"],
  "2330.TW": ["台积电", "TSMC"],
  "2454.TW": ["联发科", "MediaTek"],
  "2303.TW": ["联电", "UMC"],
  "3711.TW": ["日月光投控", "ASE Technology"],
  "3034.TW": ["联咏", "Novatek"],
  "2317.TW": ["鸿海", "Hon Hai"],
  "2382.TW": ["广达", "Quanta"],
  "2357.TW": ["华硕", "ASUSTeK"],
  "3231.TW": ["纬创", "Wistron"],
  "6669.TW": ["纬颖", "Wiwynn"],
  "2882.TW": ["国泰金", "Cathay Financial"],
  "2881.TW": ["富邦金", "Fubon Financial"],
  "2891.TW": ["中信金", "CTBC Financial"],
  "5880.TW": ["合库金", "Taiwan Cooperative Financial"],
  "1216.TW": ["统一", "Uni-President"],
  "1301.TW": ["台塑", "Formosa Plastics"],
  "1303.TW": ["南亚", "Nan Ya Plastics"],
  "1326.TW": ["台化", "Formosa Chemicals"],
  "2412.TW": ["中华电信", "Chunghwa Telecom"],
  "3045.TW": ["台湾大哥大", "Taiwan Mobile"],
  "2308.TW": ["台达电", "Delta Electronics"],
  "2002.TW": ["中钢", "China Steel"],
  "5871.TW": ["中租控股", "Chailease"],
  "7203.T": ["丰田汽车", "Toyota"],
  "7267.T": ["本田汽车", "Honda"],
  "7201.T": ["日产汽车", "Nissan"],
  "8035.T": ["东京电子", "Tokyo Electron"],
  "6857.T": ["Advantest", "Advantest"],
  "4063.T": ["信越化学", "Shin-Etsu Chemical"],
  "7741.T": ["HOYA", "HOYA"],
  "6273.T": ["SMC", "SMC"],
  "6981.T": ["村田制作所", "Murata"],
  "8306.T": ["三菱日联金融", "Mitsubishi UFJ"],
  "8316.T": ["三井住友金融", "Sumitomo Mitsui FG"],
  "8411.T": ["瑞穗金融", "Mizuho Financial"],
  "8766.T": ["东京海上", "Tokio Marine"],
  "6758.T": ["索尼集团", "Sony Group"],
  "7974.T": ["任天堂", "Nintendo"],
  "6098.T": ["Recruit", "Recruit"],
  "6861.T": ["Keyence", "Keyence"],
  "6954.T": ["发那科", "Fanuc"],
  "6501.T": ["日立", "Hitachi"],
  "8058.T": ["三菱商事", "Mitsubishi Corp"],
  "8001.T": ["伊藤忠商事", "Itochu"],
  "8031.T": ["三井物产", "Mitsui"],
  "4519.T": ["中外制药", "Chugai Pharma"],
  "4568.T": ["第一三共", "Daiichi Sankyo"],
  "4502.T": ["武田制药", "Takeda"],
  "9983.T": ["迅销", "Fast Retailing"],
  "2914.T": ["日本烟草", "Japan Tobacco"],
  "9432.T": ["日本电信电话", "NTT"],
  "9433.T": ["KDDI", "KDDI"],
  "9020.T": ["JR 东日本", "JR East"],
  "9022.T": ["JR 东海", "JR Central"],
  "ASML.AS": ["ASML", "ASML"],
  "SAP.DE": ["SAP", "SAP"],
  "PRX.AS": ["Prosus", "Prosus"],
  "NOVO-B.CO": ["诺和诺德", "Novo Nordisk"],
  "NESN.SW": ["雀巢", "Nestle"],
  "ROG.SW": ["罗氏", "Roche"],
  "NOVN.SW": ["诺华", "Novartis"],
  "SAN.PA": ["赛诺菲", "Sanofi"],
  "AZN.L": ["阿斯利康", "AstraZeneca"],
  "GSK.L": ["葛兰素史克", "GSK"],
  "UBSG.SW": ["瑞银", "UBS"],
  "ZURN.SW": ["苏黎世保险", "Zurich Insurance"],
  "ALV.DE": ["安联", "Allianz"],
  "BNP.PA": ["法国巴黎银行", "BNP Paribas"],
  "ISP.MI": ["意大利联合圣保罗银行", "Intesa Sanpaolo"],
  "UCG.MI": ["裕信银行", "UniCredit"],
  "INGA.AS": ["ING", "ING"],
  "SAN.MC": ["桑坦德银行", "Banco Santander"],
  "BBVA.MC": ["BBVA", "BBVA"],
  "HSBA.L": ["汇丰控股", "HSBC"],
  "SIE.DE": ["西门子", "Siemens"],
  "AIR.PA": ["空客", "Airbus"],
  "SU.PA": ["施耐德电气", "Schneider Electric"],
  "ASRNL.AS": ["ASR Nederland", "ASR Nederland"],
  "REL.L": ["RELX", "RELX"],
  "BMW.DE": ["宝马", "BMW"],
  "MBG.DE": ["梅赛德斯奔驰", "Mercedes-Benz Group"],
  "VOW3.DE": ["大众汽车", "Volkswagen"],
  "RACE.MI": ["法拉利", "Ferrari"],
  "STLAM.MI": ["Stellantis", "Stellantis"],
  "MC.PA": ["LVMH", "LVMH"],
  "OR.PA": ["欧莱雅", "L'Oreal"],
  "RMS.PA": ["爱马仕", "Hermes"],
  "KER.PA": ["开云集团", "Kering"],
  "AD.AS": ["Ahold Delhaize", "Ahold Delhaize"],
  "ITX.MC": ["Inditex", "Inditex"],
  "ULVR.L": ["联合利华", "Unilever"],
  "TTE.PA": ["道达尔能源", "TotalEnergies"],
  "ENEL.MI": ["Enel", "Enel"],
  "ENI.MI": ["Eni", "Eni"],
  "SHEL.AS": ["壳牌", "Shell"],
  "BP.L": ["BP", "BP"],
  "IBE.MC": ["Iberdrola", "Iberdrola"],
  "BAS.DE": ["巴斯夫", "BASF"],
  "BAYN.DE": ["拜耳", "Bayer"],
  "RIO.L": ["力拓", "Rio Tinto"],
  "BHP.L": ["必和必拓", "BHP"],
  "DTE.DE": ["德国电信", "Deutsche Telekom"],
  "ADS.DE": ["阿迪达斯", "Adidas"],
};

const CRYPTO_ASSETS = [
  ["XRP", "瑞波币 XRP", "XRP", 0.5],
  ["BNB", "币安币 BNB", "BNB", 600],
  ["ADA", "Cardano ADA", "Cardano", 0.45],
  ["TRX", "波场 TRX", "TRON", 0.12],
  ["LINK", "Chainlink LINK", "Chainlink", 18],
  ["AVAX", "Avalanche AVAX", "Avalanche", 35],
  ["XLM", "恒星币 XLM", "Stellar", 0.12],
  ["HBAR", "Hedera HBAR", "Hedera", 0.08],
  ["BCH", "比特币现金 BCH", "Bitcoin Cash", 450],
  ["DOT", "Polkadot DOT", "Polkadot", 7],
  ["SUI", "Sui SUI", "Sui", 3],
  ["SHIB", "柴犬币 SHIB", "Shiba Inu", 0.00002],
  ["NEAR", "Near Protocol NEAR", "Near Protocol", 6],
  ["APT", "Aptos APT", "Aptos", 8],
  ["ICP", "Internet Computer ICP", "Internet Computer", 12],
  ["ETC", "以太坊经典 ETC", "Ethereum Classic", 28],
  ["FIL", "Filecoin FIL", "Filecoin", 6],
  ["ARB", "Arbitrum ARB", "Arbitrum", 1],
  ["OP", "Optimism OP", "Optimism", 2],
  ["ATOM", "Cosmos ATOM", "Cosmos", 9],
  ["AAVE", "Aave AAVE", "Aave", 120],
  ["MKR", "Maker MKR", "Maker", 2500],
  ["INJ", "Injective INJ", "Injective", 25],
  ["RENDER", "Render RENDER", "Render", 8],
  ["FET", "Artificial Superintelligence FET", "Artificial Superintelligence Alliance", 1.5],
  ["ALGO", "Algorand ALGO", "Algorand", 0.2],
  ["VET", "VeChain VET", "VeChain", 0.03],
  ["GRT", "The Graph GRT", "The Graph", 0.25],
  ["SAND", "The Sandbox SAND", "The Sandbox", 0.45],
  ["MANA", "Decentraland MANA", "Decentraland", 0.45],
  ["EGLD", "MultiversX EGLD", "MultiversX", 40],
  ["THETA", "Theta THETA", "Theta Network", 1.5],
  ["STX", "Stacks STX", "Stacks", 2],
  ["SEI", "Sei SEI", "Sei", 0.5],
  ["WLD", "Worldcoin WLD", "Worldcoin", 3],
  ["JUP", "Jupiter JUP", "Jupiter", 1],
  ["BONK", "Bonk BONK", "Bonk", 0.00003],
  ["PEPE", "Pepe PEPE", "Pepe", 0.00001],
  ["FLOKI", "Floki FLOKI", "Floki", 0.0002],
  ["WIF", "dogwifhat WIF", "dogwifhat", 2.5],
  ["RUNE", "THORChain RUNE", "THORChain", 5],
  ["QNT", "Quant QNT", "Quant", 100],
  ["LDO", "Lido DAO LDO", "Lido DAO", 2],
  ["IMX", "Immutable IMX", "Immutable", 1.8],
  ["XMR", "门罗币 XMR", "Monero", 170],
];

const PRECIOUS_METAL_ASSETS = [
  ["GC=F", "黄金期货", "Gold futures", "黄金", "GOLD", 2350],
  ["SI=F", "白银期货", "Silver futures", "白银", "SILV", 30],
  ["PL=F", "铂金期货", "Platinum futures", "铂钯", "PLAT", 1000],
  ["PA=F", "钯金期货", "Palladium futures", "铂钯", "PALL", 1000],
  ["HG=F", "铜期货", "Copper futures", "铜", "COPPER", 4],
];

const COMMODITY_ASSETS = [
  ["CL=F", "WTI 原油期货", "WTI crude futures", "原油", "WTI", 80],
  ["BZ=F", "布伦特原油期货", "Brent crude futures", "原油", "BRENT", 85],
  ["NG=F", "天然气期货", "Natural gas futures", "天然气", "NG", 3],
  ["RB=F", "汽油期货", "Gasoline futures", "原油", "GAS", 2],
  ["HO=F", "取暖油期货", "Heating oil futures", "原油", "HEAT", 2],
  ["BTU", "Peabody Energy", "Peabody Energy", "煤炭", "BTU", 25],
  ["DBC", "综合商品 ETF", "Commodity Index ETF", "综合商品", "DBC", 23],
];

function splitTickers(tickers) {
  return tickers.trim().split(/\s+/).filter(Boolean);
}

function normalizeAssetId(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function getAssetClassSlug(assetClass) {
  return ASSET_CLASS_SLUGS[assetClass] || normalizeAssetId(assetClass) || "asset";
}

function getMarketNameOverride(ticker) {
  const strippedTicker = ticker.replace(/[-.].*$/, "");
  const candidates = [ticker, strippedTicker];
  if (/^\d+$/.test(strippedTicker)) {
    candidates.push(strippedTicker.padStart(4, "0"));
    candidates.push(`${strippedTicker.padStart(4, "0")}.HK`);
  }
  const match = candidates.map((candidate) => MARKET_NAME_OVERRIDES[candidate]).find(Boolean);
  return match ? { zh: match[0], en: match[1] } : null;
}

function inferAssetClass(product) {
  if (product.assetClass) return product.assetClass;
  if (product.subCategory === "加密货币") return "加密货币";
  if (["美国国债", "公司债", "可转债"].includes(product.subCategory)) return "债券";
  if (["指数 ETF"].includes(product.subCategory)) return "ETF";
  if (product.ticker === "SPACE") return "私募";
  return product.category === "金融" ? "美股" : product.category;
}

function getAssetDedupeKey(product) {
  return `${inferAssetClass(product)}:${product.ticker || product.id}`;
}

function inferCurrencyFromTicker(ticker, fallbackCurrency) {
  if (fallbackCurrency) return fallbackCurrency;
  if (ticker.endsWith(".HK")) return "HKD";
  if (ticker.endsWith(".SS") || ticker.endsWith(".SZ")) return "CNY";
  if (ticker.endsWith(".KS")) return "KRW";
  if (ticker.endsWith(".TW")) return "TWD";
  if (ticker.endsWith(".T")) return "JPY";
  if (ticker.endsWith(".CO")) return "DKK";
  if (ticker.endsWith(".SW")) return "CHF";
  if (ticker.endsWith(".L")) return "GBp";
  if (ticker.endsWith(".DE") || ticker.endsWith(".PA") || ticker.endsWith(".MI") || ticker.endsWith(".MC") || ticker.endsWith(".AS")) {
    return "EUR";
  }
  return "USD";
}

function createMarketAsset({
  ticker,
  name,
  nameEn,
  assetClass,
  subCategory,
  currency,
  price = 100,
  unit = "股",
  unitEn = "share",
  prefix,
  mark,
  quoteSymbol,
  description,
  descriptionEn,
  index = 0,
}) {
  const shortTicker = ticker.replace(/[-.].*$/, "");
  const label = name || `${shortTicker} ${prefix || assetClass}`;
  return {
    id: `${getAssetClassSlug(assetClass)}-${normalizeAssetId(ticker)}`,
    name: label,
    nameEn: nameEn || `${shortTicker} ${assetClass}`,
    category: "金融",
    subCategory,
    assetClass,
    ticker,
    quoteSymbol,
    mark: mark || shortTicker,
    currency: inferCurrencyFromTicker(ticker, currency),
    price,
    unit,
    unitEn,
    icon: mark || shortTicker,
    accent: MARKET_ACCENTS[index % MARKET_ACCENTS.length],
    description: description || `${assetClass} · ${subCategory} · ${ticker}`,
    descriptionEn: descriptionEn || `${assetClass} ${subCategory} exposure: ${ticker}.`,
  };
}

function buildTickerGroupAssets({ groups, assetClass, currency, prefix, price, unit = "股", unitEn = "share" }) {
  const assets = [];
  groups.forEach(([subCategory, tickers], groupIndex) => {
    splitTickers(tickers).forEach((ticker, tickerIndex) => {
      const shortTicker = ticker.replace(/[-.].*$/, "");
      const override = getMarketNameOverride(ticker);
      assets.push(
        createMarketAsset({
          ticker,
          name: override?.zh || `${shortTicker} ${prefix}`,
          nameEn: override?.en || `${shortTicker} ${assetClass}`,
          assetClass,
          subCategory,
          currency,
          prefix,
          price,
          unit,
          unitEn,
          index: groupIndex * 37 + tickerIndex,
        }),
      );
    });
  });
  return assets;
}

const expandedMarketAssets = [
  ...CRYPTO_ASSETS.map(([ticker, name, nameEn, price], index) =>
    createMarketAsset({
      ticker,
      name,
      nameEn,
      assetClass: "加密货币",
      subCategory: "加密货币",
      currency: "USD",
      price,
      unit: "枚",
      unitEn: "coin",
      mark: ticker,
      index,
      description: `${ticker} 加密货币仓位，按美元收盘价同步。`,
      descriptionEn: `${nameEn} crypto exposure synced from USD close data.`,
    }),
  ),
  ...buildTickerGroupAssets({
    groups: US_EQUITY_GROUPS,
    assetClass: "美股",
    currency: "USD",
    prefix: "美股",
    price: 120,
  }),
  ...buildTickerGroupAssets({
    groups: HK_EQUITY_GROUPS,
    assetClass: "港股",
    currency: "HKD",
    prefix: "港股",
    price: 50,
  }).map((asset) => ({ ...asset, ticker: asset.ticker.padStart(4, "0") + ".HK", mark: asset.ticker.padStart(4, "0") })),
  ...buildTickerGroupAssets({
    groups: A_SHARE_GROUPS,
    assetClass: "A股",
    currency: "CNY",
    prefix: "A 股",
    price: 35,
  }),
  ...buildTickerGroupAssets({
    groups: KOREA_EQUITY_GROUPS,
    assetClass: "韩股",
    currency: "KRW",
    prefix: "韩股",
    price: 80_000,
  }),
  ...buildTickerGroupAssets({
    groups: TAIWAN_EQUITY_GROUPS,
    assetClass: "台股",
    currency: "TWD",
    prefix: "台股",
    price: 300,
  }),
  ...buildTickerGroupAssets({
    groups: JAPAN_EQUITY_GROUPS,
    assetClass: "日股",
    currency: "JPY",
    prefix: "日股",
    price: 4_000,
  }),
  ...buildTickerGroupAssets({
    groups: EUROPE_EQUITY_GROUPS,
    assetClass: "欧股",
    prefix: "欧股",
    price: 120,
  }),
  ...PRECIOUS_METAL_ASSETS.map(([ticker, name, nameEn, subCategory, mark, price], index) =>
    createMarketAsset({
      ticker,
      name,
      nameEn,
      assetClass: "贵金属",
      subCategory,
      currency: "USD",
      price,
      unit: "份",
      unitEn: "share",
      mark,
      index,
      description: `${subCategory}价格代理资产，按收盘价同步。`,
      descriptionEn: `${subCategory} price proxy synced from close data.`,
    }),
  ),
  ...COMMODITY_ASSETS.filter(([ticker]) => ticker !== "HG=F").map(([ticker, name, nameEn, subCategory, mark, price], index) =>
    createMarketAsset({
      ticker,
      name,
      nameEn,
      assetClass: "大宗商品",
      subCategory,
      currency: "USD",
      price,
      unit: "份",
      unitEn: "share",
      mark,
      index,
      description: `${subCategory}大宗商品代理资产，按收盘价同步。`,
      descriptionEn: `${subCategory} commodity proxy synced from close data.`,
    }),
  ),
];

const existingAssetKeys = new Set(products.map(getAssetDedupeKey));
expandedMarketAssets.forEach((asset) => {
  const key = getAssetDedupeKey(asset);
  if (!existingAssetKeys.has(key)) {
    products.push(asset);
    existingAssetKeys.add(key);
  }
});

const ALL_SUBCATEGORY = "全部";
const CATEGORY_LABELS = {
  全部: { zh: "全部", en: "All" },
  美股: { zh: "美股", en: "US Stocks" },
  港股: { zh: "港股", en: "Hong Kong" },
  A股: { zh: "A股", en: "A-shares" },
  加密货币: { zh: "加密货币", en: "Crypto" },
  债券: { zh: "债券", en: "Bonds" },
  ETF: { zh: "ETF", en: "ETFs" },
  台股: { zh: "台股", en: "Taiwan" },
  韩股: { zh: "韩股", en: "Korea" },
  日股: { zh: "日股", en: "Japan" },
  欧股: { zh: "欧股", en: "Europe" },
  私募: { zh: "私募", en: "Private" },
  贵金属: { zh: "贵金属", en: "Precious Metals" },
  大宗商品: { zh: "大宗商品", en: "Commodities" },
};
const SUBCATEGORY_LABELS = {
  全部: { zh: "全部", en: "All" },
  加密货币: { zh: "加密货币", en: "Crypto" },
  芯片股票: { zh: "芯片股票", en: "Chip Stocks" },
  科技股票: { zh: "科技股票", en: "Tech Stocks" },
  汽车能源: { zh: "汽车能源", en: "Auto & Energy" },
  金融平台: { zh: "金融平台", en: "Fintech" },
  正股: { zh: "正股", en: "Common Stock" },
  指数ETF: { zh: "指数 ETF", en: "Index ETFs" },
  "指数 ETF": { zh: "指数 ETF", en: "Index ETFs" },
  美国国债: { zh: "美国国债", en: "US Treasuries" },
  公司债: { zh: "公司债", en: "Corporate Bonds" },
  可转债: { zh: "可转债", en: "Convertibles" },
  科技制造: { zh: "科技制造", en: "Tech Hardware" },
  互联网: { zh: "互联网", en: "Internet" },
  消费科技: { zh: "消费科技", en: "Consumer Tech" },
  新能源车: { zh: "新能源车", en: "EV" },
  消费: { zh: "消费", en: "Consumer" },
  新能源: { zh: "新能源", en: "New Energy" },
  金融: { zh: "金融", en: "Financials" },
  银行保险: { zh: "银行保险", en: "Banks & Insurance" },
  券商: { zh: "券商", en: "Brokers" },
  半导体: { zh: "半导体", en: "Semiconductors" },
  汽车: { zh: "汽车", en: "Auto" },
  电子制造: { zh: "电子制造", en: "Electronics" },
  科技娱乐: { zh: "科技娱乐", en: "Tech & Media" },
  科技投资: { zh: "科技投资", en: "Tech Investing" },
  半导体设备: { zh: "半导体设备", en: "Semicap" },
  软件: { zh: "软件", en: "Software" },
  科技软件: { zh: "科技软件", en: "Tech Software" },
  互联网平台: { zh: "互联网平台", en: "Internet Platforms" },
  美股蓝筹: { zh: "美股蓝筹", en: "US Blue Chips" },
  零售餐饮: { zh: "零售餐饮", en: "Retail & Restaurants" },
  航空运输: { zh: "航空运输", en: "Air & Logistics" },
  工业: { zh: "工业", en: "Industrials" },
  工业制造: { zh: "工业制造", en: "Manufacturing" },
  运输: { zh: "运输", en: "Transport" },
  通信传媒: { zh: "通信传媒", en: "Comms & Media" },
  房地产: { zh: "房地产", en: "Real Estate" },
  地产: { zh: "地产", en: "Property" },
  物业管理: { zh: "物业管理", en: "Property Mgmt" },
  电讯公用: { zh: "电讯公用", en: "Telecom & Utilities" },
  公用事业: { zh: "公用事业", en: "Utilities" },
  能源: { zh: "能源", en: "Energy" },
  原材料: { zh: "原材料", en: "Materials" },
  能源材料: { zh: "能源材料", en: "Energy & Materials" },
  白酒消费: { zh: "白酒消费", en: "Baijiu & Consumer" },
  军工: { zh: "军工", en: "Defense" },
  互联网科技: { zh: "互联网科技", en: "Internet Tech" },
  博彩旅游: { zh: "博彩旅游", en: "Gaming & Travel" },
  "AI 私募": { zh: "AI 私募", en: "AI Private" },
  "AI 云": { zh: "AI 云", en: "AI Cloud" },
  "AI 应用": { zh: "AI 应用", en: "AI Apps" },
  "AI 电力": { zh: "AI 电力", en: "AI Power" },
  云计算: { zh: "云计算", en: "Cloud" },
  脑机接口: { zh: "脑机接口", en: "Brain Interface" },
  "IPO 份额": { zh: "IPO 份额", en: "IPO Allocation" },
  "AI 硬件": { zh: "AI 硬件", en: "AI Hardware" },
  "AI 基建": { zh: "AI 基建", en: "AI Infra" },
  国防科技: { zh: "国防科技", en: "Defense Tech" },
  机器人: { zh: "机器人", en: "Robotics" },
  网络安全: { zh: "网络安全", en: "Cybersecurity" },
  奢侈品: { zh: "奢侈品", en: "Luxury" },
  医药: { zh: "医药", en: "Healthcare" },
  黄金: { zh: "黄金", en: "Gold" },
  白银: { zh: "白银", en: "Silver" },
  铂钯: { zh: "铂钯", en: "Platinum & Palladium" },
  铜: { zh: "铜", en: "Copper" },
  贵金属矿业: { zh: "贵金属矿业", en: "Metals Miners" },
  原油: { zh: "原油", en: "Crude Oil" },
  天然气: { zh: "天然气", en: "Natural Gas" },
  煤炭: { zh: "煤炭", en: "Coal" },
  工业金属: { zh: "工业金属", en: "Industrial Metals" },
  农产品: { zh: "农产品", en: "Agriculture" },
  铀: { zh: "铀", en: "Uranium" },
  航运: { zh: "航运", en: "Shipping" },
  综合商品: { zh: "综合商品", en: "Broad Commodities" },
};

function isInvestmentProduct(product) {
  return product.category === "金融" || product.investment === true;
}

function getInvestmentProducts() {
  return products.filter(isInvestmentProduct);
}

function getProductCategory(product) {
  if (product.assetClass) return product.assetClass;
  if (product.subCategory === "加密货币") return "加密货币";
  if (["美国国债", "公司债", "可转债"].includes(product.subCategory)) return "债券";
  if (["指数 ETF"].includes(product.subCategory)) return "ETF";
  if (product.ticker === "SPACE") return "私募";
  return "美股";
}

function shouldKeepProduct(product) {
  if (!isInvestmentProduct(product)) return true;
  const assetClass = inferAssetClass(product);
  if (REMOVED_ASSET_CLASSES.has(assetClass)) return false;
  if (assetClass === "加密货币") return CORE_CRYPTO_TICKERS.has(product.ticker);
  if (assetClass === "美股") return CORE_US_STOCK_TICKERS.has(product.ticker);
  return true;
}

products.splice(0, products.length, ...products.filter(shouldKeepProduct));

const productById = new Map(products.map((product) => [product.id, product]));

const categories = [
  "全部",
  ...Array.from(new Set(getInvestmentProducts().map((product) => getProductCategory(product)))),
];

function getSubcategoriesForCategory(category) {
  const subcategories = getInvestmentProducts()
    .filter(
      (product) =>
        category !== "全部" && getProductCategory(product) === category && product.subCategory,
    )
    .map((product) => product.subCategory);
  return [ALL_SUBCATEGORY, ...Array.from(new Set(subcategories))];
}

const state = {
  inventory: {},
  cash: STARTING_BALANCE,
  debt: 0,
  accruedInterest: 0,
  lastInterestAccruedAt: Date.now(),
  liquidated: false,
  leverage: 1,
  prices: {},
  fxRates: { ...FALLBACK_FX },
  lastPriceRefresh: null,
  lastFxRefresh: null,
  locale: "zh",
  log: [],
  selectedCategory: "全部",
  selectedSubcategory: ALL_SUBCATEGORY,
  search: "",
  sort: "price-asc",
  sound: true,
};

const I18N = {
  zh: {
    brandTitle: "让马斯克倾家荡产",
    brandSubtitle: "INJ Pass 夏季特别活动，500 亿美元看看能不能把马斯克玩到倾家荡产。",
    portfolio: "投资组合",
    market: "全球投资品",
    treasury: "杠杆交易",
    lossRankTitle: "全服亏钱排名",
    positionAsset: "标的",
    positionQty: "持仓",
    positionValue: "市值",
    positionPnl: "浮盈亏",
    positionReturn: "收益率",
    cashBalance: "现金余额",
    assetBalance: "资产余额",
    netWorth: "账户净值",
    netWorthFormula: "= 现金余额 + 资产余额",
    totalPnl: "总盈亏",
    returnRate: "收益率",
    risk: "账户风控",
    bank: "银行与杠杆",
    leverage: "交易杠杆",
    loan: "抵押借贷金额",
    borrow: "借入",
    repay: "还款",
    settleInterest: "计息一天",
    bankNote: "50% 是警戒线，99% 是爆仓线；借款可继续加，但利息会滚动计入债务。",
    logTitle: "成交电报",
    clear: "清空",
    buy: "买入",
    allIn: "买爆",
    sell: "卖出",
    sellOne: "卖出一个",
    sellAll: "清仓",
    buyQuantity: "买入数量",
    sellQuantity: "卖出数量",
    maxBuyable: "最多可买",
    maxSellable: "可卖持仓",
    fractionHintBuy: "按可买数量",
    fractionHintSell: "按持仓数量",
    estimatedMargin: "预计保证金",
    estimatedNotional: "名义金额",
    estimatedProceeds: "预计成交",
    remainingAfterSell: "卖后剩余",
    confirmBuy: "确认买入",
    confirmSell: "确认卖出",
    cancel: "取消",
    sessionRangeTrade: "交易开放",
    sessionRangeSettle: "结算暂停",
    sessionRangeAfter: "交易恢复",
    noPosition: "没有持仓可卖",
    autoRepay: "自动还债",
    saleCash: "现金到账",
    randomInvest: "随机投资",
    fxTicker: "全服动态",
    syncPrices: "同步价格",
    syncing: "同步中",
    nextRefresh: "下次收盘刷新",
    marketCloseAnchor: "HKT 17:30 收盘",
    tradingSession: "交易时段",
    tradingOpen: "交易开放",
    settlementMode: "收盘结算",
    nextCloseTime: "下次收盘",
    settlementWindow: "当日17:00-18:00 HKT 为清算时间暂停买卖",
    settlementTooltip: "每日 HKT 17:00-18:00 为清算时间，后台处理数据，期间暂停全部交易。",
    settlementBlocked: "清算时间暂停交易",
    clearingNow: "清算中",
    soundOn: "音效开",
    soundOff: "音效关",
    reset: "重置",
    resetDialogTitle: "确认重置账户",
    resetDialogText: "重置账户会扣除你在 INJ Pass 中的 1 个 LAM，是否继续？",
    resetDialogYes: "是",
    resetDialogNo: "否",
    passContinue: "使用 INJ Pass 继续",
    language: "中文",
    search: "搜索：NVDA、比特币、腾讯、茅台、TLT...",
    sort: "排序",
    priceAsc: "价格从低到高",
    priceDesc: "价格从高到低",
    owned: "已持仓优先",
    items: "个资产",
    emptyTitle: "投资组合还是空的",
    emptyText: "从中间挑一个资产开始建仓，左侧会记录你的持仓。",
    noLog: "等待第一笔成交。可以先同步价格，再买入股票、币、贵金属或商品。",
    bankruptcyTitle: "爆仓警报",
    bankruptcyText: "账户净值跌破零线，马斯克投资账户被你玩爆了。",
    marketValue: "市值",
    cost: "成本",
    pnl: "盈亏",
    unitPrice: "现价",
    loanCapacity: "可借额度",
    warningRoom: "距 50% 警戒线",
    liquidationRoom: "距 99% 爆仓线",
    borrowApr: "借款年化",
    accruedInterest: "累计利息",
    debt: "债务",
    holdings: "持仓市值",
    dataSource: "价格源",
    exchangeRates: "汇率",
    exchangeDaily: "HKT 17:30 更新",
    stalePrice: "内置快照",
    livePrice: "收盘同步",
    insufficientMargin: "保证金不足",
    insufficientRepay: "没有可还债务",
    noCollateral: "需要先买入抵押品",
    interestCharged: "利息入账",
    liquidated: "已爆仓",
  },
  en: {
    brandTitle: "Bankrupt Elon Musk",
    brandSubtitle: "INJ Pass Summer Special: $50B to see if you can run Musk into the ground.",
    portfolio: "Portfolio",
    market: "Global Assets",
    treasury: "Leverage Desk",
    lossRankTitle: "Server Loss Ranking",
    positionAsset: "Asset",
    positionQty: "Position",
    positionValue: "Value",
    positionPnl: "Unrealized P/L",
    positionReturn: "Return",
    cashBalance: "Cash",
    assetBalance: "Assets",
    netWorth: "Net Worth",
    netWorthFormula: "= Cash + Assets",
    totalPnl: "Total P/L",
    returnRate: "Return",
    risk: "Risk Monitor",
    bank: "Bank & Leverage",
    leverage: "Trade Leverage",
    loan: "Collateral Loan",
    borrow: "Borrow",
    repay: "Repay",
    settleInterest: "Accrue 1 Day",
    bankNote: "50% is the warning line and 99% is liquidation; borrowing can continue, but interest rolls into debt.",
    logTitle: "Trade Tape",
    clear: "Clear",
    buy: "Buy",
    allIn: "All-in",
    sell: "Sell",
    sellOne: "Sell one",
    sellAll: "Close",
    buyQuantity: "Buy quantity",
    sellQuantity: "Sell quantity",
    maxBuyable: "Max buyable",
    maxSellable: "Sellable position",
    fractionHintBuy: "Of max buyable",
    fractionHintSell: "Of position",
    estimatedMargin: "Est. margin",
    estimatedNotional: "Notional",
    estimatedProceeds: "Est. proceeds",
    remainingAfterSell: "Remaining",
    confirmBuy: "Confirm buy",
    confirmSell: "Confirm sell",
    cancel: "Cancel",
    sessionRangeTrade: "Trading open",
    sessionRangeSettle: "Settlement pause",
    sessionRangeAfter: "Trading resumes",
    noPosition: "No position to sell",
    autoRepay: "Auto repay",
    saleCash: "Cash received",
    randomInvest: "Random Invest",
    fxTicker: "Server Moves",
    syncPrices: "Sync Prices",
    syncing: "Syncing",
    nextRefresh: "Next close refresh",
    marketCloseAnchor: "HKT 17:30 close",
    tradingSession: "Trading session",
    tradingOpen: "Trading open",
    settlementMode: "Close settlement",
    nextCloseTime: "Next close",
    settlementWindow: "HKT 17:00-18:00 today is clearing time. Trading is paused.",
    settlementTooltip: "Daily HKT 17:00-18:00 is clearing time for background data processing. All trading is paused.",
    settlementBlocked: "Trading paused for close settlement",
    clearingNow: "Clearing",
    soundOn: "Sound On",
    soundOff: "Sound Off",
    reset: "Reset",
    resetDialogTitle: "Reset account?",
    resetDialogText: "Resetting the account will deduct 1 LAM from your INJ Pass. Continue?",
    resetDialogYes: "Yes",
    resetDialogNo: "No",
    passContinue: "Continue with INJ Pass",
    language: "English",
    search: "Search: NVDA, Bitcoin, Tencent, Moutai, TLT...",
    sort: "Sort",
    priceAsc: "Price low to high",
    priceDesc: "Price high to low",
    owned: "Held first",
    items: "assets",
    emptyTitle: "Your portfolio is empty",
    emptyText: "Pick an asset in the center to start building positions.",
    noLog: "Waiting for the first trade. Sync prices, then buy stocks, crypto, metals, or commodities.",
    bankruptcyTitle: "Liquidation Alert",
    bankruptcyText: "Net worth has dropped below zero. You blew up the Musk investment account.",
    marketValue: "Market value",
    cost: "Cost",
    pnl: "P/L",
    unitPrice: "Price",
    loanCapacity: "Borrowing room",
    warningRoom: "Room to 50%",
    liquidationRoom: "Room to 99%",
    borrowApr: "Borrow APR",
    accruedInterest: "Accrued interest",
    debt: "Debt",
    holdings: "Holdings",
    dataSource: "Price source",
    exchangeRates: "FX Rates",
    exchangeDaily: "HKT 17:30 refresh",
    stalePrice: "Fallback snapshot",
    livePrice: "Synced close",
    insufficientMargin: "Insufficient margin",
    insufficientRepay: "No debt to repay",
    noCollateral: "Collateral required",
    interestCharged: "Interest charged",
    liquidated: "Liquidated",
  },
  ja: {
    brandTitle: "マスクを破産させろ",
    brandSubtitle: "INJ Pass 夏スペシャル、500億ドルでマスクを破産寸前まで追い込めるか。",
    portfolio: "ポートフォリオ",
    market: "グローバル資産",
    treasury: "レバレッジ取引",
    lossRankTitle: "全サーバー損失ランキング",
    positionAsset: "銘柄",
    positionQty: "保有",
    positionValue: "時価",
    positionPnl: "含み損益",
    positionReturn: "リターン",
    cashBalance: "現金残高",
    assetBalance: "資産残高",
    netWorth: "純資産",
    netWorthFormula: "= 現金残高 + 資産残高",
    totalPnl: "総損益",
    returnRate: "収益率",
    risk: "リスク管理",
    bank: "銀行とレバレッジ",
    leverage: "取引レバレッジ",
    loan: "担保借入額",
    borrow: "借入",
    repay: "返済",
    settleInterest: "1日分利息",
    bankNote: "50% は警戒ライン、99% はロスカットライン。借入は続けられますが、利息は債務に加算されます。",
    logTitle: "約定テープ",
    clear: "クリア",
    buy: "買入",
    allIn: "全力買い",
    sell: "売却",
    sellOne: "1つ売却",
    sellAll: "全決済",
    buyQuantity: "買入数量",
    sellQuantity: "売却数量",
    maxBuyable: "最大買入数",
    maxSellable: "売却可能数",
    fractionHintBuy: "最大買入数基準",
    fractionHintSell: "保有数基準",
    estimatedMargin: "概算証拠金",
    estimatedNotional: "名目金額",
    estimatedProceeds: "概算約定",
    remainingAfterSell: "売却後残高",
    confirmBuy: "買入確定",
    confirmSell: "売却確定",
    cancel: "キャンセル",
    sessionRangeTrade: "取引可能",
    sessionRangeSettle: "清算停止",
    sessionRangeAfter: "取引再開",
    noPosition: "売却できる保有なし",
    autoRepay: "自動返済",
    saleCash: "現金入金",
    randomInvest: "ランダム投資",
    fxTicker: "全サーバー動向",
    syncPrices: "価格同期",
    syncing: "同期中",
    nextRefresh: "次回引け更新",
    marketCloseAnchor: "HKT 17:30 引け",
    tradingSession: "取引時間",
    tradingOpen: "取引可能",
    settlementMode: "引け清算",
    nextCloseTime: "次回引け",
    settlementWindow: "当日 HKT 17:00-18:00 は清算時間のため売買停止",
    settlementTooltip: "毎日 HKT 17:00-18:00 は清算時間です。バックグラウンドでデータ処理を行うため、すべての取引を停止します。",
    settlementBlocked: "引け清算のため取引停止",
    clearingNow: "清算中",
    soundOn: "効果音オン",
    soundOff: "効果音オフ",
    reset: "リセット",
    resetDialogTitle: "アカウントをリセットしますか？",
    resetDialogText: "アカウントをリセットすると INJ Pass から 1 LAM が差し引かれます。続行しますか？",
    resetDialogYes: "はい",
    resetDialogNo: "いいえ",
    passContinue: "INJ Passで続ける",
    language: "日本語",
    search: "検索：NVDA、ビットコイン、テンセント、TLT...",
    sort: "並び替え",
    priceAsc: "価格が低い順",
    priceDesc: "価格が高い順",
    owned: "保有優先",
    items: "件の資産",
    emptyTitle: "ポートフォリオは空です",
    emptyText: "中央から資産を選んでポジションを作りましょう。",
    noLog: "最初の取引待ち。価格を同期してから株、暗号資産、金属、商品を買えます。",
    bankruptcyTitle: "ロスカット警報",
    bankruptcyText: "純資産がゼロを下回り、マスクの投資口座を吹き飛ばしました。",
    marketValue: "時価",
    cost: "コスト",
    pnl: "損益",
    unitPrice: "現在値",
    loanCapacity: "借入余力",
    warningRoom: "50% 警戒まで",
    liquidationRoom: "99% ロスカットまで",
    borrowApr: "借入年率",
    accruedInterest: "累計利息",
    debt: "債務",
    holdings: "保有時価",
    dataSource: "価格ソース",
    exchangeRates: "為替",
    exchangeDaily: "HKT 17:30 更新",
    stalePrice: "内蔵スナップショット",
    livePrice: "終値同期",
    insufficientMargin: "証拠金不足",
    insufficientRepay: "返済できる債務なし",
    noCollateral: "先に担保資産が必要",
    interestCharged: "利息計上",
    liquidated: "ロスカット済み",
  },
  ko: {
    brandTitle: "머스크를 파산시키기",
    brandSubtitle: "INJ Pass 여름 특별 이벤트, 500억 달러로 머스크를 끝까지 몰아붙여 보세요.",
    portfolio: "포트폴리오",
    market: "글로벌 자산",
    treasury: "레버리지 거래",
    lossRankTitle: "전체 서버 손실 순위",
    positionAsset: "종목",
    positionQty: "보유",
    positionValue: "평가액",
    positionPnl: "평가손익",
    positionReturn: "수익률",
    cashBalance: "현금 잔액",
    assetBalance: "자산 잔액",
    netWorth: "순자산",
    netWorthFormula: "= 현금 잔액 + 자산 잔액",
    totalPnl: "총손익",
    returnRate: "수익률",
    risk: "리스크 관리",
    bank: "은행과 레버리지",
    leverage: "거래 레버리지",
    loan: "담보 대출 금액",
    borrow: "대출",
    repay: "상환",
    settleInterest: "하루 이자",
    bankNote: "50%는 경고선, 99%는 청산선입니다. 대출은 계속 가능하지만 이자는 부채에 더해집니다.",
    logTitle: "체결 테이프",
    clear: "비우기",
    buy: "매수",
    allIn: "풀매수",
    sell: "매도",
    sellOne: "1개 매도",
    sellAll: "전량 청산",
    buyQuantity: "매수 수량",
    sellQuantity: "매도 수량",
    maxBuyable: "최대 매수",
    maxSellable: "매도 가능",
    fractionHintBuy: "최대 매수 기준",
    fractionHintSell: "보유량 기준",
    estimatedMargin: "예상 증거금",
    estimatedNotional: "명목 금액",
    estimatedProceeds: "예상 체결",
    remainingAfterSell: "매도 후 잔량",
    confirmBuy: "매수 확인",
    confirmSell: "매도 확인",
    cancel: "취소",
    sessionRangeTrade: "거래 가능",
    sessionRangeSettle: "정산 중지",
    sessionRangeAfter: "거래 재개",
    noPosition: "매도할 보유 없음",
    autoRepay: "자동 상환",
    saleCash: "현금 입금",
    randomInvest: "랜덤 투자",
    fxTicker: "전체 서버 동향",
    syncPrices: "가격 동기화",
    syncing: "동기화 중",
    nextRefresh: "다음 마감 갱신",
    marketCloseAnchor: "HKT 17:30 마감",
    tradingSession: "거래 시간",
    tradingOpen: "거래 가능",
    settlementMode: "마감 정산",
    nextCloseTime: "다음 마감",
    settlementWindow: "당일 HKT 17:00-18:00은 정산 시간으로 매매가 중지됩니다",
    settlementTooltip: "매일 HKT 17:00-18:00은 정산 시간입니다. 백그라운드 데이터 처리 중이므로 모든 거래가 중지됩니다.",
    settlementBlocked: "마감 정산 중에는 거래가 중지됩니다",
    clearingNow: "정산 중",
    soundOn: "효과음 켬",
    soundOff: "효과음 끔",
    reset: "초기화",
    resetDialogTitle: "계정을 초기화할까요?",
    resetDialogText: "계정을 초기화하면 INJ Pass에서 1 LAM이 차감됩니다. 계속할까요?",
    resetDialogYes: "예",
    resetDialogNo: "아니요",
    passContinue: "INJ Pass로 계속",
    language: "한국어",
    search: "검색: NVDA, 비트코인, 텐센트, TLT...",
    sort: "정렬",
    priceAsc: "가격 낮은순",
    priceDesc: "가격 높은순",
    owned: "보유 우선",
    items: "개 자산",
    emptyTitle: "포트폴리오가 비어 있습니다",
    emptyText: "가운데에서 자산을 골라 포지션을 만들어 보세요.",
    noLog: "첫 거래를 기다리는 중입니다. 가격을 동기화한 뒤 주식, 코인, 금속, 상품을 매수하세요.",
    bankruptcyTitle: "청산 경보",
    bankruptcyText: "순자산이 0 아래로 떨어졌습니다. 머스크 투자 계좌가 터졌습니다.",
    marketValue: "평가액",
    cost: "원가",
    pnl: "손익",
    unitPrice: "현재가",
    loanCapacity: "대출 여력",
    warningRoom: "50% 경고선까지",
    liquidationRoom: "99% 청산선까지",
    borrowApr: "대출 연이율",
    accruedInterest: "누적 이자",
    debt: "부채",
    holdings: "보유 평가액",
    dataSource: "가격 소스",
    exchangeRates: "환율",
    exchangeDaily: "HKT 17:30 갱신",
    stalePrice: "내장 스냅샷",
    livePrice: "종가 동기화",
    insufficientMargin: "증거금 부족",
    insufficientRepay: "상환할 부채 없음",
    noCollateral: "먼저 담보 자산이 필요합니다",
    interestCharged: "이자 반영",
    liquidated: "청산됨",
  },
};

function t(key) {
  return I18N[state.locale]?.[key] || I18N.zh[key] || key;
}

function labelFrom(map, key) {
  const label = map[key];
  if (!label) return key;
  return label[state.locale] || label.zh || key;
}

const els = {
  categoryTabs: document.querySelector("#categoryTabs"),
  subcategoryTabs: document.querySelector("#subcategoryTabs"),
  productGrid: document.querySelector("#productGrid"),
  inventoryList: document.querySelector("#inventoryList"),
  financePanel: document.querySelector(".finance-panel"),
  bankruptcyAlert: document.querySelector("#bankruptcyAlert"),
  uniqueCount: document.querySelector("#uniqueCount"),
  balanceValue: document.querySelector("#balanceValue"),
  assetBalanceValue: document.querySelector("#assetBalanceValue"),
  spentValue: document.querySelector("#spentValue"),
  pnlMetric: document.querySelector("#pnlMetric"),
  remainingPercent: document.querySelector("#remainingPercent"),
  spentPercent: document.querySelector("#spentPercent"),
  progressFill: document.querySelector("#progressFill"),
  statusDot: document.querySelector("#statusDot"),
  statusTitle: document.querySelector("#statusTitle"),
  statusText: document.querySelector("#statusText"),
  affordList: document.querySelector("#affordList"),
  logList: document.querySelector("#logList"),
  visibleCount: document.querySelector("#visibleCount"),
  searchInput: document.querySelector("#searchInput"),
  sortSelect: document.querySelector("#sortSelect"),
  languageSelect: document.querySelector("#languageSelect"),
  priceRefreshButton: document.querySelector("#priceRefreshButton"),
  priceRefreshText: document.querySelector("#priceRefreshText"),
  marketClock: document.querySelector("#marketClock"),
  marketClockLabel: document.querySelector("#marketClockLabel"),
  marketClockCountdown: document.querySelector("#marketClockCountdown"),
  marketClockTime: document.querySelector("#marketClockTime"),
  sessionBar: document.querySelector("#sessionBar"),
  sessionStatus: document.querySelector("#sessionStatus"),
  sessionTitle: document.querySelector("#sessionTitle"),
  sessionWarning: document.querySelector("#sessionWarning"),
  sessionHelp: document.querySelector("#sessionHelp"),
  sessionCloseTime: document.querySelector("#sessionCloseTime"),
  sessionCountdown: document.querySelector("#sessionCountdown"),
  sessionWindow: document.querySelector("#sessionWindow"),
  sessionMarker: document.querySelector("#sessionMarker"),
  exchangeTitle: document.querySelector("#exchangeTitle"),
  exchangeNote: document.querySelector("#exchangeNote"),
  exchangeRateList: document.querySelector("#exchangeRateList"),
  fxTickerLabel: document.querySelector("#fxTickerLabel"),
  fxTickerTrack: document.querySelector("#fxTickerTrack"),
  soundButton: document.querySelector("#soundButton"),
  soundIcon: document.querySelector("#soundIcon"),
  soundText: document.querySelector("#soundText"),
  resetButton: document.querySelector("#resetButton"),
  resetText: document.querySelector("#resetText"),
  resetDialog: document.querySelector("#resetDialog"),
  resetDialogTitle: document.querySelector("#resetDialogTitle"),
  resetDialogText: document.querySelector("#resetDialogText"),
  resetConfirmButton: document.querySelector("#resetConfirmButton"),
  resetCancelButton: document.querySelector("#resetCancelButton"),
  passButton: document.querySelector("#passButton"),
  passText: document.querySelector("#passText"),
  chaosButton: document.querySelector("#chaosButton"),
  clearLogButton: document.querySelector("#clearLogButton"),
  ltvValue: document.querySelector("#ltvValue"),
  leverageRange: document.querySelector("#leverageRange"),
  leverageValue: document.querySelector("#leverageValue"),
  leveragePresets: document.querySelector("#leveragePresets"),
  loanAmount: document.querySelector("#loanAmount"),
  borrowButton: document.querySelector("#borrowButton"),
  repayButton: document.querySelector("#repayButton"),
  interestButton: document.querySelector("#interestButton"),
  bankNote: document.querySelector("#bankNote"),
  emptyInventoryTemplate: document.querySelector("#emptyInventoryTemplate"),
};

let audioContext;
let focusedProductId = null;
let activeTrade = null;
let lastSettlementLocked = null;

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    if (saved && typeof saved === "object") {
      state.inventory = sanitizeInventory(saved.inventory || {});
      state.cash =
        Number.isFinite(Number(saved.cash)) && saved.cash !== null
          ? Number(saved.cash)
          : STARTING_BALANCE - getSpent();
      state.debt = Math.max(0, Number(saved.debt) || 0);
      state.accruedInterest = Math.max(0, Number(saved.accruedInterest) || 0);
      state.lastInterestAccruedAt = Number(saved.lastInterestAccruedAt) || Date.now();
      state.liquidated = saved.liquidated === true;
      state.leverage = clampLeverage(saved.leverage || 1);
      state.prices = saved.prices && typeof saved.prices === "object" ? saved.prices : {};
      state.fxRates =
        saved.fxRates && typeof saved.fxRates === "object"
          ? { ...FALLBACK_FX, ...saved.fxRates }
          : { ...FALLBACK_FX };
      state.lastPriceRefresh = saved.lastPriceRefresh || null;
      state.lastFxRefresh = saved.lastFxRefresh || null;
      state.locale = ["zh", "en", "ja", "ko"].includes(saved.locale) ? saved.locale : "zh";
      state.log = Array.isArray(saved.log) ? saved.log.slice(0, 20) : [];
      state.sound = typeof saved.sound === "boolean" ? saved.sound : true;
      state.selectedCategory = categories.includes(saved.selectedCategory)
        ? saved.selectedCategory
        : "全部";
      state.selectedSubcategory = getSubcategoriesForCategory(state.selectedCategory).includes(
        saved.selectedSubcategory,
      )
        ? saved.selectedSubcategory
        : ALL_SUBCATEGORY;
      state.sort = ["price-asc", "price-desc", "owned"].includes(saved.sort)
        ? saved.sort
        : "price-asc";
    }
  } catch {
    state.inventory = {};
    state.log = [];
  }
}

function saveState() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      inventory: state.inventory,
      cash: state.cash,
      debt: state.debt,
      accruedInterest: state.accruedInterest,
      lastInterestAccruedAt: state.lastInterestAccruedAt,
      liquidated: state.liquidated,
      leverage: state.leverage,
      prices: state.prices,
      fxRates: state.fxRates,
      lastPriceRefresh: state.lastPriceRefresh,
      lastFxRefresh: state.lastFxRefresh,
      locale: state.locale,
      log: state.log,
      sound: state.sound,
      selectedCategory: state.selectedCategory,
      selectedSubcategory: state.selectedSubcategory,
      sort: state.sort,
    }),
  );
}

function sanitizeInventory(inventory) {
  const clean = {};
  Object.entries(inventory).forEach(([id, quantity]) => {
    if (!productById.has(id)) return;
    if (!isInvestmentProduct(productById.get(id))) return;
    if (typeof quantity === "object" && quantity !== null) {
      const safeQuantity = Math.max(0, Number(quantity.quantity) || 0);
      const costBasis = Math.max(0, Number(quantity.costBasis) || getProductPrice(productById.get(id)) * safeQuantity);
      if (safeQuantity > 0) clean[id] = { quantity: safeQuantity, costBasis };
      return;
    }
    const safeQuantity = Math.max(0, Math.floor(Number(quantity) || 0));
    if (safeQuantity > 0) {
      clean[id] = {
        quantity: safeQuantity,
        costBasis: getProductPrice(productById.get(id)) * safeQuantity,
      };
    }
  });
  return clean;
}

function clampLeverage(value) {
  const numeric = Number(value) || 1;
  return Math.max(1, Math.min(50, Math.round(numeric)));
}

function getPositionQuantity(position) {
  if (!position) return 0;
  if (typeof position === "number") return position;
  return Number(position.quantity) || 0;
}

function getPositionCost(position, product) {
  if (!position) return 0;
  if (typeof position === "number") return getProductPrice(product) * position;
  return Number(position.costBasis) || 0;
}

function getSpent() {
  return Object.entries(state.inventory).reduce((total, [id, quantity]) => {
    const product = productById.get(id);
    return product ? total + getPositionCost(quantity, product) : total;
  }, 0);
}

function getBalance() {
  return state.cash;
}

function getHoldingsValue() {
  return Object.entries(state.inventory).reduce((total, [id, position]) => {
    const product = productById.get(id);
    if (!product) return total;
    return total + getProductPrice(product) * getPositionQuantity(position);
  }, 0);
}

function getNetWorth() {
  return state.cash + getHoldingsValue() - state.debt;
}

function getPnl() {
  return getNetWorth() - STARTING_BALANCE;
}

function getLoanCapacity() {
  return getHoldingsValue() * WARNING_LTV - state.debt;
}

function getLiquidationRoom() {
  return getHoldingsValue() * LIQUIDATION_LTV - state.debt;
}

function getLtv() {
  const holdingsValue = getHoldingsValue();
  if (holdingsValue <= 0) return 0;
  return state.debt / holdingsValue;
}

function getBorrowApr() {
  const ltv = getLtv();
  const riskSpread = Math.max(0, ltv - WARNING_LTV) * RISK_APR_SPREAD;
  const leverageSpread = Math.max(0, state.leverage - 1) * LEVERAGE_APR_SPREAD;
  return BASE_BORROW_APR + riskSpread + leverageSpread;
}

function accrueInterest(now = Date.now(), options = {}) {
  const elapsed = Math.max(0, now - (state.lastInterestAccruedAt || now));
  if (state.debt <= 0 || elapsed <= 0 || state.liquidated) {
    state.lastInterestAccruedAt = now;
    return 0;
  }

  const apr = getBorrowApr();
  const interest = state.debt * apr * (elapsed / MS_PER_YEAR);
  if (!Number.isFinite(interest) || interest <= 0) {
    state.lastInterestAccruedAt = now;
    return 0;
  }

  state.debt += interest;
  state.accruedInterest += interest;
  state.lastInterestAccruedAt = now;
  if (options.log && interest >= 1) {
    addLog(t("interestCharged"), `${formatCurrency(interest, interest >= 1_000_000_000)} · APR ${(apr * 100).toFixed(2)}%`);
  }
  checkLiquidation();
  return interest;
}

function settleOneDayInterest() {
  const interest = accrueInterest((state.lastInterestAccruedAt || Date.now()) + 24 * 60 * 60 * 1000, {
    log: true,
  });
  if (interest <= 0) {
    addLog(t("interestCharged"), formatCurrency(0));
  }
  playSound("refund");
  renderAll();
}

function checkLiquidation() {
  if (state.liquidated) return true;
  const ltv = getLtv();
  if ((getHoldingsValue() > 0 && ltv >= LIQUIDATION_LTV) || getNetWorth() <= 0) {
    liquidateAccount();
    return true;
  }
  return false;
}

function liquidateAccount() {
  if (state.liquidated) return;
  state.inventory = {};
  state.cash = 0;
  state.debt = 0;
  state.leverage = 1;
  state.liquidated = true;
  addLog(t("bankruptcyTitle"), t("bankruptcyText"));
  playSound("error");
}

function getProductPrice(product) {
  const live = state.prices?.[product.id];
  if (Number(live?.usdPrice)) {
    return Number(live.usdPrice) * (product.quoteMultiplier || 1);
  }
  return product.price || 0;
}

function getNativePrice(product) {
  const live = state.prices?.[product.id];
  const basePrice = Number(live?.nativePrice) || product.price || 0;
  return basePrice;
}

function getProductCurrency(product) {
  return state.prices?.[product.id]?.currency || product.currency || "USD";
}

function formatCurrency(value, compact = false) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    notation: compact ? "compact" : "standard",
  }).format(value);
}

function formatNumber(value) {
  const locale =
    {
      zh: "zh-CN",
      en: "en-US",
      ja: "ja-JP",
      ko: "ko-KR",
    }[state.locale] || "zh-CN";
  return new Intl.NumberFormat(locale, {
    maximumFractionDigits: 0,
  }).format(value);
}

function formatPercentValue(value) {
  if (!Number.isFinite(value)) return "0.00%";
  return `${(value * 100).toFixed(2)}%`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function formatAddress(address) {
  if (!address || address.length <= 8) return address || "";
  return `${address.slice(0, 3)}...${address.slice(-4)}`;
}

function getDisplayedFxCurrencies() {
  const activeCurrencies = new Set();
  getInvestmentProducts().forEach((product) => {
    const declaredCurrency = product.currency || "USD";
    const quoteCurrency = state.prices?.[product.id]?.currency;
    [declaredCurrency, quoteCurrency].forEach((currency) => {
      if (currency && currency !== "USD") activeCurrencies.add(currency);
    });
  });
  return FX_DISPLAY_ORDER.filter(([currency]) => activeCurrencies.has(currency));
}

function formatFxRate(rate) {
  if (!Number.isFinite(rate) || rate <= 0) return "--";
  if (rate >= 1) return rate.toFixed(2);
  if (rate >= 0.1) return rate.toFixed(4);
  return rate.toFixed(6);
}

function renderExchangeRates() {
  if (!els.exchangeRateList) return;
  if (els.exchangeTitle) els.exchangeTitle.textContent = t("exchangeRates");
  renderExchangeCountdown();
  const currencies = getDisplayedFxCurrencies();
  els.exchangeRateList.innerHTML = currencies
    .map(([currency, label]) => {
      const rate = state.fxRates[currency] || FALLBACK_FX[currency];
      return `
        <div class="exchange-row">
          <span>
            <b>${escapeHtml(label[state.locale] || label.zh)}</b>
            <em>${escapeHtml(currency)}/USD</em>
          </span>
          <strong>${formatFxRate(rate)}</strong>
        </div>
      `;
    })
    .join("");
}

function renderExchangeCountdown(now = new Date(), nextClose = getNextMarketClose(now)) {
  if (!els.exchangeNote) return;
  if (getTradingSessionState(now).locked) {
    els.exchangeNote.textContent = t("clearingNow");
    return;
  }
  const duration = formatRefreshDuration(nextClose - now);
  const text =
    {
      en: `FX refresh after HKT 17:30 close · ${duration}`,
      ja: `為替 HKT 17:30 引け後更新 · ${duration}`,
      ko: `환율 HKT 17:30 마감 후 갱신 · ${duration}`,
    }[state.locale] || `汇率 HKT 17:30 收盘后刷新 · ${duration}`;
  els.exchangeNote.textContent = text;
}

function renderFxTicker() {
  if (!els.fxTickerTrack) return;
  if (els.fxTickerLabel) els.fxTickerLabel.textContent = t("fxTicker");
  const productsByTicker = new Map(getInvestmentProducts().map((product) => [product.ticker, product]));
  const fallbackProducts = getInvestmentProducts().slice(0, 24);
  const activityItems = MOCK_PLAYER_ADDRESSES.map((address, index) => {
    const ticker = MOCK_ACTIVITY_TICKERS[index % MOCK_ACTIVITY_TICKERS.length];
    const product = productsByTicker.get(ticker) || fallbackProducts[index % fallbackProducts.length];
    const action = index % 3 === 1 ? "sell" : "buy";
    const actionText =
      state.locale === "en"
        ? action === "buy"
          ? "just bought"
          : "just sold"
        : action === "buy"
          ? "刚刚买入"
          : "刚刚卖出";
    const assetLabel = product ? product.ticker || getProductName(product) : ticker;
    const assetControl = product
      ? `<button class="activity-asset" type="button" data-action="focus-activity" data-id="${escapeHtml(product.id)}">${escapeHtml(assetLabel)}</button>`
      : `<span class="activity-asset">${escapeHtml(assetLabel)}</span>`;
    return `
      <span class="activity-item">
        <span class="activity-address">${escapeHtml(formatAddress(address))}</span>
        <span class="activity-action ${action}">${escapeHtml(actionText)}</span>
        ${assetControl}
      </span>
    `;
  }).join('<span class="activity-separator">/</span>');
  els.fxTickerTrack.innerHTML = `
    <div class="fx-ticker-line">${activityItems}</div>
    <div class="fx-ticker-line" aria-hidden="true">${activityItems}</div>
  `;
}

function getAssetMark(product) {
  if (!isInvestmentProduct(product)) return product.icon;
  if (product.subCategory === "加密货币") {
    return product.ticker || product.icon;
  }
  if (product.ticker) return product.ticker.replace(/[-.].*$/, "");
  if (product.nameEn) return product.nameEn.replace(/[^A-Za-z0-9]/g, "").slice(0, 6).toUpperCase();
  return product.name.slice(0, 4);
}

function getMarkFontSize(mark) {
  const length = String(mark).length;
  if (length <= 1) return 44;
  if (length <= 3) return 32;
  if (length <= 5) return 25;
  return 20;
}

function renderArt(product) {
  const mark = escapeHtml(getAssetMark(product));
  const accent = product.accent;
  const fontSize = getMarkFontSize(getAssetMark(product));
  return `
    <svg viewBox="0 0 280 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="280" height="150" fill="#ffffff"></rect>
      <path d="M0 116 C42 88 78 98 118 70 C164 38 212 54 280 22 L280 150 L0 150 Z" fill="${accent}" opacity="0.12"></path>
      <path d="M0 126 C72 112 104 131 156 98 C198 72 228 78 280 52 L280 150 L0 150 Z" fill="${accent}" opacity="0.2"></path>
      <text x="142" y="73" text-anchor="middle" dominant-baseline="middle" font-family="Inter, Arial, Helvetica, sans-serif" font-weight="900" font-size="${fontSize}" fill="#0f172a" opacity="0.18" letter-spacing="0" text-rendering="geometricPrecision">${mark}</text>
      <text x="140" y="70" text-anchor="middle" dominant-baseline="middle" font-family="Inter, Arial, Helvetica, sans-serif" font-weight="900" font-size="${fontSize}" fill="#ffffff" stroke="#ffffff" stroke-width="8" stroke-linejoin="round" letter-spacing="0" text-rendering="geometricPrecision">${mark}</text>
      <text x="140" y="70" text-anchor="middle" dominant-baseline="middle" font-family="Inter, Arial, Helvetica, sans-serif" font-weight="900" font-size="${fontSize}" fill="${accent}" stroke="#182033" stroke-width="0.9" stroke-linejoin="round" letter-spacing="0" text-rendering="geometricPrecision" paint-order="stroke fill">${mark}</text>
      <path d="M96 105 H184" stroke="${accent}" stroke-width="4.5" stroke-linecap="round" opacity="0.5"></path>
    </svg>
  `;
}

function renderCategories() {
  els.categoryTabs.innerHTML = categories
    .map(
      (category) => `
        <button
          class="category-tab"
          type="button"
          role="tab"
          aria-selected="${state.selectedCategory === category}"
          data-category="${escapeHtml(category)}"
        >${escapeHtml(labelFrom(CATEGORY_LABELS, category))}</button>
      `,
    )
    .join("");
}

function renderSubcategories() {
  const subcategories = getSubcategoriesForCategory(state.selectedCategory);
  if (subcategories.length <= 1) {
    state.selectedSubcategory = ALL_SUBCATEGORY;
    els.subcategoryTabs.innerHTML = "";
    return;
  }

  if (!subcategories.includes(state.selectedSubcategory)) {
    state.selectedSubcategory = ALL_SUBCATEGORY;
  }

  els.subcategoryTabs.innerHTML = subcategories
    .map(
      (subcategory) => `
        <button
          class="subcategory-tab"
          type="button"
          role="tab"
          aria-selected="${state.selectedSubcategory === subcategory}"
          data-subcategory="${escapeHtml(subcategory)}"
        >${escapeHtml(labelFrom(SUBCATEGORY_LABELS, subcategory))}</button>
      `,
    )
    .join("");
}

function getVisibleProducts() {
  const term = state.search.trim().toLowerCase();
  let visible = getInvestmentProducts().filter((product) => {
    const matchesCategory =
      state.selectedCategory === "全部" || getProductCategory(product) === state.selectedCategory;
    const matchesSubcategory =
      state.selectedSubcategory === ALL_SUBCATEGORY ||
      product.subCategory === state.selectedSubcategory;
    const searchText =
      `${product.name} ${product.nameEn || ""} ${product.category} ${product.subCategory || ""} ${product.ticker || ""} ${product.description} ${product.descriptionEn || ""}`.toLowerCase();
    return matchesCategory && matchesSubcategory && (!term || searchText.includes(term));
  });

  if (state.sort === "price-asc") {
    visible = [...visible].sort((a, b) => getProductPrice(a) - getProductPrice(b));
  }
  if (state.sort === "price-desc") {
    visible = [...visible].sort((a, b) => getProductPrice(b) - getProductPrice(a));
  }
  if (state.sort === "owned") {
    visible = [...visible].sort((a, b) => {
      const ownedDiff =
        getPositionQuantity(state.inventory[b.id]) - getPositionQuantity(state.inventory[a.id]);
      return ownedDiff || getProductPrice(a) - getProductPrice(b);
    });
  }

  return visible;
}

function renderProducts() {
  const balance = getBalance();
  const visible = getVisibleProducts();
  const settlementLocked = isSettlementLocked();
  els.visibleCount.textContent = `${visible.length} ${t("items")}`;
  els.productGrid.innerHTML = visible
    .map((product) => {
      const owned = getPositionQuantity(state.inventory[product.id]);
      const price = getProductPrice(product);
      const margin = price / state.leverage;
      const overdraft = margin > balance;
      const tagLabel = product.subCategory || getProductCategory(product);
      const live = state.prices?.[product.id];
      const sourceLabel = live ? t("livePrice") : t("stalePrice");
      const selected = focusedProductId === product.id;
      const activeSide = activeTrade?.productId === product.id ? activeTrade.side : null;
      return `
        <article class="product-card ${overdraft ? "overdraft" : ""} ${owned ? "owned" : ""} ${selected ? "selected" : ""} ${activeSide ? "has-trade-ticket" : ""}" style="--accent: ${product.accent}" data-product-id="${escapeHtml(product.id)}">
          <div class="product-visual">
            ${renderArt(product)}
            ${owned ? `<span class="owned-badge">x${formatNumber(owned)}</span>` : ""}
          </div>
          <div class="product-copy">
            <div class="product-title-row">
              <h3>${escapeHtml(getProductName(product))}</h3>
              <span class="tag">${escapeHtml(labelFrom(SUBCATEGORY_LABELS, tagLabel))}</span>
            </div>
            <p class="product-desc">${escapeHtml(getProductDescription(product))}</p>
            <div class="price-line">
              <strong>${formatCurrency(price, price >= 1_000_000_000)}</strong>
              <span>${escapeHtml(sourceLabel)} · USD</span>
            </div>
          </div>
          <div class="product-actions">
            <button class="buy-button" type="button" data-action="buy" data-id="${product.id}" ${state.liquidated || settlementLocked ? "disabled" : ""}>
              ${escapeHtml(t("buy"))}
            </button>
            <button class="max-button" type="button" data-action="max" data-id="${product.id}" ${state.liquidated || settlementLocked ? "disabled" : ""}>
              ${escapeHtml(t("allIn"))}
            </button>
            <button class="sell-button" type="button" data-action="sell" data-id="${product.id}" ${state.liquidated || settlementLocked || !owned ? "disabled" : ""}>
              ${escapeHtml(t("sell"))}
            </button>
            <button class="sell-all-button" type="button" data-action="sell-all" data-id="${product.id}" ${state.liquidated || settlementLocked || !owned ? "disabled" : ""}>
              ${escapeHtml(t("sellAll"))}
            </button>
          </div>
          ${activeSide ? renderTradeTicket(product, activeSide) : ""}
        </article>
      `;
    })
    .join("");
}

function getMaxBuyQuantity(product) {
  const price = getProductPrice(product);
  if (price <= 0) return 0;
  return Math.max(0, Math.floor((Math.max(0, state.cash) * state.leverage) / price));
}

function getMaxTradeQuantity(product, side) {
  if (side === "buy") return getMaxBuyQuantity(product);
  return Math.max(0, Math.floor(getPositionQuantity(state.inventory[product.id])));
}

function clampTradeQuantity(product, side, quantity) {
  const maxQuantity = getMaxTradeQuantity(product, side);
  const safeQuantity = Math.floor(Number(quantity) || 0);
  if (maxQuantity <= 0 || safeQuantity <= 0) return 0;
  return Math.min(maxQuantity, safeQuantity);
}

function getFractionTradeQuantity(product, side, fraction) {
  const maxQuantity = getMaxTradeQuantity(product, side);
  if (maxQuantity <= 0) return 0;
  return Math.max(1, Math.floor(maxQuantity * fraction));
}

function getTradeEstimateText(product, side, quantity) {
  const safeQuantity = clampTradeQuantity(product, side, quantity);
  if (safeQuantity <= 0) {
    return side === "buy" ? t("insufficientMargin") : t("noPosition");
  }
  const price = getProductPrice(product);
  if (side === "buy") {
    const notional = price * safeQuantity;
    const margin = notional / state.leverage;
    return `${t("estimatedNotional")} ${formatCurrency(notional, notional >= 1_000_000_000)} · ${t("estimatedMargin")} ${formatCurrency(margin, margin >= 1_000_000_000)}`;
  }
  const proceeds = price * safeQuantity;
  const remaining = getMaxTradeQuantity(product, side) - safeQuantity;
  return `${t("estimatedProceeds")} ${formatCurrency(proceeds, proceeds >= 1_000_000_000)} · ${t("remainingAfterSell")} ${formatNumber(remaining)}`;
}

function renderTradeTicket(product, side) {
  const maxQuantity = getMaxTradeQuantity(product, side);
  const defaultQuantity = maxQuantity > 0 ? 1 : 0;
  const unit = getUnitLabel(product);
  const sideLabel = side === "buy" ? t("buyQuantity") : t("sellQuantity");
  const limitLabel = side === "buy" ? t("maxBuyable") : t("maxSellable");
  const fractionHint = side === "buy" ? t("fractionHintBuy") : t("fractionHintSell");
  const confirmLabel = side === "buy" ? t("confirmBuy") : t("confirmSell");
  const price = getProductPrice(product);
  const disabled = maxQuantity <= 0;
  return `
    <div class="trade-ticket" data-id="${escapeHtml(product.id)}" data-side="${escapeHtml(side)}">
      <div class="trade-ticket-header">
        <strong>${escapeHtml(sideLabel)}</strong>
        <span>${escapeHtml(formatCurrency(price, price >= 1_000_000_000))} / ${escapeHtml(unit)}</span>
      </div>
      <label class="trade-quantity-field">
        <span class="trade-quantity-row">
          <span>${escapeHtml(sideLabel)}</span>
          <input class="trade-quantity-input" type="number" min="1" max="${maxQuantity}" step="1" inputmode="numeric" value="${defaultQuantity}" ${disabled ? "disabled" : ""} aria-label="${escapeHtml(sideLabel)}" />
        </span>
        <span class="trade-limit">${escapeHtml(limitLabel)} ${escapeHtml(formatNumber(maxQuantity))} ${escapeHtml(unit)}</span>
      </label>
      <div class="trade-fractions" aria-label="${escapeHtml(fractionHint)}">
        ${TRADE_FRACTIONS.map((fraction) => {
          const label = `1/${Math.round(1 / fraction)}`;
          return `<button type="button" data-action="trade-fraction" data-fraction="${fraction}" ${disabled ? "disabled" : ""} title="${escapeHtml(`${fractionHint} ${label}`)}">${label}</button>`;
        }).join("")}
      </div>
      <p class="trade-estimate" data-trade-estimate>${escapeHtml(getTradeEstimateText(product, side, defaultQuantity))}</p>
      <div class="trade-ticket-actions">
        <button class="trade-confirm-button ${escapeHtml(side)}" type="button" data-action="trade-confirm" ${disabled ? "disabled" : ""}>${escapeHtml(confirmLabel)}</button>
        <button class="trade-cancel-button" type="button" data-action="trade-cancel">${escapeHtml(t("cancel"))}</button>
      </div>
    </div>
  `;
}

function openTradeTicket(productId, side) {
  if (state.liquidated) {
    addLog(t("bankruptcyTitle"), t("bankruptcyText"));
    renderAll();
    return;
  }
  if (isSettlementLocked()) {
    blockSettlementTrading();
    return;
  }
  const product = productById.get(productId);
  if (!product) return;
  if (side === "sell" && getPositionQuantity(state.inventory[productId]) <= 0) {
    sellProduct(productId);
    return;
  }
  activeTrade = { productId, side };
  focusedProductId = productId;
  renderProducts();
  window.requestAnimationFrame(() => {
    document.querySelector(".trade-ticket .trade-quantity-input")?.focus();
  });
}

function updateTradeTicketEstimate(ticket) {
  const product = productById.get(ticket.dataset.id);
  const side = ticket.dataset.side;
  const input = ticket.querySelector(".trade-quantity-input");
  const estimate = ticket.querySelector("[data-trade-estimate]");
  const confirm = ticket.querySelector("[data-action='trade-confirm']");
  if (!product || !input || !estimate || !confirm) return;
  const maxQuantity = getMaxTradeQuantity(product, side);
  const requested = Math.floor(Number(input.value) || 0);
  const safeQuantity = clampTradeQuantity(product, side, requested);
  confirm.disabled = maxQuantity <= 0 || requested <= 0;
  estimate.textContent = getTradeEstimateText(product, side, safeQuantity);
}

function normalizeTradeTicketInput(ticket) {
  const product = productById.get(ticket.dataset.id);
  const side = ticket.dataset.side;
  const input = ticket.querySelector(".trade-quantity-input");
  if (!product || !input) return 0;
  const safeQuantity = clampTradeQuantity(product, side, input.value);
  input.value = String(safeQuantity);
  updateTradeTicketEstimate(ticket);
  return safeQuantity;
}

function setTradeTicketFraction(button) {
  const ticket = button.closest(".trade-ticket");
  const product = productById.get(ticket?.dataset.id);
  const side = ticket?.dataset.side;
  const input = ticket?.querySelector(".trade-quantity-input");
  if (!ticket || !product || !input) return;
  const quantity = getFractionTradeQuantity(product, side, Number(button.dataset.fraction));
  input.value = String(quantity);
  updateTradeTicketEstimate(ticket);
  input.focus();
}

function submitTradeTicket(ticket) {
  const product = productById.get(ticket.dataset.id);
  const side = ticket.dataset.side;
  if (!product) return;
  const quantity = normalizeTradeTicketInput(ticket);
  if (quantity <= 0) {
    playSound("error");
    return;
  }
  activeTrade = null;
  if (side === "buy") buyProduct(product.id, quantity);
  if (side === "sell") sellProduct(product.id, quantity);
}

function getProductName(product) {
  return state.locale === "en" ? product.nameEn || product.ticker || product.name : product.name;
}

function getProductDescription(product) {
  return state.locale === "en" ? product.descriptionEn || product.description : product.description;
}

function renderInventory() {
  const entries = Object.entries(state.inventory)
    .map(([id, position]) => ({ product: productById.get(id), position }))
    .filter((entry) => entry.product)
    .sort(
      (a, b) =>
        getProductPrice(b.product) * getPositionQuantity(b.position) -
        getProductPrice(a.product) * getPositionQuantity(a.position),
    );

  if (els.uniqueCount) {
    els.uniqueCount.textContent = `${entries.length} ${state.locale === "en" ? "types" : "类"}`;
  }

  if (!entries.length) {
    els.inventoryList.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon" aria-hidden="true">⌁</div>
        <strong>${escapeHtml(t("emptyTitle"))}</strong>
        <p>${escapeHtml(t("emptyText"))}</p>
      </div>
    `;
    return;
  }

  els.inventoryList.innerHTML = entries
    .map(({ product, position }) => renderInventoryRow(product, position))
    .join("");
  els.inventoryList.innerHTML = `
    <div class="inventory-table">
      <div class="inventory-table-head" aria-hidden="true">
        <span>${escapeHtml(t("positionAsset"))}</span>
        <span>${escapeHtml(t("positionQty"))}</span>
        <span>${escapeHtml(t("positionValue"))}</span>
        <span>${escapeHtml(t("positionPnl"))}</span>
        <span>${escapeHtml(t("positionReturn"))}</span>
      </div>
      ${els.inventoryList.innerHTML}
    </div>
  `;
}

function renderInventoryRow(product, position) {
  const quantity = getPositionQuantity(position);
  const cost = getPositionCost(position, product);
  const total = getProductPrice(product) * quantity;
  const pnl = total - cost;
  const pnlRatio = cost > 0 ? pnl / cost : 0;
  const tone = pnl > 0 ? "positive" : pnl < 0 ? "negative" : "";
  const selected = focusedProductId === product.id;
  return `
    <button class="inventory-item ${selected ? "is-focused" : ""}" type="button" style="--accent: ${product.accent}" data-action="focus" data-id="${escapeHtml(product.id)}">
      <span class="position-asset">
        <span class="inventory-name">
          <strong>${escapeHtml(getProductName(product))}</strong>
          <span>${escapeHtml(product.ticker || product.id)}</span>
        </span>
      </span>
      <span class="position-cell strong">${formatNumber(quantity)}</span>
      <span class="position-cell strong">${formatCurrency(total, total >= 1_000_000_000)}</span>
      <span class="position-cell ${tone}">${formatCurrency(pnl, Math.abs(pnl) >= 1_000_000_000)}</span>
      <span class="position-cell ${tone}">${formatPercentValue(pnlRatio)}</span>
    </button>
  `;
}

function getLossRanking() {
  const netWorth = getNetWorth();
  const pnl = getPnl();
  if (state.liquidated || netWorth <= 0) {
    return {
      title: t("lossRankTitle"),
      text:
        state.locale === "en"
          ? `#1 / ${formatNumber(SERVER_PLAYER_COUNT)}. Liquidated. Musk's account has reached peak loss mode.`
          : `#1 / ${formatNumber(SERVER_PLAYER_COUNT)}。已爆仓清零，马斯克亏钱榜直接冲顶。`,
      color: "#c94d3f",
    };
  }

  if (pnl < 0) {
    const lossRatio = Math.min(1, Math.abs(pnl) / STARTING_BALANCE);
    const rank = Math.max(2, Math.round(1_000_000 - lossRatio * 999_998));
    return {
      title: t("lossRankTitle"),
      text:
        state.locale === "en"
          ? `#${formatNumber(rank)} / ${formatNumber(SERVER_PLAYER_COUNT)}. Current loss ${formatCurrency(Math.abs(pnl), true)}. You are moving up the loss board.`
          : `#${formatNumber(rank)} / ${formatNumber(SERVER_PLAYER_COUNT)}。当前亏损 ${formatCurrency(Math.abs(pnl), true)}，亏钱榜名次正在往前冲。`,
      color: "#c94d3f",
    };
  }

  if (pnl > 0) {
    const gainRatio = Math.min(1, pnl / STARTING_BALANCE);
    const rank = Math.min(SERVER_PLAYER_COUNT, Math.round(5_000_000 + gainRatio * 4_950_000));
    return {
      title: t("lossRankTitle"),
      text:
        state.locale === "en"
          ? `#${formatNumber(rank)} / ${formatNumber(SERVER_PLAYER_COUNT)}. Current profit ${formatCurrency(pnl, true)}. Too good for the loss leaderboard.`
          : `#${formatNumber(rank)} / ${formatNumber(SERVER_PLAYER_COUNT)}。当前盈利 ${formatCurrency(pnl, true)}，离亏钱榜前排越来越远。`,
      color: "#2d7b46",
    };
  }

  return {
    title: t("lossRankTitle"),
    text:
      state.locale === "en"
        ? `#5,000,000 / ${formatNumber(SERVER_PLAYER_COUNT)}. Flat book. The server is waiting for damage.`
        : `#5,000,000 / ${formatNumber(SERVER_PLAYER_COUNT)}。账户暂时打平，全服还在等你制造亏损。`,
    color: "#b88921",
  };
}

function renderFinance() {
  const cash = getBalance();
  const holdingsValue = getHoldingsValue();
  const netWorth = getNetWorth();
  const pnl = getPnl();
  const returnRatio = pnl / STARTING_BALANCE;
  const status = getLossRanking();
  const isBankrupt = state.liquidated || netWorth <= 0;
  const ltv = getLtv();

  els.balanceValue.textContent = formatCurrency(cash);
  els.assetBalanceValue.textContent = formatCurrency(holdingsValue);
  els.spentValue.textContent = formatCurrency(netWorth);
  els.remainingPercent.textContent = formatCurrency(pnl, Math.abs(pnl) >= 1_000_000_000);
  els.pnlMetric.classList.toggle("positive", pnl > 0);
  els.pnlMetric.classList.toggle("negative", pnl < 0);
  els.pnlMetric.classList.toggle("neutral", pnl === 0);
  els.spentPercent.textContent = `${(returnRatio * 100).toFixed(2)}%`;
  els.progressFill.style.width = `${Math.min(100, Math.max(0, 50 + returnRatio * 100))}%`;
  els.progressFill.classList.toggle("loss", pnl < 0);
  els.statusTitle.textContent = status.title;
  els.statusText.textContent = status.text;
  els.statusDot.style.background = status.color;
  els.statusDot.style.boxShadow = `0 0 0 4px ${status.color}22`;
  els.financePanel.classList.toggle("bankrupt", isBankrupt);
  els.bankruptcyAlert.hidden = !isBankrupt;
  if (isBankrupt) {
    els.bankruptcyAlert.querySelector("strong").textContent = t("bankruptcyTitle");
    els.bankruptcyAlert.querySelector("span").textContent = state.liquidated
      ? state.locale === "en"
        ? "Collateral was liquidated and the run is over."
        : "抵押品已被强平清零，本局结束。"
      : state.locale === "en"
        ? `Net worth is below zero by ${formatCurrency(Math.abs(netWorth), true)}.`
        : `账户净值已经跌破零线，倒欠 ${formatCurrency(Math.abs(netWorth), true)}。`;
  }

  els.ltvValue.textContent = state.liquidated ? t("liquidated") : `LTV ${(ltv * 100).toFixed(1)}%`;
  els.affordList.innerHTML = [
    [t("holdings"), formatCurrency(holdingsValue, holdingsValue >= 1_000_000_000)],
    [t("debt"), formatCurrency(state.debt, state.debt >= 1_000_000_000)],
    [t("warningRoom"), formatCurrency(getLoanCapacity(), Math.abs(getLoanCapacity()) >= 1_000_000_000)],
    [t("liquidationRoom"), formatCurrency(getLiquidationRoom(), Math.abs(getLiquidationRoom()) >= 1_000_000_000)],
    [t("borrowApr"), `${(getBorrowApr() * 100).toFixed(2)}%`],
    [t("accruedInterest"), formatCurrency(state.accruedInterest, state.accruedInterest >= 1_000_000_000)],
    [t("dataSource"), getPriceSourceSummary()],
  ]
    .map(
      ([label, value]) => `
        <div class="afford-row">
          <span>${escapeHtml(label)}</span>
          <strong>${escapeHtml(value)}</strong>
        </div>
      `,
    )
    .join("");
  renderBankControls();
}

function renderLog() {
  if (!state.log.length) {
    els.logList.innerHTML = `
      <div class="log-entry">
        ${escapeHtml(t("noLog"))}
      </div>
    `;
    return;
  }

  els.logList.innerHTML = state.log
    .map(
      (entry) => `
        <div class="log-entry">
          <strong>${escapeHtml(entry.title)}</strong><br />
          ${escapeHtml(entry.detail)}
        </div>
      `,
    )
    .join("");
}

function renderSoundButton() {
  els.soundIcon.textContent = state.sound ? "🔊" : "🔇";
  els.soundText.textContent = state.sound ? "音效开" : "音效关";
  els.soundText.textContent = state.sound ? t("soundOn") : t("soundOff");
}

function renderResetButton() {
  els.resetText.textContent = t("reset");
}

function renderResetDialog() {
  if (!els.resetDialog) return;
  els.resetDialogTitle.textContent = t("resetDialogTitle");
  els.resetDialogText.textContent = t("resetDialogText");
  els.resetConfirmButton.textContent = t("resetDialogYes");
  els.resetCancelButton.textContent = t("resetDialogNo");
}

function applyLanguage() {
  document.documentElement.lang =
    {
      zh: "zh-CN",
      en: "en",
      ja: "ja",
      ko: "ko",
    }[state.locale] || "zh-CN";
  document.title = t("brandTitle");
  document.querySelector(".brand-lockup h1").textContent = t("brandTitle");
  document.querySelector(".brand-lockup p").textContent = t("brandSubtitle");
  document.querySelector("#inventoryTitle").textContent = t("portfolio");
  document.querySelector("#marketTitle").textContent = t("market");
  document.querySelector("#financeTitle").textContent = t("treasury");
  document.querySelector("#balanceLabel").textContent = t("cashBalance");
  document.querySelector("#assetBalanceLabel").textContent = t("assetBalance");
  document.querySelector("#spentLabel").textContent = t("netWorth");
  document.querySelector("#netWorthFormula").textContent = t("netWorthFormula");
  document.querySelector("#remainingLabel").textContent = t("totalPnl");
  document.querySelector("#progressLabel").textContent = t("returnRate");
  if (els.exchangeTitle) els.exchangeTitle.textContent = t("exchangeRates");
  renderExchangeCountdown();
  document.querySelector("#insightTitle").textContent = t("risk");
  document.querySelector("#bankTitle").textContent = t("bank");
  document.querySelector("#leverageLabel").textContent = t("leverage");
  document.querySelector("#loanLabel").textContent = t("loan");
  document.querySelector("#borrowButton").textContent = t("borrow");
  document.querySelector("#repayButton").textContent = t("repay");
  document.querySelector("#interestButton").textContent = t("settleInterest");
  document.querySelector("#logTitle").textContent = t("logTitle");
  document.querySelector("#clearLogButton").textContent = t("clear");
  if (els.languageSelect) els.languageSelect.value = state.locale;
  if (els.priceRefreshText) els.priceRefreshText.textContent = t("syncPrices");
  renderMarketClock();
  document.querySelector("#chaosButton span:last-child").textContent = t("randomInvest");
  if (els.passText) els.passText.textContent = t("passContinue");
  if (els.passButton) {
    els.passButton.title = t("passContinue");
    els.passButton.setAttribute("aria-label", t("passContinue"));
  }
  renderResetDialog();
  document.querySelector(".sort-control span").textContent = t("sort");
  document.querySelector("#searchInput").placeholder = t("search");
  const options = els.sortSelect.options;
  options[0].textContent = t("priceAsc");
  options[1].textContent = t("priceDesc");
  options[2].textContent = t("owned");
  const empty = els.emptyInventoryTemplate.content;
  empty.querySelector("strong").textContent = t("emptyTitle");
  empty.querySelector("p").textContent = t("emptyText");
}

function renderAll() {
  accrueInterest();
  checkLiquidation();
  applyLanguage();
  renderCategories();
  renderSubcategories();
  renderProducts();
  renderInventory();
  renderFinance();
  renderExchangeRates();
  renderLog();
  renderSoundButton();
  renderResetButton();
  renderMarketClock();
  renderFxTicker();
  els.searchInput.value = state.search;
  els.sortSelect.value = state.sort;
  saveState();
}

function addLog(title, detail) {
  state.log.unshift({ title, detail });
  state.log = state.log.slice(0, 18);
}

function buyProduct(productId, quantity = 1, options = {}) {
  accrueInterest();
  if (state.liquidated) {
    addLog(t("bankruptcyTitle"), t("bankruptcyText"));
    renderAll();
    return false;
  }
  if (isSettlementLocked()) {
    blockSettlementTrading();
    return false;
  }
  const product = productById.get(productId);
  if (!product) return false;

  const safeQuantity = Math.max(1, Math.floor(quantity));
  const price = getProductPrice(product);
  const notional = price * safeQuantity;
  const margin = notional / state.leverage;
  if (margin > state.cash) {
    addLog(t("insufficientMargin"), `${getProductName(product)} · ${formatCurrency(margin, margin >= 1_000_000_000)}`);
    playSound("error");
    renderAll();
    return false;
  }

  const current = state.inventory[product.id] || { quantity: 0, costBasis: 0 };
  state.inventory[product.id] = {
    quantity: getPositionQuantity(current) + safeQuantity,
    costBasis: getPositionCost(current, product) + notional,
  };
  state.cash -= margin;
  state.debt += notional - margin;
  if (!options.silent) {
    addLog(
      `${t("buy")} ${getProductName(product)}`,
      `${formatNumber(safeQuantity)} ${getUnitLabel(product)} · ${state.leverage}x · ${formatCurrency(notional, notional >= 1_000_000_000)}`,
    );
  }
  checkLiquidation();
  if (!state.liquidated) {
    playSound(notional >= 1_000_000_000 ? "largeBuy" : "buy");
  }
  renderAll();
  flashMoney();
  return true;
}

function buyMax(productId) {
  accrueInterest();
  if (state.liquidated) {
    addLog(t("bankruptcyTitle"), t("bankruptcyText"));
    renderAll();
    return;
  }
  if (isSettlementLocked()) {
    blockSettlementTrading();
    return;
  }
  const product = productById.get(productId);
  if (!product) return;
  const price = getProductPrice(product);
  const maxQuantity = Math.floor((Math.max(0, state.cash) * state.leverage) / price);
  if (maxQuantity <= 0) {
    addLog(t("insufficientMargin"), `${getProductName(product)} · ${state.leverage}x`);
    playSound("error");
    renderAll();
    return;
  }
  buyProduct(productId, maxQuantity);
}

function sellProduct(productId, quantityToSell = 1, options = {}) {
  accrueInterest();
  if (state.liquidated) {
    addLog(t("bankruptcyTitle"), t("bankruptcyText"));
    renderAll();
    return false;
  }
  if (isSettlementLocked()) {
    blockSettlementTrading();
    return false;
  }
  const product = productById.get(productId);
  if (!product || !state.inventory[productId]) {
    addLog(t("noPosition"), product ? getProductName(product) : productId);
    playSound("error");
    renderAll();
    return false;
  }

  const position = state.inventory[productId];
  const quantity = getPositionQuantity(position);
  const cost = getPositionCost(position, product);
  const sellQuantity = Math.min(Math.max(1, Math.floor(quantityToSell)), quantity);
  const avgCost = quantity ? cost / quantity : 0;
  const proceeds = getProductPrice(product) * sellQuantity;
  const realizedPnl = proceeds - avgCost * sellQuantity;
  const remainingQuantity = quantity - sellQuantity;
  if (remainingQuantity <= 0) {
    delete state.inventory[productId];
  } else {
    state.inventory[productId] = {
      quantity: remainingQuantity,
      costBasis: Math.max(0, cost - avgCost * sellQuantity),
    };
  }

  const autoRepay = Math.min(proceeds, state.debt);
  const cashReceived = proceeds - autoRepay;
  state.debt -= autoRepay;
  state.cash += cashReceived;
  if (!options.silent) {
    const details = [
      `${formatNumber(sellQuantity)} ${getUnitLabel(product)}`,
      `${t("saleCash")} ${formatCurrency(cashReceived, cashReceived >= 1_000_000_000)}`,
      `${t("autoRepay")} ${formatCurrency(autoRepay, autoRepay >= 1_000_000_000)}`,
      `${t("pnl")} ${formatCurrency(realizedPnl, Math.abs(realizedPnl) >= 1_000_000_000)}`,
    ];
    addLog(`${t("sell")} ${getProductName(product)}`, details.join(" · "));
  }
  checkLiquidation();
  playSound("refund");
  renderAll();
  flashMoney();
  return true;
}

function sellAllProduct(productId) {
  const quantity = getPositionQuantity(state.inventory[productId]);
  if (quantity <= 0) {
    sellProduct(productId);
    return;
  }
  sellProduct(productId, quantity);
}

function focusProductInMarket(productId) {
  const product = productById.get(productId);
  if (!product) return;
  focusedProductId = productId;
  state.selectedCategory = getProductCategory(product);
  state.selectedSubcategory = product.subCategory || ALL_SUBCATEGORY;
  state.search = "";
  renderAll();
  window.requestAnimationFrame(() => {
    const card = document.querySelector(`[data-product-id="${productId}"]`);
    if (card && typeof card.scrollIntoView === "function") {
      card.scrollIntoView({ block: "center", inline: "nearest", behavior: "smooth" });
    }
  });
}

function getUnitLabel(product) {
  return state.locale === "en" ? product.unitEn || "unit" : product.unit;
}

function randomSpend() {
  if (isSettlementLocked()) {
    blockSettlementTrading();
    return;
  }
  const investable = getInvestmentProducts().filter((product) => getProductPrice(product) > 0);
  let transactions = 0;
  let total = 0;

  for (let i = 0; i < 10; i += 1) {
    const affordable = investable.filter((product) => getProductPrice(product) / state.leverage <= state.cash);
    if (!affordable.length) break;
    const product = affordable[Math.floor(Math.random() * affordable.length)];
    const price = getProductPrice(product);
    const targetMargin = state.cash * (0.035 + Math.random() * 0.08);
    const quantity = Math.max(1, Math.floor((targetMargin * state.leverage) / price));
    if (buyProduct(product.id, quantity, { silent: true })) {
      total += price * quantity;
      transactions += 1;
    }
  }

  if (!transactions) {
    playSound("error");
    return;
  }
  addLog(
    t("randomInvest"),
    `${transactions} ${state.locale === "en" ? "trades" : "笔交易"} · ${formatCurrency(total, total >= 1_000_000_000)}`,
  );
  playSound("chaos");
  renderAll();
  flashMoney();
}

function openResetDialog() {
  renderResetDialog();
  if (els.resetDialog && typeof els.resetDialog.showModal === "function") {
    els.resetDialog.showModal();
    return;
  }
  if (window.confirm(t("resetDialogText"))) {
    resetGame();
  }
}

function closeResetDialog() {
  if (els.resetDialog?.open) els.resetDialog.close();
}

function resetGame() {
  closeResetDialog();
  state.inventory = {};
  state.cash = STARTING_BALANCE;
  state.debt = 0;
  state.accruedInterest = 0;
  state.lastInterestAccruedAt = Date.now();
  state.liquidated = false;
  state.leverage = 1;
  state.log = [];
  state.search = "";
  state.selectedCategory = "全部";
  state.selectedSubcategory = ALL_SUBCATEGORY;
  state.sort = "price-asc";
  playSound("reset");
  renderAll();
}

function clearLog() {
  state.log = [];
  playSound("refund");
  renderAll();
}

function borrowMoney() {
  accrueInterest();
  if (state.liquidated) {
    addLog(t("bankruptcyTitle"), t("bankruptcyText"));
    renderAll();
    return;
  }
  const holdingsValue = getHoldingsValue();
  if (holdingsValue <= 0) {
    addLog(t("noCollateral"), t("noCollateral"));
    playSound("error");
    renderAll();
    return;
  }
  const defaultBorrow = Math.max(1_000_000, holdingsValue * 0.05);
  const requested = Number(els.loanAmount.value) || defaultBorrow;
  const amount = Math.max(0, requested);
  if (amount <= 0) {
    playSound("error");
    return;
  }
  state.cash += amount;
  state.debt += amount;
  addLog(t("borrow"), `${formatCurrency(amount, amount >= 1_000_000_000)} · LTV ${(getLtv() * 100).toFixed(1)}%`);
  checkLiquidation();
  if (!state.liquidated) {
    playSound("largeBuy");
  }
  renderAll();
}

function repayMoney() {
  accrueInterest();
  const requested = Number(els.loanAmount.value) || Math.min(state.cash, state.debt);
  const amount = Math.max(0, Math.min(requested, state.cash, state.debt));
  if (amount <= 0) {
    addLog(t("insufficientRepay"), formatCurrency(state.debt, state.debt >= 1_000_000_000));
    playSound("error");
    renderAll();
    return;
  }
  state.cash -= amount;
  state.debt -= amount;
  addLog(t("repay"), `${formatCurrency(amount, amount >= 1_000_000_000)} · LTV ${(getLtv() * 100).toFixed(1)}%`);
  playSound("refund");
  renderAll();
}

function renderBankControls() {
  els.leverageRange.value = String(state.leverage);
  els.leverageValue.textContent = `${state.leverage}x`;
  els.leveragePresets.querySelectorAll("button").forEach((button) => {
    button.classList.toggle("active", Number(button.dataset.leverage) === state.leverage);
    button.disabled = state.liquidated;
  });
  els.leverageRange.disabled = state.liquidated;
  els.loanAmount.disabled = state.liquidated;
  els.borrowButton.disabled = state.liquidated;
  els.repayButton.disabled = state.liquidated || state.debt <= 0;
  els.interestButton.disabled = state.liquidated || state.debt <= 0;
  els.bankNote.textContent = t("bankNote");
}

function getPriceSourceSummary() {
  const liveCount = getInvestmentProducts().filter((product) => state.prices?.[product.id]).length;
  const total = getInvestmentProducts().length;
  if (!liveCount) return t("stalePrice");
  return `${t("livePrice")} ${liveCount}/${total}`;
}

function getQuoteSymbol(product) {
  if (Object.prototype.hasOwnProperty.call(product, "quoteSymbol") && product.quoteSymbol === null) {
    return null;
  }
  if (product.quoteSymbol) return product.quoteSymbol;
  const ticker = product.ticker;
  if (!ticker || ticker === "SPACE") return null;
  if (product.subCategory === "加密货币" || product.assetClass === "加密货币") return `${ticker}-USD`;
  return ticker;
}

async function fetchYahooDailyClose(symbol) {
  const payload = await fetchYahooChartPayload(symbol);
  const result = payload?.chart?.result?.[0];
  const closes = result?.indicators?.quote?.[0]?.close || [];
  const timestamps = result?.timestamp || [];
  for (let index = closes.length - 1; index >= 0; index -= 1) {
    const close = Number(closes[index]);
    if (Number.isFinite(close) && close > 0) {
      return {
        price: close,
        date: timestamps[index] ? new Date(timestamps[index] * 1000).toISOString().slice(0, 10) : "",
        currency: result?.meta?.currency || "USD",
      };
    }
  }
  throw new Error(`No close price: ${symbol}`);
}

async function fetchYahooChartPayload(symbol) {
  const directUrl = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?range=10d&interval=1d`;
  try {
    const response = await fetch(directUrl);
    if (!response.ok) throw new Error(`Price request failed: ${symbol}`);
    return response.json();
  } catch (directError) {
    const proxyBase =
      window.location.protocol === "file:"
        ? "http://127.0.0.1:4173/api/chart"
        : "/api/chart";
    const response = await fetch(
      `${proxyBase}?symbol=${encodeURIComponent(symbol)}&range=10d&interval=1d`,
    );
  if (!response.ok) throw new Error(`Price request failed: ${symbol}`);
    return response.json();
  }
}

async function refreshFxRates() {
  const entries = await Promise.allSettled(
    Object.entries(FX_SYMBOLS).map(async ([currency, symbol]) => {
      const quote = await fetchYahooDailyClose(symbol);
      return [currency, quote.price];
    }),
  );
  let updated = false;
  entries.forEach((entry) => {
    if (entry.status === "fulfilled") {
      const [currency, rate] = entry.value;
      if (Number.isFinite(rate) && rate > 0) {
        state.fxRates[currency] = rate;
        updated = true;
      }
    }
  });
  if (Number.isFinite(state.fxRates.GBP) && state.fxRates.GBP > 0) {
    state.fxRates.GBp = state.fxRates.GBP / 100;
  }
  if (updated) state.lastFxRefresh = new Date().toISOString();
}

async function refreshFxRatesOnly() {
  if (!window.fetch) return;
  await refreshFxRates();
  renderExchangeRates();
  saveState();
}

async function settleInBatches(items, batchSize, mapper) {
  const settled = [];
  for (let index = 0; index < items.length; index += batchSize) {
    const batch = items.slice(index, index + batchSize);
    const results = await Promise.allSettled(batch.map(mapper));
    settled.push(...results);
  }
  return settled;
}

async function refreshPrices() {
  if (!window.fetch) return;
  if (els.priceRefreshButton) els.priceRefreshButton.disabled = true;
  if (els.priceRefreshText) els.priceRefreshText.textContent = t("syncing");
  try {
    await refreshFxRates();
    const assets = getInvestmentProducts().filter((product) => getQuoteSymbol(product));
    const results = await settleInBatches(
      assets,
      24,
      async (product) => {
        const quote = await fetchYahooDailyClose(getQuoteSymbol(product));
        const currency = product.currency || quote.currency || "USD";
        const fx = currency === "USD" ? 1 : state.fxRates[currency] || FALLBACK_FX[currency] || 1;
        return [
          product.id,
          {
            nativePrice: quote.price,
            usdPrice: quote.price * fx,
            currency,
            closeDate: quote.date,
            source: "Yahoo Finance",
            updatedAt: new Date().toISOString(),
          },
        ];
      },
    );
    results.forEach((entry) => {
      if (entry.status === "fulfilled") {
        const [id, quote] = entry.value;
        state.prices[id] = quote;
      }
    });
    state.lastPriceRefresh = new Date().toISOString();
    addLog(t("syncPrices"), getPriceSourceSummary());
  } catch {
    addLog(t("syncPrices"), t("stalePrice"));
  } finally {
    if (els.priceRefreshButton) els.priceRefreshButton.disabled = false;
    if (els.priceRefreshText) els.priceRefreshText.textContent = t("syncPrices");
    checkLiquidation();
    renderAll();
  }
}

function shouldRefreshPrices() {
  if (!state.lastPriceRefresh) return true;
  const previousClose = getPreviousMarketClose();
  const lastRefresh = new Date(state.lastPriceRefresh);
  if (Number.isNaN(lastRefresh.getTime())) return true;
  return previousClose && lastRefresh < previousClose;
}

function shouldRefreshFxRates() {
  if (!state.lastFxRefresh) return true;
  const previousClose = getPreviousMarketClose();
  const lastRefresh = new Date(state.lastFxRefresh);
  if (Number.isNaN(lastRefresh.getTime())) return true;
  return previousClose && lastRefresh < previousClose;
}

function getZonedParts(date, timeZone) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    weekday: "short",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return {
    year: Number(values.year),
    month: Number(values.month),
    day: Number(values.day),
    hour: Number(values.hour),
    minute: Number(values.minute),
    second: Number(values.second),
    weekday: values.weekday,
  };
}

function getCalendarDateOffset(base, offset) {
  const date = new Date(Date.UTC(base.year, base.month - 1, base.day + offset));
  return {
    year: date.getUTCFullYear(),
    month: date.getUTCMonth() + 1,
    day: date.getUTCDate(),
  };
}

function getCalendarWeekday(dateParts) {
  return new Date(Date.UTC(dateParts.year, dateParts.month - 1, dateParts.day)).getUTCDay();
}

function isWeekday(dateParts) {
  const weekday = getCalendarWeekday(dateParts);
  return weekday >= 1 && weekday <= 5;
}

function makeUtcFromZonedTime(dateParts, timeZone) {
  let utcTime = Date.UTC(
    dateParts.year,
    dateParts.month - 1,
    dateParts.day,
    dateParts.hour,
    dateParts.minute,
    dateParts.second || 0,
  );
  for (let index = 0; index < 4; index += 1) {
    const zoned = getZonedParts(new Date(utcTime), timeZone);
    const desired = Date.UTC(
      dateParts.year,
      dateParts.month - 1,
      dateParts.day,
      dateParts.hour,
      dateParts.minute,
      dateParts.second || 0,
    );
    const actual = Date.UTC(
      zoned.year,
      zoned.month - 1,
      zoned.day,
      zoned.hour,
      zoned.minute,
      zoned.second,
    );
    utcTime += desired - actual;
  }
  return new Date(utcTime);
}

function getMarketCloseForDate(dateParts) {
  return makeUtcFromZonedTime(
    {
      ...dateParts,
      hour: MARKET_CLOSE_HOUR_HKT,
      minute: MARKET_CLOSE_MINUTE_HKT,
      second: 0,
    },
    HONG_KONG_TZ,
  );
}

function getNextMarketClose(now = new Date()) {
  const hktToday = getZonedParts(now, HONG_KONG_TZ);
  for (let offset = 0; offset <= 2; offset += 1) {
    const dateParts = getCalendarDateOffset(hktToday, offset);
    const close = getMarketCloseForDate(dateParts);
    if (close > now) return close;
  }
  return getMarketCloseForDate(getCalendarDateOffset(hktToday, 1));
}

function getPreviousMarketClose(now = new Date()) {
  const hktToday = getZonedParts(now, HONG_KONG_TZ);
  for (let offset = 0; offset >= -2; offset -= 1) {
    const dateParts = getCalendarDateOffset(hktToday, offset);
    const close = getMarketCloseForDate(dateParts);
    if (close <= now) return close;
  }
  return null;
}

function getTradingSessionState(now = new Date()) {
  const nextClose = getNextMarketClose(now);
  const previousClose = getPreviousMarketClose(now);
  const upcomingStart = new Date(nextClose.getTime() - SETTLEMENT_WINDOW_MS);
  const upcomingEnd = new Date(nextClose.getTime() + SETTLEMENT_WINDOW_MS);
  const previousStart = previousClose ? new Date(previousClose.getTime() - SETTLEMENT_WINDOW_MS) : null;
  const previousEnd = previousClose ? new Date(previousClose.getTime() + SETTLEMENT_WINDOW_MS) : null;
  const inUpcomingWindow = now >= upcomingStart && now <= upcomingEnd;
  const inPreviousWindow = previousStart && previousEnd && now >= previousStart && now <= previousEnd;
  const anchorClose = inPreviousWindow ? previousClose : nextClose;
  const settlementStart = new Date(anchorClose.getTime() - SETTLEMENT_WINDOW_MS);
  const settlementEnd = new Date(anchorClose.getTime() + SETTLEMENT_WINDOW_MS);
  const closeBeforeAnchor = getPreviousMarketClose(new Date(anchorClose.getTime() - 1));
  const closeAfterAnchor = getNextMarketClose(new Date(anchorClose.getTime() + 1));
  const segmentBeforeStart = closeBeforeAnchor
    ? new Date(closeBeforeAnchor.getTime() + SETTLEMENT_WINDOW_MS)
    : new Date(settlementStart.getTime() - 1);
  const segmentAfterEnd = new Date(closeAfterAnchor.getTime() - SETTLEMENT_WINDOW_MS);
  const locked = Boolean(inUpcomingWindow || inPreviousWindow);
  const tradingStart = segmentBeforeStart;
  const tradingEnd = settlementStart;
  const tradingProgress =
    tradingEnd > tradingStart
      ? Math.min(1, Math.max(0, (now - tradingStart) / (tradingEnd - tradingStart)))
      : 0;
  const settlementProgress =
    settlementEnd > settlementStart
      ? Math.min(1, Math.max(0, (now - settlementStart) / (settlementEnd - settlementStart)))
      : 0;
  return {
    locked,
    nextClose,
    anchorClose,
    settlementStart,
    settlementEnd,
    segments: {
      before: { start: segmentBeforeStart, end: settlementStart },
      settlement: { start: settlementStart, end: settlementEnd },
      after: { start: settlementEnd, end: segmentAfterEnd },
    },
    countdownTarget: nextClose,
    markerPercent: locked ? 42 + settlementProgress * 16 : 4 + tradingProgress * 36,
  };
}

function isSettlementLocked() {
  return getTradingSessionState().locked;
}

function blockSettlementTrading() {
  addLog(t("settlementBlocked"), t("settlementTooltip"));
  playSound("error");
  renderAll();
}

function formatRefreshDuration(ms) {
  const secondsTotal = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(secondsTotal / 86400);
  const hours = Math.floor((secondsTotal % 86400) / 3600);
  const minutes = Math.floor((secondsTotal % 3600) / 60);
  const seconds = secondsTotal % 60;
  const clock = [hours, minutes, seconds].map((value) => String(value).padStart(2, "0")).join(":");
  if (!days) return clock;
  if (state.locale === "en") return `${days}d ${clock}`;
  if (state.locale === "ja") return `${days}日 ${clock}`;
  if (state.locale === "ko") return `${days}일 ${clock}`;
  return `${days}天 ${clock}`;
}

function formatMarketCloseTime(date) {
  const locale =
    {
      zh: "zh-CN",
      en: "en-US",
      ja: "ja-JP",
      ko: "ko-KR",
    }[state.locale] || "zh-CN";
  return new Intl.DateTimeFormat(locale, {
    timeZone: HONG_KONG_TZ,
    hourCycle: "h23",
    month: "2-digit",
    day: "2-digit",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function formatSessionRangeLabel(type, range) {
  const label =
    type === "settlement"
      ? t("sessionRangeSettle")
      : type === "after"
        ? t("sessionRangeAfter")
        : t("sessionRangeTrade");
  return `${label} · ${formatMarketCloseTime(range.start)} - ${formatMarketCloseTime(range.end)} HKT`;
}

function renderTradingSessionBar(now = new Date()) {
  if (!els.sessionBar) return;
  const session = getTradingSessionState(now);
  els.sessionBar.classList.toggle("is-locked", session.locked);
  els.sessionBar.style.setProperty("--session-progress", `${session.markerPercent.toFixed(2)}%`);
  els.sessionTitle.textContent = t("tradingSession");
  els.sessionStatus.textContent = session.locked ? t("settlementMode") : t("tradingOpen");
  els.sessionWarning.hidden = !session.locked;
  els.sessionHelp.hidden = !session.locked;
  els.sessionHelp.dataset.tooltip = t("settlementTooltip");
  els.sessionHelp.setAttribute("aria-label", t("settlementTooltip"));
  els.sessionCloseTime.textContent = `${t("nextCloseTime")} ${formatMarketCloseTime(session.nextClose)} HKT`;
  els.sessionCountdown.textContent = session.locked ? t("clearingNow") : formatRefreshDuration(session.countdownTarget - now);
  els.sessionWindow.textContent = t("settlementWindow");
  els.sessionBar.querySelectorAll("[data-session-segment]").forEach((segment) => {
    const type = segment.dataset.sessionSegment;
    const range = session.segments[type];
    if (!range) return;
    const label = formatSessionRangeLabel(type, range);
    segment.dataset.range = label;
    segment.setAttribute("aria-label", label);
  });
  if (els.chaosButton) els.chaosButton.disabled = state.liquidated || session.locked;
  if (lastSettlementLocked !== null && lastSettlementLocked !== session.locked) {
    renderProducts();
  }
  lastSettlementLocked = session.locked;
}

function renderMarketClock() {
  if (!els.marketClock) return;
  const now = new Date();
  const nextClose = getNextMarketClose(now);
  const session = getTradingSessionState(now);
  els.marketClockLabel.textContent = t("nextRefresh");
  els.marketClockCountdown.textContent = session.locked ? t("clearingNow") : formatRefreshDuration(nextClose - now);
  els.marketClockTime.textContent = `${t("marketCloseAnchor")} · ${formatMarketCloseTime(nextClose)} HKT`;
  renderExchangeCountdown(now, nextClose);
  renderTradingSessionBar(now);
}

function flashMoney() {
  document.querySelector(".finance-panel").classList.remove("spark");
  window.requestAnimationFrame(() => {
    document.querySelector(".finance-panel").classList.add("spark");
  });
}

function ensureAudioContext() {
  if (!audioContext) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    audioContext = new AudioCtor();
  }
  if (audioContext.state === "suspended") {
    audioContext.resume();
  }
  return audioContext;
}

function tone(ctx, frequency, start, duration, type = "sine", volume = 0.05) {
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.018);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(gain).connect(ctx.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.025);
}

function playSound(kind) {
  if (!state.sound) return;
  const ctx = ensureAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  if (kind === "buy") {
    tone(ctx, 660, now, 0.12, "triangle", 0.045);
    tone(ctx, 990, now + 0.08, 0.13, "triangle", 0.04);
  }
  if (kind === "largeBuy") {
    tone(ctx, 110, now, 0.2, "sawtooth", 0.035);
    tone(ctx, 740, now + 0.08, 0.16, "triangle", 0.045);
    tone(ctx, 1120, now + 0.18, 0.18, "sine", 0.035);
  }
  if (kind === "refund") {
    tone(ctx, 520, now, 0.09, "sine", 0.035);
    tone(ctx, 390, now + 0.08, 0.12, "sine", 0.03);
  }
  if (kind === "error") {
    tone(ctx, 180, now, 0.16, "square", 0.025);
  }
  if (kind === "chaos") {
    [220, 330, 494, 740, 988, 1318].forEach((freq, index) => {
      tone(ctx, freq, now + index * 0.045, 0.12, index % 2 ? "triangle" : "sine", 0.035);
    });
  }
  if (kind === "reset") {
    [880, 660, 440, 220].forEach((freq, index) => {
      tone(ctx, freq, now + index * 0.055, 0.11, "triangle", 0.032);
    });
  }
}

els.categoryTabs.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;
  state.selectedCategory = button.dataset.category;
  state.selectedSubcategory = ALL_SUBCATEGORY;
  playSound("refund");
  renderAll();
});

els.subcategoryTabs.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-subcategory]");
  if (!button) return;
  state.selectedSubcategory = button.dataset.subcategory;
  playSound("refund");
  renderAll();
});

els.productGrid.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const { action, id } = button.dataset;
  if (action === "buy") openTradeTicket(id, "buy");
  if (action === "max") buyMax(id);
  if (action === "sell") openTradeTicket(id, "sell");
  if (action === "sell-all") sellAllProduct(id);
  if (action === "trade-fraction") setTradeTicketFraction(button);
  if (action === "trade-confirm") submitTradeTicket(button.closest(".trade-ticket"));
  if (action === "trade-cancel") {
    activeTrade = null;
    renderProducts();
  }
});

els.productGrid.addEventListener("input", (event) => {
  const input = event.target.closest(".trade-quantity-input");
  if (!input) return;
  updateTradeTicketEstimate(input.closest(".trade-ticket"));
});

els.productGrid.addEventListener("change", (event) => {
  const input = event.target.closest(".trade-quantity-input");
  if (!input) return;
  normalizeTradeTicketInput(input.closest(".trade-ticket"));
});

els.inventoryList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action='focus']");
  if (!button) return;
  focusProductInMarket(button.dataset.id);
});

document.addEventListener("click", (event) => {
  const target = event.target?.closest ? event.target : event.target?.parentElement;
  const button = target?.closest?.("button[data-action='focus-activity']");
  if (!button) return;
  event.preventDefault();
  playSound("refund");
  focusProductInMarket(button.dataset.id);
}, true);

els.searchInput.addEventListener("input", (event) => {
  state.search = event.target.value;
  renderProducts();
  els.visibleCount.textContent = `${getVisibleProducts().length} ${t("items")}`;
});

els.sortSelect.addEventListener("change", (event) => {
  state.sort = event.target.value;
  renderProducts();
  saveState();
});

els.soundButton.addEventListener("click", () => {
  state.sound = !state.sound;
  renderSoundButton();
  saveState();
  if (state.sound) playSound("buy");
});

els.languageSelect.addEventListener("change", (event) => {
  state.locale = ["zh", "en", "ja", "ko"].includes(event.target.value) ? event.target.value : "zh";
  renderAll();
});

if (els.priceRefreshButton) {
  els.priceRefreshButton.addEventListener("click", () => {
    refreshPrices();
  });
}

els.leverageRange.addEventListener("input", (event) => {
  state.leverage = clampLeverage(event.target.value);
  renderBankControls();
  saveState();
});

els.leveragePresets.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-leverage]");
  if (!button) return;
  state.leverage = clampLeverage(button.dataset.leverage);
  renderAll();
});

els.borrowButton.addEventListener("click", borrowMoney);
els.repayButton.addEventListener("click", repayMoney);
els.interestButton.addEventListener("click", settleOneDayInterest);

els.resetButton.addEventListener("click", openResetDialog);
els.resetConfirmButton?.addEventListener("click", resetGame);
els.resetCancelButton?.addEventListener("click", closeResetDialog);
els.resetDialog?.addEventListener("click", (event) => {
  if (event.target === els.resetDialog) closeResetDialog();
});
els.chaosButton.addEventListener("click", randomSpend);
els.clearLogButton.addEventListener("click", clearLog);

loadState();
renderAll();
if (shouldRefreshPrices()) {
  refreshPrices();
} else if (shouldRefreshFxRates()) {
  refreshFxRatesOnly().catch(() => {});
}
window.setInterval(renderMarketClock, 1000);
window.setInterval(() => {
  if (shouldRefreshPrices()) {
    refreshPrices();
  } else if (shouldRefreshFxRates()) {
    refreshFxRatesOnly().catch(() => {});
  }
}, PRICE_REFRESH_CHECK_INTERVAL_MS);
