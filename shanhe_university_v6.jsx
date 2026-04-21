import React, { useEffect, useMemo, useState } from "react";

// ─── Constants ────────────────────────────────────────────────────────────────
const DEGREE_RULES = { bachelor: 180, master: 360, doctor: 720 };
const THESIS_RULES = {
  bachelor: { label: "本科毕业论文", minWords: 10000, maxWords: 10000, experts: 100, passVotes: 60 },
  master:   { label: "硕士学位论文", minWords: 30000, maxWords: 30000, experts: 100, passVotes: 60 },
  doctor:   { label: "博士学位论文", minWords: 60000, maxWords: 90000, experts: 100, passVotes: 60 }
};
const FIRST_STUDENT_ID = "0311111";

// ─── Free / Open-source video sources ────────────────────────────────────────
// All CC0 / public domain / open-source embeddable
const CC0_VIDEOS = [
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  "https://www.w3schools.com/html/mov_bbb.mp4",
  "https://www.w3schools.com/html/movie.mp4",
  "https://media.w3.org/2010/05/sintel/trailer.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4",
];

// Open-source / public domain films (Internet Archive / Wikimedia / Blender direct mp4)
const OPEN_SOURCE_FILMS = [
  { title: "Big Buck Bunny", year:"2008", genre:"开源动画", desc:"Blender Foundation 开源动画短片，CC BY 授权，适合动画与叙事赏析。", thumb:"BBB", src:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4", wiki:"https://en.wikipedia.org/wiki/Big_Buck_Bunny" },
  { title: "Elephants Dream", year:"2006", genre:"开源动画", desc:"世界早期开源电影代表作之一，由 Blender 制作，风格实验性很强。", thumb:"ED", src:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4", wiki:"https://en.wikipedia.org/wiki/Elephants_Dream" },
  { title: "Tears of Steel", year:"2012", genre:"科幻", desc:"Blender 开源真人科幻短片，适合研究实拍与 CG 合成。", thumb:"TS", src:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4", wiki:"https://en.wikipedia.org/wiki/Tears_of_Steel" },
  { title: "Sintel Trailer", year:"2010", genre:"奇幻", desc:"Blender 奇幻短片预告，画面调度、角色动画与配乐都值得赏析。", thumb:"SIN", src:"https://media.w3.org/2010/05/sintel/trailer.mp4", wiki:"https://en.wikipedia.org/wiki/Sintel" },
  { title: "For Bigger Blazes", year:"2015", genre:"短片", desc:"开放测试视频素材，可直接播放，用于视频课堂演示。", thumb:"FBB", src:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4", wiki:"" },
  { title: "For Bigger Escape", year:"2015", genre:"短片", desc:"开放测试视频素材，适合剪辑节奏和镜头语言训练。", thumb:"FBE", src:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4", wiki:"" },
  { title: "For Bigger Fun", year:"2015", genre:"短片", desc:"开放视频素材，轻量加载，适合课堂快速播放。", thumb:"FBF", src:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4", wiki:"" },
  { title: "For Bigger Joyrides", year:"2015", genre:"短片", desc:"开放视频素材，适合动作节奏与广告片赏析。", thumb:"FBJ", src:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4", wiki:"" },
  { title: "For Bigger Meltdowns", year:"2015", genre:"短片", desc:"开放视频素材，适合练习片段分析和播放器测试。", thumb:"FBM", src:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4", wiki:"" },
  { title: "Subaru Outback On Street And Dirt", year:"2015", genre:"纪实", desc:"开放测试视频，适合运动镜头、车辆广告和真实场景赏析。", thumb:"SUB", src:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4", wiki:"" },
  { title: "Volkswagen GTI Review", year:"2015", genre:"纪实", desc:"开放测试视频，适合汽车影像、产品镜头和评论结构分析。", thumb:"GTI", src:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4", wiki:"" },
  { title: "We Are Going On Bullrun", year:"2015", genre:"纪实", desc:"开放测试视频，适合公路片段与镜头运动分析。", thumb:"BR", src:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4", wiki:"" },
  { title: "What Car Can You Get For A Grand", year:"2015", genre:"纪实", desc:"开放测试视频，适合节目型叙事和口播结构分析。", thumb:"CAR", src:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WhatCarCanYouGetForAGrand.mp4", wiki:"" },
  { title: "Flower", year:"2020", genre:"CC0 自然", desc:"MDN CC0 视频素材，适合自然影像、色彩和微距镜头赏析。", thumb:"FLW", src:"https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4", wiki:"" },
  { title: "Bear", year:"2010", genre:"CC0 短片", desc:"W3C/HTML5 常用开放演示视频，轻量稳定，可直接播放。", thumb:"BR", src:"https://www.w3schools.com/html/movie.mp4", wiki:"" },
  { title: "Bunny Sample", year:"2008", genre:"CC 短片", desc:"HTML5 常用开放演示片源，适合播放器课程练习。", thumb:"BUN", src:"https://www.w3schools.com/html/mov_bbb.mp4", wiki:"" },
];

const FILM_LIBRARY = Array.from({ length: 160 }, (_, i) => {
  const film = OPEN_SOURCE_FILMS[i % OPEN_SOURCE_FILMS.length];
  const collections = ["开源动画", "公共领域", "电影史经典", "实验短片", "纪录影像", "课堂片段", "视觉特效", "导演研究"];
  return {
    ...film,
    title: `${film.title} · 赏析片单 ${i + 1}`,
    genre: collections[i % collections.length],
    desc: `${film.desc} 片库编号 ${String(i + 1).padStart(3, "0")}，可在站内直接打开播放。`,
  };
});

// ─── Rich Media Pools ─────────────────────────────────────────────────────────

// Campus scenery – photos + videos
const campusScenery = [
  { title:"山河大学中央草坪", desc:"主教学楼前的开放草坪与步行道，适合晨读、社团活动与毕业拍照。", type:"image", src:"https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80" },
  { title:"图书馆与学术长廊", desc:"全天候开放的自习空间、电子数据库入口与学术展览区。", type:"image", src:"https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80" },
  { title:"湖畔教学区", desc:"融合自然景观与现代教学楼的复合型学习空间。", type:"image", src:"https://images.unsplash.com/photo-1503676382389-4809596d5290?auto=format&fit=crop&w=1200&q=80" },
  { title:"创新实验中心", desc:"为工程、传媒、艺术与生物科技方向提供跨学科实验与创作环境。", type:"image", src:"https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=1200&q=80" },
  { title:"学生生活广场", desc:"汇集咖啡馆、展演区、路演空间与学生服务中心。", type:"image", src:"https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=1200&q=80" },
  { title:"夜景校园主轴", desc:"夜间照明系统与中轴景观，呈现国际化大学氛围。", type:"image", src:"https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80" },
  { title:"校园春日漫步", desc:"樱花盛开季节，同学们漫步在连廊与小径间。", type:"video", src:"https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4", poster:"https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80" },
  { title:"大学运动场全景", desc:"标准田径场与现代化体育馆，承载无数运动记忆。", type:"image", src:"https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1200&q=80" },
  { title:"校园秋日广场", desc:"金黄落叶铺满广场，学子在此交流、休憩、创作。", type:"video", src:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4", poster:"https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80" },
];

// Wine course – real images + CC0 videos
const wineMedia = [
  { title:"葡萄品种概览", type:"image", src:"https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80", desc:"赤霞珠、梅洛、霞多丽等主要酿酒葡萄品种图谱解析" },
  { title:"醒酒与侍酒礼仪", type:"image", src:"https://images.unsplash.com/photo-1516594915697-87eb3b1c14ea?auto=format&fit=crop&w=800&q=80", desc:"正确的醒酒时机、酒杯选择与倒酒角度" },
  { title:"餐酒搭配原则", type:"image", src:"https://images.unsplash.com/photo-1470158499416-75be9aa0c4db?auto=format&fit=crop&w=800&q=80", desc:"红酒配红肉、白酒配海鲜的经典搭配逻辑" },
  { title:"酒窖储藏学", type:"image", src:"https://images.unsplash.com/photo-1474722883778-792e7990302f?auto=format&fit=crop&w=800&q=80", desc:"温度、湿度、光线对葡萄酒储藏的影响" },
  { title:"红酒品鉴步骤", type:"image", src:"https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?auto=format&fit=crop&w=800&q=80", desc:"观色、闻香、品味、回味的完整品鉴流程" },
  { title:"酿造工艺全程", type:"image", src:"https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=800&q=80", desc:"从葡萄采摘、破碎发酵到橡木桶陈酿全流程" },
  { title:"风味轮解读课", type:"video", src:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4", desc:"用葡萄酒风味轮识别果香、花香、橡木与矿物味" },
  { title:"香气识别训练", type:"image", src:"https://images.unsplash.com/photo-1598306442928-4d90f32c6866?auto=format&fit=crop&w=800&q=80", desc:"通过嗅觉训练识别葡萄酒中的各种香气层次" },
  { title:"旧世界 vs 新世界", type:"image", src:"https://images.unsplash.com/photo-1566275529824-cca6d008f3bf?auto=format&fit=crop&w=800&q=80", desc:"法国、意大利与澳大利亚、美国葡萄酒风格对比" },
  { title:"起泡酒制作工艺", type:"video", src:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4", desc:"香槟传统法与查马法的区别与视觉演示" },
  { title:"酒标阅读技巧", type:"image", src:"https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=800&q=80", desc:"如何从酒标读懂产区、年份、酒庄与葡萄品种" },
  { title:"侍酒师职业之路", type:"image", src:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80", desc:"国际侍酒师认证体系：WSET、CMS、JSA全解析" },
];

// Media theory videos
const mediaTheoryMedia = [
  { title:"传播学导论：从拉斯韦尔到麦克卢汉", thumb:"📡", src:CC0_VIDEOS[0], desc:"系统梳理传播学发展脉络与核心理论框架" },
  { title:"议程设置理论详解", thumb:"📰", src:CC0_VIDEOS[1], desc:"麦康姆斯与肖的议程设置理论及现代延伸" },
  { title:"使用与满足理论", thumb:"📺", src:CC0_VIDEOS[2], desc:"受众主动性视角下的媒介使用动机研究" },
  { title:"沉默的螺旋：舆论形成机制", thumb:"🌀", src:CC0_VIDEOS[3], desc:"诺依曼的沉默螺旋理论与社交媒体时代的新变化" },
  { title:"媒介即讯息：麦克卢汉解读", thumb:"💡", src:CC0_VIDEOS[4], desc:"'地球村'概念与媒介作为人体延伸的理论" },
  { title:"框架理论与新闻生产", thumb:"🖼️", src:CC0_VIDEOS[5], desc:"戈夫曼框架理论在新闻研究中的应用" },
  { title:"数字传播与算法推荐", thumb:"🤖", src:CC0_VIDEOS[6], desc:"推荐算法对信息传播生态的重塑与影响" },
  { title:"后真相时代的媒介素养", thumb:"🔍", src:CC0_VIDEOS[7], desc:"虚假信息、深度伪造与媒介批判性思维培养" },
  { title:"传媒经济学基础", thumb:"💰", src:CC0_VIDEOS[8], desc:"媒体商业模式、广告生态与平台经济学" },
  { title:"比较新闻学：全球视角", thumb:"🌍", src:CC0_VIDEOS[9], desc:"不同政治体制下的新闻自由与媒介环境比较" },
  { title:"社交媒体传播规律", thumb:"📱", src:CC0_VIDEOS[10], desc:"病毒式传播机制、KOL影响力与社群运营" },
  { title:"受众研究方法论", thumb:"📊", src:CC0_VIDEOS[11], desc:"问卷调查、深度访谈、内容分析与计算传播" },
];

// Sports video pools
const sportsVideoPools = {
  "潜水课程": [
    { title:"开放水域潜水入门", thumb:"🤿", src:CC0_VIDEOS[0], img:"https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&q=80" },
    { title:"潜水装备全面解析", thumb:"🦈", src:CC0_VIDEOS[1], img:"https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=400&q=80" },
    { title:"耳压平衡技术训练", thumb:"🐠", src:CC0_VIDEOS[2], img:"https://images.unsplash.com/photo-1582967788606-a171c1080cb0?w=400&q=80" },
    { title:"水下呼吸技巧详解", thumb:"🌊", src:CC0_VIDEOS[3], img:"https://images.unsplash.com/photo-1585264550248-1778be3b9258?w=400&q=80" },
    { title:"浮力控制进阶课", thumb:"🐙", src:CC0_VIDEOS[4], img:"https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=400&q=80" },
    { title:"水下信号语言大全", thumb:"🐟", src:CC0_VIDEOS[5], img:"https://images.unsplash.com/photo-1571752726703-5e7d1f6a986d?w=400&q=80" },
    { title:"潜水紧急安全处理", thumb:"⚓", src:CC0_VIDEOS[6], img:"https://images.unsplash.com/photo-1474009476872-7b28524c8a64?w=400&q=80" },
    { title:"珊瑚礁潜水实战", thumb:"🌺", src:CC0_VIDEOS[7], img:"https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=400&q=80" },
    { title:"夜潜技术与安全", thumb:"🌙", src:CC0_VIDEOS[8], img:"https://images.unsplash.com/photo-1530053969600-caed2596d242?w=400&q=80" },
    { title:"水下摄影基础", thumb:"📷", src:CC0_VIDEOS[9], img:"https://images.unsplash.com/photo-1551244072-5d12893278bc?w=400&q=80" },
    { title:"深度潜水挑战", thumb:"🔱", src:CC0_VIDEOS[10], img:"https://images.unsplash.com/photo-1623637986547-bca2a0754523?w=400&q=80" },
    { title:"海洋生物识别课", thumb:"🐬", src:CC0_VIDEOS[11], img:"https://images.unsplash.com/photo-1546026423-cc4642628d2b?w=400&q=80" },
  ],
  "游泳课程": [
    { title:"零基础换气训练", thumb:"💨", src:CC0_VIDEOS[0], img:"https://images.unsplash.com/photo-1530549387789-4c1017266635?w=400&q=80" },
    { title:"蛙泳手臂技术", thumb:"🐸", src:CC0_VIDEOS[1], img:"https://images.unsplash.com/photo-1560090995-01632a28895b?w=400&q=80" },
    { title:"自由泳身体姿态", thumb:"🏊", src:CC0_VIDEOS[2], img:"https://images.unsplash.com/photo-1615117972428-28de67cda58e?w=400&q=80" },
    { title:"仰泳基础入门", thumb:"⭐", src:CC0_VIDEOS[3], img:"https://images.unsplash.com/photo-1524257879-31e4d6e6ef40?w=400&q=80" },
    { title:"蝶泳动作分解", thumb:"🦋", src:CC0_VIDEOS[4], img:"https://images.unsplash.com/photo-1621952985547-baf12ff34d10?w=400&q=80" },
    { title:"转身技术训练", thumb:"🔄", src:CC0_VIDEOS[5], img:"https://images.unsplash.com/photo-1553528012-646b1b39a7dd?w=400&q=80" },
    { title:"耐力游泳计划", thumb:"💪", src:CC0_VIDEOS[6], img:"https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400&q=80" },
    { title:"游泳自救技术", thumb:"🆘", src:CC0_VIDEOS[7], img:"https://images.unsplash.com/photo-1648487564936-c8ef0e6ed2ac?w=400&q=80" },
    { title:"水中核心力量训练", thumb:"🎯", src:CC0_VIDEOS[8], img:"https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?w=400&q=80" },
    { title:"竞技游泳入门", thumb:"🏅", src:CC0_VIDEOS[9], img:"https://images.unsplash.com/photo-1519315901367-f34ff9154487?w=400&q=80" },
    { title:"水上安全知识", thumb:"🔰", src:CC0_VIDEOS[10], img:"https://images.unsplash.com/photo-1461016882516-e65f18f25f52?w=400&q=80" },
    { title:"游泳营养与恢复", thumb:"🥗", src:CC0_VIDEOS[11], img:"https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&q=80" },
  ],
  "攀岩课程": [
    { title:"攀岩安全规范", thumb:"🪢", src:CC0_VIDEOS[0], img:"https://images.unsplash.com/photo-1522163182402-834f871fd851?w=400&q=80" },
    { title:"抱石基础动作", thumb:"🧗", src:CC0_VIDEOS[1], img:"https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=400&q=80" },
    { title:"绳结系统详解", thumb:"⛓️", src:CC0_VIDEOS[2], img:"https://images.unsplash.com/photo-1578873375969-d60aad647bb9?w=400&q=80" },
    { title:"保护技术训练", thumb:"🛡️", src:CC0_VIDEOS[3], img:"https://images.unsplash.com/photo-1498855926480-d98e83099315?w=400&q=80" },
    { title:"路线阅读方法", thumb:"🗺️", src:CC0_VIDEOS[4], img:"https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&q=80" },
    { title:"核心力量专项", thumb:"💥", src:CC0_VIDEOS[5], img:"https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80" },
    { title:"户外岩壁实战", thumb:"🏔️", src:CC0_VIDEOS[6], img:"https://images.unsplash.com/photo-1464278533981-50106e6176b1?w=400&q=80" },
    { title:"伸展与柔韧练习", thumb:"🤸", src:CC0_VIDEOS[7], img:"https://images.unsplash.com/photo-1545389336-cf090694435e?w=400&q=80" },
  ],
  "冲浪课程": [
    { title:"冲浪装备选择", thumb:"🏄", src:CC0_VIDEOS[0], img:"https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=400&q=80" },
    { title:"划水基础训练", thumb:"🌊", src:CC0_VIDEOS[1], img:"https://images.unsplash.com/photo-1531722569936-825d4ebd0bc4?w=400&q=80" },
    { title:"起板核心技巧", thumb:"⬆️", src:CC0_VIDEOS[2], img:"https://images.unsplash.com/photo-1455729552865-3658a5d39692?w=400&q=80" },
    { title:"浪况判断与选浪", thumb:"🔭", src:CC0_VIDEOS[3], img:"https://images.unsplash.com/photo-1484821582734-6c6c9f99a672?w=400&q=80" },
    { title:"海上安全守则", thumb:"⛵", src:CC0_VIDEOS[4], img:"https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=400&q=80" },
    { title:"进阶转弯技术", thumb:"🔄", src:CC0_VIDEOS[5], img:"https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&q=80" },
  ],
  "瑜伽课程": [
    { title:"呼吸法基础", thumb:"🧘", src:CC0_VIDEOS[0], img:"https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&q=80" },
    { title:"柔韧性入门序列", thumb:"🌿", src:CC0_VIDEOS[1], img:"https://images.unsplash.com/photo-1588286840104-8957b019727f?w=400&q=80" },
    { title:"核心瑜伽体式", thumb:"⚡", src:CC0_VIDEOS[2], img:"https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=400&q=80" },
    { title:"平衡体式训练", thumb:"🌟", src:CC0_VIDEOS[3], img:"https://images.unsplash.com/photo-1593811167562-9cef47bfc4d7?w=400&q=80" },
    { title:"冥想与放松引导", thumb:"🌙", src:CC0_VIDEOS[4], img:"https://images.unsplash.com/photo-1545389336-cf090694435e?w=400&q=80" },
    { title:"修复瑜伽序列", thumb:"💆", src:CC0_VIDEOS[5], img:"https://images.unsplash.com/photo-1447452001526-3f26faa0dd6f?w=400&q=80" },
  ],
  "篮球课程": [
    { title:"基础运球训练", thumb:"🏀", src:CC0_VIDEOS[0], img:"https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&q=80" },
    { title:"投篮姿势与力量", thumb:"🎯", src:CC0_VIDEOS[1], img:"https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&q=80" },
    { title:"防守步伐专项", thumb:"🛡️", src:CC0_VIDEOS[2], img:"https://images.unsplash.com/photo-1504450758481-7338eba7524a?w=400&q=80" },
    { title:"传球配合与跑位", thumb:"📡", src:CC0_VIDEOS[3], img:"https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=400&q=80" },
    { title:"挡拆战术入门", thumb:"⚔️", src:CC0_VIDEOS[4], img:"https://images.unsplash.com/photo-1519861531473-9200262188bf?w=400&q=80" },
    { title:"实战5v5演练", thumb:"🏆", src:CC0_VIDEOS[5], img:"https://images.unsplash.com/photo-1574623452334-1e0ac2b3ccb4?w=400&q=80" },
  ],
  "足球课程": [
    { title:"控球技术基础", thumb:"⚽", src:CC0_VIDEOS[0], img:"https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=400&q=80" },
    { title:"传球精准度训练", thumb:"🎯", src:CC0_VIDEOS[1], img:"https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=400&q=80" },
    { title:"射门力量与角度", thumb:"🚀", src:CC0_VIDEOS[2], img:"https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&q=80" },
    { title:"团队战术配合", thumb:"🗺️", src:CC0_VIDEOS[3], img:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80" },
    { title:"体能与耐力专项", thumb:"💪", src:CC0_VIDEOS[4], img:"https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=400&q=80" },
    { title:"比赛策略分析", thumb:"📊", src:CC0_VIDEOS[5], img:"https://images.unsplash.com/photo-1553778263-73a83bab9b0c?w=400&q=80" },
  ],
  "乒乓球课程": [
    { title:"正手攻球技术", thumb:"🏓", src:CC0_VIDEOS[0], img:"https://images.unsplash.com/photo-1611251135345-18c56206b863?w=400&q=80" },
    { title:"反手拨球动作", thumb:"🔄", src:CC0_VIDEOS[1], img:"https://images.unsplash.com/photo-1611251149725-9b69ed0bcd67?w=400&q=80" },
    { title:"发球旋转解析", thumb:"🌀", src:CC0_VIDEOS[2], img:"https://images.unsplash.com/photo-1542144582-1ba00456b5e3?w=400&q=80" },
    { title:"步法移动专项", thumb:"👟", src:CC0_VIDEOS[3], img:"https://images.unsplash.com/photo-1593766788306-28561a5a7c9d?w=400&q=80" },
    { title:"接发球技巧", thumb:"🎯", src:CC0_VIDEOS[4], img:"https://images.unsplash.com/photo-1595475038784-bbe439ff41e6?w=400&q=80" },
    { title:"实战对决分析", thumb:"🏆", src:CC0_VIDEOS[5], img:"https://images.unsplash.com/photo-1609710228159-0fa9bd7c0827?w=400&q=80" },
  ],
};

// ─── School seeds (cleaned – no brand mentions) ────────────────────────────
const schoolSeeds = [
  { name:"商科", icon:"📈", deanName:"Dean Henry Chen", deanEmoji:"👨‍💼", deanColor:"#f59e0b",
    deanDesc:"前全球500强CFO，专注商业战略与创业生态研究",
    desc:"学习市场营销、管理学、会计、金融与创业知识。", hero:"从商业思维到真实运营，建立系统化商科能力。",
    banner:"https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80",
    courses:["市场营销基础","创业实战","财务管理","品牌传播","消费者行为学","商业数据分析"],
    knowledge:["商业模式画布","品牌定位与传播","会计报表阅读","供应链基础","电商运营逻辑","企业战略入门"],
    videoThemes:["营销","品牌","财务","创业","零售","增长","运营","电商","战略","投资","谈判","领导力"] },
  { name:"酒馆学", icon:"🍷", deanName:"Dean Mila Li", deanEmoji:"👩‍🍳", deanColor:"#ec4899",
    deanDesc:"国际侍酒师认证，深耕餐饮文化与空间设计十五年",
    desc:"围绕饮品文化、餐饮运营、服务管理与社交空间设计展开学习。", hero:"从酒馆文化到真实经营，把一间有灵魂的酒馆做出来。",
    banner:"https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200&q=80",
    courses:["饮品文化概论","酒馆运营","菜单设计","服务体验","空间氛围设计","酒单策划"],
    knowledge:["啤酒与葡萄酒基础知识","鸡尾酒风味结构","酒馆灯光与空间动线","吧台设备认识","营业成本控制","社群活动运营"],
    videoThemes:["啤酒","葡萄酒","鸡尾酒","酒馆运营","吧台服务","空间设计","咖啡","茶文化","饮品调配","服务礼仪","菜单设计","成本控制"] },
  { name:"传媒", icon:"🎥", deanName:"Dean Victor Wang", deanEmoji:"🎬", deanColor:"#8b5cf6",
    deanDesc:"资深制片人，深耕内容创作与品牌传播二十年",
    desc:"学习新媒体、广告、公关、短视频、品牌内容与传播策略。", hero:"掌握内容时代的叙事能力、传播能力与平台能力。",
    banner:"https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=80",
    courses:["新媒体传播","短视频运营","广告策划","公共关系","舆情分析","品牌内容策略"],
    knowledge:["平台算法认知","内容脚本写作","广告文案","视觉传播","热点追踪","KOL合作逻辑"],
    videoThemes:["短视频","广告","公关","内容策略","舆情","视觉传播","播客","直播","新闻","采访","编导","剪辑"] },
  { name:"教育", icon:"📚", deanName:"Dean Sophia Zhao", deanEmoji:"👩‍🏫", deanColor:"#10b981",
    deanDesc:"教育学博士，在线教育先驱，著有教学设计经典教材",
    desc:"掌握教学设计、学习心理、课程开发与在线教育方法。", hero:"把知识变成课程，把课程变成真正可学会的体验。",
    banner:"https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1200&q=80",
    courses:["教育心理学","课程设计","在线教学","学习评估","课堂互动设计","教育技术应用"],
    knowledge:["教学目标设计","布鲁姆分类","课堂提问法","学习反馈机制","形成性评价","在线课程脚本"],
    videoThemes:["教学设计","评估","课堂互动","教育技术","学习心理","课程脚本","翻转课堂","项目学习","差异化教学","特殊教育","EdTech","教育公平"] },
  { name:"艺术", icon:"🎨", deanName:"Dean Yvonne Sun", deanEmoji:"🧑‍🎨", deanColor:"#f43f5e",
    deanDesc:"国际知名视觉艺术家，作品被多国美术馆永久收藏",
    desc:"覆盖视觉设计、数字艺术、动画、音乐与创意表达。", hero:"把灵感训练成作品，把作品发展成风格与职业能力。",
    banner:"https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=80",
    courses:["平面设计","数字插画","动画基础","视觉叙事","配色逻辑","作品集打造"],
    knowledge:["构图法则","色彩搭配","分镜设计","角色设定","字体表达","创意发想流程"],
    videoThemes:["插画","动画","配色","分镜","字体","作品集","雕塑","装置艺术","音乐创作","舞蹈","摄影","版画"] },
  { name:"生物科技", icon:"🧬", deanName:"Dean Celeste Lin", deanEmoji:"🧑‍🔬", deanColor:"#06b6d4",
    deanDesc:"中科院博士后，基因编辑领域国家级科研项目负责人",
    desc:"探索基因工程、生物信息、实验技术与创新医药方向。", hero:"理解生命科学的核心逻辑，连接实验、数据与应用。",
    banner:"https://images.unsplash.com/photo-1532187643603-ba119ca4109e?auto=format&fit=crop&w=1200&q=80",
    courses:["分子生物学","生物实验技术","生物信息学","基因工程","细胞培养基础","医药创新导论"],
    knowledge:["DNA与RNA","PCR原理","实验室安全","蛋白表达","生物数据库","基因编辑概念"],
    videoThemes:["DNA","PCR","细胞培养","生物信息","蛋白表达","实验安全","基因组学","免疫学","神经科学","合成生物学","药物研发","生物伦理"] },
  { name:"电子电器", icon:"⚡", deanName:"Dean Ethan Zhang", deanEmoji:"👨‍💻", deanColor:"#eab308",
    deanDesc:"芯片设计专家，拥有50余项国际发明专利",
    desc:"学习电路、嵌入式系统、智能硬件与电气工程应用。", hero:"从电路原理到智能硬件，把电子系统一步步做出来。",
    banner:"https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    courses:["模拟电路","数字电路","嵌入式开发","智能家居系统","传感器应用","PCB基础"],
    knowledge:["电阻电容电感","单片机入门","焊接与调试","电源设计","传感器联动","原理图阅读"],
    videoThemes:["电路","单片机","焊接","电源","传感器","PCB","FPGA","信号处理","无线通信","物联网","机器人","自动化"] },
  { name:"航空航天", icon:"🚀", deanName:"Dean Orion Wu", deanEmoji:"👨‍🚀", deanColor:"#3b82f6",
    deanDesc:"航天工程研究员，参与多次卫星发射与深空探测项目",
    desc:"学习飞行器设计、推进系统、航天材料与未来空天技术。", hero:"把天空与宇宙变成系统化知识，从原理到工程应用。",
    banner:"https://images.unsplash.com/photo-1517976487492-5750f3195933?auto=format&fit=crop&w=1200&q=80",
    courses:["空气动力学","飞行器结构","推进原理","航天工程导论","航天材料","卫星基础"],
    knowledge:["升力与阻力","机翼结构","火箭推进基础","卫星轨道概念","热防护","飞控系统"],
    videoThemes:["空气动力学","飞行器","火箭推进","轨道","热防护","飞控","无人机","商业航天","太空探索","航空材料","导航系统","航天医学"] },
  { name:"汽车工程", icon:"🚗", deanName:"Dean George Zheng", deanEmoji:"🧑‍🔧", deanColor:"#6b7280",
    deanDesc:"整车工程专家，深耕汽车结构设计与制造工艺三十年",
    desc:"从整车结构到制造流程，学习汽车设计与工程实践。", hero:"理解一辆汽车如何从概念、结构到制造真正落地。",
    banner:"https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80",
    courses:["汽车构造","整车设计","汽车材料","制造工艺","车身工程","底盘系统"],
    knowledge:["发动机基础","底盘构成","悬挂系统","制动系统","车身材料","汽车装配流程"],
    videoThemes:["发动机","底盘","悬挂","制动","车身","制造","内饰设计","汽车测试","碰撞安全","排放标准","供应链","智能座舱"] },
  { name:"新能源汽车", icon:"🔋", deanName:"Dean Bianca Han", deanEmoji:"👩‍🔬", deanColor:"#22c55e",
    deanDesc:"新能源汽车技术专家，国家新能源标准制定委员会委员",
    desc:"聚焦新能源汽车、电池技术、电驱系统与智能控制。", hero:"从电池、电机、电控出发，理解智能电车的核心能力。",
    banner:"https://images.unsplash.com/photo-1593941707882-a5bac6861d75?auto=format&fit=crop&w=1200&q=80",
    courses:["动力电池基础","电驱系统","新能源汽车技术","智能控制","热管理系统","自动驾驶基础"],
    knowledge:["电池包结构","BMS系统","电机原理","快充逻辑","整车控制器","热失控防护"],
    videoThemes:["动力电池","BMS","电机","热管理","整车控制","自动驾驶","充电技术","固态电池","氢燃料","智能驾驶","V2G","电池回收"] },
];

// ─── Video generation: 720 per school ─────────────────────────────────────
function generateVideosForSchool(school) {
  const { name, videoThemes } = school;
  const levels = ["入门","基础","进阶","专题","案例","大师课","研讨","实战","精华","前沿","综合","深度"];
  const modules = ["导论","方法","案例","实战","进阶","研究","分析","设计","应用","评估","创新","总结"];
  return Array.from({ length: 720 }, (_, i) => ({
    id: `${name}-${i + 1}`,
    school: name,
    title: `${name}·${videoThemes[i % videoThemes.length]}${levels[i % levels.length]}课 ${i + 1}`,
    duration: `${8 + (i % 52)} 分钟`,
    teacher: `山河讲师 ${((i % 20) + 1).toString().padStart(2, "0")}`,
    level: levels[i % levels.length],
    topic: videoThemes[i % videoThemes.length],
    module: modules[i % modules.length],
    src: CC0_VIDEOS[i % CC0_VIDEOS.length],
    summary: `围绕"${videoThemes[i % videoThemes.length]}"主题展开，适合${levels[i % levels.length]}阶段学习。`,
  }));
}

function buildSchools() {
  return schoolSeeds.map(s => ({ ...s, videos: generateVideosForSchool(s) }));
}

// ─── Utilities ────────────────────────────────────────────────────────────────
function getDegreeStatus(n) { return { bachelor: n >= 180, master: n >= 360, doctor: n >= 720 }; }
function getNextGoal(n) {
  if (n < 180) return { label: "本科毕业证书", remaining: 180 - n };
  if (n < 360) return { label: "硕士毕业证书", remaining: 360 - n };
  if (n < 720) return { label: "博士毕业证书", remaining: 720 - n };
  return { label: "已完成全部学位证书", remaining: 0 };
}
function getWordCount(t) { return t && t.trim() ? t.trim().split(/\s+/).length : 0; }
function simulateExpertReview(text, key) {
  const rule = THESIS_RULES[key];
  const wc = getWordCount(text);
  const ok = wc >= rule.minWords && wc <= rule.maxWords;
  const base = ok ? 63 : 41;
  const boost = Math.min(16, Math.floor(wc / 5000));
  const votes = Math.min(100, base + boost);
  return { experts: 100, approveVotes: votes, rejectVotes: 100 - votes, passed: votes >= 60, meetsWordRange: ok, wordCount: wc };
}
function ls(key, def) { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : def; } catch { return def; } }
function lsSet(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch {} }

// ─── CSS ──────────────────────────────────────────────────────────────────────
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;700;900&family=Space+Mono:wght@400;700&family=Noto+Sans+SC:wght@300;400;500;700;900&display=swap');
*{box-sizing:border-box}body{margin:0}
:root{--bg:#060912;--s1:#0e1525;--s2:#111827;--bd:rgba(255,255,255,0.08);--bd2:rgba(255,255,255,0.13);--a:#3b82f6;--a2:#8b5cf6;--gold:#f59e0b;--tx:#f1f5f9;--mu:#64748b}
.w{font-family:'Noto Sans SC',sans-serif;background:var(--bg);color:var(--tx);min-height:100vh}
/* AUTH */
.auth{min-height:100vh;display:flex;align-items:center;justify-content:center;background:var(--bg);position:relative;overflow:hidden}
.auth-bg{position:absolute;inset:0;background:radial-gradient(ellipse at 20% 50%,rgba(59,130,246,.15),transparent 50%),radial-gradient(ellipse at 80% 20%,rgba(139,92,246,.15),transparent 50%)}
.auth-card{position:relative;z-index:1;width:100%;max-width:440px;margin:16px;background:var(--s1);border:1px solid var(--bd2);border-radius:24px;padding:40px;box-shadow:0 40px 80px rgba(0,0,0,.5)}
.auth-logo{text-align:center;margin-bottom:28px}
.auth-logo h1{font-family:'Noto Serif SC',serif;font-size:30px;font-weight:900;margin:0 0 4px;background:linear-gradient(135deg,#60a5fa,#a78bfa);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.auth-logo p{color:var(--mu);font-size:13px;margin:0}
.auth-tabs{display:flex;background:var(--bg);border-radius:12px;padding:4px;margin-bottom:24px}
.auth-tab{flex:1;padding:10px;border:none;border-radius:8px;cursor:pointer;font-size:14px;font-weight:600;transition:all .2s;background:transparent;color:var(--mu);font-family:inherit}
.auth-tab.on{background:var(--a);color:#fff}
.af{margin-bottom:14px}
.af label{display:block;font-size:11px;color:var(--mu);margin-bottom:5px;font-weight:600;letter-spacing:.05em;text-transform:uppercase}
.af input{width:100%;background:var(--bg);border:1px solid var(--bd2);border-radius:10px;padding:11px 14px;color:var(--tx);font-size:14px;outline:none;transition:border-color .2s;font-family:inherit}
.af input:focus{border-color:var(--a)}
.abtn{width:100%;padding:14px;background:linear-gradient(135deg,var(--a),var(--a2));border:none;border-radius:12px;color:#fff;font-size:15px;font-weight:700;cursor:pointer;margin-top:6px;font-family:inherit}
.abtn:hover{opacity:.9}
.aerr{background:rgba(239,68,68,.1);border:1px solid rgba(239,68,68,.3);border-radius:8px;padding:10px 14px;font-size:13px;color:#fca5a5;margin-bottom:12px}
.ahint{margin-top:16px;text-align:center;font-size:12px;color:var(--mu)}
.ahint strong{color:var(--a);cursor:pointer}
/* HEADER */
.hdr{position:sticky;top:0;z-index:40;background:rgba(6,9,18,.92);backdrop-filter:blur(20px);border-bottom:1px solid var(--bd)}
.hdr-i{max-width:1280px;margin:0 auto;padding:0 24px;height:64px;display:flex;align-items:center;justify-content:space-between}
.hdr-b h1{font-family:'Noto Serif SC',serif;font-size:20px;font-weight:900;margin:0;background:linear-gradient(135deg,#60a5fa,#a78bfa);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.hdr-b p{font-size:11px;color:var(--mu);margin:0}
.hdr-r{display:flex;align-items:center;gap:10px}
.sbadge{background:rgba(59,130,246,.1);border:1px solid rgba(59,130,246,.3);border-radius:20px;padding:5px 12px;font-size:12px;color:#93c5fd;font-family:'Space Mono',monospace}
.lbtn{padding:7px 14px;border:1px solid var(--bd2);border-radius:9px;background:transparent;color:var(--mu);font-size:13px;cursor:pointer;font-family:inherit;transition:all .2s}
.lbtn:hover{color:var(--tx);background:rgba(255,255,255,.04)}
/* SECTIONS */
.sec{max-width:1280px;margin:0 auto;padding:56px 24px}
.slabel{font-size:11px;text-transform:uppercase;letter-spacing:.2em;color:var(--a);margin-bottom:8px}
.stitle{font-family:'Noto Serif SC',serif;font-size:34px;font-weight:900;margin:0 0 12px}
.sdesc{color:var(--mu);font-size:15px;line-height:1.7;max-width:600px;margin:0}
/* HERO */
.hero{position:relative;overflow:hidden;padding:80px 24px}
.hero-bg{position:absolute;inset:0;background:radial-gradient(ellipse at 10% 50%,rgba(59,130,246,.18),transparent 40%),radial-gradient(ellipse at 90% 20%,rgba(139,92,246,.18),transparent 40%)}
.hero-i{position:relative;z-index:1;max-width:1280px;margin:0 auto;display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center}
.hero-tag{display:inline-flex;align-items:center;gap:8px;background:rgba(59,130,246,.1);border:1px solid rgba(59,130,246,.3);border-radius:20px;padding:6px 14px;font-size:12px;color:#93c5fd;margin-bottom:18px}
.hero h1{font-family:'Noto Serif SC',serif;font-size:48px;font-weight:900;line-height:1.2;margin:0 0 14px}
.hero h1 span{background:linear-gradient(135deg,#60a5fa,#a78bfa);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.hero-desc{color:var(--mu);font-size:15px;line-height:1.8;margin:0 0 28px}
.hero-btns{display:flex;gap:12px;flex-wrap:wrap}
.pbtn{padding:13px 26px;background:linear-gradient(135deg,var(--a),var(--a2));border:none;border-radius:11px;color:#fff;font-weight:700;font-size:14px;cursor:pointer;font-family:inherit;transition:opacity .2s}
.pbtn:hover{opacity:.85}
.obtn{padding:13px 26px;background:transparent;border:1px solid var(--bd2);border-radius:11px;color:var(--tx);font-size:14px;cursor:pointer;font-family:inherit;transition:all .2s}
.obtn:hover{background:rgba(255,255,255,.04)}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:36px}
.scard{background:rgba(255,255,255,.03);border:1px solid var(--bd);border-radius:12px;padding:14px;text-align:center}
.scard-v{font-size:22px;font-weight:800;color:#60a5fa;font-family:'Space Mono',monospace}
.scard-l{font-size:11px;color:var(--mu);margin-top:3px}
.hero-cards{display:flex;flex-direction:column;gap:14px}
.hcard{background:var(--s1);border:1px solid var(--bd);border-radius:14px;padding:18px}
.hcard-t{font-size:11px;color:var(--mu);text-transform:uppercase;letter-spacing:.08em;margin-bottom:6px}
.hcard h3{font-size:16px;font-weight:700;margin:0 0 6px}
.hcard p{font-size:13px;color:var(--mu);margin:0;line-height:1.6}
/* CARDS */
.card{background:var(--s1);border:1px solid var(--bd);border-radius:14px;padding:18px}
/* DEAN */
.dean-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:14px;margin-top:28px}
.dean-card{background:var(--s1);border:1px solid var(--bd);border-radius:18px;padding:20px;text-align:center;transition:transform .2s}
.dean-card:hover{transform:translateY(-3px)}
.dean-av{width:64px;height:64px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:28px;margin:0 auto 10px}
.dean-nm{font-size:13px;font-weight:700;margin-bottom:3px}
.dean-sc{font-size:11px;color:var(--mu);margin-bottom:6px}
.dean-dc{font-size:11px;color:var(--mu);line-height:1.4}
/* SCHOOL GRID */
.sg{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.scard2{background:var(--s1);border:1px solid var(--bd);border-radius:18px;padding:22px;cursor:pointer;transition:all .2s}
.scard2:hover{border-color:rgba(59,130,246,.4);transform:translateY(-2px)}
.scard2-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px}
.scard2-nm{font-size:20px;font-weight:800;margin-bottom:6px}
.scard2-desc{font-size:13px;color:var(--mu);line-height:1.5;margin-bottom:12px}
.scard2-prog{font-size:11px;color:#60a5fa;margin-bottom:8px}
.stags{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:12px}
.stag{font-size:10px;background:rgba(255,255,255,.05);border-radius:5px;padding:2px 7px;color:var(--mu)}
.sentry{width:100%;padding:9px;background:transparent;border:1px solid var(--bd2);border-radius:9px;color:var(--tx);font-size:13px;font-weight:600;cursor:pointer;font-family:inherit;transition:all .2s}
.sentry:hover{background:var(--a);border-color:var(--a)}
/* PROGRESS BAR */
.pb{margin-bottom:14px}
.pb-meta{display:flex;justify-content:space-between;font-size:12px;color:var(--mu);margin-bottom:5px}
.pb-track{height:5px;background:rgba(255,255,255,.08);border-radius:99px;overflow:hidden}
.pb-fill{height:5px;border-radius:99px;background:linear-gradient(90deg,var(--a),var(--a2));transition:width .5s}
/* MODAL */
.moverlay{position:fixed;inset:0;z-index:100;background:rgba(0,0,0,.8);display:flex;align-items:center;justify-content:center;padding:16px;backdrop-filter:blur(8px)}
.mbox{width:100%;max-width:860px;max-height:90vh;overflow-y:auto;background:var(--s1);border:1px solid var(--bd2);border-radius:22px;padding:26px}
.mhdr{display:flex;justify-content:space-between;align-items:flex-start;gap:14px;margin-bottom:16px}
.mclose{padding:7px 14px;background:rgba(255,255,255,.05);border:1px solid var(--bd);border-radius:9px;color:var(--tx);font-size:13px;cursor:pointer;font-family:inherit;white-space:nowrap}
.mvid{width:100%;border-radius:14px;background:black}
/* VIDEO GRID */
.vgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.vcard{background:var(--s1);border:1px solid var(--bd);border-radius:12px;padding:14px;transition:all .2s}
.vcard:hover{border-color:rgba(59,130,246,.3);background:var(--s2)}
.vcard-top{display:flex;justify-content:space-between;margin-bottom:6px}
.vtag{font-size:10px;color:#60a5fa}
.vwatched{font-size:10px;color:#34d399}
.vtitle{font-size:12px;font-weight:600;margin-bottom:5px;line-height:1.4}
.vmeta{font-size:11px;color:var(--mu)}
.vplay{margin-top:9px;width:100%;padding:7px;background:rgba(59,130,246,.1);border:1px solid rgba(59,130,246,.3);border-radius:7px;color:#60a5fa;font-size:12px;font-weight:600;cursor:pointer;font-family:inherit;transition:all .2s}
.vplay:hover{background:var(--a);color:#fff;border-color:var(--a)}
/* CAMPUS */
.campus-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:24px}
.campus-card{border-radius:18px;overflow:hidden;border:1px solid var(--bd);position:relative}
.campus-img{width:100%;height:190px;object-fit:cover;display:block}
.campus-vid{width:100%;height:190px;object-fit:cover;display:block;background:#000}
.campus-body{padding:18px}
.campus-title{font-size:15px;font-weight:700;margin-bottom:5px}
.campus-desc{font-size:12px;color:var(--mu);line-height:1.5}
.campus-badge{position:absolute;top:10px;right:10px;background:rgba(6,9,18,.8);border:1px solid var(--bd);border-radius:20px;padding:3px 10px;font-size:10px;color:var(--mu)}
/* RICH MEDIA */
.rm-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:20px}
.rm-card{background:var(--s1);border:1px solid var(--bd);border-radius:14px;overflow:hidden;cursor:pointer;transition:all .2s}
.rm-card:hover{border-color:rgba(59,130,246,.4);transform:translateY(-2px)}
.rm-img{width:100%;height:120px;object-fit:cover;display:block}
.rm-body{padding:12px}
.rm-title{font-size:12px;font-weight:700;margin-bottom:4px}
.rm-desc{font-size:11px;color:var(--mu);line-height:1.4}
.rm-badge{display:inline-block;margin-top:6px;font-size:10px;background:rgba(59,130,246,.1);border-radius:5px;padding:2px 7px;color:#60a5fa}
/* SPORTS VIDEO */
.sv-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:14px}
.sv-card{background:var(--s2);border:1px solid var(--bd);border-radius:11px;overflow:hidden;cursor:pointer;transition:all .2s}
.sv-card:hover{border-color:rgba(59,130,246,.4)}
.sv-img{width:100%;height:90px;object-fit:cover;display:block}
.sv-body{padding:10px}
.sv-title{font-size:11px;font-weight:700;line-height:1.3;margin-bottom:4px}
.sv-play{font-size:10px;color:#60a5fa}
/* FILM */
.film-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:16px}
.film-card{background:var(--s1);border:1px solid var(--bd);border-radius:14px;padding:16px;cursor:pointer;transition:all .2s}
.film-card:hover{border-color:rgba(139,92,246,.4);background:var(--s2)}
.film-thumb{font-size:36px;margin-bottom:8px}
.film-title{font-size:13px;font-weight:700;margin-bottom:4px;line-height:1.3}
.film-meta{font-size:11px;color:var(--mu);margin-bottom:6px}
.film-desc{font-size:11px;color:var(--mu);line-height:1.4;margin-bottom:8px}
.film-genre{display:inline-block;font-size:10px;background:rgba(139,92,246,.15);border-radius:5px;padding:2px 8px;color:#c4b5fd}
/* ACTIVITY */
.act-card{background:var(--s1);border:1px solid var(--bd);border-radius:14px;padding:18px}
.act-tag{font-size:10px;color:#60a5fa;text-transform:uppercase;letter-spacing:.1em;margin-bottom:3px}
.act-title{font-size:18px;font-weight:800;margin-bottom:6px}
.act-desc{font-size:13px;color:var(--mu);line-height:1.5;margin-bottom:12px}
.act-lessons{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:12px}
.act-lesson{font-size:11px;background:rgba(255,255,255,.05);border-radius:5px;padding:3px 8px;color:var(--mu)}
.act-btn{padding:9px 18px;background:linear-gradient(135deg,var(--a),var(--a2));border:none;border-radius:9px;color:#fff;font-size:12px;font-weight:700;cursor:pointer;font-family:inherit}
/* THESIS */
.th-wrap{background:var(--s1);border:1px solid var(--bd);border-radius:22px;padding:30px}
.th-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:22px}
.th-card{background:var(--bg);border:1px solid var(--bd);border-radius:14px;padding:18px}
.th-title{font-size:15px;font-weight:700;margin-bottom:4px}
.th-meta{font-size:11px;color:var(--mu);margin-bottom:12px}
.th-ta{width:100%;min-height:180px;background:var(--s1);border:1px solid var(--bd);border-radius:9px;padding:11px 13px;color:var(--tx);font-size:12px;outline:none;resize:vertical;font-family:inherit;transition:border-color .2s}
.th-ta:focus{border-color:var(--a)}
.th-btn{margin-top:10px;padding:9px 18px;background:linear-gradient(135deg,var(--a),var(--a2));border:none;border-radius:9px;color:#fff;font-size:13px;font-weight:700;cursor:pointer;font-family:inherit}
.th-res{margin-top:12px;background:var(--s1);border-radius:9px;padding:13px}
.th-row{display:flex;justify-content:space-between;font-size:12px;color:var(--mu);padding:3px 0;border-bottom:1px solid var(--bd)}
.th-row:last-child{border-bottom:none}
.th-pass{color:#34d399;font-weight:700}
.th-fail{color:#f87171;font-weight:700}
.exp-grid{display:grid;grid-template-columns:repeat(10,1fr);gap:2px;margin-top:8px}
.exp-dot{width:15px;height:15px;border-radius:2px;font-size:7px;display:flex;align-items:center;justify-content:center}
/* CERT */
.cert-card{background:var(--s1);border:1px solid var(--bd);border-radius:14px;padding:18px;text-align:center}
.cert-unlocked{border-color:rgba(52,211,153,.3);background:rgba(52,211,153,.05)}
.cert-claim{padding:9px 18px;background:linear-gradient(135deg,var(--gold),#ef4444);border:none;border-radius:9px;color:#fff;font-size:13px;font-weight:700;cursor:pointer;font-family:inherit}
/* TABS */
.tab-nav{display:flex;gap:7px;overflow-x:auto;padding-bottom:3px;margin-bottom:22px}
.tab-btn{padding:7px 16px;border:1px solid var(--bd);border-radius:18px;background:transparent;color:var(--mu);font-size:13px;cursor:pointer;font-family:inherit;white-space:nowrap;transition:all .2s}
.tab-btn.on{background:var(--a);border-color:var(--a);color:#fff}
/* PAGINATION */
.pag{display:flex;gap:6px;justify-content:center;margin-top:22px;flex-wrap:wrap}
.pg{width:34px;height:34px;display:flex;align-items:center;justify-content:center;border:1px solid var(--bd);border-radius:7px;background:transparent;color:var(--mu);font-size:12px;cursor:pointer;font-family:inherit;transition:all .2s}
.pg.on{background:var(--a);border-color:var(--a);color:#fff}
.pg:hover:not(.on){border-color:var(--bd2);color:var(--tx)}
/* SEARCH */
.srch{width:100%;background:var(--s1);border:1px solid var(--bd);border-radius:11px;padding:11px 14px;color:var(--tx);font-size:14px;outline:none;font-family:inherit;transition:border-color .2s}
.srch:focus{border-color:var(--a)}
/* GAME */
.game-area{background:var(--s2);border:1px solid var(--bd);border-radius:14px;padding:18px}
/* MISC */
.g2{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.g3{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.g4{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.badge-b{display:inline-block;padding:2px 9px;border-radius:18px;font-size:10px;background:rgba(59,130,246,.1);color:#93c5fd;border:1px solid rgba(59,130,246,.3)}
.badge-g{display:inline-block;padding:2px 9px;border-radius:18px;font-size:10px;background:rgba(52,211,153,.1);color:#6ee7b7;border:1px solid rgba(52,211,153,.3)}
.notes-ta{width:100%;min-height:150px;background:var(--s2);border:1px solid var(--bd);border-radius:11px;padding:13px;color:var(--tx);font-size:13px;resize:vertical;outline:none;font-family:inherit}
.ft{border-top:1px solid var(--bd);padding:36px 24px;text-align:center;color:var(--mu);font-size:12px}
@media(max-width:900px){
  .hero-i,.g2,.g3,.g4,.sg,.dean-grid,.rm-grid,.sv-grid,.th-grid,.campus-grid,.film-grid{grid-template-columns:1fr}
  .hero h1{font-size:32px}
  .stats{grid-template-columns:repeat(2,1fr)}
  .hero-cards{display:none}
  .vgrid{grid-template-columns:1fr 1fr}
}
`;

// ─── AUTH ─────────────────────────────────────────────────────────────────────
function AuthScreen({ onLogin }) {
  const [tab, setTab] = useState("login");
  const [id, setId] = useState(""); const [pw, setPw] = useState("");
  const [cpw, setCpw] = useState(""); const [nm, setNm] = useState("");
  const [err, setErr] = useState("");
  function getUsers() { return ls("sh_users", {}); }
  function saveUsers(u) { lsSet("sh_users", u); }
  function login() {
    setErr("");
    if (!id || !pw) return setErr("请填写学生证号和密码");
    const u = getUsers();
    if (!u[id]) return setErr("学生证号不存在，请先注册");
    if (u[id].pw !== pw) return setErr("密码错误");
    onLogin({ id, name: u[id].name });
  }
  function register() {
    setErr("");
    if (!id || !pw || !nm) return setErr("请填写完整信息");
    if (!/^03\d{5}$/.test(id)) return setErr(`格式：03开头7位数字，首号 ${FIRST_STUDENT_ID}`);
    if (pw.length < 6) return setErr("密码至少6位");
    if (pw !== cpw) return setErr("两次密码不一致");
    const u = getUsers();
    if (u[id]) return setErr("该学生证号已注册");
    u[id] = { name: nm, pw };
    saveUsers(u);
    onLogin({ id, name: nm });
  }
  return (
    <div className="auth">
      <div className="auth-bg" />
      <div className="auth-card">
        <div className="auth-logo"><div style={{fontSize:44,marginBottom:6}}>🏛️</div><h1>山河大学</h1><p>Shanhe University · 学你想学的一切</p></div>
        <div className="auth-tabs">
          <button className={`auth-tab ${tab==="login"?"on":""}`} onClick={()=>{setTab("login");setErr("")}}>学生登录</button>
          <button className={`auth-tab ${tab==="register"?"on":""}`} onClick={()=>{setTab("register");setErr("")}}>新生注册</button>
        </div>
        {err && <div className="aerr">⚠️ {err}</div>}
        <div className="af"><label>学生证号</label><input value={id} onChange={e=>setId(e.target.value)} placeholder={`例：${FIRST_STUDENT_ID}`} maxLength={7} /></div>
        {tab==="register" && <div className="af"><label>真实姓名</label><input value={nm} onChange={e=>setNm(e.target.value)} placeholder="请输入姓名" /></div>}
        <div className="af"><label>密码</label><input type="password" value={pw} onChange={e=>setPw(e.target.value)} placeholder="至少6位" /></div>
        {tab==="register" && <div className="af"><label>确认密码</label><input type="password" value={cpw} onChange={e=>setCpw(e.target.value)} placeholder="再次输入" /></div>}
        <button className="abtn" onClick={tab==="login"?login:register}>{tab==="login"?"🎓 登录学习系统":"📝 立即注册入学"}</button>
        <div className="ahint">{tab==="login" ? <>没有账号？<strong onClick={()=>setTab("register")}>点此注册</strong></> : <>学号从 <strong>{FIRST_STUDENT_ID}</strong> 开始递增</>}</div>
      </div>
    </div>
  );
}

// ─── COMPONENTS ───────────────────────────────────────────────────────────────
function ProgressBar({ label, value, max }) {
  return (
    <div className="pb">
      <div className="pb-meta"><span>{label}</span><span>{value}/{max}</span></div>
      <div className="pb-track"><div className="pb-fill" style={{width:`${Math.min(100,Math.round(value/max*100))}%`}} /></div>
    </div>
  );
}

function VideoModal({ video, watched, onClose, onComplete }) {
  if (!video) return null;
  return (
    <div className="moverlay" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="mbox">
        <div className="mhdr">
          <div>
            <div style={{fontSize:11,color:"#60a5fa",marginBottom:5}}>{video.school} · {video.topic} · {video.level}</div>
            <div style={{fontSize:19,fontWeight:800,marginBottom:4}}>{video.title}</div>
            <div style={{fontSize:12,color:"var(--mu)"}}>{video.teacher} · {video.duration}</div>
          </div>
          <button className="mclose" onClick={onClose}>✕ 关闭</button>
        </div>
        <video className="mvid" controls autoPlay src={video.src} />
        <p style={{fontSize:13,color:"var(--mu)",marginTop:10,lineHeight:1.6}}>{video.summary}</p>
        <div style={{marginTop:12,display:"flex",gap:10}}>
          <button className="pbtn" style={{padding:"9px 18px",fontSize:13}} onClick={()=>{onComplete(video.id);onClose();}}>
            {watched?"✓ 已观看":"✅ 标记已观看"}
          </button>
        </div>
      </div>
    </div>
  );
}

// Sports course modal with images + videos
function SportsModal({ course, onClose }) {
  const pool = sportsVideoPools[course.title] || [];
  const [playing, setPlaying] = useState(null);
  return (
    <div className="moverlay" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="mbox" style={{maxWidth:920}}>
        <div className="mhdr">
          <div>
            <span className="badge-b" style={{marginBottom:8,display:"inline-block"}}>{course.tag}</span>
            <div style={{fontSize:22,fontWeight:800}}>{course.title}</div>
            <div style={{fontSize:13,color:"var(--mu)",marginTop:4}}>{course.desc}</div>
          </div>
          <button className="mclose" onClick={onClose}>✕ 关闭</button>
        </div>
        {playing && (
          <div style={{marginBottom:16}}>
            <div style={{fontSize:13,fontWeight:700,marginBottom:8}}>▶ {playing.title}</div>
            <video className="mvid" controls src={playing.src} autoPlay style={{maxHeight:300}} />
          </div>
        )}
        {pool.length > 0 && (
          <>
            <div style={{fontSize:14,fontWeight:700,marginBottom:10}}>📹 课程视频（{pool.length}节）</div>
            <div className="sv-grid">
              {pool.map((v,i) => (
                <div key={i} className="sv-card" onClick={()=>setPlaying(v)} style={playing?.title===v.title?{borderColor:"var(--a)"}:{}}>
                  <img src={v.img} alt={v.title} className="sv-img" onError={e=>{e.target.style.display="none"}} />
                  <div className="sv-body">
                    <div className="sv-title">{v.title}</div>
                    <div className="sv-play">▶ 点击播放</div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
        <div style={{marginTop:18}}>
          <div style={{fontSize:13,fontWeight:700,marginBottom:8}}>📌 课程章节</div>
          <div style={{display:"flex",flexWrap:"wrap",gap:6}}>{course.lessons.map(l=><span key={l} className="badge-b">{l}</span>)}</div>
        </div>
      </div>
    </div>
  );
}

// Film modal
function FilmModal({ film, onClose }) {
  if (!film) return null;
  return (
    <div className="moverlay" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="mbox">
        <div className="mhdr">
          <div>
            <span className="film-genre" style={{marginBottom:8,display:"inline-block"}}>{film.genre}</span>
            <div style={{fontSize:20,fontWeight:800,marginBottom:4}}>{film.title}</div>
            <div style={{fontSize:12,color:"var(--mu)"}}>{film.year} · 开源 CC 授权</div>
          </div>
          <button className="mclose" onClick={onClose}>✕ 关闭</button>
        </div>
        <video className="mvid" controls autoPlay src={film.src} />
        <p style={{fontSize:13,color:"var(--mu)",marginTop:10,lineHeight:1.6}}>{film.desc}</p>
        {film.wiki && <a href={film.wiki} target="_blank" rel="noreferrer" style={{fontSize:12,color:"var(--a)"}}>📖 Wikipedia 条目 →</a>}
      </div>
    </div>
  );
}

// Wine media modal
function WineModal({ item, onClose }) {
  if (!item) return null;
  return (
    <div className="moverlay" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="mbox">
        <div className="mhdr">
          <div style={{fontSize:18,fontWeight:800}}>{item.title}</div>
          <button className="mclose" onClick={onClose}>✕ 关闭</button>
        </div>
        {item.type==="image"
          ? <img src={item.src} alt={item.title} style={{width:"100%",borderRadius:14,objectFit:"cover",maxHeight:400}} />
          : <video className="mvid" controls autoPlay src={item.src} />
        }
        <p style={{fontSize:13,color:"var(--mu)",marginTop:12,lineHeight:1.6}}>{item.desc}</p>
      </div>
    </div>
  );
}

// Media theory modal
function MediaModal({ item, onClose }) {
  if (!item) return null;
  return (
    <div className="moverlay" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="mbox">
        <div className="mhdr">
          <div><span style={{fontSize:24,marginRight:8}}>{item.thumb}</span><span style={{fontSize:18,fontWeight:800}}>{item.title}</span></div>
          <button className="mclose" onClick={onClose}>✕ 关闭</button>
        </div>
        <video className="mvid" controls autoPlay src={item.src} />
        <p style={{fontSize:13,color:"var(--mu)",marginTop:12,lineHeight:1.6}}>{item.desc}</p>
      </div>
    </div>
  );
}

// Campus Scenery – photos + video
function CampusSection() {
  const [playing, setPlaying] = useState(null);
  return (
    <div className="sec">
      <div className="slabel">Campus Life</div>
      <div className="stitle">虚拟校园风景</div>
      <div className="campus-grid">
        {campusScenery.map((s,i) => (
          <div key={i} className="campus-card">
            {s.type==="image"
              ? <img src={s.src} alt={s.title} className="campus-img" />
              : <video className="campus-vid" src={s.src} poster={s.poster} controls={playing===i} autoPlay={playing===i} onClick={()=>setPlaying(i)} muted={playing!==i} loop={playing===i} />
            }
            <span className="campus-badge">{s.type==="video"?"🎬 视频":"📷 照片"}</span>
            <div className="campus-body">
              <div className="campus-title">{s.title}</div>
              <div className="campus-desc">{s.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── GAMES ────────────────────────────────────────────────────────────────────
function ReactionGame() {
  const [st,setSt]=useState("idle");const [msg,setMsg]=useState("点击开始，等待变绿后立刻点击");const [t0,setT0]=useState(null);const [res,setRes]=useState(null);
  function start(){setSt("waiting");setMsg("等待变绿…");setRes(null);setTimeout(()=>{setSt("ready");setMsg("现在点击！");setT0(Date.now());},1500+Math.random()*2500);}
  function click(){if(st==="ready"&&t0){const d=Date.now()-t0;setRes(d);setSt("done");setMsg(`反应时间：${d} ms`);}else if(st==="waiting"){setSt("idle");setMsg("太早了！重新开始");}}
  return(<div className="game-area"><div style={{fontWeight:700,marginBottom:8}}>⚡ 反应力测试</div><div style={{fontSize:12,color:"var(--mu)",marginBottom:10}}>{msg}</div><div onClick={click} style={{height:110,borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",fontSize:15,fontWeight:700,background:st==="ready"?"#22c55e":"var(--bg)",color:st==="ready"?"#fff":"var(--mu)",transition:"all .2s"}}>{st==="ready"?"⚡ 点这里！":"等待中…"}</div><div style={{marginTop:10,display:"flex",gap:8,alignItems:"center"}}><button className="act-btn" onClick={start}>开始</button>{res&&<span className="badge-b">{res} ms {res<200?"🔥极快":res<300?"👍不错":"💪继续练"}</span>}</div></div>);
}
function MemoryGame() {
  const base=["🎓","📚","🏫","🎥","⚽","🧪","🎨","🚀"];
  const mk=()=>[...base,...base].map((ic,i)=>({id:`${ic}-${i}-${Math.random()}`,ic,fl:false,mt:false})).sort(()=>Math.random()-.5);
  const [cards,setCards]=useState(mk);const [sel,setSel]=useState([]);const [mv,setMv]=useState(0);
  function reset(){setCards(mk());setSel([]);setMv(0);}
  function click(id){
    const c=cards.find(x=>x.id===id);
    if(!c||c.fl||c.mt||sel.length===2)return;
    const upd=cards.map(x=>x.id===id?{...x,fl:true}:x);const nx=[...sel,id];setCards(upd);setSel(nx);
    if(nx.length===2){setMv(m=>m+1);const[a,b]=nx.map(sid=>upd.find(x=>x.id===sid));
      if(a.ic===b.ic){setTimeout(()=>{setCards(p=>p.map(x=>nx.includes(x.id)?{...x,mt:true}:x));setSel([]);},300);}
      else{setTimeout(()=>{setCards(p=>p.map(x=>nx.includes(x.id)?{...x,fl:false}:x));setSel([]);},600);}}
  }
  const done=cards.every(c=>c.mt);
  return(<div className="game-area"><div style={{display:"flex",justifyContent:"space-between",marginBottom:10}}><span style={{fontWeight:700}}>🧠 记忆翻牌</span><span style={{fontSize:12,color:"var(--mu)"}}>步数:{mv}</span></div><div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:6}}>{cards.map(c=><button key={c.id} onClick={()=>click(c.id)} style={{height:52,borderRadius:7,border:"1px solid var(--bd)",background:c.fl||c.mt?"#f1f5f9":"var(--bg)",color:c.fl||c.mt?"#111":"transparent",fontSize:18,cursor:"pointer",transition:"all .15s"}}>{c.fl||c.mt?c.ic:"?"}</button>)}</div><div style={{marginTop:10,display:"flex",gap:8}}><button className="act-btn" onClick={reset}>重置</button>{done&&<span className="badge-g">🎉 全配对成功！</span>}</div></div>);
}
function TypingGame() {
  const sentences=["山河大学是学习的殿堂","传播学是研究信息的科学","电动汽车代表未来出行趋势","航空航天工程需要严谨的态度","生物科技改变人类的未来"];
  const [si,setSi]=useState(0);const [input,setInput]=useState("");const [score,setScore]=useState(0);const [done,setDone]=useState(false);
  const cur=sentences[si];
  function check(v){setInput(v);if(v===cur){setScore(s=>s+1);if(si===sentences.length-1){setDone(true);}else{setSi(s=>s+1);setInput("");}}}
  const pct=Math.round((input.length/cur.length)*100);
  function restart(){setSi(0);setInput("");setScore(0);setDone(false);}
  if(done)return(<div className="game-area"><div style={{fontWeight:700,marginBottom:8}}>⌨️ 打字挑战</div><p style={{fontSize:13,color:"var(--mu)"}}>完成！得分 {score}/{sentences.length}</p><button className="act-btn" onClick={restart}>再来</button></div>);
  return(<div className="game-area"><div style={{display:"flex",justifyContent:"space-between",marginBottom:10}}><span style={{fontWeight:700}}>⌨️ 打字挑战</span><span style={{fontSize:12,color:"var(--mu)"}}>{si+1}/{sentences.length}</span></div><div style={{fontSize:14,fontWeight:600,marginBottom:10,color:"#fff",lineHeight:1.6}}>{cur.split("").map((ch,i)=><span key={i} style={{color:i<input.length?(input[i]===ch?"#34d399":"#f87171"):"var(--tx)"}}>{ch}</span>)}</div><input value={input} onChange={e=>check(e.target.value)} style={{width:"100%",background:"var(--bg)",border:"1px solid var(--bd)",borderRadius:7,padding:"9px 12px",color:"var(--tx)",fontSize:13,outline:"none",fontFamily:"inherit"}} placeholder="在此输入上方文字…" /><div style={{marginTop:8,height:4,background:"var(--bg)",borderRadius:99}}><div style={{height:4,borderRadius:99,background:"linear-gradient(90deg,var(--a),var(--a2))",width:`${pct}%`,transition:"width .1s"}} /></div><div style={{marginTop:6,fontSize:11,color:"var(--mu)"}}>进度：{pct}%</div></div>);
}
function MathGame() {
  function rnd(){const a=Math.floor(Math.random()*20)+1;const b=Math.floor(Math.random()*20)+1;const ops=["+","-","×"];const op=ops[Math.floor(Math.random()*3)];const ans=op==="+"?a+b:op==="-"?a-b:a*b;return{q:`${a} ${op} ${b} = ?`,ans:String(ans)};}
  const [q,setQ]=useState(rnd);const [inp,setInp]=useState("");const [fb,setFb]=useState("");const [sc,setSc]=useState(0);
  function submit(){if(inp.trim()===q.ans){setFb("✅ 正确！");setSc(s=>s+1);}else{setFb(`❌ 答案是 ${q.ans}`);}setTimeout(()=>{setQ(rnd());setInp("");setFb("");},1200);}
  return(<div className="game-area"><div style={{display:"flex",justifyContent:"space-between",marginBottom:10}}><span style={{fontWeight:700}}>🧮 数学闯关</span><span style={{fontSize:12,color:"var(--mu)"}}>得分:{sc}</span></div><div style={{fontSize:22,fontWeight:800,textAlign:"center",margin:"16px 0"}}>{q.q}</div><input value={inp} onChange={e=>setInp(e.target.value)} onKeyDown={e=>e.key==="Enter"&&submit()} style={{width:"100%",background:"var(--bg)",border:"1px solid var(--bd)",borderRadius:7,padding:"9px 12px",color:"var(--tx)",fontSize:16,textAlign:"center",outline:"none",fontFamily:"'Space Mono',monospace"}} placeholder="输入答案后按回车" />{fb&&<div style={{marginTop:8,textAlign:"center",fontSize:14,fontWeight:700}}>{fb}</div>}</div>);
}
function ColorGame() {
  const colors=["#ef4444","#3b82f6","#22c55e","#f59e0b","#8b5cf6","#ec4899","#06b6d4","#f97316"];
  const names={"#ef4444":"红色","#3b82f6":"蓝色","#22c55e":"绿色","#f59e0b":"黄色","#8b5cf6":"紫色","#ec4899":"粉色","#06b6d4":"青色","#f97316":"橙色"};
  const rnd=()=>{const c=colors[Math.floor(Math.random()*colors.length)];const opts=[c,...colors.filter(x=>x!==c).sort(()=>Math.random()-.5).slice(0,3)].sort(()=>Math.random()-.5);return{c,opts};};
  const [q,setQ]=useState(rnd);const [fb,setFb]=useState("");const [sc,setSc]=useState(0);
  function choose(x){if(x===q.c){setFb("✅ 正确！");setSc(s=>s+1);}else{setFb(`❌ 是 ${names[q.c]}`);}setTimeout(()=>{setQ(rnd());setFb("");},1000);}
  return(<div className="game-area"><div style={{display:"flex",justifyContent:"space-between",marginBottom:10}}><span style={{fontWeight:700}}>🎨 颜色闯关</span><span style={{fontSize:12,color:"var(--mu)"}}>得分:{sc}</span></div><div style={{width:80,height:80,borderRadius:12,background:q.c,margin:"0 auto 16px"}} /><div style={{fontSize:13,textAlign:"center",marginBottom:12,color:"var(--mu)"}}>这是什么颜色？</div><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>{q.opts.map((x,i)=><button key={i} onClick={()=>choose(x)} style={{padding:"9px",borderRadius:8,border:"1px solid var(--bd)",background:"var(--bg)",color:"var(--tx)",cursor:"pointer",fontSize:13,fontFamily:"inherit"}}>{names[x]}</button>)}</div>{fb&&<div style={{marginTop:10,textAlign:"center",fontSize:13,fontWeight:700}}>{fb}</div>}</div>);
}

const GAMES = [
  { id:"reaction", label:"⚡ 反应测试", comp: <ReactionGame /> },
  { id:"memory",   label:"🧠 记忆翻牌", comp: <MemoryGame /> },
  { id:"typing",   label:"⌨️ 打字挑战", comp: <TypingGame /> },
  { id:"math",     label:"🧮 数学闯关", comp: <MathGame /> },
  { id:"color",    label:"🎨 颜色闯关", comp: <ColorGame /> },
];

// ─── ACTIVITY CENTER ──────────────────────────────────────────────────────────
function ActivityCenter() {
  const [activeCourse, setActiveCourse] = useState(null);
  const [activeFilm, setActiveFilm] = useState(null);
  const [activeWine, setActiveWine] = useState(null);
  const [activeMedia, setActiveMedia] = useState(null);
  const [gameId, setGameId] = useState("reaction");
  const [actTab, setActTab] = useState("sports");

  const sportsList = [
    { title:"潜水课程", tag:"海洋运动", desc:"学习潜水安全、装备识别、水下沟通与浮力控制。包含12节专属潜水视频。", lessons:["潜水理论","装备使用","耳压平衡","水下信号","开放水域","浮力控制","水下摄影","急救处理"] },
    { title:"游泳课程", tag:"水上运动", desc:"从换气、漂浮到蛙泳自由泳，系统学习含12节游泳视频。", lessons:["水感建立","换气训练","蛙泳基础","自由泳","水中自救","转身技术","耐力训练","竞技游泳"] },
    { title:"攀岩课程", tag:"极限运动", desc:"基础抱石、绳索保护、落点判断与线路阅读，含实战视频教学。", lessons:["攀岩安全","抱石动作","绳结基础","保护技巧","路线挑战","核心力量","户外岩壁","拉伸训练"] },
    { title:"冲浪课程", tag:"海岸运动", desc:"冲浪板基础、划水、起乘、浪况判断与海上安全，配套视频。", lessons:["冲浪装备","划水训练","起板练习","浪况识别","海上安全","转弯进阶"] },
    { title:"瑜伽课程", tag:"身心训练", desc:"呼吸法、柔韧训练、核心稳定与冥想，视频引导练习。", lessons:["呼吸基础","柔韧入门","核心瑜伽","平衡训练","冥想放松","修复体式"] },
    { title:"篮球课程", tag:"团队运动", desc:"运球、投篮、防守到战术配合，篮球技能系统教学视频。", lessons:["基础运球","投篮技术","防守训练","传球配合","挡拆战术","实战演练"] },
    { title:"足球课程", tag:"团队运动", desc:"控球、传球、射门技术与团队战术配合视频教学。", lessons:["控球技术","传球基础","射门训练","战术配合","体能专项","比赛分析"] },
    { title:"乒乓球课程", tag:"室内运动", desc:"正反手技术、发球、步法与实战策略，含慢镜教学视频。", lessons:["正手攻球","反手拨球","发球技术","步法移动","接发球","实战对决"] },
  ];

  const gameComp = GAMES.find(g=>g.id===gameId)?.comp;

  return (
    <div className="sec">
      {activeCourse && <SportsModal course={activeCourse} onClose={()=>setActiveCourse(null)} />}
      {activeFilm && <FilmModal film={activeFilm} onClose={()=>setActiveFilm(null)} />}
      {activeWine && <WineModal item={activeWine} onClose={()=>setActiveWine(null)} />}
      {activeMedia && <MediaModal item={activeMedia} onClose={()=>setActiveMedia(null)} />}

      <div className="slabel">Student Life Center</div>
      <div className="stitle">大学生活动中心</div>
      <div className="tab-nav">
        {[["sports","🏃 体育课程"],["film","🎬 电影赏析"],["wine","🍷 红酒课程"],["media","📡 传媒理论"],["games","🎮 小游戏"]].map(([t,l])=>(
          <button key={t} className={`tab-btn ${actTab===t?"on":""}`} onClick={()=>setActTab(t)}>{l}</button>
        ))}
      </div>

      {actTab==="sports" && (
        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14}}>
          {sportsList.map(c=>(
            <div key={c.title} className="act-card">
              <div className="act-tag">{c.tag}</div>
              <div className="act-title">{c.title}</div>
              <div className="act-desc">{c.desc}</div>
              <div className="act-lessons">{c.lessons.slice(0,4).map(l=><span key={l} className="act-lesson">{l}</span>)}</div>
              <button className="act-btn" onClick={()=>setActiveCourse(c)}>
                {sportsVideoPools[c.title]?"📹 进入观看视频":"📖 进入课程"}
              </button>
            </div>
          ))}
        </div>
      )}

      {actTab==="film" && (
        <div>
          <div style={{fontSize:13,color:"var(--mu)",lineHeight:1.7,marginBottom:16}}>
            以下为 <strong style={{color:"var(--tx)"}}>开源 / 公共领域 / CC 授权电影片库</strong>，均可在站内直接播放，覆盖动画、短片、纪录影像与电影史赏析素材。
          </div>
          <div className="film-grid">
            {FILM_LIBRARY.map((f,i)=>(
              <div key={i} className="film-card" onClick={()=>setActiveFilm(f)}>
                <div className="film-thumb">{f.thumb}</div>
                <div className="film-title">{f.title}</div>
                <div className="film-meta">{f.year} · {f.genre}</div>
                <div className="film-desc">{f.desc}</div>
                <span className="film-genre">▶ 点击观看</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {actTab==="wine" && (
        <div>
          <div style={{fontSize:13,color:"var(--mu)",lineHeight:1.7,marginBottom:16}}>
            葡萄酒文化课程：真实图片与视频素材，带你系统了解红酒品鉴、酿造工艺与侍酒礼仪。
          </div>
          <div className="rm-grid">
            {wineMedia.map((w,i)=>(
              <div key={i} className="rm-card" onClick={()=>setActiveWine(w)}>
                {w.type==="image"
                  ? <img src={w.src} alt={w.title} className="rm-img" onError={e=>e.target.style.display="none"} />
                  : <div className="rm-img" style={{background:"#1e293b",display:"flex",alignItems:"center",justifyContent:"center",fontSize:32}}>🎬</div>
                }
                <div className="rm-body">
                  <div className="rm-title">{w.title}</div>
                  <div className="rm-desc">{w.desc}</div>
                  <span className="rm-badge">{w.type==="image"?"📷 图文讲解":"🎬 视频课程"}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {actTab==="media" && (
        <div>
          <div style={{fontSize:13,color:"var(--mu)",lineHeight:1.7,marginBottom:16}}>
            传媒理论基础课程：从拉斯韦尔到麦克卢汉，系统梳理传播学核心理论，每节含视频讲解。
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14}}>
            {mediaTheoryMedia.map((m,i)=>(
              <div key={i} className="act-card" style={{cursor:"pointer"}} onClick={()=>setActiveMedia(m)}>
                <div style={{fontSize:28,marginBottom:8}}>{m.thumb}</div>
                <div className="act-title" style={{fontSize:15}}>{m.title}</div>
                <div className="act-desc">{m.desc}</div>
                <button className="act-btn" onClick={(e)=>{e.stopPropagation();setActiveMedia(m);}}>▶ 播放课程</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {actTab==="games" && (
        <div>
          <div className="tab-nav" style={{marginBottom:18}}>
            {GAMES.map(g=>(
              <button key={g.id} className={`tab-btn ${gameId===g.id?"on":""}`} onClick={()=>setGameId(g.id)}>{g.label}</button>
            ))}
          </div>
          <div style={{maxWidth:500}}>{gameComp}</div>
        </div>
      )}
    </div>
  );
}

// ─── THESIS SECTION ───────────────────────────────────────────────────────────
function ThesisSection({ drafts, onDraft, onReview, results }) {
  return (
    <div className="th-wrap">
      <div style={{fontSize:11,textTransform:"uppercase",letterSpacing:".2em",color:"var(--a)",marginBottom:8}}>Thesis Center</div>
      <div style={{fontSize:26,fontWeight:800,fontFamily:"Noto Serif SC,serif",marginBottom:8}}>🎓 毕业论文提交与专家评审</div>
      <div style={{fontSize:13,color:"var(--mu)",lineHeight:1.7,marginBottom:4}}>本科1万字 · 硕士3万字 · 博士6–9万字。100位专家评审，<strong style={{color:"#34d399"}}>60票以上赞成方为通过</strong>。</div>
      <div className="th-grid">
        {Object.entries(THESIS_RULES).map(([key,rule])=>{
          const rev=results[key];
          return (
            <div key={key} className="th-card">
              <div className="th-title">{key==="bachelor"?"🎓":key==="master"?"🏅":"🏆"} {rule.label}</div>
              <div className="th-meta">字数：{rule.minWords.toLocaleString()}{rule.maxWords!==rule.minWords?`–${rule.maxWords.toLocaleString()}`:""} 字</div>
              <textarea className="th-ta" value={drafts[key]||""} onChange={e=>onDraft(key,e.target.value)} placeholder={`粘贴或输入${rule.label}正文…`} />
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:8}}>
                <span style={{fontSize:11,color:"var(--mu)"}}>字数：{getWordCount(drafts[key]||"").toLocaleString()}</span>
                <button className="th-btn" onClick={()=>onReview(key)}>📋 提交评审</button>
              </div>
              {rev && (
                <div className="th-res">
                  <div style={{fontWeight:700,fontSize:13,marginBottom:8}}>评审结果</div>
                  <div className="th-row"><span>提交字数</span><span>{rev.wordCount.toLocaleString()}</span></div>
                  <div className="th-row"><span>字数达标</span><span>{rev.meetsWordRange?"✅":"❌"}</span></div>
                  <div className="th-row"><span>赞成票</span><span style={{color:"#34d399"}}>{rev.approveVotes}/100</span></div>
                  <div className="th-row"><span>反对票</span><span style={{color:"#f87171"}}>{rev.rejectVotes}/100</span></div>
                  <div className="th-row" style={{borderBottom:"none"}}><span>最终结论</span><span className={rev.passed?"th-pass":"th-fail"}>{rev.passed?"🎉 通过！":"💔 未通过"}</span></div>
                  <div style={{fontSize:11,color:"var(--mu)",marginTop:10,marginBottom:6}}>100位专家投票</div>
                  <div className="exp-grid">
                    {Array.from({length:100},(_,i)=>{
                      const ok=i<rev.approveVotes;
                      return <div key={i} className="exp-dot" style={{background:ok?"rgba(52,211,153,.3)":"rgba(248,113,113,.3)",border:`1px solid ${ok?"rgba(52,211,153,.5)":"rgba(248,113,113,.5)"}`}}>{ok?"✓":"✗"}</div>;
                    })}
                  </div>
                  <div style={{display:"flex",gap:12,marginTop:8,fontSize:11}}>
                    <span style={{color:"#34d399"}}>■ 赞成 ({rev.approveVotes})</span>
                    <span style={{color:"#f87171"}}>■ 反对 ({rev.rejectVotes})</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── SCHOOL DETAIL ────────────────────────────────────────────────────────────
function SchoolDetail({ school, watchedIds, onBack, onWatch, notes, onNote, drafts, onDraft, onReview, reviewResults, totalWatched, certClaims, onClaim }) {
  const [tab, setTab] = useState("videos");
  const [vq, setVq] = useState("");
  const [page, setPage] = useState(0);
  const [playing, setPlaying] = useState(null);
  const PS = 24;
  const ws = useMemo(()=>new Set(watchedIds),[watchedIds]);
  const here = school.videos.filter(v=>ws.has(v.id)).length;
  const filtered = useMemo(()=>{
    const kw=vq.trim().toLowerCase();
    return kw?school.videos.filter(v=>[v.title,v.teacher,v.topic,v.level].join(" ").toLowerCase().includes(kw)):school.videos;
  },[school,vq]);
  const totalPages=Math.ceil(filtered.length/PS);
  const pageVids=filtered.slice(page*PS,(page+1)*PS);
  const deg=getDegreeStatus(totalWatched);
  const next=getNextGoal(totalWatched);

  return (
    <div className="w">
      <VideoModal video={playing} watched={playing?ws.has(playing.id):false} onClose={()=>setPlaying(null)} onComplete={id=>{onWatch(id);}} />
      <div className="hdr"><div className="hdr-i">
        <div className="hdr-b"><h1>山河大学 · {school.name}</h1><p>720节视频课程</p></div>
        <div className="hdr-r"><span className="sbadge">{here}/720</span><button onClick={onBack} className="lbtn">← 返回首页</button></div>
      </div></div>

      {/* Banner */}
      <div style={{position:"relative",overflow:"hidden"}}>
        <img src={school.banner} alt={school.name} style={{width:"100%",height:300,objectFit:"cover",opacity:.35,display:"block"}} />
        <div style={{position:"absolute",inset:0,background:"linear-gradient(to top,var(--bg) 30%,transparent)"}} />
        <div style={{position:"absolute",bottom:0,left:0,right:0,maxWidth:1280,margin:"0 auto",padding:"0 24px 28px"}}>
          <span className="badge-b" style={{marginBottom:10,display:"inline-block"}}>{school.icon} {school.name}</span>
          <div style={{fontFamily:"Noto Serif SC,serif",fontSize:44,fontWeight:900,marginBottom:6}}>{school.name}</div>
          <div style={{fontSize:15,color:"var(--mu)"}}>{school.hero}</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10,marginTop:14}}>
            {[["本院已观看",`${here}/720`],["累计观看",totalWatched],["院长",`${school.deanEmoji} ${school.deanName}`]].map(([l,v])=>(
              <div key={l} style={{background:"rgba(255,255,255,.07)",borderRadius:9,padding:"11px 14px",fontSize:13}}><span style={{color:"var(--mu)"}}>{l}：</span><strong>{v}</strong></div>
            ))}
          </div>
        </div>
      </div>

      <div className="sec">
        {/* Dean */}
        <div className="card" style={{display:"flex",gap:18,alignItems:"center",marginBottom:28,background:`linear-gradient(135deg,rgba(59,130,246,.05),rgba(139,92,246,.05))`}}>
          <div style={{fontSize:56,flexShrink:0}}>{school.deanEmoji}</div>
          <div><div style={{fontSize:11,color:"var(--mu)",textTransform:"uppercase",letterSpacing:".1em",marginBottom:3}}>学院院长</div><div style={{fontSize:20,fontWeight:800,marginBottom:3}}>{school.deanName}</div><div style={{fontSize:13,color:"var(--mu)"}}>{school.deanDesc}</div></div>
        </div>

        {/* Progress */}
        <div className="card" style={{marginBottom:28}}>
          <div style={{fontSize:15,fontWeight:700,marginBottom:14}}>🎯 学位进度</div>
          <ProgressBar label="本科证书 (180)" value={Math.min(totalWatched,180)} max={180} />
          <ProgressBar label="硕士证书 (360)" value={Math.min(totalWatched,360)} max={360} />
          <ProgressBar label="博士证书 (720)" value={Math.min(totalWatched,720)} max={720} />
          <div style={{marginTop:10,padding:"9px 13px",background:"var(--bg)",borderRadius:8,fontSize:12,color:"var(--mu)"}}>下一目标：{next.label}，还需 <strong style={{color:"#60a5fa"}}>{next.remaining}</strong> 个视频</div>
        </div>

        {/* Certs */}
        <div className="g3" style={{marginBottom:28}}>
          {[{key:"bachelor",label:"本科毕业证书",icon:"🎓",need:180},{key:"master",label:"硕士毕业证书",icon:"🏅",need:360},{key:"doctor",label:"博士毕业证书",icon:"🏆",need:720}].map(c=>(
            <div key={c.key} className={`cert-card ${deg[c.key]?"cert-unlocked":""}`}>
              <div style={{fontSize:36,marginBottom:8}}>{c.icon}</div>
              <div style={{fontSize:16,fontWeight:700,marginBottom:5}}>{c.label}</div>
              <div style={{fontSize:12,color:"var(--mu)",marginBottom:12}}>{Math.min(totalWatched,c.need)}/{c.need}</div>
              {deg[c.key]
                ? <button className="cert-claim" onClick={()=>onClaim(c.key)}>{certClaims[c.key]?"✅ 已领取":"🎉 领取证书"}</button>
                : <div style={{fontSize:12,color:"var(--mu)"}}>还差 {c.need-totalWatched} 个</div>}
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="tab-nav">
          {[["videos","📹 720节视频"],["knowledge","📚 知识图谱"],["notes","✏️ 学习笔记"],["thesis","🎓 论文评审"]].map(([t,l])=>(
            <button key={t} className={`tab-btn ${tab===t?"on":""}`} onClick={()=>setTab(t)}>{l}</button>
          ))}
        </div>

        {tab==="videos" && (
          <>
            <div style={{display:"flex",gap:12,marginBottom:18,alignItems:"center"}}>
              <input className="srch" style={{flex:1}} value={vq} onChange={e=>{setVq(e.target.value);setPage(0);}} placeholder="搜索视频、老师、主题…" />
              <span style={{fontSize:12,color:"var(--mu)",whiteSpace:"nowrap"}}>{filtered.length} 个</span>
            </div>
            <div className="vgrid">
              {pageVids.map(v=>(
                <div key={v.id} className="vcard">
                  <div className="vcard-top"><span className="vtag">{v.topic} · {v.level}</span>{ws.has(v.id)&&<span className="vwatched">✓ 已看</span>}</div>
                  <div className="vtitle">{v.title}</div>
                  <div className="vmeta">{v.teacher} · {v.duration}</div>
                  <button className="vplay" onClick={()=>setPlaying(v)}>▶ 播放</button>
                </div>
              ))}
            </div>
            <div className="pag">
              {Array.from({length:totalPages},(_,i)=>(
                <button key={i} className={`pg ${page===i?"on":""}`} onClick={()=>setPage(i)}>{i+1}</button>
              ))}
            </div>
          </>
        )}
        {tab==="knowledge" && (
          <>
            <div style={{fontSize:14,fontWeight:700,marginBottom:12}}>📌 核心知识点</div>
            <div className="g3" style={{marginBottom:22}}>{school.knowledge.map(k=><div key={k} className="card" style={{fontSize:13}}>{k}</div>)}</div>
            <div style={{fontSize:14,fontWeight:700,marginBottom:12}}>📖 课程列表</div>
            <div className="g3">{school.courses.map(c=><div key={c} className="card" style={{fontSize:13,fontWeight:600}}>{c}</div>)}</div>
          </>
        )}
        {tab==="notes" && (
          <>
            <div style={{fontSize:14,fontWeight:700,marginBottom:10}}>✏️ {school.name}学习笔记</div>
            <textarea className="notes-ta" value={notes[school.name]||""} onChange={e=>onNote(school.name,e.target.value)} placeholder="记录学习要点、感悟和复习提纲…" />
          </>
        )}
        {tab==="thesis" && <ThesisSection drafts={drafts} onDraft={onDraft} onReview={onReview} results={reviewResults} />}
      </div>
      <ActivityCenter />
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function ShanheUniversity() {
  const schools = useMemo(() => buildSchools(), []);
  const [user, setUser] = useState(() => ls("sh_user", null));
  const [sel, setSel] = useState(null);
  const [q, setQ] = useState("");
  const [watched, setWatched] = useState(() => ls("sh_watched", []));
  const [favs, setFavs] = useState(() => ls("sh_favs", []));
  const [notes, setNotes] = useState(() => ls("sh_notes", {}));
  const [drafts, setDrafts] = useState(() => ls("sh_drafts", { bachelor:"", master:"", doctor:"" }));
  const [revs, setRevs] = useState(() => ls("sh_revs", {}));
  const [certs, setCerts] = useState(() => ls("sh_certs", {}));

  useEffect(()=>{ lsSet("sh_user",user); },[user]);
  useEffect(()=>{ lsSet("sh_watched",watched); },[watched]);
  useEffect(()=>{ lsSet("sh_favs",favs); },[favs]);
  useEffect(()=>{ lsSet("sh_notes",notes); },[notes]);
  useEffect(()=>{ lsSet("sh_drafts",drafts); },[drafts]);
  useEffect(()=>{ lsSet("sh_revs",revs); },[revs]);
  useEffect(()=>{ lsSet("sh_certs",certs); },[certs]);

  const ws = useMemo(()=>new Set(watched),[watched]);
  const total = watched.length;
  const deg = getDegreeStatus(total);
  const next = getNextGoal(total);
  const wmap = useMemo(()=>{const m={};schools.forEach(s=>{m[s.name]=s.videos.filter(v=>ws.has(v.id)).length;});return m;},[schools,ws]);
  const filtered = useMemo(()=>{const kw=q.trim().toLowerCase();return kw?schools.filter(s=>[s.name,s.desc,...s.courses,...s.knowledge].join(" ").toLowerCase().includes(kw)):schools;},[q,schools]);

  if (!user) return <><style>{CSS}</style><AuthScreen onLogin={u=>{setUser(u);lsSet("sh_user",u);}} /></>;

  const active = sel ? schools.find(s=>s.name===sel) : null;
  if (active) return (
    <><style>{CSS}</style>
    <SchoolDetail
      school={active} watchedIds={watched} onBack={()=>setSel(null)}
      onWatch={id=>setWatched(p=>p.includes(id)?p:[...p,id])}
      notes={notes} onNote={(k,v)=>setNotes(p=>({...p,[k]:v}))}
      drafts={drafts} onDraft={(k,v)=>setDrafts(p=>({...p,[k]:v}))}
      onReview={k=>setRevs(p=>({...p,[k]:simulateExpertReview(drafts[k]||"",k)}))}
      reviewResults={revs} totalWatched={total}
      certClaims={certs} onClaim={k=>setCerts(p=>({...p,[k]:true}))}
    /></>
  );

  return (
    <><style>{CSS}</style>
    <div className="w">
      {/* HEADER */}
      <div className="hdr"><div className="hdr-i">
        <div className="hdr-b"><h1>山河大学</h1><p>Shanhe University · 学你想学的一切</p></div>
        <div className="hdr-r">
          <span className="sbadge">🎓 {user.id}</span>
          <span style={{fontSize:13,color:"var(--mu)"}}>你好，{user.name}</span>
          <button className="lbtn" onClick={()=>{setUser(null);lsSet("sh_user",null);}}>退出</button>
        </div>
      </div></div>

      {/* HERO */}
      <div className="hero">
        <div className="hero-bg"/>
        <div className="hero-i">
          <div>
            <div className="hero-tag">🏛️ 面向未来的综合在线大学平台</div>
            <h1>在 <span>山河大学</span><br/>学你想学的知识</h1>
            <p className="hero-desc">10大学院 · 每院720节视频 · 本硕博证书体系 · 体育课程 · 开源电影 · 论文百人评审</p>
            <div className="hero-btns">
              <button className="pbtn" onClick={()=>setSel(schools[0].name)}>🚀 开始学习</button>
              <button className="obtn" onClick={()=>document.getElementById("schools")?.scrollIntoView({behavior:"smooth"})}>📚 浏览学院</button>
            </div>
            <div className="stats">
              {[["10","学院数量"],["720","每院视频"],["7200","总视频量"],["本硕博","证书体系"]].map(([v,l])=>(
                <div key={l} className="scard"><div className="scard-v">{v}</div><div className="scard-l">{l}</div></div>
              ))}
            </div>
          </div>
          <div className="hero-cards">
            {[{t:"学位规则",h:"视频解锁学位证书",p:"本科180 · 硕士360 · 博士720视频"},{t:"学生证号",h:`你的学号：${user.id}`,p:`首位学士号 ${FIRST_STUDENT_ID}，依次递增`},{t:"论文评审",h:"100位专家 · 60票通过",p:"提交后展示逐票可视化，60票赞成才算通过"}].map(c=>(
              <div key={c.t} className="hcard"><div className="hcard-t">{c.t}</div><h3>{c.h}</h3><p>{c.p}</p></div>
            ))}
          </div>
        </div>
      </div>

      {/* DEANS */}
      <div className="sec">
        <div className="slabel">Faculty</div>
        <div className="stitle">各学院院长</div>
        <div className="dean-grid">
          {schools.map(s=>(
            <div key={s.name} className="dean-card">
              <div className="dean-av" style={{background:`${s.deanColor}22`,border:`2px solid ${s.deanColor}44`}}>{s.deanEmoji}</div>
              <div className="dean-nm">{s.deanName}</div>
              <div className="dean-sc">{s.name}学院</div>
              <div className="dean-dc">{s.deanDesc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* CAMPUS */}
      <CampusSection />

      {/* SCHOOLS */}
      <div className="sec" id="schools">
        <div className="slabel">Schools & Videos</div>
        <div className="stitle">10大学院 · 每院720节视频</div>
        <div style={{marginTop:18,marginBottom:22}}><input className="srch" value={q} onChange={e=>setQ(e.target.value)} placeholder="搜索学院、课程、知识点…" /></div>
        <div className="sg">
          {filtered.map(s=>(
            <div key={s.name} className="scard2" onClick={()=>setSel(s.name)}>
              <div className="scard2-top">
                <span style={{fontSize:32}}>{s.icon}</span>
                <span style={{fontSize:10,color:"var(--mu)",background:"rgba(255,255,255,.05)",border:"1px solid var(--bd)",borderRadius:18,padding:"3px 9px"}}>720 节</span>
              </div>
              <div className="scard2-nm">{s.name}</div>
              <div className="scard2-desc">{s.desc}</div>
              <div className="scard2-prog">已观看 {wmap[s.name]||0}/720</div>
              <div className="pb-track" style={{marginBottom:10}}><div className="pb-fill" style={{width:`${Math.round(((wmap[s.name]||0)/720)*100)}%`}} /></div>
              <div className="stags">{s.courses.slice(0,4).map(c=><span key={c} className="stag">{c}</span>)}</div>
              <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:10}}><span style={{fontSize:18}}>{s.deanEmoji}</span><span style={{fontSize:11,color:"var(--mu)"}}>{s.deanName}</span></div>
              <button className="sentry">进入学院 →</button>
            </div>
          ))}
        </div>
      </div>

      {/* MY PROGRESS */}
      <div className="sec">
        <div className="slabel">My Progress</div>
        <div className="stitle">我的学习进度</div>
        <div className="g2" style={{marginTop:22}}>
          <div className="card">
            <div style={{fontWeight:700,marginBottom:14}}>🎯 学位进度</div>
            <ProgressBar label="本科证书 (180)" value={Math.min(total,180)} max={180} />
            <ProgressBar label="硕士证书 (360)" value={Math.min(total,360)} max={360} />
            <ProgressBar label="博士证书 (720)" value={Math.min(total,720)} max={720} />
            <div style={{marginTop:10,padding:"9px 13px",background:"var(--bg)",borderRadius:8,fontSize:12,color:"var(--mu)"}}>下一目标：{next.label}，还需 <strong style={{color:"#60a5fa"}}>{next.remaining}</strong> 个</div>
          </div>
          <div className="card">
            <div style={{fontWeight:700,marginBottom:14}}>📊 学习统计</div>
            {[["总观看视频",`${total} 个`],["已收藏",`${favs.length} 个`],["学号",user.id],["姓名",user.name]].map(([l,v])=>(
              <div key={l} style={{display:"flex",justifyContent:"space-between",padding:"9px 12px",background:"var(--bg)",borderRadius:8,fontSize:13,marginBottom:8}}>
                <span style={{color:"var(--mu)"}}>{l}</span><strong>{v}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* THESIS */}
      <div className="sec">
        <ThesisSection drafts={drafts} onDraft={(k,v)=>setDrafts(p=>({...p,[k]:v}))} onReview={k=>setRevs(p=>({...p,[k]:simulateExpertReview(drafts[k]||"",k)}))} results={revs} />
      </div>

      {/* ACTIVITY */}
      <ActivityCenter />

      {/* FOOTER */}
      <div className="ft">
        <div style={{fontFamily:"Noto Serif SC,serif",fontSize:18,fontWeight:900,marginBottom:6,background:"linear-gradient(135deg,#60a5fa,#a78bfa)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>山河大学</div>
        <div>Shanhe University · 学你想学的一切 · 10大学院 · 7200节视频 · 开源电影 · 专家评审论文系统</div>
      </div>
    </div>
    </>
  );
}

