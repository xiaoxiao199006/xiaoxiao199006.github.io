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

  /* ---------- 内核短名：仅取数据中逐条拟定的 short 字段；未补前沿用原名 ---------- */
  function shortTitle(p) {
    return p.short ? p.short : p.name;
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

  /* ---------- 核心卖点（规则化本土化，后续可按条目细化） ---------- */
  function highlights(p) {
    var out = [];
    if (p.cat === 'cruise') {
      out.push('极地航线深度巡航，覆盖' + (p.zone || '南极海域') + '经典航段');
      out.push('冲锋舟巡游与海岸登陆探访，随队探险专家现场讲解');
      out.push('船上观景休息区与主题分享，适配多日远洋节奏');
      if (p.ship) out.push('搭乘 ' + p.ship + ' 等探险邮轮出行');
      if (p.season) out.push('集中在 ' + p.season + ' 航季，班期可选');
    } else if (p.cat === 'attraction') {
      out.push('精选当地地标 / 自然景观，可按时段嵌入主行程');
      out.push('提供景点背景与到访建议，便于安排游览节奏');
    } else if (p.cat === 'hotel') {
      out.push('按行程区位筛选，房型与位置按需匹配');
      out.push('可结合连住晚数与同行人数协调安排');
    } else if (p.cat === 'corp' || p.cat === 'univ') {
      out.push('围绕主题安排参访与交流对接，行程灵活可调');
      out.push('可配合团组主题、到访城市与时间窗口定制');
    } else if (p.cat === 'transfer' || p.cat === 'car') {
      out.push('点对点专车接送，时点随航班 / 行程调整');
      out.push('中文对接，行李与多人同行安排协调');
    } else {
      out.push('按需定制，可结合主行程一并协调');
    }
    return out.slice(0, 5);
  }

  /* ---------- 行前准备：提前预订 / 适合人群 / 携带物品 ---------- */
  function prepInfo(p) {
    var isPolar = p.continent === '南极' || p.cat === 'cruise';
    var bookLead = isPolar
      ? '建议提前 3–6 个月预订，旺季与春节、圣诞航次宜更早锁定。'
      : '建议提前 2–4 周确认，节假日与热门档期请更早咨询。';
    var packing = isPolar
      ? '防风保暖外套、防滑防水鞋、防晒墨镜与高倍防晒；晕船敏感者可备晕船药；证件、签证与旅行保险请提前办妥。'
      : '舒适步行鞋、防晒与雨具；随身带好证件、常用药品与充电设备。';
    var audience = (p.guide && p.guide.audience) ? p.guide.audience : '适合对本线路感兴趣的旅行者，具体节奏可按同行人员情况沟通。';
    return { bookLead: bookLead, packing: packing, audience: audience };
  }

  /* ---------- 分享链接（外网转发，直达项目页） ---------- */
  function shareLinks(p, url) {
    var full = '【' + p.name + '】经纬易行全球定制行程 ' + url;
    return {
      wa: 'https://wa.me/8615116456929?text=' + encodeURIComponent(full),
      copy: url,
      mailto: 'mailto:wil@jingweiyixing.com?subject=' + encodeURIComponent('咨询：' + p.name) + '&body=' + encodeURIComponent(full)
    };
  }

  /* ---------- 产品卡片 ---------- */
  function cardHTML(p, opts) {
    opts = opts || {};
    var fav = isFav(p.id);
    var badge = p.standalone ? '<span class="tag tag--plain">单独购票/咨询</span>' : '';
    var showStars = (REVIEWS_APPROVED && p.reviews && p.reviews.length) ? starsHTML(p.tags.stars) : '';
    var mediaInner = p.img
      ? '<img src="' + esc(p.img) + '" alt="' + esc(p.name) + '" loading="lazy">'
      : '<span class="media-icon">' + catIcon(p.cat) + '</span>';
    var place = (p.cat === 'cruise' && p.op)
      ? [p.op, p.ship].filter(Boolean).join(' · ')
      : [p.country, p.city].filter(Boolean).join(' · ');
    return '<article class="card prod" data-id="' + esc(p.id) + '">' +
      '<a class="media ph--' + p.cat + (p.img ? ' has-img' : '') + '" href="product.html?id=' + esc(p.id) + '">' +
        mediaInner +
        '<span class="media-city">' + esc(p.city) + '</span>' +
        '<span class="media-cat">' + esc((CAT[p.cat] || CAT.other).label) + '</span>' +
      '</a>' +
      '<div class="body">' +
        '<div class="row-top">' + showStars + badge + '</div>' +
        '<h3><a href="product.html?id=' + esc(p.id) + '">' + esc(p.name) + '</a></h3>' +
        '<div class="card-place">' + esc(place) + '</div>' +
        metaHTML(p) +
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
        if (prod) { lines.push('  · [' + (SLOT[prod.tags.slot] || prod.tags.slot) + '] ' + prod.name + ' — ' + prod.city); booked++; }
      });
    });
    if ((p.hotels || []).length) {
      lines.push('');
      lines.push('酒店：');
      p.hotels.forEach(function (h) {
        var prod = byId(h.id);
        if (prod) lines.push('  · ' + prod.name + ' — ' + (h.night ? '晚入住 ' + h.night : '晚入住日期待定'));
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
    matchTheme: matchTheme,
    byId: byId, esc: esc, getFavs: getFavs, isFav: isFav, toggleFav: toggleFav,
    getPlan: getPlan, savePlan: savePlan, defaultPlan: defaultPlan,
    conflictOnDay: conflictOnDay, planSummary: planSummary,
    cardHTML: cardHTML, renderCards: renderCards, priceHTML: priceHTML, fmtCny: fmtCny,
    galleryImages: galleryImages, highlights: highlights, prepInfo: prepInfo, shareLinks: shareLinks,
    shortTitle: shortTitle, leadDesc: leadDesc,
    starsHTML: starsHTML, metaHTML: metaHTML, catIcon: catIcon, updateFavBadge: updateFavBadge,
    PRICE_APPROVED: PRICE_APPROVED, REVIEWS_APPROVED: REVIEWS_APPROVED
  };
})();
