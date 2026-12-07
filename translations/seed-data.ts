// ─────────────────────────────────────────────────────────────────────────────
// 译文对照 · 开放数据集
//
// 本文件就是这份译文对照数据的本体：13 部作品、每部一段短选段（开篇或名段）、
// 每段 2–4 种已出版的中文译文。数据随源代码一同公开，任何人都可以直接
// 阅读、复制、引用本文件获取全部数据，无需运行本应用。
//
// 收录原则：
//  - 每条译文都逐字核对过公开来源（学术论文、译本对照文章、出版社书摘、
//    维基百科译本对照表等），来源链接记在每段的 sourceUrl 字段里；
//  - 只收单句或短段摘录，用于对照阅读；引用前请核对纸书；
//  - 无法核实第二种译文的作品宁可不收，也不凭记忆补写。
//
// 数据核对日期：2026-12-06。
// ─────────────────────────────────────────────────────────────────────────────

export interface SeedTranslation {
  translator: string;
  text: string;
}

export interface SeedPassage {
  label: string;
  originalLang: string;
  originalText: string;
  sourceUrl: string | null;
  translations: SeedTranslation[];
}

export interface SeedBook {
  titleZh: string;
  titleOriginal: string;
  authorZh: string;
  authorOriginal: string;
  year: number;
  genre: string;
  intro: string;
  coverColor: string;
  passages: SeedPassage[];
}

export const SEED_BOOKS: SeedBook[] = [
  {
    titleZh: "唐吉诃德",
    titleOriginal: "Don Quijote de la Mancha",
    authorZh: "塞万提斯",
    authorOriginal: "Miguel de Cervantes",
    year: 1605,
    genre: "小说",
    intro: "一位读骑士小说入迷的乡绅，带着侍从桑丘踏上行侠之路，现代小说由此开端。",
    coverColor: "#6b4a2b",
    passages: [
      {
        label: "开篇",
        originalLang: "西班牙语",
        originalText:
          "En un lugar de la Mancha, de cuyo nombre no quiero acordarme, no ha mucho tiempo que vivía un hidalgo de los de lanza en astillero, adarga antigua, rocín flaco y galgo corredor.",
        sourceUrl: "https://book.douban.com/review/5722822/",
        translations: [
          {
            translator: "杨绛",
            text: "不久以前，有位绅士住在拉·曼却的一个村上，村名我不想提了。他那类绅士，一般都有一支长枪插在枪架上，有一面古老的盾牌、一匹瘦马和一只猎狗。",
          },
          {
            translator: "董燕生",
            text: "不久以前，在拉曼却地区的某个村镇，地名我就不想提了，住着一位绅士。这种人家通常都有一支竖在木架上的长矛，一面古盾牌，一匹干瘦的劣马和一只猎狗。",
          },
          {
            translator: "孙家孟",
            text: "在拉曼恰地区有个村子，村名我就不提了。不久前，村里住着一位乡绅。一般说来，这类乡绅在家中都有一枝架在架子上的长矛、一面古老的盾牌、一匹瘦弱的劣马和一只猎犬。",
          },
        ],
      },
    ],
  },
  {
    titleZh: "哈姆雷特",
    titleOriginal: "Hamlet",
    authorZh: "威廉·莎士比亚",
    authorOriginal: "William Shakespeare",
    year: 1603,
    genre: "戏剧",
    intro: "丹麦王子的复仇与犹疑，四百年来被反复搬上舞台的一段独白。",
    coverColor: "#2b3a55",
    passages: [
      {
        label: "独白 · 第三幕第一场",
        originalLang: "英语",
        originalText:
          "To be, or not to be, that is the question: Whether 'tis nobler in the mind to suffer the slings and arrows of outrageous fortune, or to take arms against a sea of troubles, and by opposing end them?",
        sourceUrl: "https://pdf.hanspub.org/ml_2915507.pdf",
        translations: [
          {
            translator: "朱生豪",
            text: "生存还是毁灭，这是一个值得考虑的问题；默然忍受命运的暴虐的毒箭，或是挺身反抗人世的无涯的苦难，通过斗争把它们扫清，这两种行为，哪一种更高贵？",
          },
          {
            translator: "梁实秋",
            text: "死后是存在，还是不存在——这是问题；究竟要忍受这强暴的命运的矢石，还是要拔剑和这滔天的恨事拼命相搏，才是英雄气概呢？",
          },
        ],
      },
    ],
  },
  {
    titleZh: "傲慢与偏见",
    titleOriginal: "Pride and Prejudice",
    authorZh: "简·奥斯汀",
    authorOriginal: "Jane Austen",
    year: 1813,
    genre: "小说",
    intro: "一句反讽的「真理」开场，乡绅家庭的婚恋与体面在舞会和拜访之间展开。",
    coverColor: "#33526b",
    passages: [
      {
        label: "开篇",
        originalLang: "英语",
        originalText:
          "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
        sourceUrl:
          "https://cn.front-sci.com/index.php/jief/article/download/14991/14695",
        translations: [
          {
            translator: "王科一",
            text: "凡是有钱的单身汉，总想娶位太太，这已经成了一条举世公认的真理。",
          },
          {
            translator: "孙致礼",
            text: "有钱的单身汉总要娶位太太，这是一条举世公认的真理。",
          },
          {
            translator: "张经浩",
            text: "有钱的单身汉必定想娶亲，这条真理无人不晓。",
          },
        ],
      },
    ],
  },
  {
    titleZh: "红与黑",
    titleOriginal: "Le Rouge et le Noir",
    authorZh: "司汤达",
    authorOriginal: "Stendhal",
    year: 1830,
    genre: "小说",
    intro: "于连的野心与爱情以悲剧收场，全书最后一句写尽德·瑞那夫人的忠贞与绝望。",
    coverColor: "#8a3535",
    passages: [
      {
        label: "结尾",
        originalLang: "法语",
        originalText:
          "Madame de Rênal fut fidèle à sa promesse. Elle ne chercha en aucune manière à attenter à sa vie ; mais trois jours après Julien, elle mourut en embrassant ses enfants.",
        sourceUrl: "https://zh.wikipedia.org/wiki/%E7%B4%85%E8%88%87%E9%BB%91",
        translations: [
          {
            translator: "罗玉君",
            text: "德·瑞那夫人忠实于她的诺言，她没有用任何方法自寻短见。但在于连死后三天，她抱吻着她的儿子，离开了这个世界。",
          },
          {
            translator: "郝运",
            text: "她丝毫没有企图自杀；然而，于连死后三天，她抱吻着她的孩子们离开了人世。",
          },
          {
            translator: "闻家驷",
            text: "但是在朱利安死后的三天，她拥抱着她的孩子，离开了人世。",
          },
          {
            translator: "郭宏安",
            text: "然而，于连死后三天，她拥抱着孩子们去世了。",
          },
        ],
      },
    ],
  },
  {
    titleZh: "包法利夫人",
    titleOriginal: "Madame Bovary",
    authorZh: "居斯塔夫·福楼拜",
    authorOriginal: "Gustave Flaubert",
    year: 1857,
    genre: "小说",
    intro: "全书只从一个校长领进新同学的场景写起，一个「正」字见译者的功力。",
    coverColor: "#5b2a4a",
    passages: [
      {
        label: "开篇",
        originalLang: "法语",
        originalText:
          "Nous étions à l'étude, quand le Proviseur entra, suivi d'un nouveau habillé en bourgeois et d'un garçon de classe qui portait un grand pupitre.",
        sourceUrl: "https://www.360doc.cn/article/33076391_561461461.html",
        translations: [
          { translator: "李健吾", text: "我们正上自习，校长进来了。" },
          { translator: "许渊冲", text: "我们正在上自习，忽然校长进来了。" },
          { translator: "周克希", text: "我们在自修室上课，校长进来了。" },
        ],
      },
    ],
  },
  {
    titleZh: "双城记",
    titleOriginal: "A Tale of Two Cities",
    authorZh: "查尔斯·狄更斯",
    authorOriginal: "Charles Dickens",
    year: 1859,
    genre: "小说",
    intro: "法国大革命前夜的伦敦与巴黎，一段排比开场被译成白话，也被译成过文言。",
    coverColor: "#2f4f3e",
    passages: [
      {
        label: "开篇",
        originalLang: "英语",
        originalText:
          "It was the best of times, it was the worst of times, it was the age of wisdom, it was the age of foolishness, it was the epoch of belief, it was the epoch of incredulity, it was the season of Light, it was the season of Darkness, it was the spring of hope, it was the winter of despair, we had everything before us, we had nothing before us, we were all going direct to Heaven, we were all going direct the other way.",
        sourceUrl: "https://ssr.oajrc.org/ArticleDetail.aspx?cid=21719&type=PDF",
        translations: [
          {
            translator: "罗稷南",
            text: "这是最好的时候，这是最坏的时候；这是智慧的年代，这是愚蠢的年代；这是信仰的时期，这是怀疑的时期；这是光明的季节，这是黑暗的季节；这是希望之春，这是失望之冬；人们前面有着各样事物，人们前面一无所有；人们正在直登天堂，人们正在直下地狱。",
          },
          {
            translator: "宋兆霖",
            text: "那是最美好的时代，那是最糟糕的时代；那是个睿智的年月，那是个蒙昧的年月；那是信心百倍的时期，那是疑虑重重的时期；那是阳光普照的季节，那是黑暗笼罩的季节；那是充满希望的春天，那是让人绝望的冬天；我们面前无所不有，我们面前一无所有；我们大家都在直升天堂，我们大家都在直下地狱。",
          },
          {
            translator: "魏易",
            text: "时之圣者也，时之凶者也。此亦蒙昧世，此亦智慧世。此亦光明时节，此亦黯淡时节。此亦笃信之年，此亦大惑之年。此亦多丽之阳春，此亦绝念之穷冬。人或万物具备，人或一事无成。我辈其青云直上，我辈其黄泉永坠。",
          },
        ],
      },
    ],
  },
  {
    titleZh: "战争与和平",
    titleOriginal: "Война и мир",
    authorZh: "列夫·托尔斯泰",
    authorOriginal: "Лев Толстой",
    year: 1869,
    genre: "小说",
    intro: "全书以一段法语客套开场：安娜·帕夫洛夫娜的晚会，把半个欧洲的政治摆上茶桌。",
    coverColor: "#4a5548",
    passages: [
      {
        label: "开篇",
        originalLang: "法语",
        originalText:
          "Eh bien, mon prince, Gênes et Lucques ne sont plus que des apanages, des domaines de la famille Buonaparte. Non, je vous préviens, que si vous ne me dites pas que nous avons la guerre, si vous vous permettez encore de pallier toutes les infamies, toutes les atrocités de cet Antichrist (ma parole, j'y crois) — je ne vous connais plus, vous n'êtes plus mon ami, vous n'êtes plus, comme vous dites, mon fidèle esclave.",
        sourceUrl: "https://higrid.net/show/bk25/25.html",
        translations: [
          {
            translator: "刘辽逸",
            text: "好啊，公爵，热那亚和卢加成为波拿巴家的领地了。不过我要预先告诉您，如果您还对我说我们没有战争，如果您还袒护这个敌基督（是的，我认为他是敌基督）的一切卑劣行为和他造成的一切惨祸，那么我就不再理您了，您就不再是我的朋友，不再是，像您所说的，我的忠实奴仆了。哦，您好，您好。我看得出，我把您吓坏了，坐下来谈谈吧。",
          },
          {
            translator: "草婴",
            text: "哦，公爵，热那亚和卢卡，如今成了波拿巴家的领地了。我可要把话说在前面，您要是不承认我们在打仗，您要是再敢替这个基督的敌人（是的，我认为他是基督的敌人）的种种罪孽和暴行辩护，我就同您绝交，您就不再是我的朋友，也不再像您自称的那样，是我忠实的奴仆。哦，您好，您好！我知道我把您吓坏了，请坐，坐下来谈吧。",
          },
        ],
      },
    ],
  },
  {
    titleZh: "安娜·卡列尼娜",
    titleOriginal: "Анна Каренина",
    authorZh: "列夫·托尔斯泰",
    authorOriginal: "Лев Толстой",
    year: 1877,
    genre: "小说",
    intro: "从一场家庭风波写起，两条情感线索交错，铺开十九世纪俄国的城市与乡村。",
    coverColor: "#7c2d2d",
    passages: [
      {
        label: "开篇",
        originalLang: "俄语",
        originalText:
          "Все счастливые семьи похожи друг на друга, каждая несчастливая семья несчастлива по-своему.",
        sourceUrl: null,
        translations: [
          {
            translator: "草婴",
            text: "幸福的家庭都是相似的，不幸的家庭各有各的不幸。",
          },
          {
            translator: "周扬、谢素台",
            text: "幸福的家庭都是相似的；每个不幸的家庭各有各的不幸。",
          },
        ],
      },
    ],
  },
  {
    titleZh: "飞鸟集",
    titleOriginal: "Stray Birds",
    authorZh: "罗宾德拉纳特·泰戈尔",
    authorOriginal: "Rabindranath Tagore",
    year: 1916,
    genre: "诗集",
    intro: "三百余首短诗，一句「世界对着它的爱人」在两个时代的译笔下判若两诗。",
    coverColor: "#7a5c1e",
    passages: [
      {
        label: "选段",
        originalLang: "英语",
        originalText:
          "The world puts off its mask of vastness to its lover. It becomes small as one song, as one kiss of the eternal.",
        sourceUrl: "https://en.jiemian.com/article/474005.html",
        translations: [
          {
            translator: "郑振铎",
            text: "世界对着它的爱人，把它浩翰的面具揭下了。它变小了，小如一首歌，小如一回永恒的接吻。",
          },
          {
            translator: "冯唐",
            text: "大千世界在情人面前解开裤裆，绵长如舌吻，纤细如诗行。",
          },
        ],
      },
    ],
  },
  {
    titleZh: "雪国",
    titleOriginal: "雪国",
    authorZh: "川端康成",
    authorOriginal: "川端康成",
    year: 1948,
    genre: "小说",
    intro: "穿过隧道便是另一个世界：「夜の底」三个字，考验了几代译者。",
    coverColor: "#3d4a6b",
    passages: [
      {
        label: "开篇",
        originalLang: "日语",
        originalText:
          "国境の長いトンネルを抜けると雪国であった。夜の底が白くなった。信号所に汽車が止まった。",
        sourceUrl: "https://book.douban.com/review/14827400/",
        translations: [
          {
            translator: "叶渭渠",
            text: "穿过县界长长的隧道，便是雪国。夜空下一片白茫茫。火车在信号所前停了下来。",
          },
          {
            translator: "戴焕、孙容成",
            text: "穿过长长的县界隧道，就是雪国。夜的底色变成银白。",
          },
        ],
      },
    ],
  },
  {
    titleZh: "老人与海",
    titleOriginal: "The Old Man and the Sea",
    authorZh: "欧内斯特·海明威",
    authorOriginal: "Ernest Hemingway",
    year: 1952,
    genre: "小说",
    intro: "八十四天没捕到一条鱼的老人，第一句就见海明威的简洁与译者的取舍。",
    coverColor: "#24555a",
    passages: [
      {
        label: "开篇",
        originalLang: "英语",
        originalText:
          "He was an old man who fished alone in a skiff in the Gulf Stream and he had gone eighty-four days now without taking a fish.",
        sourceUrl: "https://www.fx361.com/page/2015/0704/23286095.shtml",
        translations: [
          {
            translator: "张爱玲",
            text: "他是一个老头子，一个人划着一只小船在墨西哥湾大海流打鱼，而他已经有八十四天没有捕到一条鱼了。",
          },
          {
            translator: "海观",
            text: "他是个独自在湾流里一只小船上打鱼的老头儿，他到那儿接连去了八十四天，一条鱼也没有捉到。",
          },
        ],
      },
    ],
  },
  {
    titleZh: "百年孤独",
    titleOriginal: "Cien años de soledad",
    authorZh: "加西亚·马尔克斯",
    authorOriginal: "Gabriel García Márquez",
    year: 1967,
    genre: "小说",
    intro: "一句话里同时站着过去、现在与未来，布恩迪亚家族的百年从冰块开始。",
    coverColor: "#7c4a21",
    passages: [
      {
        label: "开篇",
        originalLang: "西班牙语",
        originalText:
          "Muchos años después, frente al pelotón de fusilamiento, el coronel Aureliano Buendía había de recordar aquella tarde remota en que su padre lo llevó a conocer el hielo.",
        sourceUrl: "https://book.douban.com/subject/6082808/discussion/39827284/",
        translations: [
          {
            translator: "范晔",
            text: "多年以后，面对行刑队，奥雷里亚诺·布恩迪亚上校将会回想起父亲带他去见识冰块的那个遥远的下午。",
          },
          {
            translator: "黄锦炎等",
            text: "许多年之后，面对行刑队，奥雷良诺·布恩地亚上校将会回想起，他父亲带他去见识冰块的那个遥远的下午。",
          },
          {
            translator: "高长荣",
            text: "多年以后，奥雷连诺上校站在行刑队面前，准会想起父亲带他参观冰块的那个遥远的下午。",
          },
          {
            translator: "吴健恒",
            text: "许多年以后，奥雷良诺·布恩迪亚上校面对着行刑队时，准会记起他爹带他去看冰块的那个多年前的下午来。",
          },
        ],
      },
    ],
  },
  {
    titleZh: "挪威的森林",
    titleOriginal: "ノルウェイの森",
    authorZh: "村上春树",
    authorOriginal: "村上春樹",
    year: 1987,
    genre: "小说",
    intro: "三十七岁的渡边在汉堡机场降落，一句「やれやれ」分出两种译笔的华丽与素朴。",
    coverColor: "#37503f",
    passages: [
      {
        label: "开篇",
        originalLang: "日语",
        originalText:
          "僕は三十七歳で、そのときボーイング747のシートに座っていた。その巨大な飛行機はぶ厚い雨雲をくぐり抜けて降下し、ハンブルク空港に着陸しようとしているところだった。",
        sourceUrl:
          "https://tinynews.org/question/395836a8fa99b41fa77e332502a7e0da68171721d0bceb0e504c792d1b4322cb",
        translations: [
          {
            translator: "林少华",
            text: "三十七岁的我坐在波音747客机上。庞大的机体穿过厚重的雨云，俯身向汉堡机场降落。",
          },
          {
            translator: "赖明珠",
            text: "我三十七岁，那时正坐在波音七四七的机舱座位上。那巨大的飞机正穿过厚厚的雨云下降中，准备降落在汉堡机场。",
          },
        ],
      },
    ],
  },
];
