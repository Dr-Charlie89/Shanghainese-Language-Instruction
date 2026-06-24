// =============================================
// 上海话影视作品数据库
// =============================================
const FILMS_DATA = [

  // ========== 经典电影 ==========
  {
    id: 1, title: "乌鸦与麻雀", year: 1949, type: "电影",
    director: "郑君里", cast: ["赵丹", "吴茵", "上官云珠", "孙道临"],
    desc: "以上海弄堂为背景，大量沪语对白，展现解放前夕上海市民生活。被誉为中国现实主义电影的经典之作。",
    tags: ["黑白", "现实主义", "弄堂", "解放前"], featured: true, rating: 9.3
  },
  {
    id: 2, title: "三毛流浪记", year: 1949, type: "电影",
    director: "赵明 / 严恭", cast: ["王龙基", "关宏达"],
    desc: "根据张乐平漫画改编，以上海为背景，沪语贯穿全片，展现旧上海孤儿的辛酸生活。",
    tags: ["黑白", "儿童", "旧上海"], featured: true, rating: 8.8
  },
  {
    id: 3, title: "股票风波", year: 1990, type: "电影",
    director: "徐苏灵", cast: ["王汝刚", "李九松"],
    desc: "反映1990年代初上海股票热潮，纯正上海话喜剧，王汝刚主演，笑料十足，是学习沪语日常口语的极佳素材。",
    tags: ["喜剧", "1990年代", "股票"], featured: true, rating: 8.5
  },
  {
    id: 4, title: "72家房客", year: 1963, type: "电影",
    director: "王为一", cast: ["上官云珠", "葛存壮", "沈扬"],
    desc: "广东话版本的著名喜剧，后被改编为上海话版本。展现大杂院市民生活，语言生动活泼。",
    tags: ["喜剧", "市民生活"], featured: false, rating: 8.2
  },
  {
    id: 5, title: "芙蓉镇", year: 1987, type: "电影",
    director: "谢晋", cast: ["刘晓庆", "姜文"],
    desc: "谢晋导演名作，部分对白使用上海方言，展现特殊历史时期小镇生活。",
    tags: ["历史", "名作"], featured: false, rating: 9.2
  },
  {
    id: 6, title: "海上旧梦", year: 1950, type: "电影",
    director: "汤晓丹", cast: ["石挥", "蒋天流"],
    desc: "石挥主演，展现旧上海社会百态，沪语对白真实地道。",
    tags: ["黑白", "旧上海"], featured: false, rating: 8.0
  },
  {
    id: 7, title: "我这一辈子", year: 1950, type: "电影",
    director: "石挥", cast: ["石挥"],
    desc: "石挥自导自演，根据老舍小说改编，沪语版本广为流传。",
    tags: ["黑白", "文学改编"], featured: false, rating: 9.0
  },
  {
    id: 8, title: "沪上烟云", year: 1994, type: "电影",
    director: "张建亚", cast: ["葛优", "许晴"],
    desc: "展现上海近代史，大量地道沪语对白，是了解老上海风情的影片。",
    tags: ["历史", "近代"], featured: false, rating: 7.8
  },
  {
    id: 9, title: "没有航标的河流", year: 1983, type: "电影",
    director: "吴天明", cast: ["梁盛基", "孟克"],
    desc: "部分以上海话为语言背景，展现城市与乡村的矛盾冲突。",
    tags: ["1980年代"], featured: false, rating: 7.5
  },
  {
    id: 10, title: "喜盈门", year: 1981, type: "电影",
    director: "赵焕章", cast: ["王书勤", "张辛燕"],
    desc: "上海题材农村喜剧片，多处使用上海话方言，展现家庭伦理。",
    tags: ["喜剧", "1980年代"], featured: false, rating: 8.1
  },
  {
    id: 11, title: "大李小李和老李", year: 1962, type: "电影",
    director: "谢晋", cast: ["刘侠声", "张雁"],
    desc: "谢晋喜剧代表作，上海工厂题材，沪语方言贯穿全片，轻松幽默。",
    tags: ["喜剧", "黑白", "工厂"], featured: false, rating: 8.4
  },
  {
    id: 12, title: "今天我休息", year: 1959, type: "电影",
    director: "鲁韧", cast: ["仲星火", "韩焱"],
    desc: "以上海为背景的喜剧，沪语对白生动，展现上海普通市民的日常生活。",
    tags: ["喜剧", "黑白", "市民生活"], featured: false, rating: 8.6
  },
  {
    id: 13, title: "上海屋檐下", year: 1948, type: "电影",
    director: "郑君里", cast: ["赵丹", "白杨"],
    desc: "根据夏衍话剧改编，以上海里弄为背景，大量地道沪语，展现抗战时期上海底层市民生活。",
    tags: ["黑白", "话剧改编", "弄堂"], featured: false, rating: 8.7
  },
  {
    id: 14, title: "假凤虚凰", year: 1947, type: "电影",
    director: "黄佐临", cast: ["石挥", "李丽华"],
    desc: "黄佐临导演的喜剧，石挥主演，沪语版本流传甚广，讽刺上流社会虚伪风气。",
    tags: ["黑白", "喜剧", "讽刺"], featured: false, rating: 8.9
  },
  {
    id: 15, title: "永不消逝的电波", year: 1958, type: "电影",
    director: "王苹", cast: ["孙道临", "袁霞"],
    desc: "经典革命题材电影，以上海为主要场景，部分对白使用上海话，孙道临表演精湛。",
    tags: ["黑白", "革命题材"], featured: false, rating: 9.1
  },
  {
    id: 16, title: "爱情神话", year: 2021, type: "电影",
    director: "邵艺辉", cast: ["徐峥", "马伊琍", "吴越", "倪虹洁"],
    desc: "全程上海话对白，讲述上海中年人的情感生活，是近年来最纯正的沪语电影，获豆瓣高分好评。",
    tags: ["现代", "爱情", "全沪语"], featured: true, rating: 8.4
  },
  {
    id: 17, title: "繁花", year: 2023, type: "电影/剧集",
    director: "王家卫", cast: ["胡歌", "马伊琍", "唐嫣", "游本昌"],
    desc: "王家卫执导，改编自金宇澄同名小说，展现1990年代上海商业繁华，沪语版本尤为地道精彩。",
    tags: ["现代", "1990年代", "商业", "全沪语"], featured: true, rating: 8.6
  },
  {
    id: 18, title: "长恨歌", year: 2005, type: "电影",
    director: "关锦鹏", cast: ["郑秀文", "梁家辉", "胡军"],
    desc: "改编自王安忆小说，以上海为背景，横跨数十年，展现上海女性命运，部分使用上海话。",
    tags: ["文学改编", "女性", "上海史"], featured: false, rating: 7.6
  },
  {
    id: 19, title: "申曲风云", year: 1988, type: "电影",
    director: "黄蜀芹", cast: ["朱曼芳"],
    desc: "以沪剧为题材，展现申曲艺人的生活，沪语对白自然真实。",
    tags: ["沪剧", "1980年代"], featured: false, rating: 7.9
  },
  {
    id: 20, title: "海上传奇", year: 2010, type: "纪录片",
    director: "贾樟柯", cast: ["费明仪", "侯孝贤", "赵涛"],
    desc: "贾樟柯执导的上海纪录片，采访多位与上海有渊源的人士，含大量上海话采访素材。",
    tags: ["纪录片", "历史"], featured: false, rating: 8.0
  },

  // ========== 经典电视剧 ==========
  {
    id: 21, title: "孽债", year: 1995, type: "电视剧",
    director: "朱枫", cast: ["李纯", "杨昆", "刘大印"],
    desc: "上海话电视剧的标杆之作！讲述云南知青后代来沪寻亲的故事。主题曲'美丽的西双版纳'家喻户晓，全程沪语，是学习上海话的最佳教材之一。",
    tags: ["知青", "家庭", "全沪语", "经典"], featured: true, rating: 9.4
  },
  {
    id: 22, title: "上海一家人", year: 1991, type: "电视剧",
    director: "严汝娴", cast: ["梁波罗", "丁嘉莉"],
    desc: "展现上海普通家庭几十年变迁，全程沪语对白，生活气息浓厚，是了解上海市民文化的重要影视作品。",
    tags: ["家庭", "全沪语", "1990年代"], featured: true, rating: 8.9
  },
  {
    id: 23, title: "儿女情长", year: 1998, type: "电视剧",
    director: "郭靖宇", cast: ["赵雅芝", "何赛飞"],
    desc: "上海家庭伦理剧，大量沪语对白，展现上海弄堂里几代人的情感纠葛。",
    tags: ["家庭", "沪语"], featured: false, rating: 8.5
  },
  {
    id: 24, title: "王贵与安娜", year: 2008, type: "电视剧",
    director: "滕华涛", cast: ["涂松岩", "江珊"],
    desc: "展现上海知识分子家庭生活，包含地道上海话场景，反映改革开放时代上海家庭变迁。",
    tags: ["家庭", "知识分子", "改革开放"], featured: false, rating: 8.3
  },
  {
    id: 25, title: "蜗居", year: 2009, type: "电视剧",
    director: "滕华涛", cast: ["海清", "文章", "张嘉益"],
    desc: "以上海为背景的都市剧，部分场景使用上海话，展现大城市房价压力下的都市生活。",
    tags: ["都市", "现实主义"], featured: false, rating: 8.5
  },
  {
    id: 26, title: "家有儿女", year: 2004, type: "电视剧",
    director: "魏国彬", cast: ["高亚麟", "宋丹丹"],
    desc: "部分以上海为背景，含沪语元素，展现重组家庭的温馨生活。",
    tags: ["喜剧", "家庭"], featured: false, rating: 8.7
  },
  {
    id: 27, title: "上海滩", year: 1980, type: "电视剧",
    director: "招振强", cast: ["周润发", "赵雅芝", "吕良伟"],
    desc: "香港TVB经典剧，以上海为背景，部分使用上海话元素，主题曲传唱至今，展现民国上海帮派风云。",
    tags: ["民国", "经典", "港剧"], featured: true, rating: 9.2
  },
  {
    id: 28, title: "新上海滩", year: 1996, type: "电视剧",
    director: "韦家辉", cast: ["陈松伶", "吕颂贤"],
    desc: "上海滩翻拍版，以上海话为主要语言之一，展现民国上海商业与帮派文化。",
    tags: ["民国", "翻拍"], featured: false, rating: 8.0
  },
  {
    id: 29, title: "流金岁月", year: 2020, type: "电视剧",
    director: "沈严", cast: ["刘诗诗", "倪妮"],
    desc: "改编自亦舒小说，以上海为主要场景，部分对白含上海话元素，展现现代都市女性生活。",
    tags: ["都市", "女性", "现代"], featured: false, rating: 7.5
  },
  {
    id: 30, title: "大上海", year: 2012, type: "电视剧",
    director: "高希希", cast: ["陈龙", "袁姗姗"],
    desc: "以上海为背景的民国年代剧，包含上海话元素，展现民国时期上海商业与政治风云。",
    tags: ["民国", "历史"], featured: false, rating: 7.6
  },
  {
    id: 31, title: "情深深雨濛濛", year: 2001, type: "电视剧",
    director: "刘雪华", cast: ["赵薇", "古巨基", "林心如"],
    desc: "以民国上海为背景，部分场景含上海话，展现民国大家族的爱恨情仇。",
    tags: ["民国", "爱情"], featured: false, rating: 8.2
  },
  {
    id: 32, title: "上海的早晨", year: 2004, type: "电视剧",
    director: "冯欣", cast: ["唐国强", "岳红"],
    desc: "根据周而复小说改编，展现解放初期上海工商业改造，含大量地道沪语对白。",
    tags: ["历史", "沪语", "建国初期"], featured: false, rating: 8.1
  },
  {
    id: 33, title: "危机四伏", year: 2012, type: "电视剧",
    director: "徐纪周", cast: ["张丰毅", "王志飞"],
    desc: "上海题材谍战剧，部分场景以沪语呈现，展现建国初期上海的谍报活动。",
    tags: ["谍战", "历史"], featured: false, rating: 7.8
  },
  {
    id: 34, title: "旗袍", year: 2011, type: "电视剧",
    director: "李欣", cast: ["关咏荷", "吴秀波"],
    desc: "以旗袍为线索展现民国上海风情，含沪语元素，画面精美。",
    tags: ["民国", "旗袍", "女性"], featured: false, rating: 7.7
  },
  {
    id: 35, title: "啊！摇篮", year: 1979, type: "电视剧",
    director: "桑弧", cast: ["张瑜", "陈述"],
    desc: "早期上海电视剧，含地道上海话，展现延安托儿所的故事。",
    tags: ["历史", "早期"], featured: false, rating: 7.9
  },
  {
    id: 36, title: "红色", year: 2014, type: "电视剧",
    director: "杨阳", cast: ["张鲁一", "李小冉"],
    desc: "以上海为背景的民国谍战剧，部分对白使用沪语，展现1930年代上海地下工作者的故事。",
    tags: ["民国", "谍战"], featured: false, rating: 8.8
  },
  {
    id: 37, title: "上海女子图鉴", year: 2018, type: "电视剧",
    director: "梁山", cast: ["马伊琍"],
    desc: "讲述上海外来女性奋斗史，部分使用沪语，反映现代上海都市生活与奋斗精神。",
    tags: ["都市", "女性", "现代", "奋斗"], featured: false, rating: 7.6
  },
  {
    id: 38, title: "小欢喜", year: 2019, type: "电视剧",
    director: "汪俊", cast: ["黄磊", "海清", "陶虹"],
    desc: "以上海高考家庭为背景，部分含上海话元素，展现都市教育压力下的家庭生活。",
    tags: ["家庭", "教育", "现代"], featured: false, rating: 8.4
  },
  {
    id: 39, title: "我的前半生", year: 2017, type: "电视剧",
    director: "沈严", cast: ["马伊琍", "靳东", "袁泉"],
    desc: "以上海为背景的都市剧，部分场景含沪语，展现现代上海女性的成长与蜕变。",
    tags: ["都市", "女性", "现代"], featured: false, rating: 7.9
  },
  {
    id: 40, title: "安家", year: 2020, type: "电视剧",
    director: "滕华涛", cast: ["孙俪", "罗晋"],
    desc: "以上海房产中介为题材，部分沪语对白，展现上海各阶层购房生活百态。",
    tags: ["都市", "现实主义", "现代"], featured: false, rating: 7.3
  },

  // ========== 喜剧/滑稽戏 ==========
  {
    id: 41, title: "滑稽王小毛", year: 1987, type: "喜剧",
    director: "吴文伦", cast: ["王汝刚", "毛猛达"],
    desc: "上海滑稽戏经典系列，王汝刚与毛猛达主演，全程纯正上海话，是学习沪语口语最好的素材之一，笑料不断。",
    tags: ["滑稽戏", "全沪语", "经典", "喜剧"], featured: true, rating: 9.5
  },
  {
    id: 42, title: "路灯下的小姑娘", year: 1985, type: "喜剧",
    director: "桑弧", cast: ["梁波罗", "韩非"],
    desc: "上海话喜剧，以上海弄堂为背景，展现小人物的喜怒哀乐，沪语生动有趣。",
    tags: ["喜剧", "弄堂", "全沪语"], featured: false, rating: 8.7
  },
  {
    id: 43, title: "哎哟爸爸", year: 2003, type: "喜剧",
    director: "王汝刚", cast: ["王汝刚", "毛猛达", "沈荣海"],
    desc: "王汝刚主演的上海话喜剧电影，全程纯正沪语，展现上海家庭亲情与代际关系。",
    tags: ["喜剧", "家庭", "全沪语"], featured: false, rating: 8.3
  },
  {
    id: 44, title: "开心公寓", year: 1996, type: "喜剧",
    director: "石磊", cast: ["王汝刚", "毛猛达"],
    desc: "以上海公寓为背景的喜剧系列，全程上海话，反映1990年代上海市民的生活点滴。",
    tags: ["喜剧", "1990年代", "全沪语"], featured: false, rating: 8.2
  },
  {
    id: 45, title: "性感警察", year: 1994, type: "喜剧",
    director: "潘文展", cast: ["王汝刚"],
    desc: "上海话情景喜剧，王汝刚主演，轻松幽默，沪语口语丰富地道。",
    tags: ["喜剧", "1990年代", "全沪语"], featured: false, rating: 7.8
  },
  {
    id: 46, title: "七十二家房客（沪语版）", year: 1994, type: "喜剧",
    director: "洪信波", cast: ["王汝刚", "沈荣海", "毛猛达"],
    desc: "经典《七十二家房客》的上海话改编版，在上海本地广受欢迎，是学习上海话的绝佳素材。",
    tags: ["喜剧", "改编", "全沪语", "弄堂"], featured: true, rating: 9.0
  },
  {
    id: 47, title: "笑林宝库", year: 1985, type: "喜剧",
    director: "上海人民滑稽剧团", cast: ["姚慕双", "周柏春", "笑嘻嘻"],
    desc: "姚慕双、周柏春兄弟主演的沪语笑剧集锦，保留了大量老上海话表达，弥足珍贵。",
    tags: ["喜剧", "滑稽", "全沪语", "经典"], featured: false, rating: 9.2
  },
  {
    id: 48, title: "方言笑话大全", year: 1990, type: "喜剧",
    director: "综合", cast: ["姚慕双", "周柏春"],
    desc: "收录姚慕双、周柏春经典沪语相声与笑话，语言生动，极具学习价值。",
    tags: ["相声", "滑稽", "全沪语"], featured: false, rating: 8.9
  },

  // ========== 纪录片 ==========
  {
    id: 49, title: "上海记忆", year: 2010, type: "纪录片",
    director: "余乐", cast: [],
    desc: "深入上海弄堂，采访老上海居民，大量原汁原味的上海话素材，是研究沪语的珍贵影像档案。",
    tags: ["纪录片", "弄堂", "口述历史"], featured: false, rating: 8.5
  },
  {
    id: 50, title: "外滩的故事", year: 2005, type: "纪录片",
    director: "CCTV", cast: [],
    desc: "讲述上海外滩百年变迁，采访含大量老上海人的沪语讲述，历史感深厚。",
    tags: ["纪录片", "历史", "外滩"], featured: false, rating: 8.2
  },
  {
    id: 51, title: "里弄人家", year: 2015, type: "纪录片",
    director: "上海纪实频道", cast: [],
    desc: "专题记录上海里弄（石库门）的生活文化，居民日常对话均为地道上海话。",
    tags: ["纪录片", "弄堂", "文化"], featured: true, rating: 8.8
  },
  {
    id: 52, title: "上海话百年", year: 2018, type: "纪录片",
    director: "上海广播电视台", cast: [],
    desc: "专门介绍上海话（沪语）的百年演变历史，对比不同时代的发音变化，是语言学习的系统教材。",
    tags: ["纪录片", "沪语教学", "历史"], featured: true, rating: 9.0
  },
  {
    id: 53, title: "老克勒", year: 2013, type: "纪录片",
    director: "陈伟斌", cast: [],
    desc: "记录上海'老克勒'（老上海绅士）群体，受访者均使用纯正上海话，展现海派文化精髓。",
    tags: ["纪录片", "海派文化", "全沪语"], featured: false, rating: 8.6
  },
  {
    id: 54, title: "苏州河", year: 2000, type: "电影",
    director: "娄烨", cast: ["周迅", "贾宏声"],
    desc: "娄烨导演作品，以上海苏州河为背景，展现城市边缘人物生活，含上海话元素。",
    tags: ["文艺", "城市"], featured: false, rating: 8.3
  },
  {
    id: 55, title: "城市的记忆", year: 2020, type: "纪录片",
    director: "东方卫视", cast: [],
    desc: "系列纪录片，走访上海各个历史地标，受访老居民用地道沪语讲述城市记忆。",
    tags: ["纪录片", "城市", "历史"], featured: false, rating: 8.4
  },

  // ========== 综艺 ==========
  {
    id: 56, title: "笑侃三十年", year: 2009, type: "综艺",
    director: "王汝刚", cast: ["王汝刚", "毛猛达", "沈荣海"],
    desc: "以沪语脱口秀形式回顾上海三十年改革开放历程，语言幽默犀利，沪语口语极为丰富。",
    tags: ["脱口秀", "喜剧", "全沪语"], featured: true, rating: 9.3
  },
  {
    id: 57, title: "今日说法（上海版）", year: 2005, type: "综艺",
    director: "东方卫视", cast: ["曹可凡"],
    desc: "上海本土综艺节目，主持人与嘉宾大量使用上海话交流，贴近市民生活。",
    tags: ["综艺", "本土"], featured: false, rating: 7.8
  },
  {
    id: 58, title: "上海滑稽大观园", year: 2000, type: "综艺",
    director: "上海电视台", cast: ["王汝刚", "毛猛达"],
    desc: "上海电视台经典综艺节目，集合上海最优秀的滑稽演员，全程上海话演出。",
    tags: ["综艺", "滑稽", "全沪语"], featured: false, rating: 8.8
  },
  {
    id: 59, title: "闲话上海滩", year: 2012, type: "综艺",
    director: "上海纪实频道", cast: ["曹可凡"],
    desc: "以沪语访谈形式探访上海各地，主持人与嘉宾均使用上海话，内容轻松有趣。",
    tags: ["综艺", "访谈", "沪语"], featured: false, rating: 8.3
  },
  {
    id: 60, title: "可凡倾听", year: 2010, type: "综艺",
    director: "上海广播电视台", cast: ["曹可凡"],
    desc: "曹可凡主持的文化访谈节目，部分期次使用上海话采访，展现上海文化人风采。",
    tags: ["综艺", "访谈", "文化"], featured: false, rating: 8.0
  },
  {
    id: 61, title: "噶讪胡", year: 2015, type: "综艺",
    director: "上海东方卫视", cast: ["王汝刚"],
    desc: "'噶讪胡'即上海话'聊天'之意，节目全程沪语，聊上海市井趣事，是学习沪语的极佳节目。",
    tags: ["综艺", "脱口秀", "全沪语"], featured: true, rating: 8.9
  },
  {
    id: 62, title: "阿庆讲上海", year: 2018, type: "综艺",
    director: "哔哩哔哩", cast: ["阿庆"],
    desc: "网络综艺，专门教授上海话，从日常用语到俚语习语，系统学习沪语的优质内容。",
    tags: ["综艺", "网络", "沪语教学", "全沪语"], featured: true, rating: 9.1
  },

  // ========== 更多电影 ==========
  {
    id: 63, title: "色，戒", year: 2007, type: "电影",
    director: "李安", cast: ["梁朝伟", "汤唯"],
    desc: "李安执导，以上海、香港为背景，汤唯使用上海话，展现民国上海的历史风貌。",
    tags: ["民国", "历史"], featured: false, rating: 8.0
  },
  {
    id: 64, title: "摇啊摇，摇到外婆桥", year: 1995, type: "电影",
    director: "张艺谋", cast: ["巩俐", "李保田"],
    desc: "张艺谋作品，以1930年代上海为背景，含上海话元素，展现旧上海帮会文化。",
    tags: ["民国", "旧上海"], featured: false, rating: 7.8
  },
  {
    id: 65, title: "上海梦", year: 2005, type: "电影",
    director: "王小帅", cast: ["刘威", "陈虹"],
    desc: "以上海三线工厂回迁为主题，展现普通市民生活，含地道上海话对白。",
    tags: ["现实主义", "工人"], featured: false, rating: 7.7
  },
  {
    id: 66, title: "美人鱼", year: 2016, type: "电影",
    director: "周星驰", cast: ["邓超", "林允"],
    desc: "部分以上海为取景地，含沪语元素，周星驰式喜剧在上海题材中的创新之作。",
    tags: ["喜剧", "现代"], featured: false, rating: 7.2
  },
  {
    id: 67, title: "八佰", year: 2020, type: "电影",
    director: "管虎", cast: ["王千源", "姜武", "张译"],
    desc: "以淞沪会战为背景，部分演员使用上海话，还原1937年上海守卫战的历史。",
    tags: ["战争", "历史", "上海"], featured: false, rating: 7.7
  },
  {
    id: 68, title: "花样年华", year: 2000, type: "电影",
    director: "王家卫", cast: ["梁朝伟", "张曼玉"],
    desc: "以上海移民在香港的生活为背景，张曼玉、梁朝伟部分使用上海话，展现1960年代怀旧情调。",
    tags: ["文艺", "怀旧", "上海移民"], featured: false, rating: 9.0
  },
  {
    id: 69, title: "2046", year: 2004, type: "电影",
    director: "王家卫", cast: ["梁朝伟", "巩俐", "章子怡"],
    desc: "花样年华续集，含上海话元素，王家卫式的怀旧与孤独，上海话在其中有独特表达。",
    tags: ["文艺", "怀旧"], featured: false, rating: 8.2
  },
  {
    id: 70, title: "罗曼蒂克消亡史", year: 2016, type: "电影",
    director: "程耳", cast: ["葛优", "章子怡", "浅野忠信"],
    desc: "程耳执导，以民国上海为背景，大量使用沪语对白，葛优的上海话表演堪称典范，是近年最地道的沪语电影之一。",
    tags: ["民国", "黑帮", "全沪语", "经典"], featured: true, rating: 8.8
  },

  // ========== 更多电视剧 ==========
  {
    id: 71, title: "大宅门", year: 2001, type: "电视剧",
    director: "郭宝昌", cast: ["斯琴高娃", "刘佩琦"],
    desc: "虽以北京为主背景，但部分上海段落使用沪语，展现民国商业家族史。",
    tags: ["历史", "家族"], featured: false, rating: 9.4
  },
  {
    id: 72, title: "潜伏", year: 2009, type: "电视剧",
    director: "姜伟", cast: ["孙红雷", "姚晨"],
    desc: "部分以上海为背景的谍战剧，孙红雷的上海话表演出色，展现解放战争时期谍报活动。",
    tags: ["谍战", "历史"], featured: false, rating: 9.2
  },
  {
    id: 73, title: "智取威虎山（沪语版）", year: 2014, type: "电视剧",
    director: "综合", cast: ["综合"],
    desc: "经典革命样板戏的沪语改编版，完整保留上海话配音，是研究沪语的特殊素材。",
    tags: ["革命", "沪语改编"], featured: false, rating: 7.5
  },
  {
    id: 74, title: "夺命金", year: 2011, type: "电影",
    director: "杜琪峰", cast: ["任达华", "何超仪", "林雪"],
    desc: "香港导演杜琪峰作品，以香港金融为背景，含上海移民角色使用上海话，语言特色鲜明。",
    tags: ["港片", "金融"], featured: false, rating: 8.0
  },
  {
    id: 75, title: "情满四合院", year: 2017, type: "电视剧",
    director: "刘家成", cast: ["何冰", "郝蕾"],
    desc: "以北京四合院为主背景，但含上海弄堂对比段落，帮助理解南北方言差异。",
    tags: ["年代剧", "南北对比"], featured: false, rating: 8.8
  },
  {
    id: 76, title: "正阳门下小女人", year: 2018, type: "电视剧",
    director: "刘家成", cast: ["蒋雯丽", "倪大红"],
    desc: "含上海题材对比内容，部分上海话场景，展现改革开放时期的南北商业差异。",
    tags: ["年代剧"], featured: false, rating: 8.8
  },
  {
    id: 77, title: "都挺好", year: 2019, type: "电视剧",
    director: "简川訸", cast: ["姚晨", "倪大红", "郭京飞"],
    desc: "以苏州（近沪）为背景，部分使用吴语/沪语元素，展现苏州中产家庭的代际矛盾。",
    tags: ["家庭", "现实主义", "吴语"], featured: false, rating: 8.5
  },
  {
    id: 78, title: "烟雨红颜", year: 2007, type: "电视剧",
    director: "梁山", cast: ["刘涛", "吴秀波"],
    desc: "以上海为背景的爱情剧，含上海话场景，展现现代上海都市爱情故事。",
    tags: ["爱情", "都市"], featured: false, rating: 7.4
  },
  {
    id: 79, title: "夜华", year: 2021, type: "电视剧",
    director: "沈严", cast: ["张翰", "唐艺昕"],
    desc: "以上海夜总会文化为背景，含部分沪语场景，展现上海都市夜生活。",
    tags: ["都市", "现代"], featured: false, rating: 7.1
  },
  {
    id: 80, title: "心居", year: 2022, type: "电视剧",
    director: "滕华涛", cast: ["海清", "童瑶"],
    desc: "以上海购房与家庭关系为核心，部分使用上海话，展现当代上海本地人与外来者的生活碰撞。",
    tags: ["都市", "家庭", "现代", "沪语"], featured: true, rating: 7.8
  },
];

// =============================================
// 上海话基础学习内容
// =============================================
const LEARN_DATA = {
  pronunciation: {
    title: "声调与发音",
    intro: "上海话属吴语，有5个声调，与普通话的4个声调不同。上海话还保留了古汉语的入声，发音短促。",
    items: [
      {
        title: "五个声调",
        content: `
          <table class="learn-table">
            <tr><th>声调</th><th>调值</th><th>例字</th><th>普通话对比</th></tr>
            <tr><td>阴平（1）</td><td>53</td><td>书 shu（高降）</td><td>类似普通话第4声</td></tr>
            <tr><td>阳平（2）</td><td>23</td><td>时 zi（低升）</td><td>类似普通话第2声</td></tr>
            <tr><td>阴去（3）</td><td>44</td><td>事 zr（高平）</td><td>类似普通话第1声</td></tr>
            <tr><td>阳去（4）</td><td>23</td><td>树 zu（低平降）</td><td>无对应</td></tr>
            <tr><td>入声（5）</td><td>短促</td><td>一 yiq（短促）</td><td>普通话已消失入声</td></tr>
          </table>
        `
      },
      {
        title: "特殊发音",
        content: `
          <ul class="learn-list">
            <li><strong>浊音声母</strong>：上海话保留了古汉语的浊声母，如 b/d/g 在上海话中为浊音</li>
            <li><strong>韵母特色</strong>：上海话的 an/en 常读作 oe，如"关"读作 goe</li>
            <li><strong>儿化音</strong>：上海话也有儿化，但规律与普通话不同</li>
            <li><strong>连读变调</strong>：上海话中两个字连读时声调会发生变化，这是吴语的重要特征</li>
          </ul>
        `
      },
      {
        title: "与普通话的主要差异",
        content: `
          <ul class="learn-list">
            <li>上海话没有翘舌音（zh/ch/sh → z/c/s）</li>
            <li>"n"和"l"在上海话中有时混用</li>
            <li>上海话有丰富的语气词，如"伐"（吗）、"呃"、"嗲"等</li>
            <li>声调系统完全不同，不能直接套用普通话声调规律</li>
          </ul>
        `
      }
    ]
  },
  grammar: {
    title: "语法特点",
    intro: "上海话的语法结构与普通话有较大差异，具有鲜明的吴语特色。",
    items: [
      {
        title: "否定疑问",
        content: `
          <div class="example-block">
            <p>上海话用"伐"（faq）放在句末表示疑问，相当于普通话的"吗"。</p>
            <div class="example">侬去伐？→ 你去吗？</div>
            <div class="example">好伐？→ 好吗？</div>
            <div class="example">吃过了伐？→ 吃过了吗？</div>
          </div>
        `
      },
      {
        title: "代词系统",
        content: `
          <table class="learn-table">
            <tr><th>上海话</th><th>普通话</th><th>拼音</th></tr>
            <tr><td>侬</td><td>你</td><td>nong</td></tr>
            <tr><td>我</td><td>我</td><td>ngu</td></tr>
            <tr><td>伊</td><td>他/她</td><td>yi</td></tr>
            <tr><td>阿拉</td><td>我们</td><td>a-la</td></tr>
            <tr><td>侬拉</td><td>你们</td><td>nong-la</td></tr>
            <tr><td>伊拉</td><td>他们</td><td>yi-la</td></tr>
          </table>
        `
      },
      {
        title: "动词用法",
        content: `
          <div class="example-block">
            <p>上海话有独特的动词体标记系统：</p>
            <div class="example">吃了饭了 → 已经吃过饭了（完成体）</div>
            <div class="example">在吃饭 → 正在吃饭（进行体）</div>
            <div class="example">吃过饭的 → 吃过饭（经历体，强调经验）</div>
          </div>
        `
      },
      {
        title: "特色句式",
        content: `
          <div class="example-block">
            <div class="example">侬是哪搭人？→ 你是哪里人？</div>
            <div class="example">格个东西嗲死了！→ 这个东西太棒了！</div>
            <div class="example">阿是这样？→ 是这样吗？</div>
            <div class="example">弄堂里厢有人 → 弄堂里面有人</div>
          </div>
        `
      }
    ]
  },
  numbers: {
    title: "数字学习",
    intro: "上海话的数字发音与普通话差异明显，是学习沪语的基础。",
    items: [
      {
        title: "基本数字",
        content: `
          <table class="learn-table">
            <tr><th>数字</th><th>上海话</th><th>发音</th><th>普通话</th></tr>
            <tr><td>0</td><td>零</td><td>ling</td><td>líng</td></tr>
            <tr><td>1</td><td>一</td><td>yiq</td><td>yī（入声）</td></tr>
            <tr><td>2</td><td>两/二</td><td>liang/ni</td><td>liǎng</td></tr>
            <tr><td>3</td><td>三</td><td>se</td><td>sān</td></tr>
            <tr><td>4</td><td>四</td><td>si</td><td>sì</td></tr>
            <tr><td>5</td><td>五</td><td>ng</td><td>wǔ</td></tr>
            <tr><td>6</td><td>六</td><td>loq</td><td>liù（入声）</td></tr>
            <tr><td>7</td><td>七</td><td>tsiq</td><td>qī（入声）</td></tr>
            <tr><td>8</td><td>八</td><td>paq</td><td>bā（入声）</td></tr>
            <tr><td>9</td><td>九</td><td>jieu</td><td>jiǔ</td></tr>
            <tr><td>10</td><td>十</td><td>zeq</td><td>shí（入声）</td></tr>
          </table>
        `
      },
      {
        title: "数字组合",
        content: `
          <table class="learn-table">
            <tr><th>上海话</th><th>普通话</th><th>说明</th></tr>
            <tr><td>十一</td><td>十一</td><td>zeq yiq</td></tr>
            <tr><td>廿</td><td>二十</td><td>nyi（特殊说法）</td></tr>
            <tr><td>廿五</td><td>二十五</td><td>nyi ng</td></tr>
            <tr><td>三十</td><td>三十</td><td>se zeq</td></tr>
            <tr><td>一百</td><td>一百</td><td>yiq paq</td></tr>
            <tr><td>一千</td><td>一千</td><td>yiq qi</td></tr>
          </table>
        `
      }
    ]
  },
  daily: {
    title: "日常用语速成",
    intro: "以下是最实用的上海话日常用语，掌握这些就能应对大多数日常场景。",
    items: [
      {
        title: "打招呼",
        content: `
          <table class="learn-table">
            <tr><th>上海话</th><th>意思</th><th>场合</th></tr>
            <tr><td>侬好！</td><td>你好！</td><td>正式打招呼</td></tr>
            <tr><td>吃过了伐？</td><td>吃了吗？</td><td>日常问候</td></tr>
            <tr><td>哪搭去啊？</td><td>去哪里啊？</td><td>路上碰到</td></tr>
            <tr><td>再会！</td><td>再见！</td><td>告别</td></tr>
            <tr><td>谢谢侬！</td><td>谢谢你！</td><td>表示感谢</td></tr>
            <tr><td>勿客气！</td><td>不客气！</td><td>回应感谢</td></tr>
          </table>
        `
      },
      {
        title: "常用表达",
        content: `
          <table class="learn-table">
            <tr><th>上海话</th><th>意思</th><th>备注</th></tr>
            <tr><td>嗲！</td><td>棒！太好了！</td><td>表示赞美</td></tr>
            <tr><td>蛮好！</td><td>很好！</td><td>表示满意</td></tr>
            <tr><td>邪气好！</td><td>非常好！</td><td>极度赞扬</td></tr>
            <tr><td>勿来三！</td><td>不行！差劲！</td><td>表示不满</td></tr>
            <tr><td>阿要？</td><td>要吗？</td><td>询问</td></tr>
            <tr><td>哪能？</td><td>怎么/怎样？</td><td>询问情况</td></tr>
            <tr><td>老早！</td><td>很久以前！</td><td>表示时间久远</td></tr>
            <tr><td>搿个</td><td>这个</td><td>指示词</td></tr>
            <tr><td>葛个</td><td>那个</td><td>指示词</td></tr>
          </table>
        `
      }
    ]
  }
};

// =============================================
// 词句手册数据
// =============================================
const PHRASES_DATA = [
  // 基础问候
  { cat: "基础问候", sh: "侬好", py: "nong hao", cn: "你好", note: "最基本的问候语" },
  { cat: "基础问候", sh: "侬好伐", py: "nong hao vaq", cn: "你好吗", note: "询问对方好不好" },
  { cat: "基础问候", sh: "吃过了伐", py: "chiq guo leq vaq", cn: "吃了吗", note: "上海最常见的问候" },
  { cat: "基础问候", sh: "再会", py: "ze wei", cn: "再见", note: "" },
  { cat: "基础问候", sh: "当心点", py: "dang xin dien", cn: "小心点", note: "叮嘱用语" },
  { cat: "基础问候", sh: "谢谢侬", py: "xia xia nong", cn: "谢谢你", note: "" },
  { cat: "基础问候", sh: "勿客气", py: "veq kaq qi", cn: "不客气", note: "" },
  { cat: "基础问候", sh: "对勿起", py: "dei veq qi", cn: "对不起", note: "" },
  { cat: "基础问候", sh: "勿要紧", py: "veq yao jin", cn: "没关系", note: "" },

  // 代词
  { cat: "代词", sh: "我", py: "ngu", cn: "我", note: "第一人称单数" },
  { cat: "代词", sh: "侬", py: "nong", cn: "你", note: "第二人称单数" },
  { cat: "代词", sh: "伊", py: "yi", cn: "他/她", note: "第三人称单数，不分男女" },
  { cat: "代词", sh: "阿拉", py: "a la", cn: "我们", note: "上海话标志性词汇" },
  { cat: "代词", sh: "侬拉", py: "nong la", cn: "你们", note: "" },
  { cat: "代词", sh: "伊拉", py: "yi la", cn: "他们/她们", note: "" },
  { cat: "代词", sh: "搿个", py: "geq geq", cn: "这个", note: "近指" },
  { cat: "代词", sh: "葛个", py: "gaq geq", cn: "那个", note: "远指" },
  { cat: "代词", sh: "哪搭", py: "na daq", cn: "哪里", note: "疑问地点词" },

  // 赞美与评价
  { cat: "赞美评价", sh: "嗲！", py: "dia", cn: "棒！太好了！", note: "上海话独有感叹词" },
  { cat: "赞美评价", sh: "蛮好", py: "me hao", cn: "很好", note: "常用评价语" },
  { cat: "赞美评价", sh: "邪气好", py: "ya qi hao", cn: "非常好", note: "强调极好" },
  { cat: "赞美评价", sh: "老好额", py: "lao hao eq", cn: "很好的", note: "口语赞美" },
  { cat: "赞美评价", sh: "勿来三", py: "veq lai se", cn: "不行，差劲", note: "表示不满意" },
  { cat: "赞美评价", sh: "一塌糊涂", py: "yiq taq wu tu", cn: "一塌糊涂，很糟糕", note: "" },
  { cat: "赞美评价", sh: "老早", py: "lao zao", cn: "很久以前/早就", note: "" },
  { cat: "赞美评价", sh: "蛮灵额", py: "me lin eq", cn: "很厉害的/很好的", note: "" },

  // 日常生活
  { cat: "日常生活", sh: "吃饭", py: "chiq ve", cn: "吃饭", note: "" },
  { cat: "日常生活", sh: "困觉", py: "kun jiao", cn: "睡觉", note: "上海话说法" },
  { cat: "日常生活", sh: "买东西", py: "ma dong xi", cn: "买东西", note: "" },
  { cat: "日常生活", sh: "轧闹猛", py: "gaq nao meng", cn: "凑热闹", note: "上海特色表达" },
  { cat: "日常生活", sh: "噶讪胡", py: "gaq se wu", cn: "闲聊，瞎聊", note: "上海话特色词" },
  { cat: "日常生活", sh: "阿是", py: "a zr", cn: "是吗/是不是", note: "疑问语气" },
  { cat: "日常生活", sh: "阿要", py: "a yao", cn: "要吗/需要吗", note: "" },
  { cat: "日常生活", sh: "哪能", py: "na nen", cn: "怎么/怎样", note: "" },
  { cat: "日常生活", sh: "侬去哪搭", py: "nong qi na daq", cn: "你去哪里", note: "" },
  { cat: "日常生活", sh: "弄堂里厢", py: "long dang li xiang", cn: "弄堂里面", note: "上海特有场景" },
  { cat: "日常生活", sh: "老虎窗", py: "lao hu chuang", cn: "屋顶老虎窗", note: "石库门建筑特色" },
  { cat: "日常生活", sh: "亭子间", py: "din zi ji", cn: "亭子间（小房间）", note: "上海旧式住宅术语" },

  // 情绪表达
  { cat: "情绪表达", sh: "欢喜", py: "we xi", cn: "喜欢/高兴", note: "" },
  { cat: "情绪表达", sh: "勿欢喜", py: "veq we xi", cn: "不喜欢/不高兴", note: "" },
  { cat: "情绪表达", sh: "难过", py: "ne guo", cn: "难过/伤心", note: "" },
  { cat: "情绪表达", sh: "气煞人", py: "qi saq nyin", cn: "气死人了", note: "" },
  { cat: "情绪表达", sh: "吓煞人", py: "ha saq nyin", cn: "吓死人了", note: "" },
  { cat: "情绪表达", sh: "闹忙", py: "nao mang", cn: "热闹/繁忙", note: "" },
  { cat: "情绪表达", sh: "难为情", py: "ne wei jin", cn: "害羞/不好意思", note: "" },
  { cat: "情绪表达", sh: "搿个人真讨厌", py: "geq geq nyin zen tao ye", cn: "这个人真讨厌", note: "" },

  // 沪语俚语
  { cat: "沪语俚语", sh: "洋盘", py: "yang pe", cn: "外行/被骗的人", note: "上海俚语" },
  { cat: "沪语俚语", sh: "赤佬", py: "chiq lao", cn: "鬼/坏蛋（骂人）", note: "语气词" },
  { cat: "沪语俚语", sh: "戆大", py: "gang du", cn: "傻瓜", note: "温和骂人" },
  { cat: "沪语俚语", sh: "瘪三", py: "biq se", cn: "穷酸/小瘪三", note: "旧上海俚语" },
  { cat: "沪语俚语", sh: "白相", py: "baq xiang", cn: "玩耍/游玩", note: "上海特色词" },
  { cat: "沪语俚语", sh: "拎清", py: "lin qin", cn: "聪明、想清楚", note: "" },
  { cat: "沪语俚语", sh: "脑子瓦特了", py: "nao zi wa teq leq", cn: "脑子坏掉了", note: "\"瓦特\"来自英语 watt" },
  { cat: "沪语俚语", sh: "吃生活", py: "chiq sang weq", cn: "挨打", note: "" },
  { cat: "沪语俚语", sh: "勿搭界", py: "veq daq ga", cn: "没关系/不相干", note: "" },
  { cat: "沪语俚语", sh: "克勒", py: "kaq leq", cn: "时髦、洋气的人", note: "来自英语 color" },
];

// =============================================
// 分类数据
// =============================================
const CATEGORIES = [
  { name: "电影", icon: "🎬", desc: "上海话故事片、艺术电影", color: "#e74c3c" },
  { name: "电视剧", icon: "📺", desc: "沪语电视连续剧", color: "#3498db" },
  { name: "喜剧", icon: "😄", desc: "滑稽戏、沪语喜剧", color: "#f39c12" },
  { name: "纪录片", icon: "📽️", desc: "上海话纪录影像", color: "#27ae60" },
  { name: "综艺", icon: "🎭", desc: "沪语综艺与节目", color: "#9b59b6" },
];
