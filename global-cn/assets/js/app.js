/* ============================================================
   经纬易行 · 全球行程定制（中文出境站）
   共享逻辑 —— 静态 MVP（方案 A）
   - 收藏与行程保存在浏览器 localStorage
   - 无后端、不在线支付；询价经联系渠道收口
   ============================================================ */
(function () {
  'use strict';

  /* ---------- 静态元数据 ---------- */
  var CAT = {
    transfer: { label: '接送机', icon: 'M12 2a7 7 0 0 1 7 7c0 2.4-1.2 4.2-2.5 5.7-.8.9-1.5 1.6-1.5 2.8h-6c0-1.2-.7-1.9-1.5-2.8C6.2 13.2 5 11.4 5 9a7 7 0 0 1 7-7zM7.5 16h9l1.5 4H6l1.5-4z' },
    car:      { label: '包车', icon: 'M4 16l1.5-5A2 2 0 0 1 7.4 9h9.2a2 2 0 0 1 1.9 2l1.5 5v4h-2v-2H6v2H4v-4zM7.5 13h9M6.5 18a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4zm11 0a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4z' },
    hotel:    { label: '酒店', icon: 'M3 21V7l9-4 9 4v14h-6v-6H9v6H3zm3-10h2v2H6zm6 0h2v2h-2z' },
    attraction:{ label: '景点/项目', icon: 'M12 2s6 6 6 11a6 6 0 0 1-12 0c0-5 6-11 6-11zM9 13h6M10 17h4' },
    corp:     { label: '企业参访', icon: 'M3 21h18M5 21V5h8v16M13 9h6v12M8 9h2M8 13h2M8 17h2M16 13h.01M16 17h.01' },
    univ:     { label: '院校参访', icon: 'M2 9l10-5 10 5-10 5L2 9zm4 3.5V17c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5' },
    other:    { label: '加项服务', icon: 'M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1M7.7 18.3l-2.1 2.1M12 12m0 0 0 0' },
    cruise:   { label: '邮轮', icon: 'M3 17h18M5 17l2-7h10l2 7M8 10V7h8v3M12 7V4' }
  };

  var AGE = {
    all: '全年龄', family: '亲子', young: '青年',
    senior: '长者', couple: '情侣', business: '商务'
  };

  var SLOT = {
    morning: '上午', afternoon: '下午', evening: '傍晚',
    allday: '全天', flexible: '灵活', night: '夜间'
  };

  /* 主题 / 场景分流（原型层映射；不改动产品数据结构，后续可在 A 库补正式 theme 字段） */
  var THEMES = [
    { key: 'family',  label: '亲子家庭',   desc: '节奏宽松、适合带娃的城市与自然线路。', orange: false },
    { key: 'couple',  label: '蜜月好友',   desc: '情侣出行、好友结伴的慢节奏与浪漫安排。', orange: false },
    { key: 'city',    label: '城市人文',   desc: '古城、街区、博物馆与地标的人文漫步。', orange: false },
    { key: 'nature',  label: '自然野奢',   desc: '雨林、火山、峡湾、冰川与旷野风光。', orange: false },
    { key: 'polar',   label: '极地探险',   desc: '南极半岛、极地邮轮与冰原探险项目。', orange: true },
    { key: 'island',  label: '邮轮海岛',   desc: '海岛、海滨与邮轮航线体验。', orange: true },
    { key: 'food',    label: '美食文化',   desc: '当地料理、市集与饮食文化体验。', orange: true },
    { key: 'business',label: '会展商务顺访', desc: '参展参会间隙的景点、用车与商务接待。', orange: false },
    { key: 'univ',    label: '校队交流参访', desc: '院校校园拜访、交流与赛事城市顺访。', orange: false },
    { key: 'senior',  label: '长者慢游',     desc: '节奏舒缓、行程从容，适合中老年与银发家庭结伴出行。', orange: false }
  ];

  var THEME_KW = {
    city:    ['古城','市区','城市','博物馆','地标','教堂','寺庙','塔','广场','历史','文化','街区','老城','宫殿','城堡','纪念碑','街','观景'],
    nature:  ['雨林','火山','山','峡湾','冰川','沙漠','草原','森林','高原','瀑布','湖','自然','风光','公园','峡谷','丛林','丛林','雪山','原野','瀑布','观鸟'],
    island:  ['邮轮','海岛','海滩','坎昆','加勒比','岛','海滨','沙滩','海岸','游艇','海湾'],
    food:    ['美食','餐','料理','市集','小吃','葡萄酒','咖啡','饮食','美食节','餐厅','风味','品鉴']
  };

  function themeText(p){
    return [p.name, p.desc, p.city, p.country, p.cat].join(' ').toLowerCase();
  }
  function hasKw(p, list){
    var t = themeText(p);
    for (var i = 0; i < list.length; i++) if (t.indexOf(list[i].toLowerCase()) > -1) return true;
    return false;
  }
  function matchTheme(p, key){
    switch (key) {
      case 'family':   return (p.tags && p.tags.age) === 'family';
      case 'couple':   return (p.tags && p.tags.age) === 'couple';
      case 'senior':   return (p.tags && p.tags.age) === 'senior';
      case 'business':return (p.tags && p.tags.age) === 'business' || p.cat === 'corp';
      case 'univ':     return p.cat === 'univ';
      case 'polar':    return p.continent === '南极';
      case 'city':     return p.cat === 'attraction' && hasKw(p, THEME_KW.city);
      case 'nature':   return p.cat === 'attraction' && hasKw(p, THEME_KW.nature);
      case 'island':   return hasKw(p, THEME_KW.island);
      case 'food':     return hasKw(p, THEME_KW.food);
      default: return true;
    }
  }

  var CONTACT = {
    wechat: '微信 / 电话：+86 199 1883 8887',
    whatsapp: 'WhatsApp：+86 151 1645 6929',
    email: 'wil@jingweiyixing.com'
  };

  var FAV_KEY = 'jwcn_favs';
  var PLAN_KEY = 'jwcn_plan';

  /* 价格 / 评价展示审核开关：未完成来源、币种、适用条件、核实日期（评价为真实来源与使用依据）审核前，
     前端不展示固定价格与客户评价；products.js 内原始 price / reviews 数据保留不删，审核通过后再按条目恢复。 */
  var PRICE_APPROVED = false;
  var REVIEWS_APPROVED = false;

  /* ---------- 存储 ---------- */
  function readJSON(key, fallback) {
    try { var raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; }
    catch (e) { return fallback; }
  }
  function writeJSON(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }

  function getFavs() { return readJSON(FAV_KEY, []); }
  function isFav(id) { return getFavs().indexOf(id) > -1; }
  function toggleFav(id) {
    var f = getFavs();
    var i = f.indexOf(id);
    if (i > -1) f.splice(i, 1); else f.push(id);
    writeJSON(FAV_KEY, f);
    return isFav(id);
  }

  function defaultPlan() {
    return { title: '我的环球行程', start: '', end: '', days: [], hotels: [] };
  }
  function getPlan() {
    var p = readJSON(PLAN_KEY, null);
    if (!p || typeof p !== 'object') return defaultPlan();
    p.days = p.days || []; p.hotels = p.hotels || [];
    return p;
  }
  function savePlan(p) { writeJSON(PLAN_KEY, p); }

  function byId(id) {
    var list = window.PRODUCTS || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  /* ---------- 格式化 ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function fmtCny(n) {
    return '¥' + Number(n).toLocaleString('zh-CN');
  }

  function priceHTML(p) {
    if (!p.price) {
      return '<div class="price"><span class="price-main">需询价</span><span class="price-unit">按需定制报价</span></div>';
    }
    /* 南极邮轮：已核到舱位公开价，展示人民币最低起价（汇率按年内高点折算，最终以详询为准） */
    if (p.price.mode === 'start' && p.price.hasPrice) {
      return '<div class="price"><span class="price-main">' + fmtCny(p.price.cnyMin) + ' 起</span>' +
        '<span class="price-unit">舱位最低起价，舱型与价格见下方明细</span></div>';
    }
    /* 无有效公开价 / 已售罄：展示历史参考价，不吐底价与返点 */
    if (p.price.mode === 'reference') {
      return '<div class="price"><span class="price-main">历史参考价</span><span class="price-unit">需询价 · 最终以详询为准</span></div>';
    }
    if (p.price.nego) {
      return '<div class="price"><span class="price-main">价格面议</span><span class="price-unit">按需定制</span></div>';
    }
    /* 其余产品：来源 / 币种 / 适用条件未完成审核前，统一需询价 */
    if (!PRICE_APPROVED) {
      return '<div class="price"><span class="price-main">需询价</span><span class="price-unit">按需定制报价</span></div>';
    }
    var rng = (p.price.range || '').trim();
    var rngHTML = rng ? '<span class="price-range">' + (p.price.fixed === 0 ? esc(rng) : '常规区间：' + esc(rng)) + '</span>' : '';
    if (p.price.fixed === 0) {
      return '<div class="price"><span class="price-main">免费规划</span>' + rngHTML + '</div>';
    }
    return '<div class="price"><span class="price-main">¥' + Number(p.price.fixed).toLocaleString() + ' 起</span><span class="price-unit">/ ' + esc(p.price.unit) + '</span>' + rngHTML + '</div>';
  }

  function starsHTML(n) {
    var out = '<span class="stars" aria-label="' + n + ' 星（满分 5 星）">';
    for (var i = 1; i <= 5; i++) out += i <= n ? '★' : '☆';
    return out + '</span>';
  }

  function metaHTML(p) {
    var t = p.tags || {};
    var bits = [];
    bits.push('<span class="meta-bit">' + esc(AGE[t.age] || t.age || '') + '</span>');
    bits.push('<span class="meta-bit">' + esc(t.dur || '') + '</span>');
    if (t.slot && SLOT[t.slot] && SLOT[t.slot] !== t.dur) bits.push('<span class="meta-bit">' + esc(SLOT[t.slot]) + '</span>');
    return '<div class="meta">' + bits.join('') + '</div>';
  }

  function catIcon(cat) {
    var m = CAT[cat] || CAT.other;
    return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="' + m.icon + '"/></svg>';
  }

  /* ---------- 第二层：产品类别分组（前端映射，不改产品数据结构） ---------- */
  var CAT_GROUP = [
    { key: 'sight',     label: '景点 · 体验', cats: ['attraction'] },
    { key: 'transport', label: '交通 · 用车', cats: ['transfer', 'car'] },
    { key: 'stay',      label: '住宿',         cats: ['hotel'] },
    { key: 'business',  label: '商旅 · 参访', cats: ['corp', 'univ'] },
    { key: 'service',   label: '当地服务',    cats: ['other'] },
    { key: 'cruise',    label: '邮轮',        cats: ['cruise'] }
  ];
  function catGroupKey(p) {
    for (var i = 0; i < CAT_GROUP.length; i++) {
      if (CAT_GROUP[i].cats.indexOf(p.cat) > -1) return CAT_GROUP[i].key;
    }
    return 'service';
  }

  /* ---------- 第三层：条件筛选（家庭 / 全天 / 半日由字段判定；中文 / 私人按描述与包含项关键词匹配） ---------- */
  var COND_KW = {
    chinese: ['中文', '向导', '地陪', '导游', '翻译', '陪同'],
    private: ['私人', '专车', '专属', '定制', '包车']
  };
  var COND_LIST = [
    { key: 'family',  label: '家庭适用' },
    { key: 'allday',  label: '全天游' },
    { key: 'halfday', label: '半日游' },
    { key: 'chinese', label: '中文服务' },
    { key: 'private', label: '私人服务' }
  ];
  function condMatch(p, key) {
    var t = p.tags || {};
    if (key === 'family') return t.age === 'family';
    if (key === 'allday') return t.slot === 'allday';
    if (key === 'halfday') return ['morning', 'afternoon', 'evening'].indexOf(t.slot) > -1;
    if (key === 'chinese' || key === 'private') {
      var hay = [p.name, p.desc].concat(p.included || []).join(' ');
      return COND_KW[key].some(function (k) { return hay.indexOf(k) > -1; });
    }
    return false;
  }

  /* ---------- 图集：按大洲本地素材池派生多图（后续 AI 生图替换 p.gallery） ---------- */
  var IMG_POOL = {
    '南极': ['assets/images/commons/antarctica/an02.jpg','assets/images/commons/antarctica/an03.jpg','assets/images/commons/antarctica/an04.jpg','assets/images/commons/antarctica/an05.jpg','assets/images/commons/antarctica/an06.jpg','assets/images/commons/antarctica/an07.jpg','assets/images/commons/antarctica/an08.jpg'],
    '亚洲': ['assets/images/commons/asia/asia01.jpg','assets/images/commons/asia/asia02.jpg','assets/images/commons/asia/asia03.jpg','assets/images/commons/asia/asia04.jpg','assets/images/commons/asia/asia05.jpg','assets/images/commons/asia/asia06.jpg','assets/images/jp/jp06.jpg'],
    '欧洲': ['assets/images/commons/europe/eu01.jpg','assets/images/commons/europe/eu02.jpg','assets/images/commons/europe/eu03.jpg','assets/images/commons/europe/eu04.jpg','assets/images/commons/europe/eu05.jpg','assets/images/commons/europe/eu06.jpg','assets/images/commons/europe/eu07.jpg'],
    '北美': ['assets/images/na/us02.jpg','assets/images/na/us03.jpg','assets/images/na/us06.jpg','assets/images/na/us07.jpg','assets/images/na/us08.jpg','assets/images/na/us09.jpg','assets/images/na/us10.jpg'],
    '南美': ['assets/images/sa/ar03.jpg','assets/images/sa/br01.jpg','assets/images/sa/cl01.jpg','assets/images/sa/co01.jpg','assets/images/manaus/br03.jpg','assets/images/pe/pe01.jpg','assets/images/sa/br16.jpg'],
    '非洲': ['assets/images/commons/africa/af01.jpg','assets/images/commons/africa/af02.jpg','assets/images/commons/africa/af03.jpg','assets/images/commons/africa/af04.jpg','assets/images/commons/africa/af05.jpg','assets/images/commons/africa/af06.jpg','assets/images/commons/africa/af07.jpg'],
    '大洋洲': ['assets/images/commons/oceania/oc01.jpg','assets/images/commons/oceania/oc02.jpg','assets/images/commons/oceania/oc03.jpg','assets/images/commons/oceania/oc04.jpg','assets/images/commons/oceania/oc05.jpg','assets/images/commons/oceania/oc06.jpg','assets/images/au/au02.jpg']
  };

  function idHash(id) {
    var h = 0;
    id = String(id || 'x');
    for (var i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
    return h;
  }

  function galleryImages(p) {
    var imgs = [];
    if (p.gallery && p.gallery.length) imgs = imgs.concat(p.gallery);
    if (p.img && imgs.indexOf(p.img) < 0) imgs.unshift(p.img);
    var pool = IMG_POOL[p.continent] || [];
    var h = idHash(p.id || p.name);
    for (var i = 0; imgs.length < 3 && i < pool.length; i++) {
      var c = pool[(h + i) % pool.length];
      if (imgs.indexOf(c) < 0) imgs.push(c);
    }
    return imgs.slice(0, 6);
  }

  /* ---------- 内核短名：映射表优先，数据 short 次之，未命中沿用原名 ---------- */
  var SHORT_NAME = {
    'ANT-004': '南极奇观：从乌斯怀亚出发的往返',
    'ANT-005': '智利峡湾、南极、南乔治亚岛与福克兰群岛',
    'ANT-007': '南极洲、南乔治亚与福克兰群岛',
    'ANT-008': '终极南乔治亚、福克兰群岛及南极半岛',
    'ANT-009': '追寻沙克尔顿的足迹',
    'ANT-010': '南极 · 大本营',
    'ANT-011': '福克兰群岛 · 南乔治亚岛 · 南极半岛',
    'ANT-013': '威德尔海 · 寻觅帝企鹅之旅，含直升机',
    'ANT-014': '巴塔哥尼亚探险与南极洲威德尔海',
    'ANT-016': '德雷克飞行与航行',
    'ANT-017': '威德尔海与南极洲',
    'ANT-018': '韦德尔海 · 大本营',
    'ANT-021': '南极探险者',
    'ANT-026': '威廉姆斯港往返',
    'ANT-027': '南极半岛奥德赛',
    'ANT-029': '福克兰群岛 · 南乔治亚岛',
    'ANT-030': '威廉姆斯港往返',
    'ANT-031': '探险南极：威德尔海深度之旅圣诞航行',
    'ANT-032': '罗斯海奥德赛',
    'ANT-033': '南极直飞：飞越德雷克海峡',
    'ANT-037': '南极探险家：探索第七大陆',
    'ANT-038': '南极探险家：探索第七大陆',
    'ANT-040': '南极圣诞',
    'ANT-043': '从海角到海角的南极探险圣诞巡航',
    'ANT-044': '威廉姆斯港往返',
    'ANT-045': '福克兰群岛、南乔治亚岛与南极圈延展',
    'ANT-047': '跨越南极圈的新年',
    'ANT-048': '南极 · 探索与学习',
    'ANT-049': '福克兰群岛 · 南乔治亚 · 南极洲',
    'ANT-051': '穿越南极圈',
    'ANT-052': '南极深度',
    'ANT-053': '南极跨年',
    'ANT-056': '南极洲 · 探险与学习 · 长距离远足',
    'ANT-060': '经典南极',
    'ANT-063': '南极、福克兰群岛与南乔治亚往返',
    'ANT-064': '南极野生动物',
    'ANT-066': '史诗南极：穿越第七大陆',
    'ANT-072': '南极半岛：探险家的远征',
    'ANT-075': '别林斯高晋海 · 彼得一世岛',
    'ANT-077': '巴塔哥尼亚 · 福克兰群岛',
    'ANT-079': '南极：白色大陆',
    'ANT-081': '南极洲、阿根廷和巴西精华',
    'ANT-085': '南极探险：野生动物世界深度版',
    'ANT-086': '斯科特与沙克尔顿的南极 · 罗斯海',
    'ANT-091': '巴塔哥尼亚与南极奇观',
    'ANT-097': '南极、阿根廷与巴西精华',
    'ANT-098': '遥远的威德尔海探索者 · 含直升机',
    'ANT-100': '极南之地的企鹅：福克兰群岛、南乔治亚与南极洲',
    'ANT-102': '远征南极洲：南极圈深度',
    'ANT-103': '福克兰群岛 · 南乔治亚岛',
    'ANT-106': '南极洲与巴塔哥尼亚',
    'ANT-109': '南极女性探险：飞越德雷克海峡',
    'ANT-110': '南方大环线',
    'ANT-111': '南极半岛：探险家的探索',
    'ANT-112': '从斯科舍弧到富有传奇色彩的西班牙海岸',
    'ANT-113': '斯科舍弧、加那利群岛与西班牙',
    'ANT-114': '终极南极洲、福克兰群岛与南乔治亚',
    'ANT-115': '野性南极 · 威德尔海',
    'ANT-116': '南极 · 威德尔海探索者',
    'ANT-117': '史诗南极、福克兰群岛及南乔治亚岛',
    'ANT-118': '南极特快',
    'ANT-122': '南极 · 极圈',
    'ANT-123': '南极三岛季末远征',
    'ANT-124': '南极洲与南乔治亚空中',
    'ANT-125': '南极 · 观鲸探索与学习',
    'ANT-126': '南乔治亚、福克兰群岛与南极奥德赛',
    'ANT-129': '南极野生动物',
    'ANT-130': '南极 · 象岛 · 威德尔海 · 极圈',
    'ANT-132': '南极与福克兰群岛',
    'ANT-133': '巴塔哥尼亚精华',
    'ANT-134': '福克兰群岛、南美洲、加那利群岛与西班牙',
    'ANT-135': '福克兰群岛至法国',
    'ANT-136': '福克兰群岛荒野与南美',
    'ANT-137': '巴塔哥尼亚与狂野大西洋：福克兰群岛',
    'ANT-138': '南极洲 · 观鲸',
    'ANT-140': '大西洋奥德赛，含南极半岛至佛得角',
    'ANT-141': '大西洋奥德赛不含南极半岛',
    'ANT-142': '大西洋奥德赛不含南极半岛至佛得角',
    'ANT-143': '宏大探险之旅：极地到极地',
    'ANT-144': '宏大探险之旅：从北极到南极',
    'ANT-145': '加勒比海、南美洲与斯科舍弧',
    'ANT-146': '福克兰群岛马尔维纳斯与南乔治亚岛',
    'ANT-147': '南美探险之旅：斯科舍弧',
    'ANT-149': '福克兰群岛与南乔治亚岛：野生动物冒险',
    'ANT-150': '南大洋精华',
    'ANT-152': '南乔治亚岛与南极半岛：企鹅探索',
    'ANT-156': '南极 · 探索与学习',
    'ANT-157': '福克兰群岛 · 南乔治亚岛与南极半岛',
    'ANT-160': '南极洲 · 帝企鹅与雪丘岛 · 直升机',
    'ANT-166': '南极特快',
    'ANT-170': '南极半岛探险邮轮之旅含南设得兰群岛',
    'ANT-171': '福克兰群岛 · 南乔治亚岛与南极洲',
    'ANT-173': '南极大本营 · 终极活动探险',
    'ANT-176': '跨越南极圈 · 夏尔科航迹',
    'ANT-177': '南极精神',
    'ANT-181': '南极洲探索之旅：威德尔海强化版，圣诞航次',
    'ANT-182': '史诗般的南极三岛远征',
    'ANT-185': '越过南极圈 · 圣诞与新年航程',
    'ANT-191': '海角至海角环球邮轮之旅',
    'ANT-192': '南美洲、南极洲、南大西洋与非洲',
    'ANT-193': '海角至海角环球航行：迈阿密至里斯本',
    'ANT-194': '巴拿马运河、智利峡湾、南极与福克兰群岛',
    'ANT-197': '巴塔哥尼亚与南极洲奇观',
    'ANT-200': '从乌斯怀亚往返的南极',
    'ANT-202': '南极探险：南极圈深度探索',
    'ANT-203': '南极洲半环航探索之旅：极少人完成的航线',
    'ANT-204': '利马卡亚俄至布宜诺斯艾利斯',
    'ANT-209': '穿越两大洲之间的未探索东南极洲',
    'ANT-210': '南极 · 威德尔海探索者',
    'ANT-211': '探秘南极鲸鱼季',
    'ANT-212': '野性南极：威德尔海',
    'ANT-213': '威德尔海大本营 · 活动探险',
    'ANT-214': '福克兰群岛 · 南乔治亚',
    'ANT-215': '威廉姆斯港往返',
    'ANT-216': '南极 · 象岛、威德尔海、南极圈',
    'ANT-220': '威廉姆斯港至达喀尔',
    'ANT-221': '威廉姆斯港至特马（阿克拉）',
    'ANT-222': '南极洲 · 观鲸',
    'ANT-223': '南极洲与南极圈 · 深入南方探索',
    'ANT-224': '南极洲 · 穿越南极圈 · 观鲸',
    'ANT-225': '南极洲、南乔治亚、中大西洋群岛与西班牙',
    'ANT-226': '南方壮丽航道',
    'ANT-227': '大西洋奥德赛，含南极半岛至圣赫勒拿岛',
    'ANT-229': '史诗大西洋',
    'ANT-230': '史诗大西洋：从南乔治亚到不列颠群岛',
    'ANT-231': '南乔治亚岛、中大西洋群岛及马德拉',
    'ANT-232': '大西洋中部群岛、格陵兰与拉布拉多海岸',
    'ANT-233': '荒野岛屿探索：从南乔治亚岛到爱尔兰',
    'ANT-234': '斯科舍弧探险与加那利群岛跨越',
    'ANT-236': '南极洲与福克兰群岛',
    'ANT-238': '福克兰群岛',
    'ANT-239': '宏大探险：从极地到极地',
    'ANT-240': '南美洲与斯科舍弧',
    'ANT-241': '帕皮提至威廉姆斯港',
    'ANT-243': '威廉姆斯港至乔治王岛',
    'ANT-244': '斯科舍弧：南极洲、福克兰群岛与南乔治亚岛',
    'ANT-247': '南极、福克兰群岛、阿根廷与巴西',
    'ANT-248': '南极、福克兰与南乔治亚',
    'ANT-250': '瓦尔帕莱索至威廉斯港',
    'ANT-251': '南方远征：南极洲与马丘比丘',
    'ANT-252': '南极洲、南乔治亚、阿根廷与巴西',
    'ANT-253': '南极洲探索之旅：近距离体验精华',
    'ANT-254': '秘鲁与南极洲的绚丽奇观',
    'ANT-255': '南极罗斯海、库克山与基督城',
    'ANT-258': '南极半岛奥德赛',
    'ANT-260': '南极远征：深度穿越南极圈',
    'ANT-261': '南极洲与伊瓜苏瀑布之悦',
    'ANT-262': '南极远征：南乔治亚与南极半岛',
    'ANT-265': '巴塔哥尼亚冒险，含南极洲、南乔治亚',
    'ANT-266': '南极远征：智利峡湾世界',
    'ANT-267': '南极与南美：冰原到热带',
    'ANT-268': '秘鲁的绚丽奇观及南极圈之外',
    'ANT-269': '南极半环航：南大洋传奇航线',
    'ANT-270': '威廉姆斯港往返',
    'ANT-272': '乔治王岛至威廉姆斯港',
    'ANT-273': '马丘比丘、亚马逊与南极奇观',
    'ANT-274': '远征南极：威德尔海',
    'ANT-276': '从大西洋到南极冰境',
    'ANT-277': '南极远征：精华深度游',
    'ANT-278': '南极探险：威德尔海深度探险圣诞航程',
    'ANT-279': '南极远征：精华深度游 · 圣诞航次'
    };
  function shortTitle(p) {
    return SHORT_NAME[p.id] || p.short || p.name;
  }

  /* ---------- 内核导语：剥掉开头与标题重复的“原名，天数 · 班期。”前缀 ---------- */
  function leadDesc(p) {
    var d = String(p.desc == null ? '' : p.desc);
    var nm = String(p.name == null ? '' : p.name);
    if (nm && d.indexOf(nm) === 0) {
      var dot = d.indexOf('。');
      if (dot > -1) d = d.slice(dot + 1).trim();
    }
    return d;
  }

  /* ---------- 核心卖点：结合条目字段与真实包含项，按品类生成 3–5 条 ---------- */
  function highlights(p) {
    var out = [];
    var inc = p.included || [];
    if (p.cat === 'cruise') {
      out.push('航线覆盖' + (p.zone || '南极海域') + '，' + (p.durDays || '') + '天极地巡航节奏');
      if (p.ship) out.push('搭乘 ' + p.ship + ' 探险邮轮出行');
      out.push('冲锋舟巡游与海岸登陆探访，随队探险专家现场讲解');
      inc.slice(0, 2).forEach(function (x) { out.push(x); });
      if (p.season) out.push('集中在 ' + p.season + ' 航季，班期可选');
    } else if (p.cat === 'attraction') {
      inc.slice(0, 3).forEach(function (x) { out.push(x); });
      out.push('按点位与到访时间安排，便于嵌入主行程');
    } else if (p.cat === 'hotel') {
      out.push('按行程区位精选酒店，房型与位置按需匹配');
      inc.slice(0, 2).forEach(function (x) { out.push(x); });
      out.push('可结合连住晚数与同行人数协调安排');
    } else if (p.cat === 'corp' || p.cat === 'univ') {
      out.push('围绕主题安排参访与交流对接，行程灵活可调');
      out.push('可配合团组主题、到访城市与时间窗口定制');
    } else if (p.cat === 'transfer' || p.cat === 'car') {
      out.push('点对点专车接送，时点随航班 / 行程调整');
      inc.slice(0, 2).forEach(function (x) { out.push(x); });
      out.push('中文对接，行李与多人同行安排协调');
    } else {
      out.push('按需定制，可结合主行程一并协调');
    }
    return out.filter(Boolean).filter(function (v, i, a) { return a.indexOf(v) === i; }).slice(0, 5);
  }

  /* ---------- 行前准备：提前预订 / 适合人群 / 携带物品（按品类与极地区分） ---------- */
  function prepInfo(p) {
    var isPolar = p.continent === '南极' || p.cat === 'cruise';
    var bookLead, packing;
    if (p.cat === 'cruise') {
      bookLead = '建议提前 3–6 个月预订，旺季与春节、圣诞航次宜更早锁定。';
      packing = '防风保暖外套、防滑防水鞋、防晒墨镜与高倍防晒；晕船敏感者可备晕船药；证件、签证与旅行保险请提前办妥。';
    } else if (p.cat === 'hotel') {
      bookLead = '建议提前 2–4 周确认房态，节假日与展会档期请更早咨询。';
      packing = '入住前确认房型、早餐与退房时间；身份证件与常用物品随身备好。';
    } else if (p.cat === 'transfer' || p.cat === 'car') {
      bookLead = '建议提前 2–7 天预订，注明航班号、人数与行李件数。';
      packing = '备好身份证件与出行凭证；大件行李提前告知，便于安排车型。';
    } else if (p.cat === 'corp' || p.cat === 'univ') {
      bookLead = '建议提前 2–4 周对接，工作日参访与邀请函事项预留办理时间。';
      packing = '参访证件、名片与团队名单请提前备齐；着装按对接方要求安排。';
    } else if (isPolar) {
      bookLead = '建议提前 2–4 周确认，旺季档期请更早咨询。';
      packing = '防风保暖外套、防滑防水鞋、防晒与墨镜；证件、保险请提前办妥。';
    } else {
      bookLead = '建议提前 2–4 周确认，节假日与热门档期请更早咨询。';
      packing = '舒适步行鞋、防晒与雨具；随身带好证件、常用药品与充电设备。';
    }
    var audience = (p.guide && p.guide.audience) ? p.guide.audience : '适合对本线路感兴趣的旅行者，具体节奏可按同行人员情况沟通。';
    return { bookLead: bookLead, packing: packing, audience: audience };
  }

  /* ---------- 项目流程：优先自带 itinerary；其余品类按场景补分段框架 ---------- */
  function itinerary(p) {
    if (p.itinerary && p.itinerary.length) return p.itinerary;
    if (p.cat === 'cruise') {
      var z = p.zone || '南极半岛';
      var steps = [
        { phase: '登船门户', text: '飞抵登船港所在城市，办理行李与登船手续，船上完成安全与行程宣讲。' },
        { phase: '跨海巡航', text: '穿越海峡与开阔海域，逐步适应船上节奏，参加探险讲座与主题分享。' },
        { phase: '登陆探访', text: '抵达' + z + '与周边岛屿海域，冲锋舟巡游、海岸登陆，观察冰山、冰川与野生动物。' },
        { phase: '返程回顾', text: '巡航返程，整理影像与行程记录，抵达门户港后衔接后续交通。' }
      ];
      if (/飞越|飞行|快线/.test(z) || /飞行/.test(p.name || '')) {
        steps[1] = { phase: '飞渡海峡', text: '搭乘包机飞越德雷克海峡，直抵极地站点，减少海上颠簸航程。' };
      }
      return steps;
    }
    if (p.cat === 'transfer') return [
      { phase: '接机对接', text: '抵达大厅举牌接机，核对人数、行李件数与车型安排。' },
      { phase: '点对点送达', text: '私人车辆等候发车，按航班 / 行程时点送达酒店或下一站点。' }
    ];
    if (p.cat === 'car') return [
      { phase: '集合上车', text: '按约定时间地点与用车点位集合，核对行程路线。' },
      { phase: '行程用车', text: '全天按线路用车衔接各点位，司机等候随行程调整。' },
      { phase: '送返结束', text: '行程结束后送返指定地点，确认行李物品无遗漏。' }
    ];
    if (p.cat === 'hotel') return [
      { phase: '到店入住', text: '按晚办理入住，确认房型、早餐与后续连住安排。' },
      { phase: '在店休整', text: '住宿作为行程基地，白天外出活动后返回酒店休息。' },
      { phase: '退房寄存', text: '退房日按时间交回房卡，行李可寄存后衔接下一程。' }
    ];
    if (p.cat === 'other') return [
      { phase: '咨询确认', text: '沟通需求与时间窗口，确认项目内容与对接方式。' },
      { phase: '安排对接', text: '按确认结果落实项目安排，随主行程一并协调。' }
    ];
    return [];
  }

  /* ---------- 标准出行提示（本土化，不含供应商名与成本信息） ---------- */
  function standardNotes(p) {
    var n = [];
    if (p.cat === 'cruise') {
      n.push('单人房附加费、儿童登船年龄限制及舱位余位，以预订前确认结果为准。');
      n.push('报价未含国际往返机票、港务税、船上小费与旅行保险。');
      n.push('极地天气与海况可能影响登陆安排，行程顺序以船上探险队长现场安排为准。');
    } else if (p.cat === 'transfer' || p.cat === 'car') {
      n.push('请在咨询时提供航班号、人数、行李件数与上下车地点。');
      n.push('高速通行费、儿童安全座椅与超重行李附加按实际另计。');
    } else if (p.cat === 'hotel') {
      n.push('旺季房价浮动较大，房型与早餐最终以酒店确认函为准。');
      n.push('客房内消费、加床费与城市住宿税不含在本项内。');
    } else {
      n.push('请按预约时段确认票务与入场安排；步行较多时建议穿舒适鞋。');
    }
    return n;
  }

  /* ---------- 分享链接（外网转发，直达项目页） ---------- */
  function shareLinks(p, url) {
    var full = '【' + p.name + '】经纬易行全球定制行程 ' + url;
    return {
      wa: 'https://wa.me/8615116456929?text=' + encodeURIComponent(full),
      copy: url,
      mailto: 'mailto:wil@jingweiyixing.com?subject=' + encodeURIComponent('咨询：' + p.name) + '&body=' + encodeURIComponent(full),
      qr: 'https://api.qrserver.com/v1/create-qr-code/?size=180x180&margin=8&data=' + encodeURIComponent(url)
    };
  }

  /* ---------- 产品卡片 ---------- */
  function cardHTML(p, opts) {
    opts = opts || {};
    var fav = isFav(p.id);
    var badge = p.standalone ? '<span class="tag tag--plain">单独购票/咨询</span>' : '';
    var showStars = (REVIEWS_APPROVED && p.reviews && p.reviews.length) ? starsHTML(p.tags.stars) : '';
    var cover = p.img || (galleryImages(p)[0] || null);
    var mediaInner = cover
      ? '<img src="' + esc(cover) + '" alt="' + esc(p.name) + '" loading="lazy">'
      : '<span class="media-icon">' + catIcon(p.cat) + '</span>';
    var place = (p.cat === 'cruise' && p.op)
      ? [p.op, p.ship].filter(Boolean).join(' · ')
      : [p.country, p.city].filter(Boolean).join(' · ');
    var hl = highlights(p);
    var sell = hl[0] ? (hl[0].length > 40 ? hl[0].slice(0, 40) + '…' : hl[0]) : '';
    var sellHTML = sell ? '<p class="card-sell">' + esc(sell) + '</p>' : '';
    return '<article class="card prod" data-id="' + esc(p.id) + '">' +
      '<a class="media ph--' + p.cat + (cover ? ' has-img' : '') + '" href="product.html?id=' + esc(p.id) + '">' +
        mediaInner +
        '<span class="media-city">' + esc(p.city) + '</span>' +
        '<span class="media-cat">' + esc((CAT[p.cat] || CAT.other).label) + '</span>' +
      '</a>' +
      '<div class="body">' +
        '<div class="row-top">' + showStars + badge + '<span class="card-id">' + esc(p.id) + '</span></div>' +
        '<h3><a href="product.html?id=' + esc(p.id) + '">' + esc(p.name) + '</a></h3>' +
        '<div class="card-place">' + esc(place) + '</div>' +
        metaHTML(p) +
        sellHTML +
        '<p class="desc">' + esc(p.desc.length > 92 ? p.desc.slice(0, 92) + '…' : p.desc) + '</p>' +
        priceHTML(p) +
        '<div class="card-actions">' +
          '<button class="btn-fav' + (fav ? ' on' : '') + '" data-fav="' + esc(p.id) + '" aria-label="收藏产品">' +
            (fav ? '♥ 已收藏' : '♡ 收藏') + '</button>' +
          (p.standalone
            ? '<a class="btn-line-sm" href="inquiry.html?id=' + esc(p.id) + '">单独咨询</a>'
            : p.cat === 'hotel'
              ? '<a class="btn-line-sm" href="planner.html?add=' + esc(p.id) + '">加入酒店</a>'
              : '<a class="btn-line-sm" href="planner.html?add=' + esc(p.id) + '">加入行程</a>') +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function renderCards(container, list, emptyText) {
    if (!container) return;
    if (!list.length) {
      container.innerHTML = '<p class="empty">' + esc(emptyText || '暂无符合筛选条件的产品。') + '</p>';
      return;
    }
    container.innerHTML = list.map(cardHTML).join('');
  }

  /* ---------- 行程冲突规则 ---------- */
  function conflictOnDay(day, p) {
    if (!day || !p) return null;
    if (p.cat === 'hotel') return '酒店按晚安排，不占用白天时段';
    if (p.standalone) return '门票类产品不占用行程时段，请单独咨询';
    var slot = (p.tags && p.tags.slot) || 'flexible';
    for (var i = 0; i < day.items.length; i++) {
      var ex = byId(day.items[i].id);
      if (!ex) continue;
      var exSlot = (ex.tags && ex.tags.slot) || 'flexible';
      if (exSlot === 'allday') return '当天已有一项全天安排：' + ex.name;
      if (slot === 'allday') return '本产品占用整个白天';
      if (exSlot === slot && slot !== 'flexible') return '当天已有一项' + SLOT[slot] + '的安排';
    }
    return null;
  }

  function planSummary(p) {
    var lines = [];
    lines.push('行程：' + (p.title || '我的环球行程'));
    if (p.start) lines.push('日期：' + p.start + (p.end ? ' → ' + p.end : ''));
    var booked = 0;
    (p.days || []).forEach(function (d, di) {
      if (!d.items.length) return;
      lines.push('');
      lines.push(d.date ? d.date : '第 ' + (di + 1) + ' 天');
      d.items.forEach(function (it) {
        var prod = byId(it.id);
        if (prod) { lines.push('  · [' + (SLOT[prod.tags.slot] || prod.tags.slot) + '] [' + prod.id + '] ' + prod.name + ' — ' + prod.city); booked++; }
      });
    });
    if ((p.hotels || []).length) {
      lines.push('');
      lines.push('酒店：');
      p.hotels.forEach(function (h) {
        var prod = byId(h.id);
        if (prod) lines.push('  · [' + prod.id + '] ' + prod.name + ' — ' + (h.night ? '晚入住 ' + h.night : '晚入住日期待定'));
      });
    }
    if (!booked && !(p.hotels || []).length) lines.push('（暂未添加产品。）');
    lines.push('');
    lines.push('联系：' + CONTACT.wechat + ' | ' + CONTACT.whatsapp + ' | ' + CONTACT.email);
    return lines.join('\n');
  }

  /* ---------- 全局页面绑定 ---------- */
  function initNav() {
    var toggle = document.getElementById('nav-toggle');
    var nav = document.getElementById('nav');
    if (toggle && nav) {
      toggle.addEventListener('click', function () {
        nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', nav.classList.contains('open') ? 'true' : 'false');
      });
    }
    var page = document.body.getAttribute('data-page');
    if (page && nav) {
      var links = nav.querySelectorAll('a[data-nav]');
      links.forEach(function (a) { if (a.getAttribute('data-nav') === page) a.classList.add('on'); });
    }
    updateFavBadge();
  }

  function updateFavBadge() {
    var badge = document.getElementById('fav-count');
    if (badge) badge.textContent = getFavs().length;
  }

  function bindDelegated(container) {
    if (!container) return;
    container.addEventListener('click', function (e) {
      var favBtn = e.target.closest('[data-fav]');
      if (favBtn) {
        e.preventDefault();
        var id = favBtn.getAttribute('data-fav');
        var on = toggleFav(id);
        favBtn.classList.toggle('on', on);
        favBtn.innerHTML = on ? '♥ 已收藏' : '♡ 收藏';
        updateFavBadge();
        return;
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initNav();
    bindDelegated(document);
  });

  /* ---------- 对外暴露 ---------- */
  window.JW = {
    CAT: CAT, AGE: AGE, SLOT: SLOT, CONTACT: CONTACT, THEMES: THEMES,
    CAT_GROUP: CAT_GROUP, catGroupKey: catGroupKey, COND_LIST: COND_LIST, condMatch: condMatch,
    matchTheme: matchTheme,
    byId: byId, esc: esc, getFavs: getFavs, isFav: isFav, toggleFav: toggleFav,
    getPlan: getPlan, savePlan: savePlan, defaultPlan: defaultPlan,
    conflictOnDay: conflictOnDay, planSummary: planSummary,
    cardHTML: cardHTML, renderCards: renderCards, priceHTML: priceHTML, fmtCny: fmtCny,
    galleryImages: galleryImages, highlights: highlights, prepInfo: prepInfo, shareLinks: shareLinks,
    shortTitle: shortTitle, leadDesc: leadDesc, itinerary: itinerary, standardNotes: standardNotes,
    starsHTML: starsHTML, metaHTML: metaHTML, catIcon: catIcon, updateFavBadge: updateFavBadge,
    PRICE_APPROVED: PRICE_APPROVED, REVIEWS_APPROVED: REVIEWS_APPROVED
  };
})();
