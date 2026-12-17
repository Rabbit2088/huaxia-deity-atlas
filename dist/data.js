/* 神谱：不同传统分别叙述，插画为当代艺术演绎。 */
const SOURCE = {
  commonsKaizhang: {title:'桃园景福宫开漳圣王像（Wikimedia Commons · 阿道 · CC BY-SA 4.0）',url:'https://commons.wikimedia.org/wiki/File:Statue_of_Chen_Yuan_Guang_in_Taoyuan_Jingfu_Temple_20250429.jpg'},
  commonsGuangze: {title:'清福建木雕广泽尊王坐像（闽台缘博物馆藏；Wikimedia Commons · CC BY-SA 4.0）',url:'https://commons.wikimedia.org/wiki/File:%E6%B8%85%E7%A6%8F%E5%BB%BA%E6%9C%A8%E9%9B%95%E5%B9%BF%E6%B3%BD%E5%B0%8A%E7%8E%8B%E5%9D%90%E5%83%8F.jpg'},
  commonsSanping: {title:'里港塔楼三坪祖师庙三平祖师像（Wikimedia Commons · Sean Chiu · CC BY-SA 4.0）',url:'https://commons.wikimedia.org/wiki/File:%E9%87%8C%E6%B8%AF%E5%A1%94%E6%A8%93%E4%B8%89%E5%9D%AA%E7%A5%96%E5%B8%AB%E5%BB%9F%E4%B8%89%E5%9D%AA%E7%A5%96%E5%B8%AB.jpg'},
  commonsXianfuren: {title:'金古良《无双谱》冼夫人像（1694；Wikimedia Commons · 公有领域标记）',url:'https://commons.wikimedia.org/wiki/File:Xian_Furen,_WuShuangPu_(1694,_1996).jpg'},
  commonsFourSea: {title:'清代《四海龙王》图（北京白云观藏；Wikimedia Commons · 公有领域标记）',url:'https://commons.wikimedia.org/wiki/File:%E5%9B%9B%E6%B5%B7%E9%BE%8D%E7%8E%8B.jpg'},
  commonsSilkwormLeizu: {title:'《廿一史通俗衍义》嫘祖教民蚕图（1736；Wikimedia Commons · 公有领域标记）',url:'https://commons.wikimedia.org/wiki/File:%E9%BB%83%E5%B8%9D%E5%A6%83%E8%A5%BF%E9%99%B5%E6%B0%8F%E6%95%99%E6%B0%91%E8%9A%95%EF%BC%88%E5%BB%BF%E4%B8%80%E5%8F%B2%E9%80%9A%E4%BF%97%E8%A1%8D%E7%BE%A9%EF%BC%89.jpg'},
  commonsDukang: {title:'旧刊本杜康像（Wikimedia Commons · 公有领域标记）',url:'https://commons.wikimedia.org/wiki/File:Du_Kang_1.jpg'},
  commonsLiBing: {title:'Mutt · 都江堰李冰像照片（Wikimedia Commons · CC BY-SA 4.0）',url:'https://commons.wikimedia.org/wiki/File:Li_Bing_Statue_2.JPG'},
  commonsYanluo: {title:'古代阎罗王图（Wikimedia Commons · 公有领域标记）',url:'https://commons.wikimedia.org/wiki/File:Yanluo.JPG'},
  commonsShidianMet: {title:'金处士《十王图》之一轴（南宋；大都会艺术博物馆藏；CC0）',url:'https://commons.wikimedia.org/wiki/File:%E5%8D%97%E5%AE%8B_%E9%87%91%E8%99%95%E5%A3%AB_%E5%8D%81%E7%8E%8B%E5%9C%96_%E8%BB%B8-Ten_Kings_of_Hell_MET_DP213863.jpg'},
  commonsNiutou: {title:'ScribblingGeek · 新加坡虎豹别墅牛头像（Wikimedia Commons · CC BY-SA 4.0）',url:'https://commons.wikimedia.org/wiki/File:Chinese_Hell_Guard_-_Ox-Head.jpg'},
  commonsMamian: {title:'Lds · 新加坡虎豹别墅马面像（Wikimedia Commons · CC BY-SA 4.0）',url:'https://commons.wikimedia.org/wiki/File:Haw_Par_Villa_2,_Dec_14.jpg'},
  commonsMengpo: {title:'Jnzl’s Photos · 新加坡虎豹别墅孟婆像（Wikimedia Commons · CC BY 2.0）',url:'https://commons.wikimedia.org/wiki/File:Meng_Po_at_Pavilion_of_Forgetfulness,_Haw_Par_Villa_(14793853145).jpg'},
  commonsPanGuan: {title:'明代酆都五道案判官郭愿像（Wikimedia Commons · 公有领域）',url:'https://commons.wikimedia.org/wiki/File:%E6%98%8E%E9%85%86%E9%83%BD%E4%BA%94%E9%81%93%E6%A1%88%E5%88%A4%E5%AE%98%E9%83%AD%E9%A1%98%E5%83%8F.jpg'},
  commonsMawang: {title:'明代《马元帅画像》（北京白云观藏；Wikimedia Commons · 公有领域标记）',url:'https://commons.wikimedia.org/wiki/File:%E9%A6%AC%E5%85%83%E5%B8%A5%E7%95%AB%E5%83%8F.jpg'},
  commonsNiulangZhinv: {title:'清代唐培华《牛郎织女》扇面（台北故宫博物院藏；Wikimedia Commons · 公有领域标记）',url:'https://commons.wikimedia.org/wiki/File:%E6%B8%85%E5%94%90%E5%9F%B9%E8%8F%AF%E7%89%9B%E9%83%8E%E7%B9%94%E5%A5%B3.png'},
  commonsHebo: {title:'萧云从《离骚图》河伯图（1645；台北故宫博物院藏；公有领域标记）',url:'https://commons.wikimedia.org/wiki/File:Hebo,_god_of_the_yellow_river_-_xiao_yuncong_-_lisaotu_-_1645.jpeg'},
  commonsDongyue: {title:'《新刻出像增补搜神记》东岳图（1573；公有领域标记）',url:'https://commons.wikimedia.org/wiki/File:%E6%9D%B1%E5%B6%BD%EF%BC%88%E6%96%B0%E5%88%BB%E5%87%BA%E5%83%8F%E5%A2%9E%E8%A3%9C%E6%90%9C%E7%A5%9E%E8%A8%98%EF%BC%89.jpg'},
  commonsWuyue: {title:'Ferol132 · 五岳大帝图（Wikimedia Commons · CC BY-SA 4.0）',url:'https://commons.wikimedia.org/wiki/File:%E4%BA%94%E5%B6%BD%E5%A4%A7%E5%B8%9D.jpg'},
  commonsFengbo: {title:'William Saunders · 中国风神图（1860年代至1870年代；Wikimedia Commons · 公有领域标记）',url:'https://commons.wikimedia.org/wiki/File:Chinese_Wind_God.png'},
  commonsYushi: {title:'《新刻出像增补搜神记》电神、风伯、雨师合图（1573；公有领域标记）',url:'https://commons.wikimedia.org/wiki/File:%E9%9B%BB%E7%A5%9E_%E9%A2%A8%E4%BC%AF_%E9%9B%A8%E5%B8%AB%EF%BC%88%E6%96%B0%E5%88%BB%E5%87%BA%E5%83%8F%E5%A2%9E%E8%A3%9C%E6%90%9C%E7%A5%9E%E8%A8%98%EF%BC%89.jpg'},
  commonsBiGan: {title:'清乾隆《历代名臣像解》比干像（Wikimedia Commons · 公有领域标记）',url:'https://commons.wikimedia.org/wiki/File:Bi_Gan.png'},
  commonsLuYu: {title:'Nat Krause · 西安大雁塔陆羽像（Wikimedia Commons · 公有领域）',url:'https://commons.wikimedia.org/wiki/File:Lu_Yu.jpg'},
  commonsXuYuan: {title:'日本国立公文书馆藏清道光《古圣贤像传略》许远像（Wikimedia Commons · 公有领域标记）',url:'https://commons.wikimedia.org/wiki/File:NAJDA-290-0047_%E5%8F%A4%E8%81%96%E8%B3%A2%E5%83%8F%E4%BC%9D%E7%95%A57_%28%E8%A8%B1%E9%81%A0%29.jpg'},
  commonsBaoZheng: {title:'美国国家亚洲艺术博物馆弗利尔美术馆藏《包拯像》（Wikimedia Commons · CC0）',url:'https://commons.wikimedia.org/wiki/File:Portrait_of_Bao_Zheng_(998-1061).jpg'},
  commonsWenTianxiang: {title:'《赵氏族谱》文天祥像（1937年刊本；Wikimedia Commons · 公有领域）',url:'https://commons.wikimedia.org/wiki/File:WenTianxiang.jpg'},
  commonsZhangXun: {title:'《晚笑堂竹庄画传》张巡像（1921年刊本；Wikimedia Commons · 公有领域）',url:'https://commons.wikimedia.org/wiki/File:Zhang_Xun.jpg'},
  commonsZhangFei: {title:'Fanghong · 成都武侯祠张飞像（Wikimedia Commons · CC BY-SA 3.0）',url:'https://commons.wikimedia.org/wiki/File:Zhang_Fei.jpg'},
  commonsWuZixu: {title:'Jakub Hałun · 苏州盘门伍子胥纪念祠像（Wikimedia Commons · CC BY-SA 3.0）',url:'https://commons.wikimedia.org/wiki/File:20090926_Imgp5923_Wu_Zixu.jpg'},
  commonsVairocanaChina: {title:'大都会艺术博物馆藏唐代大日如来像（CC0）',url:'https://commons.wikimedia.org/wiki/File:%E5%94%90_%E9%9D%92%E9%8A%85%E9%8E%8F%E9%87%91%E5%A4%A7%E6%97%A5%E5%A6%82%E4%BE%86%E5%83%8F-Buddha_Vairocana_(Dari)_MET_DP231136.jpg'},
  commonsAkshobhyaDali: {title:'云南省博物馆藏大理国阿閦佛像 · Kcx36 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:%E5%A4%A7%E7%90%86%E5%B4%87%E5%9C%A3%E5%AF%BA%E5%8D%83%E5%AF%BB%E5%A1%94%E5%87%BA%E5%9C%9F-%E9%87%91%E9%98%BF%E9%96%A6%E4%BD%9B%E5%9D%90%E5%83%8F-%E5%A4%A7%E7%90%86%E5%9B%BD-%E4%BA%91%E5%8D%97%E7%9C%81%E5%8D%9A%E7%89%A9%E9%A6%86_2025-09-18.jpg'},
  commonsKsitigarbhaQing: {title:'清代地藏王菩萨铜像 · Wikimedia Commons · 公有领域',url:'https://commons.wikimedia.org/wiki/File:%E6%B8%85%E5%9C%B0%E8%97%8F%E7%8E%8B%E8%8F%A9%E8%90%A8%E5%83%8F02.jpg'},
  commonsLanCaihe: {title:'上海博物馆藏《道教人物图册》· 蓝采和（明代，Wikimedia Commons 公有领域）',url:'https://commons.wikimedia.org/wiki/File:Album_of_18_Daoist_Paintings_-_16.jpg'},
  commonsHanXiangzi: {title:'大都会艺术博物馆藏韩湘子像（CC0）',url:'https://commons.wikimedia.org/wiki/File:Han_Xiangzi,_by_Ming_court_painter_Liu_Jun.jpg'},
  commonsCaoGuojiu: {title:'上海博物馆藏《道教人物图册》· 曹国舅（明代，Wikimedia Commons 公有领域）',url:'https://commons.wikimedia.org/wiki/File:Album_of_18_Daoist_Paintings_-_13.jpg'},
  commonsMagu: {title:'华沙国家博物馆藏清代麻姑图（公有领域）',url:'https://commons.wikimedia.org/wiki/File:Qing_Dynasty_Immortal_Magu.jpg'},
  commonsZhongkui: {title:'故宫博物院藏顺治帝钟馗图（Wikimedia Commons 公有领域）',url:'https://commons.wikimedia.org/wiki/File:Shunzhi_Zhong_Kui_the_demon_queller.jpg'},
  commonsZhunti: {title:'台北故宫博物院藏宋人《准提像》（公有领域）',url:'https://commons.wikimedia.org/wiki/File:%E5%AE%8B%E4%BA%BA%E7%95%AB%E6%BA%96%E6%8F%90%E5%83%8F_%E8%BB%B8.jpg'},
  commonsDashizhi: {title:'大都会艺术博物馆藏大势至菩萨像（CC0）',url:'https://commons.wikimedia.org/wiki/File:MET_DP164042.jpg'},
  sanqing: {title:'中国道教协会 · 三清尊神',url:'https://taoist.org.cn/getDjzsById.do?id=1'},
  yudi: {title:'中国道教协会 · 玉皇大帝',url:'https://taoist.org.cn/getDjzsById.do?id=64'},
  wangmu: {title:'中国道教协会 · 西王母',url:'https://taoist.org.cn/getDjzsById.do?id=165'},
  zhenwu: {title:'中国道教协会 · 真武大帝',url:'https://taoist.org.cn/getDjzsById.do?id=71'},
  doumu: {title:'中国道教协会 · 斗姆',url:'https://taoist.org.cn/getDjzsById.do?id=166'},
  erlang: {title:'中国道教协会 · 二郎神',url:'https://taoist.org.cn/getDjzsById.do?id=141'},
  zhao: {title:'成都博物馆 · 财神“转职”记',url:'https://www.cdmuseum.com/xinwen/202201/2615.html'},
  tudi: {title:'中国道教协会 · 土地',url:'https://taoist.org.cn/getDjzsById.do?id=149'},
  guan: {title:'故宫博物院 · 关羽',url:'https://www.dpm.org.cn/lemmas/240727.html'},
  mazu: {title:'中国非物质文化遗产网 · 妈祖信俗',url:'https://www.ihchina.cn/mazuxinsu.html'},
  buddhism: {title:'故宫博物院 · 高义造铜沙门像及名词释义',url:'https://www.dpm.org.cn/collection/sculpture/229364.html'},
  weituoPalace: {title:'故宫博物院 · 韦驮',url:'https://www.dpm.org.cn/lemmas/240208.html'},
  longnüPalace: {title:'故宫博物院 · 龙女',url:'https://www.dpm.org.cn/lemmas/244834.html'},
  arhatsPalace: {title:'故宫博物院 · 十八罗汉',url:'https://www.dpm.org.cn/lemmas/240513.html'},
  sudhanaDictionary: {title:'佛光大辞典 · 善财童子',url:'https://w.fodian.cc/f05/75085.html'},
  garanXinhua: {title:'新华网 · 关公与伽蓝殿',url:'https://www.xinhuanet.com/politics/2017-02/09/c_129471962.htm'},
  householdDeities: {title:'中国文化研究院 · 日常生活上的神灵你要知',url:'https://chiculture.org.hk/sc/china-five-thousand-years/747'},
  bedDeities: {title:'中国人民大学清史研究所 · 家宅神信仰研究',url:'https://qsyj.ruc.edu.cn/'},
  niulangZhinu: {title:'中国非物质文化遗产网 · 牛郎织女传说',url:'https://www.ihchina.cn/project_details/12254/'},
  hehePalace: {title:'故宫博物院 · 和合二仙',url:'https://www.dpm.org.cn/lemmas/239573.html'},
  liuhaiShaanxi: {title:'陕西省非物质文化遗产保护中心 · 刘海戏金蟾传说资料',url:'https://www.sxfycc.com/'},
  zhushengTaiwan: {title:'台湾人文及社会科学引文索引资料库 · 台湾注生娘娘信仰研究',url:'https://tci.ncl.edu.tw/cgi-bin/gs32/gsweb.cgi?o=dnclresource&s=id%3D%22A13012153%22.&searchmode=basic&tcihsspage=tcisearch_opt1_search'},
  huainan: {title:'《淮南子·览冥训》 · 中国哲学书电子化计划',url:'https://ctext.org/huainanzi/lan-ming-xun/zhs'},
  yi: {title:'《周易·系辞下》 · 中国哲学书电子化计划',url:'https://ctext.org/book-of-changes/xi-ci-xia/zhs'},
  shanhai: {title:'《山海经·西山经》 · 中国哲学书电子化计划',url:'https://ctext.org/shan-hai-jing/xi-shan-jing/zhs'},
  folk: {title:'《通俗编》卷十九 · 维基文库古籍文本',url:'https://zh.wikisource.org/wiki/通俗編/19'},
  xiyou: {title:'《西游记》 · 维基文库古籍文本',url:'https://zh.wikisource.org/wiki/西遊記'},
  xiyou6: {title:'《西游记》第六回 · 小圣施威降大圣',url:'https://zh.wikisource.org/zh-hans/西遊記/第006回'},
  fengshen: {title:'《封神演义》 · 维基文库古籍文本',url:'https://zh.wikisource.org/wiki/封神演義'},
  pangu: {title:'《艺文类聚》卷一引《三五历纪》 · 维基文库',url:'https://zh.wikisource.org/wiki/藝文類聚/卷001'},
  panguTransmission:{title:'Gábor Kósa · 盘古生死故事的文本传承研究',url:'https://majoumiu.org/Pangu_s_Birth_and_Death_as_Recorded_in.pdf'},
  change: {title:'《淮南子·览冥训》高诱注 · 中国哲学书电子化计划',url:'https://ctext.org/huainanzi/lan-ming-xun/zhs'},
  yuelao: {title:'《续玄怪录·定婚店》 · 维基文库古籍文本',url:'https://zh.wikisource.org/wiki/續玄怪錄#定婚店'},
  ludongbin: {title:'道教文化中心资料库 · 八仙',url:'https://zh.daoinfo.org/wiki/八仙'},
  hierarchy: {title:'道教文化研究 · 宋以来神谱层级归纳',url:'https://www.daoist.org/BookSearch%28test%29/list009/0218.pdf'},
  wudangHierarchy: {title:'武当山道教协会 · 道教神仙分类',url:'https://www.wdsdjxh.com/detail.php?id=51'},
  sanGuan: {title:'中国道教协会 · 三官',url:'https://taoist.org.cn/getDjzsById.do?id=67'},
  tenLayer: {title:'宋以来道教斋醮神谱十层研究概括',url:'https://www.daoist.org/BookSearch%28test%29/list009/0218.pdf'},
  thirtyTwo: {title:'《度人经》三十二天帝名录',url:'https://zh.daoinfo.org/index.php?title=%E4%B8%89%E5%8D%81%E4%BA%8C%E5%A4%A9%E5%B8%9D&variant=zh-hans'},
  thirtySix: {title:'中国道教协会 · 三十六天将',url:'https://taoist.org.cn/getDjzsById.do?id=75'},
  fiveDirection: {title:'《上清灵宝大法》卷四十 · 五方五帝名号',url:'https://www.shidianguji.com/book/DZ1223/chapter/1k1uwawreu23f'},
  northDipper: {title:'中国道教协会 · 北斗真君',url:'https://taoist.org.cn/getDjzsById.do?id=72'},
  southDipper: {title:'永乐宫壁画保护研究院 · 南斗六星',url:'https://www.sxrcylg.cn/a/zuixindongtai/811.html'},
  twentyEight: {title:'中国道教协会 · 二十八宿',url:'https://taoist.org.cn/getDjzsById.do?id=74'},
  taisuiRoster: {title:'《道里仙风》六十甲子太岁名录（一种流传版本）',url:'https://static1.squarespace.com/static/5dcdda098c59a020036b1e66/t/5e7e358b971cba01a83bc2e1/1585329584093/%E9%81%93%E8%A3%A1%E4%BB%99%E9%A2%A8%2BPart%2B4.pdf'},
  immortalLineages: {title:'中国道教协会 · 《诸真宝诰》',url:'https://taoist.org.cn/getDjzsById.do?id=1198'},
  daoInfoImmortals: {title:'道教文化中心资料库 · 神仙总目（人物候选索引）',url:'https://zh.daoinfo.org/index.php?title=Portal%3A%E7%A5%9E%E4%BB%99&variant=zh-hans'},
  fivePlanets: {title:'道教文化中心资料库 · 星辰神仙总目',url:'https://zh.daoinfo.org/index.php?title=Portal%3A%E7%A5%9E%E4%BB%99&variant=zh-hans'},
  fourSymbols: {title:'中国道教协会 · 四象',url:'https://taoist.org.cn/getDjzsById.do?id=73'},
  fourHoly: {title:'中国道教协会 · 护法四帅',url:'https://taoist.org.cn/getDjzsById.do?id=78'},
  fivePeaks: {title:'中国道教协会 · 五岳大帝',url:'https://taoist.org.cn/getDjzsById.do?id=81'},
  fourRivers: {title:'道教文化中心资料库 · 四渎源王',url:'https://zh.daoinfo.org/index.php?title=%E5%9B%9B%E6%B8%8E%E6%BA%90%E7%8E%8B&variant=zh-hans'},
  tenYama: {title:'中国道教协会 · 十殿阎王',url:'https://taoist.org.cn/getDjzsById.do?id=69'},
  sixDingJia: {title:'中国道教协会 · 六丁六甲',url:'https://taoist.org.cn/getDjzsById.do?id=70'},
  taisuiOffice: {title:'中国道教协会 · 六十元辰',url:'https://taoist.org.cn/getDjzsById.do?id=80'},
  fourDuty: {title:'中国道教协会 · 四值功曹',url:'https://taoist.org.cn/getDjzsById.do?id=77'},
  underworld: {title:'中国道教协会 · 酆都大帝与十殿阎王',url:'https://taoist.org.cn/getDjzsById.do?id=147'},
  regional: {title:'复旦大学中国历史地理研究所 · 温州地方神祇',url:'https://yugong.fudan.edu.cn/info/1151/21071.htm'},
  folkTaxonomy: {title:'中国文化研究院 · 中国民间崇拜分类',url:'https://chiculture.org.hk/sc/china-five-thousand-years/2013'},
  chenJinggu: {title:'福建省委台港澳工作办公室 · 陈靖姑信仰',url:'https://www.fjtb.gov.cn/focus/201511/201512/t20151217_11266694.html'},
  sanshan: {title:'中国客家博物馆 · 三山国王信仰',url:'https://www.kjbwg.cn/xsyj/yjcg/t20160918_111.htm'}
};
Object.assign(SOURCE,{
 thunder36:{title:'中国道教协会 · 雷部（三十六雷名目）',url:'https://taoist.org.cn/getDjzsById.do?id=68'},
  thunder36Text:{title:'《玉枢经籥》卷二 · 三十六雷名目及异文说明',url:'https://www.shidianguji.com/book/HY1377/chapter/1l0zw0075maly'},
 yuanchen12:{title:'《太上洞玄灵宝天尊说罗天大醮上品妙经》十二元辰名录',url:'https://daozang.app/text/GD1021/'},
 palaces12:{title:'《太上说玄天大圣真武本传神咒妙经》十二宫神',url:'https://www.shidianguji.com/zh/book/DZ0754/chapter/1k1uvilr2expv'},
 palaceTradition:{title:'玉隆宫 · 十二宫神君圣纪（道书异名对照）',url:'https://www.yuhlonggong.com/index.php?catid=41%3A2011-01-07-05-52-42&id=96%3Alinxuanarticle12&option=com_content&view=article'},
 threeWalls:{title:'《灵宝领教济度金书》卷六 · 三垣帝座星君',url:'https://daozang.app/text/KR5b0150/juan/6/'},
 elevenLuminaries:{title:'《上清灵宝大法》卷三十八 · 十一曜星君名录',url:'https://daozang.app/text/KR5g0032/juan/38/'},
 elevenLuminariesIndex:{title:'道教文化中心资料库 · 星辰神仙总目（十一大曜）',url:'https://zh.daoinfo.org/index.php?title=Portal%3A%E7%A5%9E%E4%BB%99&variant=zh-hans'},
 twentyEightCanon:{title:'中国道教协会 · 二十八宿（引《度星经》星君名号）',url:'https://taoist.org.cn/getDjzsById.do?id=74'},
 sixDingJiaVariants:{title:'中国道教协会 · 六丁六甲（经本名讳异文）',url:'https://taoist.org.cn/getDjzsById.do?id=70'},
 masterZhang:{title:'中国道教协会 · 张三丰修道思想与史料',url:'https://taoist.org.cn/showInfoContent.do?id=2547&p=%27p%27'},
 masterWang:{title:'中国道教协会 · 王重阳与全真道发展',url:'https://taoist.org.cn/getDjzsById.do?id=1427'},
 masterZhangBoduan:{title:'中国道教协会 · 张伯端与西城洞天',url:'https://taoist.org.cn/showInfoContent.do?id=2303&p=%27p%27'},
 masterPengzu:{title:'中国道教协会 · 彭祖',url:'https://taoist.org.cn/getDjzsById.do?id=83'},
 masterFour:{title:'中国道教协会 · 《诸真宝诰》及四大天师资料',url:'https://taoist.org.cn/showInfoContent.do?id=1421&p=%27p%27'},
 masterSouthernFive:{title:'中国道教协会 · 《诸真宝诰》南五祖宝诰',url:'https://taoist.org.cn/getDjzsById.do?id=1198'}
 ,threeOfficials:{title:'中国道教协会 · 三官信仰与三元节俗',url:'https://taoist.org.cn/getDjzsById.do?id=67'}
 ,starsAndPost:{title:'中国道教协会 · 北斗星君信仰资料',url:'https://taoist.org.cn/getDjzsById.do?id=72'}
 ,thunderPatriarch:{title:'中国道教协会 · 九天应元雷声普化天尊',url:'https://taoist.org.cn/getDjzsById.do?id=68'}
 ,lingguanDaoist:{title:'中国道教协会 · 王灵官及道教护法四帅',url:'https://taoist.org.cn/getDjzsById.do?id=78'}
 ,baoGao:{title:'中国道教协会 · 诸真宝诰（含后土、北极、雷祖等）',url:'https://taoist.org.cn/getDjzsById.do?id=1198'}
 ,chenjingguICH:{title:'中国非物质文化遗产网 · 陈靖姑信俗',url:'https://www.ihchina.cn/project_details/15150.html'}
 ,baoshengICH:{title:'中国非物质文化遗产网 · 保生大帝信俗',url:'https://www.ihchina.cn/project_details/15148.html'}
 ,qingshuiICH:{title:'中国非物质文化遗产网 · 清水祖师信俗',url:'https://www.ihchina.cn/art/detail/id/15156.html'}
 ,sanpingICH:{title:'中国非物质文化遗产网 · 三平祖师信俗',url:'https://www.ihchina.cn/project_details/15164/'}
 ,wangyeICH:{title:'中国非物质文化遗产网 · 闽台送王船与王爷信俗',url:'https://www.ihchina.cn/directory_details/22038.html'}
 ,jigongICH:{title:'中国非物质文化遗产网 · 济公传说',url:'https://www.ihchina.cn/project_details/12205/'}
 ,huangdaopoICH:{title:'中国非物质文化遗产网 · 黄道婆民间信仰调查',url:'https://www.ihchina.cn/art/detail/id/8198.html'}
 ,lubanICH:{title:'中国非物质文化遗产网 · 鲁班传说',url:'https://www.ihchina.cn/art/detail/id/12270.html'}
 ,silkwormICH:{title:'中国非物质文化遗产网 · 蚕桑习俗（含山轧蚕花）',url:'https://www.ihchina.cn/project_details/19987'}
 ,doubleLoyaltyICH:{title:'中国非物质文化遗产网 · 贵屿双忠信俗',url:'https://www.ihchina.cn/project_details/15166.html'}
 ,duKangMuseum:{title:'商务部老字号数字博物馆 · 白水杜康酒与酒祖传说',url:'https://lzhbwg.mofcom.gov.cn/edi_ecms_web_front/thb/detail/35252a5b6682471894509b5b24300360'}
 ,taoistHealth:{title:'中国道教协会 · 华佗与五禽戏养生记载',url:'https://taoist.org.cn/getDjzsById.do?id=944'}
 ,xianfurenICH:{title:'中国非物质文化遗产网 · 冼夫人信俗',url:'https://www.ihchina.cn/project_details/15167.html'}
 ,dongwanggongDaoist:{title:'中国道教协会 · 东王公信仰资料',url:'https://taoist.org.cn/getDjzsById.do?id=66'}
 ,moonDaoist:{title:'中国道教协会 · 太阴星君',url:'https://taoist.org.cn/getDjzsById.do?id=167'}
 ,wenchangDaoist:{title:'中国道教协会 · 文昌帝君与阴骘信仰',url:'https://taoist.org.cn/getDjzsById.do?id=1268'}
 ,taiSuiDaoist:{title:'中国道教协会 · 六十元辰与太岁信仰',url:'https://taoist.org.cn/getDjzsById.do?id=80'}
 ,twentyEightDaoist:{title:'中国道教协会 · 二十八宿星君',url:'https://taoist.org.cn/getDjzsById.do?id=74'}
 ,zhuTianDaoist:{title:'中国道教协会 · 北斗、南斗与星辰信仰资料',url:'https://taoist.org.cn/getDjzsById.do?id=72'}
 ,fivePeaksDaoist:{title:'中国道教协会 · 五岳祭祀与山岳神仙传统',url:'https://taoist.org.cn/getDjzsById.do?id=81'}
 ,tideGodICH:{title:'中国非物质文化遗产网 · 海宁潮神祭祀',url:'https://www.ihchina.cn/project_details/15163'}
 ,cityGodICH:{title:'中国非物质文化遗产网 · 西安迎城隍信俗',url:'https://www.ihchina.cn/news_1_details/15176.html'}
 ,liBingICH:{title:'中国非物质文化遗产网 · 都江堰清明放水节与李冰纪念',url:'https://www.ihchina.cn/project_details/16786'}
 ,shenNongICH:{title:'中国非物质文化遗产网 · 炎帝神农传说',url:'https://www.ihchina.cn/Article/Index/detail?id=12278'}
 ,fanliText:{title:'中国哲学书电子化计划 · 范蠡人物与后世财神信仰',url:'https://ctext.org/dictionary.pl?did=2300&if=gb&remap=gb'}
 ,panwangICH:{title:'中国非物质文化遗产网 · 瑶族盘王节（还盘王愿）',url:'https://www.ihchina.cn/project_details/11396/'}
 ,benshenICH:{title:'中国非物质文化遗产网 · 白族本主信仰（吹吹腔项目资料）',url:'https://www.ihchina.cn/project_details/23488/'}
 ,yuewangTemple:{title:'湖北省民族宗教事务委员会 · 岳飞与岳王庙祭祀记忆',url:'https://mzw.hubei.gov.cn/ztzl/dzh/jcdzh/202311/t20231115_4946461.shtml'}
 ,commonsAmitabha:{title:'Wikimedia Commons · 阿弥陀佛造像（河南博物院藏，唐代）· Windmemories · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:20260515_Statue_of_Amitabha_Buddha.jpg'}
 ,commonsYaoshi:{title:'Wikimedia Commons / 大都会艺术博物馆 · 药师佛壁画 · CC0',url:'https://commons.wikimedia.org/wiki/File:薬師佛-Buddha_of_Medicine_Bhaishajyaguru_(Yaoshi_fo)_MET_DT227320.jpg'}
 ,commonsSudhana:{title:'Wikimedia Commons / 大都会艺术博物馆 · 善财童子像 · CC0',url:'https://commons.wikimedia.org/wiki/File:明_彩繪木雕善財童子像（椴木胎）-Pilgrim_Sudhana_(Shancai_tongzi)_MET_DP164010.jpg'}
 ,commonsMazu:{title:'Wikimedia Commons · 苗栗中港慈裕宫妈祖像 · Squirrel480c · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:媽祖_the_statue_of_mazu.jpg'}
 ,commonsWenchang:{title:'Wikimedia Commons · 明末黄杨木雕文昌帝君坐像 · 公有领域',url:'https://commons.wikimedia.org/wiki/File:明末黄杨木雕文昌帝君坐像.jpg'}
 ,commonsFuxi:{title:'天水伏羲庙伏羲像 · Shizhao · Wikimedia Commons · CC BY-SA 3.0',url:'https://commons.wikimedia.org/wiki/File:伏羲像.jpg'}
 ,commonsNuwa:{title:'《中国神话与传说》女娲插图（1922）· E. T. C. Werner · Wikimedia Commons · 公有领域',url:'https://commons.wikimedia.org/wiki/File:Nuwa2.jpg'}
 ,commonsZhangSanfeng:{title:'武当山逍遥谷张三丰塑像 · Gisling · Wikimedia Commons · CC BY 3.0',url:'https://commons.wikimedia.org/wiki/File:武当山太极张三丰.JPG'}
 ,commonsXuannv:{title:'九天玄女像 · Kckckc777 · Wikimedia Commons · CC0',url:'https://commons.wikimedia.org/wiki/File:Ninen.jpg'}
 ,commonsGatePair:{title:'广州陈氏宗祠门神：左秦叔宝、右尉迟恭 · Wikimedia Commons · 公有领域',url:'https://commons.wikimedia.org/wiki/File:Chinese-new-year-symbols-gods-of-gate.jpg'}
 ,commonsGeXuan:{title:'郭诩《葛仙吐火图》（1503）· 上海博物馆藏 · Wikimedia Commons · 公有领域',url:'https://commons.wikimedia.org/wiki/File:Guo_Xu_album_dated_1503_(7).jpg'}
 ,commonsSaShoujian:{title:'《三教源流搜神大全》萨真人图 · 唐吉訶德的侍從 · Wikimedia Commons · CC0',url:'https://commons.wikimedia.org/wiki/File:薩真人（三教源流搜神大全）.jpg'}
 ,commonsShouxing:{title:'17—18世纪寿星与八仙群像 · Friedenstein Stiftung Gotha · Wikimedia Commons · CC BY 4.0',url:'https://commons.wikimedia.org/wiki/File:Die_Gottheit_des_langen_Lebens_Shouxing_und_die_acht_daoistischen_Unsterblichen,_Inventarnummer_C272S_(23).jpg'}
 ,commonsPengzu:{title:'《仙佛奇踪》卷一彭祖图 · 洪自诚编 · Wikimedia Commons · 公有领域',url:'https://commons.wikimedia.org/wiki/File:仙佛奇蹤_卷一_彭祖.png'}
 ,commonsLongnu:{title:'珐华观音菩萨及善财龙女组像 · Wikimedia Commons · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:珐华观音菩萨及善财龙女组像_20240612.jpg'}
 ,commonsArhats:{title:'丁云鹏《十八罗汉图卷》（1609）· 大都会艺术博物馆 · CC0',url:'https://commons.wikimedia.org/wiki/File:明_丁雲鵬_十八羅漢圖_卷-Eighteen_Luohans_MET_DP216183.jpg'}
 ,commonsLiuHai:{title:'清代刘海烟晶像 · 大都会艺术博物馆 · CC0',url:'https://commons.wikimedia.org/wiki/File:清_煙晶劉海像-Daoist_Immortal_Liu_Hai_MET_32_100_442_O4_sf.jpg'}
 ,commonsHehe:{title:'清代木雕和合二仙 · 伊利诺伊大学 Spurlock Museum · CC0',url:'https://commons.wikimedia.org/wiki/File:Hehe_Erxian,_China,_Qing_dynasty,_18th_century_AD,_wood_-_Spurlock_Museum,_UIUC_-_DSC06031.jpg'}
 ,commonsFanli:{title:'明人绘范蠡像 · Wikimedia Commons · 公有领域标记',url:'https://commons.wikimedia.org/wiki/File:Fanli.jpg'}
 ,commonsYuefei:{title:'Wikimedia Commons · 杭州岳飞庙岳飞像 · JesseW900 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:YF_statue.jpg'}
 ,commonsChenjinggu:{title:'Wikimedia Commons · 中央研究院民族学研究所博物馆陈靖姑像 · Tbatb · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Statue_of_Chen_Jing-gu_(deity)_in_Museum_of_institute_of_Ethnology,_Academia_Sinica_02.jpg'}
 ,commonsBaosheng:{title:'Wikimedia Commons · 新化保生大帝宫保生大帝像 · Pbdragonwang · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:新化保生大帝宮保生大帝像.jpg'}
 ,commonsChenghuang:{title:'Wikimedia Commons · 赤柱天后庙城隍像 · Helanhuaren · CC BY-SA 3.0',url:'https://commons.wikimedia.org/wiki/File:Chenghuangye.JPG'}
 ,commonsDipankara:{title:'Wikimedia Commons / 大都会艺术博物馆 · 北魏石雕燃灯佛 · CC0',url:'https://commons.wikimedia.org/wiki/File:北魏_石雕燃燈佛像（砂岩）-Buddha_Dipankara_(Diguang)_MET_DP164037.jpg'}
 ,commonsWeiTuo:{title:'Wikimedia Commons · 韦驮像（台湾祥德寺）· Bernard Gagnon · CC BY-SA 3.0',url:'https://commons.wikimedia.org/wiki/File:Wei_Tuo_statue.jpg'}
 ,commonsZhangDaoling:{title:'Wikimedia Commons · 张道陵历史版画肖像 · 公有领域',url:'https://commons.wikimedia.org/wiki/File:ZhangDaoling.JPG'}
 ,metRatnasambhava:{title:'大都会艺术博物馆藏《宝生佛与二胁侍》· 公有领域',url:'https://www.metmuseum.org/art/collection/search/39035'}
 ,metAmoghasiddhi:{title:'大都会艺术博物馆藏《北方不空成就佛》· 公有领域',url:'https://www.metmuseum.org/art/collection/search/38258'}
 ,commonsShennong:{title:'大都会艺术博物馆藏《神农·夏冬山水图》（1665）· Wikimedia Commons · CC0',url:'https://commons.wikimedia.org/wiki/File:神農・夏冬山水図-Portrait_of_Emperor_Shennong_MET_DP231175.jpg'}
 ,commonsZhurong:{title:'《山海经》明代刊本祝融图（17世纪）· Wikimedia Commons · 公有领域',url:'https://commons.wikimedia.org/wiki/File:Zhurong01.jpg'}
 ,commonsXuXun:{title:'洪自诚《仙佛奇踪》卷二许真君像 · Wikimedia Commons · 公有领域',url:'https://commons.wikimedia.org/wiki/File:仙佛奇蹤_卷二_許真君.png'}
 ,commonsSanmao:{title:'《三教源流搜神大全》三茅真君像 · Wikimedia Commons · CC0',url:'https://commons.wikimedia.org/wiki/File:三茅真君（三教源流搜神大全）.jpg'}
 ,commonsHuangShigong:{title:'《新刻出像增补搜神记》（1600）黄石公像 · Wikimedia Commons · 公有领域',url:'https://commons.wikimedia.org/wiki/File:黃石公（新刻出像增補搜神記）.jpg'}
 ,commonsSunSimiao:{title:'洪自诚《仙佛奇踪》卷三孙思邈像 · Wikimedia Commons · 公有领域',url:'https://commons.wikimedia.org/wiki/File:仙佛奇蹤_卷三_孫思邈.png'}
 ,commonsHuatuo:{title:'Tatsundo h · 台北龙山寺华佗像 · Wikimedia Commons · CC BY-SA 3.0',url:'https://commons.wikimedia.org/wiki/File:Huatuo-longshansi.jpg'}
 ,commonsLuban:{title:'Rolfmueller · 潍坊鲁班雕塑 · Wikimedia Commons · CC BY-SA 3.0',url:'https://commons.wikimedia.org/wiki/File:Luban_sculpture_weifang_2010_06_06.jpg'}
 ,commonsJigong:{title:'大都会艺术博物馆旧藏明代《济公骑虎像》· Wikimedia Commons · CC0',url:'https://commons.wikimedia.org/wiki/File:Monk_Jigong_seated_on_a_tiger,_Longquan_ware,_China,_Ming_dynasty,_1368-1644,_stoneware_with_glaze_-_Asian_Art_Museum_-_San_Francisco,_CA_-_DSC07565.jpg'}
 ,commonsBixia:{title:'芝加哥艺术博物馆藏碧霞元君像 · Wikimedia Commons · CC0',url:'https://commons.wikimedia.org/wiki/File:Bixia_Yuanjun_(Sovereign_of_the_Clouds_of_Dawn).jpg'}
 ,commonsLeigong:{title:'大都会艺术博物馆藏明代《雷神图》（1542）· Wikimedia Commons · CC0',url:'https://commons.wikimedia.org/wiki/File:明_佚名_雷神圖_軸-Master_Thunder_(Lei_Gong)_MET_DT6121.jpg'}
 ,commonsDianmuPair:{title:'雷公、电母庙画 · LiuSanjie · Wikimedia Commons · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Leigong_and_Dianmu.jpg'}
 ,commonsHeiwuchang:{title:'台中庙宇黑无常像 · Wikimedia Commons · 公有领域',url:'https://commons.wikimedia.org/wiki/File:黑無常.JPG'}
 ,commonsBaiwuchang:{title:'台湾七爷（白无常）像 · Suzuki1314 · Wikimedia Commons · 公有领域',url:'https://commons.wikimedia.org/wiki/File:白無常.JPG'}
 ,commonsWuchangPair:{title:'施阮村包公殿黑白无常塑像 · 源義信 · Wikimedia Commons · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:施阮村包公殿_黑白无常塑像.jpg'}
});
const GODS = [
 {id:'yuhuang',name:'玉皇大帝',alias:'玉帝 · 天公',title:'昊天金阙玉皇上帝',system:'道教神系',tags:['道教神系','小说演义','民间信俗'],period:'中古以来',domains:['天界秩序','护佑平安'],symbols:['冕旒','玉圭','龙袍'],lead:'统御诸天，综领万圣。',origin:'玉皇信仰逐步形成于中古时期，并在隋唐、宋代进一步发展。道教经典以玉皇表现天界的统御秩序；民间常称“天公”或“老天爷”。',role:'在道教叙述中统领天界、协调众神，行天道、布天德；民间故事则常将其描绘成天庭的君主。',story:['天庭的主宰','《西游记》以玉皇与天庭众神处理孙悟空事件展开故事。这是小说的叙事安排，不能当作所有道教经典的统一设定。'],note:'道教中三清具有崇高的教义地位。玉皇的天庭统御身份与三清的地位不宜用单一“战斗力排名”解释。',sources:['yudi','sanqing','xiyou'],related:[['yuanshi','道教尊奉层次有别'],['lingbao','道教尊奉层次有别'],['laojun','道教尊奉层次有别'],['wukong','《西游记》中的君主与反抗者'],['erlang','《西游记》第六回中的舅甥']]},
 {id:'xiwangmu',name:'西王母',alias:'王母娘娘 · 瑶池金母',title:'西王母',system:'道教神系',tags:['道教神系','上古神话','小说演义'],period:'先秦见载',domains:['仙界秩序','长生祝愿'],symbols:['蟠桃','凤冠','昆仑'],lead:'从昆仑神祇，到群仙之宗。',origin:'《山海经》中的西王母形貌威严，与后世端庄的女仙形象差异很大。汉代以来，她逐渐与昆仑、不死药及仙界相联系，后进入道教神系。',role:'道教传统尊其为重要女神和女仙之宗；民间与小说中的王母形象还承载祝寿、长生和仙境想象。',story:['瑶池与蟠桃','《西游记》中的蟠桃盛会，把王母、仙桃和群仙聚会联系起来。这个广为人知的形象，是漫长演变中的一个版本。'],note:'“西王母是玉皇大帝的妻子”是部分民间与后世文艺设定，并非所有古籍、道经的共同说法。',sources:['wangmu','shanhai','xiyou'],related:[['yuhuang','部分民间与小说叙事中并列'],['change','不死药传说相关']]},
 {id:'yuanshi',name:'元始天尊',alias:'玉清元始天尊',title:'玉清元始天尊',system:'道教神系',tags:['道教神系','小说演义'],period:'中古道教',domains:['宇宙本原','智慧教化'],symbols:['宝珠','玉清境'],lead:'玉清尊神，象征万象之始。',origin:'元始天尊的信仰与中古道教经典及神系的发展相关，后与灵宝天尊、道德天尊并列为三清。',role:'主要体现道教关于本原、开化与传经的宗教观念，不能简单视为天庭中的某个行政职位。',story:['三清之一','宫观常将三清合祀，元始天尊与灵宝天尊、道德天尊共同构成重要的尊奉中心。'],note:'《封神演义》中的玉虚宫掌教、阐教师祖属于小说设定，应与道教经典中的身份分开阅读。',sources:['sanqing','fengshen'],related:[['lingbao','同列三清'],['laojun','同列三清'],['jiangziya','《封神演义》中的师徒']]},
 {id:'lingbao',name:'灵宝天尊',alias:'上清灵宝天尊',title:'上清灵宝天尊',system:'道教神系',tags:['道教神系'],period:'中古道教',domains:['传经度人','智慧教化'],symbols:['如意','上清境'],lead:'上清尊神，传经度人。',origin:'灵宝天尊与中古道教经系及神灵观念的整合相联系，后来成为三清之一。其名号、神格在历史上有发展变化。',role:'在道教信仰中关联经典传授、济度与教化，具有崇高的宗教地位。',story:['三洞与三清','道教经典的分类和神系有密切联系。阅读三清时，把经典传统与宫观供奉一起看，比套用现代官职更容易理解。'],note:'灵宝天尊不能直接等同《封神演义》的通天教主；二者常被网络叙述混同。',sources:['sanqing'],related:[['yuanshi','同列三清'],['laojun','同列三清']]},
 {id:'laojun',name:'太上老君',alias:'道德天尊 · 太清道德天尊',title:'太清道德天尊',system:'道教神系',tags:['道教神系','小说演义'],period:'早期道教以来',domains:['智慧教化','修道炼养'],symbols:['拂尘','青牛','八卦炉'],lead:'太清道祖，老子神格的演化。',origin:'太上老君与老子神圣化及早期道教信仰的发展密切相关，三清体系确立后以道德天尊的名号居于其中。',role:'在道教中关联传道、教化与修行。小说中炼丹、法宝和八卦炉的描写，塑造了大众熟悉的另一面。',story:['八卦炉的故事','《西游记》写孙悟空被投入老君的八卦炉，却从中脱身。金刚琢也在擒拿悟空的情节中出现。'],note:'“炼丹师”只是小说中的突出形象，不能概括其在道教中的宗教地位。',sources:['sanqing','xiyou6'],related:[['yuanshi','同列三清'],['lingbao','同列三清'],['wukong','《西游记》中的八卦炉故事']]},
 {id:'nuwa',name:'女娲',alias:'女娲氏 · 娲皇',title:'创世与补天女神',system:'上古神话',tags:['上古神话','民间信俗','小说演义'],period:'先秦至汉代见载',domains:['创世始祖','山川自然','护佑平安'],symbols:['五色石','人首蛇身','笙簧'],lead:'炼石补天，抟土造人。',origin:'女娲是中国古代神话的重要女神。《淮南子》记述补天；抟土造人等故事见于不同文献与后世传说，逐渐形成丰富的始祖形象。',role:'承载生命起源、灾难修复和社会秩序的文化想象；后世一些地方以庙会和祭典传承女娲信俗。',story:['炼五色石补天','天地遭遇灾变，女娲炼石修补天空，立起四极，止息灾难。故事表达了修复世界、庇护生灵的愿望。'],note:'女娲与伏羲的关系因时代和地域而异，常见兄妹、夫妇或始祖神配对等不同叙述。',sources:['huainan'],related:[['fuxi','汉代以来常见始祖神配对'],['pangu','不同创世神话的代表']]},
 {id:'fuxi',name:'伏羲',alias:'伏羲氏 · 包牺氏',title:'人文始祖',system:'上古神话',tags:['上古神话','民间信俗'],period:'先秦见载',domains:['创世始祖','智慧教化'],symbols:['八卦','规矩','人首蛇身'],lead:'仰观天象，俯察地理。',origin:'伏羲是古代传说中的文化英雄。《周易·系辞下》将画八卦、结网等文化发明归于包牺氏，后世又有多种人文始祖传说。',role:'象征观察自然、创造符号与开启文明；不是某个固定天庭机构的官员。',story:['观象画卦','古人借伏羲观察天地、鸟兽与人身而作八卦的传说，解释符号如何回应自然与生活。'],note:'古籍中的“三皇”名单不一，不能把某一种名单作为所有时期的共同定论。',sources:['yi'],related:[['nuwa','始祖神配对，版本有别'],['pangu','创世与文明起源主题相关']]},
 {id:'pangu',name:'盘古',alias:'盘古氏',title:'创世神话人物',system:'上古神话',tags:['上古神话'],period:'三国以来文献引载；各地传说另有版本',domains:['天地开辟','山川自然','万物起源'],symbols:['天地','日月','山川'],lead:'天地未分，盘古生于混沌；天地分开后，传说他的身体又化成自然万物。',origin:'天地尚未分开时，世界混沌得像一枚鸡蛋，盘古生在其中。传说经过一万八千年，清而轻的气上升为天，浊而重的气下降为地。盘古站在天地之间，一天变化九次；天每天升高一丈，地每天增厚一丈，盘古也每天长高一丈。这样的变化持续一万八千年，天地逐渐分开，盘古成为天地之间的开辟者。这段故事见于《艺文类聚》卷一所引徐整《三五历纪》。',role:'盘古的故事分成天地分化和身体化生两组叙事：前者解释天与地怎样分开，后者解释日月、山川、河流、草木等自然事物怎样形成。盘古在这里承担创世神话中的开辟者角色；这不是历史履历，也不是道教官职。',story:['盘古化生万物','另一个传本把盘古写成龙身人首：头和脚伸向东西两端，左手抵南，右手抵北。他睁眼，白昼出现；闭眼，黑夜降临；呼气带来暑热，吸气带来寒冷；吹出的气成为风云，发出的声音成为雷霆。盘古死后，眼睛化为日月，胡须化为星辰，眉毛化为北斗；胸部成为昆仑，膝成为南岳，腿成为泰山；手化为飞鸟，爪化为龟龙，骨化为金石，头发化为草木，汗水化为雨水，身体内部化为江海、淮水、泗水和百川。不同传本所列对应关系不一，这组身体化生故事不应和《三五历纪》的开天段落拼成一篇固定原文。'],note:'《三五历纪》原书已佚，开天段落由后世类书引录；身体化生故事见于其他传本。现存文字能说明故事如何流传，不能据此断定神话最初形成的年代和地点。',sources:['pangu','panguTransmission'],related:[['nuwa','创世主题相关；现有材料不支持亲属关系'],['fuxi','上古起源叙事中的另一人物；关系随文本而异']]},
 {id:'guanyin',name:'观音菩萨',alias:'观世音 · 观自在 · 观世音菩萨',title:'大慈大悲观世音菩萨',system:'佛教人物',tags:['佛教人物','民间信俗','小说演义'],period:'随佛教传入并发展',domains:['慈悲济度','护佑平安'],symbols:['净瓶','杨柳','莲花'],lead:'闻声救苦，慈悲济世。',origin:'观音源于佛教菩萨信仰，汉译名有观世音、观自在等。在中国的经典传播、造像和民间叙事中，形成多样的形象。',role:'佛教中以慈悲救苦著称。大众熟悉的白衣持瓶形象，只是众多观音造像形式之一。',story:['在故事中引路','《西游记》中，观音参与安排取经、收伏弟子与解救困厄；经典中的观音信仰远比小说中的角色广泛。'],note:'佛教中的菩萨不是道教天庭的下属。佛、菩萨与道教神祇在本图鉴中分体系呈现。',sources:['buddhism','xiyou'],related:[['wenshu','同为汉传佛教四大菩萨'],['puxian','同为汉传佛教四大菩萨'],['dizang','同为汉传佛教四大菩萨'],['wukong','《西游记》中的引导与救助']]},
 {id:'shijia',name:'释迦牟尼佛',alias:'释迦佛 · 世尊',title:'释迦牟尼佛',system:'佛教人物',tags:['佛教人物','小说演义'],period:'古印度佛教起源',domains:['觉悟教化','智慧教化'],symbols:['螺发','袈裟','菩提树'],lead:'觉悟与教化的中心形象。',origin:'释迦牟尼是佛教对其创立者的尊称。汉传佛教以经典、寺院和造像传承相关教义；小说又以“如来佛祖”等称谓展开叙事。',role:'佛教的核心是觉悟与教化。“如来”是佛的通用尊号之一，并非只指某一位佛的姓名。',story:['五行山下','《西游记》第七回写如来降伏孙悟空。此处“如来”指小说中的释迦牟尼形象，不能用这一情节为各宗教排高下。'],note:'这里按佛教身份称“释迦牟尼佛”，不把他归入中国本土道教神系。',sources:['buddhism','xiyou'],related:[['wenshu','常见造像组合中的胁侍'],['puxian','常见造像组合中的胁侍'],['mile','佛教过去、现在与未来叙事相关'],['wukong','《西游记》中的五行山故事']]},
 {id:'wenshu',name:'文殊菩萨',alias:'文殊师利 · 妙吉祥',title:'大智文殊师利菩萨',system:'佛教人物',tags:['佛教人物'],period:'大乘佛教传统',domains:['智慧教化'],symbols:['宝剑','青狮','经卷'],lead:'以智慧，照见万象。',origin:'文殊师利是大乘佛教重要菩萨，在中国佛教中以智慧的象征著称，五台山信仰与其联系紧密。',role:'象征般若智慧。宝剑和经典等造像属性常用来表达断除迷惑与开启智慧。',story:['青狮与宝剑','文殊常见造像以青狮为坐骑、以宝剑为法器。识别这些图像特征，有助于理解寺院中的人物组合。'],note:'坐骑与法器是常见图像特征，并非每一件文殊造像都必须全部具备。',sources:['buddhism'],related:[['shijia','常见造像组合中的胁侍'],['puxian','常与之并列'],['guanyin','同为四大菩萨'],['dizang','同为四大菩萨']]},
 {id:'puxian',name:'普贤菩萨',alias:'三曼多跋陀罗',title:'大行普贤菩萨',system:'佛教人物',tags:['佛教人物'],period:'大乘佛教传统',domains:['修行实践','智慧教化'],symbols:['白象','莲花','如意'],lead:'以愿与行，践履觉悟。',origin:'普贤是大乘佛教重要菩萨，在中国佛教中常与文殊并列，峨眉山的宗教传统与其联系紧密。',role:'通常象征实践与行愿。常见造像骑白象，与文殊所象征的智慧形成互相呼应的表达。',story:['白象上的行愿','在佛教图像中，白象是辨认普贤的线索之一。菩萨的形象也提醒信众把愿望落实为修行。'],note:'佛教中的“职责”更适合按教义象征理解，不宜机械翻译成天庭官职。',sources:['buddhism'],related:[['shijia','常见造像组合中的胁侍'],['wenshu','常与之并列'],['guanyin','同为四大菩萨'],['dizang','同为四大菩萨']]},
 {id:'dizang',name:'地藏菩萨',alias:'地藏王菩萨',title:'大愿地藏菩萨',system:'佛教人物',tags:['佛教人物','民间信俗'],period:'佛教传入后发展',domains:['慈悲济度','护佑平安'],symbols:['锡杖','宝珠','僧相'],lead:'以深愿心，救拔苦难。',origin:'地藏信仰源于佛教经典，在中国经过长期传播，形成丰富的经典、造像和地域信仰传统。',role:'以救度受苦众生的大愿著称。常见形象为僧人装束，一手锡杖、一手宝珠。',story:['锡杖与宝珠','故宫藏明代铜像的研究，借僧相与手持宝珠等线索辨认为地藏。这也展示了从实物图像认识神佛的方法。'],note:'地藏菩萨不等同阎王，民间常见的阴司故事也不能取代佛教经典中的地藏形象。',sources:['buddhism'],related:[['guanyin','同为四大菩萨'],['wenshu','同为四大菩萨'],['puxian','同为四大菩萨']]},
 {id:'mile',name:'弥勒',alias:'慈氏 · 弥勒菩萨 · 弥勒佛',title:'未来佛弥勒',system:'佛教人物',tags:['佛教人物','民间信俗'],period:'佛教传统',domains:['未来希望','智慧教化'],symbols:['布袋（汉地形象）','笑容','念珠'],lead:'未来的希望，眼前的欢喜。',origin:'弥勒源于佛教的未来佛信仰。汉地寺院常见的笑口常开、大腹布袋形象，与布袋和尚的故事及其后世认同有关。',role:'承载未来成佛的宗教叙述；中国民间熟悉的笑容形象，又被赋予宽厚、包容的文化意涵。',story:['两种熟悉的形象','早期弥勒造像与后来的布袋和尚式形象并不相同。它们体现同一信仰在不同时期的视觉变化。'],note:'并非所有弥勒造像都是大肚笑佛；尊号与图像须结合具体时代和传统理解。',sources:['buddhism'],related:[['shijia','佛教未来佛叙事相关']]},
 {id:'zhenwu',name:'真武大帝',alias:'玄天上帝 · 荡魔天尊',title:'镇天真武灵应佑圣帝君',system:'道教神系',tags:['道教神系','民间信俗'],period:'中古至宋明发展',domains:['北方与水','护佑平安','山川自然'],symbols:['披发跣足','宝剑','龟蛇'],lead:'镇守北方，荡魔护生。',origin:'真武信仰与北方玄武的星象、方位和水的观念相关，经过长期人格化与宗教发展，成为道教的重要尊神。',role:'常被赋予镇北、护国、荡魔等神职，武当山的宫观传统尤其尊奉真武。',story:['龟蛇的线索','真武身旁的龟蛇，保存着其与玄武星象的联系。披发、跣足和宝剑也是常见识别特征。'],note:'真武的道教身份、玄武的星象象征与各地修行故事有关联，但并非完全相同的概念。',sources:['zhenwu'],related:[['doumu','均与星辰信仰相关'],['yuhuang','同在道教神系中']]},
 {id:'doumu',name:'斗姆元君',alias:'斗母 · 紫光夫人',title:'太上玄灵斗姆元君',system:'道教神系',tags:['道教神系'],period:'道教星辰信仰',domains:['星辰命度','护佑平安','山川自然'],symbols:['多臂','日月','星斗'],lead:'群星之母，照临命度。',origin:'斗姆是道教星辰信仰的重要女神。相关经典以紫光夫人和星君的故事，阐述她与北斗等星辰神灵的联系。',role:'在道教礼仪和信仰中关联星辰、生命与祈福，其造像常见多面多臂、手持日月等特征。',story:['仰望星空的信仰','古人把星象秩序与生命关怀联系起来，斗姆及斗宿信仰因而成为宫观礼仪的一部分。'],note:'斗姆与西王母都是重要女神，但不能因此合并为同一位神。',sources:['doumu'],related:[['zhenwu','均与星辰信仰相关'],['xiwangmu','同为重要女神，身份有别']]},
 {id:'wukong',name:'孙悟空',alias:'齐天大圣 · 美猴王',title:'斗战胜佛（小说结局）',system:'小说演义',tags:['小说演义','民间信俗'],period:'《西游记》成书前后',domains:['降妖护法','勇气抗争','护佑平安'],symbols:['金箍棒','金箍','筋斗云'],lead:'从大闹天宫，到护法取经。',origin:'孙悟空是《西游记》的核心人物，形象吸收长期的取经故事、戏曲与民间叙事，小说写他由仙石化生。',role:'在故事中先为齐天大圣，后护送唐僧取经，结局受封斗战胜佛；这些称号属于小说情节。',story:['大闹天宫','反抗天庭秩序的猴王，经历五行山与取经路的磨炼。成长与自由的张力，使这个人物长久鲜活。'],note:'孙悟空是文学人物，也在部分地区进入民间信仰；二者可以并存，但应交代语境。',sources:['xiyou','xiyou6'],related:[['erlang','《西游记》中斗法的对手'],['nezha','《西游记》中交战与协助'],['guanyin','取经路上的引导与救助'],['shijia','五行山与结局授记'],['laojun','金刚琢与八卦炉故事']]},
 {id:'nezha',name:'哪吒',alias:'哪吒三太子',title:'中坛元帅（信俗尊称）',system:'小说演义',tags:['小说演义','民间信俗','道教神系'],period:'佛教来源与中国演变',domains:['降妖护法','护佑平安'],symbols:['风火轮','乾坤圈','混天绫'],lead:'莲花化身，少年神将。',origin:'哪吒形象与佛教传入的神灵传统有关，在中国的宗教、民俗、戏曲和小说中不断演变。《封神演义》塑造了广为人知的莲花化身故事。',role:'常见形象为少年护法神。在小说中是李靖之子，在部分信俗中尊为三太子或中坛元帅。',story:['莲花化身','《封神演义》描写太乙真人以莲花、莲叶为哪吒重塑身体。风火轮、火尖枪等法宝随之成为人物标志。'],note:'《西游记》《封神演义》、宗教传统与现代动画的身世、性格和关系不完全一致。',sources:['fengshen','xiyou6'],related:[['lijing','《封神演义》《西游记》中的父子'],['erlang','《封神演义》中的同阵营人物'],['jiangziya','《封神演义》中助周伐商'],['wukong','《西游记》中交战与协助']]},
 {id:'erlang',name:'二郎神',alias:'杨戬（小说人物） · 清源妙道真君',title:'二郎显圣真君',system:'小说演义',tags:['小说演义','民间信俗','道教神系'],period:'地方信仰与小说演变',domains:['治水护民','降妖护法','护佑平安'],symbols:['三尖两刃刀','哮天犬','天眼'],lead:'灌口真君，来历不止一种。',origin:'二郎信仰与四川治水传统有关，有李冰之子、赵昱等多种来源叙述。杨戬是《封神演义》中与二郎形象结合的重要人物。',role:'地方信仰中常关联治水护民；小说与戏曲又突出其神将、斗法和降妖的形象。',story:['小圣施威降大圣','《西游记》第六回写二郎与孙悟空斗法，并明确其为玉帝外甥，但该回并未直接以“杨戬”姓名称他。'],note:'“杨戬＝所有传统中的二郎神”并不严谨。档案保留其多源身份。',sources:['erlang','xiyou6','fengshen'],related:[['yuhuang','《西游记》第六回中的舅甥'],['wukong','《西游记》中斗法的对手'],['nezha','《封神演义》中助周的同伴']]},
 {id:'lijing',name:'李靖',alias:'托塔李天王',title:'托塔天王',system:'小说演义',tags:['小说演义','民间信俗'],period:'宗教形象与小说融合',domains:['天兵统率','降妖护法','护佑平安'],symbols:['宝塔','甲胄','令旗'],lead:'宝塔在手，统领天兵。',origin:'托塔天王的形象与佛教天王信仰及中国历史人物传说相互影响；小说又将“李靖”塑造成哪吒之父。',role:'《西游记》中率天兵参与征讨，《封神演义》中则有陈塘关总兵及助周等情节。',story:['一座塔的标识','宝塔让托塔天王的图像极易辨认。理解这一形象时，也要区分佛教毗沙门天、历史李靖与小说李靖。'],note:'唐代名将李靖的生平与神魔小说中的李靖不是同一套事实叙述。',sources:['xiyou6','fengshen'],related:[['nezha','小说中的父子'],['wukong','《西游记》中的征讨者'],['yuhuang','《西游记》中奉命领兵']]},
 {id:'leizhenzi',name:'雷震子',alias:'风雷双翅的神将',title:'助周神将（小说角色）',system:'小说演义',tags:['小说演义'],period:'《封神演义》',domains:['风雷力量','降妖护法','山川自然'],symbols:['风雷双翅','黄金棍','青面'],lead:'双翅风雷，助周而行。',origin:'雷震子是《封神演义》人物，小说写他由姬昌收养，后随云中子学艺，吃仙杏而发生异变。',role:'在小说中帮助周方作战，以双翅、青面和棍棒的异貌著称。',story:['救父出险','雷震子以风雷之力协助姬昌脱险，是其与“父子”和“助周”主题相关的代表情节。'],note:'雷震子不是所有雷公形象的同义词，也不能直接等同雷祖或九天应元雷声普化天尊。',sources:['fengshen'],related:[['jiangziya','《封神演义》中的周方人物'],['nezha','《封神演义》中的周方人物']]},
 {id:'jiangziya',name:'姜子牙',alias:'姜尚 · 太公望',title:'奉敕封神者（小说角色）',system:'小说演义',tags:['小说演义','历史人物神化'],period:'历史记忆与明代小说',domains:['封神秩序','智慧教化'],symbols:['打神鞭','封神榜','四不像'],lead:'历史中的太公，故事里的封神者。',origin:'姜尚是周初历史传统中的重要人物。《封神演义》在这一基础上，塑造其昆仑学道、下山辅周和主持封神的神魔故事。',role:'小说中以军事统筹和奉命封神贯穿全书。历史姜尚与文学姜子牙须分别理解。',story:['封神台上','《封神演义》借姜子牙为战死人物安排神职，将战争结局转化为一个具有秩序的神灵世界。'],note:'封神榜不是所有中国神仙的来源；很多神祇的信仰远早于这部小说。',sources:['fengshen'],related:[['yuanshi','《封神演义》中的师徒'],['nezha','《封神演义》中助周的同伴'],['erlang','《封神演义》中助周的同伴'],['zhaogongming','《封神演义》中交战与封神']]},
 {id:'mazu',name:'妈祖',alias:'天妃 · 天后 · 天上圣母',title:'海上保护神',system:'民间信俗',tags:['民间信俗','道教神系'],period:'宋代以来',domains:['航海护佑','护佑平安','山川自然'],symbols:['凤冠','红袍','海浪'],lead:'海天之间，护佑远行。',origin:'妈祖信仰起源于福建湄洲一带，传统以林默的行善济世故事说明其来历。随着航海、贸易与移民，信俗传播到各地。',role:'以航海保护神著称，承载海上平安、救助与乡土认同。妈祖信俗已列入人类非物质文化遗产代表作名录。',story:['随航路传播','从沿海宫庙到海外华人社区，祭典、故事与民俗将海上互助的记忆保留下来。'],note:'妈祖的封号和地方仪式历史悠久且各有差异；神迹应作为信俗叙事理解。',sources:['mazu'],related:[['longwang','海洋主题相关，身份不同'],['guanyu','均体现人物崇奉与文化传播']]},
 {id:'guanyu',name:'关羽',alias:'关公 · 关帝 · 关圣帝君',title:'关圣帝君',system:'民间信俗',tags:['民间信俗','道教神系','历史人物神化'],period:'三国人物，后世崇奉',domains:['忠义守护','财禄姻缘','护佑平安'],symbols:['长髯','绿袍','偃月刀'],lead:'由忠义名将，成为百姓守护。',origin:'关羽是三国时期的历史人物。随着民间崇奉、历代加封和《三国演义》的传播，其忠义形象逐渐进入宗教与信俗。',role:'在不同传统中被尊为关帝、护法神或武财神，体现忠义、公正和守护的文化价值。',story:['从人物到神明','故宫有关关羽造像的介绍，呈现了历史英雄通过长期崇奉而神圣化的过程。'],note:'神职和尊号在不同宗教、地区中有别，不能用单一官职概括关羽的全部文化身份。',sources:['guan'],related:[['zhaogongming','均有武财神身份，来源不同'],['mazu','均体现人物崇奉与文化传播']]},
 {id:'zhaogongming',name:'赵公明',alias:'赵玄坛 · 黑虎玄坛赵元帅',title:'武财神',system:'民间信俗',tags:['民间信俗','道教神系','小说演义'],period:'古代神灵传统长期演变',domains:['财禄姻缘','护佑平安'],symbols:['黑虎','铁鞭','元宝'],lead:'黑虎玄坛，公平利市。',origin:'赵公明的形象经历长期变化，从早期神灵叙事到护法元帅，再到广泛流传的财神身份。《封神演义》进一步推动其财神形象。',role:'民间多以武财神相奉，祈愿交易公平、生计顺遂；道教传统还包含护法与驱邪等身份。',story:['从神将到财神','《封神演义》让赵公明受封玄坛，并统属与招宝、纳珍、招财、利市相关的神灵。'],note:'财神不只一位；赵公明、关羽、比干、范蠡等各有不同来源与崇奉传统。',sources:['zhao'],related:[['guanyu','均有武财神身份'],['jiangziya','《封神演义》中交战与封神']]},
 {id:'tudi',name:'土地公',alias:'土地神 · 土地爷',title:'地方土地保护神',system:'民间信俗',tags:['民间信俗','道教神系','小说演义'],period:'古代社神信仰演变',domains:['乡土守护','护佑平安','山川自然'],symbols:['白须','拐杖','土地庙'],lead:'一方水土，一方守护。',origin:'土地神源于古代对土地和社的祭祀。后来各地也常把有功于乡里的逝者奉为土地，形成众多地方传统。',role:'守护一定地域的土地与居民，常见于村落、街巷、田地；其亲切的老者形象广为人知。',story:['就在生活近旁','田边、巷口与村落中的小庙，把宏大的神灵世界拉回日常。小说中土地也常为过路者指点当地情形。'],note:'土地是神职类型，不是全国各地同一个姓名、同一份履历的神。',sources:['tudi','xiyou'],related:[['chenghuang','不同地域层面的地方保护神'],['zaojun','均与日常生活信俗相连'],['wukong','《西游记》中的问路与求助']]},
 {id:'chenghuang',name:'城隍',alias:'城隍爷 · 城隍神',title:'城邑保护神',system:'民间信俗',tags:['民间信俗','道教神系'],period:'中古以来逐渐发展',domains:['城邑守护','阴司审判','护佑平安'],symbols:['官帽','笏板','城隍庙'],lead:'护一城百姓，察一方善恶。',origin:'城隍信仰与城池、城防及地方保护观念相关，后逐渐人格化，常与当地的历史人物和官员传说结合。',role:'既是地方守护神，也在许多信俗中承担鉴察善恶、阴司审判等职责。',story:['每座城，各有故事','各地城隍可能有不同姓名与生平。读懂一座城隍庙，也是在读当地关于公正与乡土的记忆。'],note:'城隍是地方神职；具体身份须查当地庙志和地方文献，不能全国一概而论。',sources:['folk'],related:[['tudi','同属地方保护神类型'],['zaojun','民间鉴察善恶主题相关']]},
 {id:'zaojun',name:'灶王爷',alias:'灶君 · 灶神',title:'司命灶君（常见尊称）',system:'民间信俗',tags:['民间信俗','道教神系'],period:'古代祭灶习俗演变',domains:['家庭守护','家宅饮食','护佑平安'],symbols:['灶台','糖瓜','灶君像'],lead:'人间烟火里的家庭守护。',origin:'灶神信仰与古代祭灶及家庭生活相连，关于其姓名、性别和身世有多种说法，并无唯一的人物传记。',role:'关联家宅与饮食；民间还流传灶君向上天报告一家善恶的故事。',story:['小年的祭灶','送灶、迎灶和灶糖等习俗，把饮食、岁时与家庭祝愿联系起来，各地日期和做法并不完全相同。'],note:'祭灶日期有地域差异；这里介绍文化传统，不提供神迹或效验承诺。',sources:['folk'],related:[['yuhuang','部分民间故事中的上天奏报'],['tudi','家宅与乡土信俗相关'],['chenghuang','鉴察善恶主题相关']]},
 {id:'longwang',name:'龙王',alias:'四海龙王 · 水府龙王',title:'水域之神',system:'民间信俗',tags:['民间信俗','道教神系','小说演义'],period:'龙崇拜与多种传统融合',domains:['水域风雨','山川自然'],symbols:['龙首','龙宫','海浪'],lead:'江河湖海，各有龙神。',origin:'龙王观念汇合了中国本土的龙崇拜、佛教龙众及后来的道教和民间传统，形成掌管不同水域的神灵形象。',role:'常与降雨、水域和水旱祈愿相关。《西游记》中四海龙王有具体姓名与宫府，是文学叙述的一种版本。',story:['东海借宝','《西游记》写孙悟空到东海龙宫取得金箍棒，东海龙王敖广因此成为大众熟悉的角色。'],note:'龙王是神灵类型；不宜把所有江河湖海的龙神都合并成敖广一人。',sources:['xiyou'],related:[['wukong','《西游记》中的东海借宝'],['nezha','《封神演义》中的东海冲突'],['mazu','同与海洋有关，来源不同']]},
 {id:'change',name:'嫦娥',alias:'姮娥 · 常娥',title:'月中仙子',system:'上古神话',tags:['上古神话','民间信俗','小说演义'],period:'汉代文献见载',domains:['月亮想象','山川自然'],symbols:['月宫','玉兔','桂树'],lead:'一轮明月，千年遐想。',origin:'嫦娥奔月见于汉代文献及注释传统，与羿和不死药故事相关。后世月宫、玉兔和桂树等意象不断汇入。',role:'是中国月亮神话的代表人物，承载对长生、离别与团圆的复杂想象；并非所有文献都赋予其固定神职。',story:['奔向月亮','传说嫦娥服下不死药，奔向月中。故事在不同时期有不同解释，中秋文化又赋予她更多团圆意味。'],note:'《西游记》中的“嫦娥”有时用于月宫仙子群体，不能把每一处都当作同一人物。',sources:['change','xiyou'],related:[['xiwangmu','羿求不死药的传说相关']]},
 {id:'yuelao',name:'月下老人',alias:'月老',title:'姻缘神',system:'民间信俗',tags:['民间信俗'],period:'唐代传奇以来',domains:['财禄姻缘'],symbols:['红绳','婚书','白须'],lead:'一缕红绳，牵起人间相逢。',origin:'月下老人的著名来源是唐代传奇《定婚店》，故事中的老人掌管婚姻簿册，以红绳联系有缘之人。',role:'后世民俗中成为姻缘的象征神灵，承载人们对美好婚姻与相逢的祝愿。',story:['月下翻书的老人','韦固夜遇月下老人，由此引出婚姻、红绳与命定的故事。后世常以“月老”代指牵线的人。'],note:'“红绳系足”是传奇与民俗意象；图鉴按文化叙事介绍，不把命定婚姻当作事实。',sources:['yuelao'],related:[['nuwa','婚姻文化主题相关，来源不同']]},
 {id:'lvdongbin',name:'吕洞宾',alias:'吕祖 · 纯阳子',title:'纯阳祖师',system:'道教神系',tags:['道教神系','民间信俗'],period:'唐宋以来的仙传',domains:['修道炼养','济世度人','智慧教化'],symbols:['宝剑','道袍','八仙'],lead:'仗剑度世，八仙中的纯阳子。',origin:'吕洞宾的事迹由仙传、道教传统、戏曲和民间故事长期累积而成，后成为八仙中知名度很高的人物。',role:'在道教与民俗中兼有祖师、仙真和度世者形象，传说常以点化与考验表达修行。',story:['八仙过海','八仙各用自己的法器渡海，后成为“各显神通”的常用典故。吕洞宾通常以佩剑道人的形象出现。'],note:'吕洞宾仙传具有多种版本，不能把所有故事拼成一份已证实的历史生平。',sources:['ludongbin'],related:[['laojun','均与修道文化相关，身份不同']]}
];
const EXTRA_RECORDS = [
 {
  "id": "ziwei",
  "name": "紫微大帝",
  "alias": "中天紫微北极大帝",
  "system": "道教神系",
  "tag": "道教神系",
  "region": "天界与道教传统",
  "role": "道教尊神；谱系位置依具体经籍、科仪与道派核定。",
  "source": "wudangHierarchy",
  "rankLabel": "四御 · 辅佐三清",
  "rankLevel": 2,
  "peerGroup": "四御"
 },
 {
  "id": "gouchen",
  "name": "勾陈大帝",
  "alias": "勾陈上宫天皇大帝",
  "system": "道教神系",
  "tag": "道教神系",
  "region": "天界与道教传统",
  "role": "道教尊神；谱系位置依具体经籍、科仪与道派核定。",
  "source": "wudangHierarchy",
  "rankLabel": "四御 · 辅佐三清",
  "rankLevel": 2,
  "peerGroup": "四御"
 },
 {
  "id": "houtu",
  "name": "后土皇地祇",
  "alias": "后土娘娘",
  "system": "道教神系",
  "tag": "道教神系",
  "region": "天界与道教传统",
  "role": "道教尊神；谱系位置依具体经籍、科仪与道派核定。",
  "source": "wudangHierarchy",
  "rankLabel": "四御 · 辅佐三清",
  "rankLevel": 2,
  "peerGroup": "四御"
 },
 {
  "id": "qinghua",
  "name": "青华大帝",
  "alias": "东极青华大帝 · 太乙救苦天尊（部分神谱同一尊神）",
  "system": "道教神系",
  "tag": "道教神系",
  "region": "天界与道教传统",
  "role": "道教尊神；谱系位置依具体经籍、科仪与道派核定。",
  "source": "hierarchy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "changsheng",
  "name": "长生大帝",
  "alias": "南极长生大帝",
  "system": "道教神系",
  "tag": "道教神系",
  "region": "天界与道教传统",
  "role": "道教尊神；谱系位置依具体经籍、科仪与道派核定。",
  "source": "hierarchy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "dongwanggong",
  "name": "东王公",
  "alias": "木公",
  "system": "道教神系",
  "tag": "道教神系",
  "region": "天界与道教传统",
  "role": "道教尊神；谱系位置依具体经籍、科仪与道派核定。",
  "source": "hierarchy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "tianguan",
  "name": "天官",
  "alias": "上元赐福天官",
  "system": "道教神系",
  "tag": "道教神系",
  "region": "天界与道教传统",
  "role": "道教尊神；谱系位置依具体经籍、科仪与道派核定。",
  "source": "hierarchy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "diguan",
  "name": "地官",
  "alias": "中元赦罪地官",
  "system": "道教神系",
  "tag": "道教神系",
  "region": "天界与道教传统",
  "role": "道教尊神；谱系位置依具体经籍、科仪与道派核定。",
  "source": "hierarchy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "shuiguan",
  "name": "水官",
  "alias": "下元解厄水官",
  "system": "道教神系",
  "tag": "道教神系",
  "region": "天界与道教传统",
  "role": "道教尊神；谱系位置依具体经籍、科仪与道派核定。",
  "source": "hierarchy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "wanglingguan",
  "name": "王灵官",
  "alias": "灵官王元帅",
  "system": "道教神系",
  "tag": "道教神系",
  "region": "天界与道教传统",
  "role": "道教尊神；谱系位置依具体经籍、科仪与道派核定。",
  "source": "hierarchy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "leizun",
  "name": "九天应元雷声普化天尊",
  "alias": "雷声普化天尊",
  "system": "道教神系",
  "tag": "道教神系",
  "region": "天界与道教传统",
  "role": "道教尊神；谱系位置依具体经籍、科仪与道派核定。",
  "source": "hierarchy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "beidou",
  "name": "北斗星君",
  "alias": "北斗七星君",
  "system": "道教神系",
  "tag": "道教神系",
  "region": "天界与道教传统",
  "role": "道教尊神；谱系位置依具体经籍、科仪与道派核定。",
  "source": "hierarchy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "nandou",
  "name": "南斗星君",
  "alias": "南斗六星君",
  "system": "道教神系",
  "tag": "道教神系",
  "region": "天界与道教传统",
  "role": "道教尊神；谱系位置依具体经籍、科仪与道派核定。",
  "source": "hierarchy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "sun_god",
  "name": "日宫帝君",
  "alias": "太阳星君",
  "system": "道教神系",
  "tag": "道教神系",
  "region": "天界与道教传统",
  "role": "道教尊神；谱系位置依具体经籍、科仪与道派核定。",
  "source": "hierarchy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "moon_god",
  "name": "月宫皇君",
  "alias": "太阴星君",
  "system": "道教神系",
  "tag": "道教神系",
  "region": "天界与道教传统",
  "role": "道教尊神；谱系位置依具体经籍、科仪与道派核定。",
  "source": "hierarchy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "wenchang",
  "name": "文昌帝君",
  "alias": "梓潼帝君",
  "system": "道教神系",
  "tag": "道教神系",
  "region": "天界与道教传统",
  "role": "道教尊神；谱系位置依具体经籍、科仪与道派核定。",
  "source": "hierarchy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "kuixing",
  "name": "魁星",
  "alias": "魁星爷",
  "system": "道教神系",
  "tag": "道教神系",
  "region": "天界与道教传统",
  "role": "道教尊神；谱系位置依具体经籍、科仪与道派核定。",
  "source": "hierarchy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "fuxing",
  "name": "福星",
  "alias": "福神",
  "system": "道教神系",
  "tag": "道教神系",
  "region": "天界与道教传统",
  "role": "道教尊神；谱系位置依具体经籍、科仪与道派核定。",
  "source": "hierarchy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "luxing",
  "name": "禄星",
  "alias": "禄神",
  "system": "道教神系",
  "tag": "道教神系",
  "region": "天界与道教传统",
  "role": "道教尊神；谱系位置依具体经籍、科仪与道派核定。",
  "source": "hierarchy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "shouxing",
  "name": "寿星",
  "alias": "南极仙翁",
  "system": "道教神系",
  "tag": "道教神系",
  "region": "天界与道教传统",
  "role": "道教尊神；谱系位置依具体经籍、科仪与道派核定。",
  "source": "hierarchy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "taisui",
  "name": "六十甲子太岁星君",
  "alias": "太岁星君",
  "system": "道教神系",
  "tag": "道教神系",
  "region": "天界与道教传统",
  "role": "道教尊神；谱系位置依具体经籍、科仪与道派核定。",
  "source": "hierarchy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "twenty_eight",
  "name": "二十八宿星君",
  "alias": "二十八宿",
  "system": "道教神系",
  "tag": "道教神系",
  "region": "天界与道教传统",
  "role": "道教尊神；谱系位置依具体经籍、科仪与道派核定。",
  "source": "hierarchy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "lixian",
  "name": "铁拐李",
  "alias": "李铁拐",
  "system": "道教神系",
  "tag": "道教神系",
  "region": "天界与道教传统",
  "role": "道教尊神；谱系位置依具体经籍、科仪与道派核定。",
  "source": "hierarchy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "zhongli",
  "name": "钟离权",
  "alias": "汉钟离",
  "system": "道教神系",
  "tag": "道教神系",
  "region": "天界与道教传统",
  "role": "道教尊神；谱系位置依具体经籍、科仪与道派核定。",
  "source": "hierarchy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "zhangguo",
  "name": "张果老",
  "alias": "张果",
  "system": "道教神系",
  "tag": "道教神系",
  "region": "天界与道教传统",
  "role": "道教尊神；谱系位置依具体经籍、科仪与道派核定。",
  "source": "hierarchy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "hexiang",
  "name": "何仙姑",
  "alias": "何琼",
  "system": "道教神系",
  "tag": "道教神系",
  "region": "天界与道教传统",
  "role": "道教尊神；谱系位置依具体经籍、科仪与道派核定。",
  "source": "hierarchy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "lancaihe",
  "name": "蓝采和",
  "alias": "蓝采和",
  "system": "道教神系",
  "tag": "道教神系",
  "region": "天界与道教传统",
  "role": "道教尊神；谱系位置依具体经籍、科仪与道派核定。",
  "source": "hierarchy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "hanxiang",
  "name": "韩湘子",
  "alias": "韩湘",
  "system": "道教神系",
  "tag": "道教神系",
  "region": "天界与道教传统",
  "role": "道教尊神；谱系位置依具体经籍、科仪与道派核定。",
  "source": "hierarchy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "caoguo",
  "name": "曹国舅",
  "alias": "曹景休",
  "system": "道教神系",
  "tag": "道教神系",
  "region": "天界与道教传统",
  "role": "道教尊神；谱系位置依具体经籍、科仪与道派核定。",
  "source": "hierarchy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "zhang_daoling",
  "name": "张道陵",
  "alias": "张天师",
  "system": "道教神系",
  "tag": "道教神系",
  "region": "天界与道教传统",
  "role": "道教尊神；谱系位置依具体经籍、科仪与道派核定。",
  "source": "hierarchy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "ge_xuan",
  "name": "葛玄",
  "alias": "葛仙公",
  "system": "道教神系",
  "tag": "道教神系",
  "region": "天界与道教传统",
  "role": "道教尊神；谱系位置依具体经籍、科仪与道派核定。",
  "source": "hierarchy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "xu_xun",
  "name": "许逊",
  "alias": "许真君",
  "system": "道教神系",
  "tag": "道教神系",
  "region": "天界与道教传统",
  "role": "道教尊神；谱系位置依具体经籍、科仪与道派核定。",
  "source": "hierarchy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "sa_shoujian",
  "name": "萨守坚",
  "alias": "萨真人",
  "system": "道教神系",
  "tag": "道教神系",
  "region": "天界与道教传统",
  "role": "道教尊神；谱系位置依具体经籍、科仪与道派核定。",
  "source": "hierarchy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "sanmao",
  "name": "三茅真君",
  "alias": "茅盈、茅固、茅衷",
  "system": "道教神系",
  "tag": "道教神系",
  "region": "天界与道教传统",
  "role": "道教尊神；谱系位置依具体经籍、科仪与道派核定。",
  "source": "hierarchy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "zhang_sanfeng",
  "name": "张三丰",
  "alias": "张真人",
  "system": "道教神系",
  "tag": "道教神系",
  "region": "天界与道教传统",
  "role": "道教尊神；谱系位置依具体经籍、科仪与道派核定。",
  "source": "hierarchy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "magu",
  "name": "麻姑",
  "alias": "麻姑仙子",
  "system": "道教神系",
  "tag": "道教神系",
  "region": "天界与道教传统",
  "role": "道教尊神；谱系位置依具体经籍、科仪与道派核定。",
  "source": "hierarchy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "huangshigong",
  "name": "黄石公",
  "alias": "圯上老人",
  "system": "道教神系",
  "tag": "道教神系",
  "region": "天界与道教传统",
  "role": "道教尊神；谱系位置依具体经籍、科仪与道派核定。",
  "source": "hierarchy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "pengzu",
  "name": "彭祖",
  "alias": "彭铿",
  "system": "道教神系",
  "tag": "道教神系",
  "region": "天界与道教传统",
  "role": "道教尊神；谱系位置依具体经籍、科仪与道派核定。",
  "source": "hierarchy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "jiutianxuannv",
  "name": "九天玄女",
  "alias": "玄女娘娘",
  "system": "道教神系",
  "tag": "道教神系",
  "region": "天界与道教传统",
  "role": "道教尊神；谱系位置依具体经籍、科仪与道派核定。",
  "source": "hierarchy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "amitabha",
  "name": "阿弥陀佛",
  "alias": "无量光佛 · 无量寿佛",
  "system": "佛教人物",
  "tag": "佛教人物",
  "region": "汉传佛教与佛教经典",
  "role": "佛教信仰条目；按佛、菩萨、护法、经典人物等类别展示，不与道教官阶横比。",
  "source": "buddhism",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "yaoshi",
  "name": "药师佛",
  "alias": "药师琉璃光如来",
  "system": "佛教人物",
  "tag": "佛教人物",
  "region": "汉传佛教与佛教经典",
  "role": "佛教信仰条目；按佛、菩萨、护法、经典人物等类别展示，不与道教官阶横比。",
  "source": "buddhism",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "dipankara",
  "name": "燃灯佛",
  "alias": "定光佛",
  "system": "佛教人物",
  "tag": "佛教人物",
  "region": "汉传佛教与佛教经典",
  "role": "佛教信仰条目；按佛、菩萨、护法、经典人物等类别展示，不与道教官阶横比。",
  "source": "buddhism",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "dashizhi",
  "name": "大势至菩萨",
  "alias": "势至菩萨",
  "system": "佛教人物",
  "tag": "佛教人物",
  "region": "汉传佛教与佛教经典",
  "role": "佛教信仰条目；按佛、菩萨、护法、经典人物等类别展示，不与道教官阶横比。",
  "source": "buddhism",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "zhunti",
  "name": "准提菩萨",
  "alias": "准提佛母",
  "system": "佛教人物",
  "tag": "佛教人物",
  "region": "汉传佛教与佛教经典",
  "role": "佛教信仰条目；按佛、菩萨、护法、经典人物等类别展示，不与道教官阶横比。",
  "source": "buddhism",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "weituo",
  "name": "韦驮",
  "alias": "韦驮天",
  "system": "佛教人物",
  "tag": "佛教人物",
  "region": "汉传佛教与佛教经典",
  "role": "佛教信仰条目；按佛、菩萨、护法、经典人物等类别展示，不与道教官阶横比。",
  "source": "buddhism",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "sudhana",
  "name": "善财童子",
  "alias": "善财",
  "system": "佛教人物",
  "tag": "佛教人物",
  "region": "汉传佛教与佛教经典",
  "role": "佛教信仰条目；按佛、菩萨、护法、经典人物等类别展示，不与道教官阶横比。",
  "source": "buddhism",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "longnü",
  "name": "龙女",
  "alias": "龙女善慧",
  "system": "佛教人物",
  "tag": "佛教人物",
  "region": "汉传佛教与佛教经典",
  "role": "佛教信仰条目；按佛、菩萨、护法、经典人物等类别展示，不与道教官阶横比。",
  "source": "buddhism",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "arhats",
  "name": "十八罗汉",
  "alias": "罗汉群像",
  "system": "佛教人物",
  "tag": "佛教人物",
  "region": "汉传佛教与佛教经典",
  "role": "佛教信仰条目；按佛、菩萨、护法、经典人物等类别展示，不与道教官阶横比。",
  "source": "buddhism",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "qin_qiong",
  "name": "秦琼",
  "alias": "秦叔宝",
  "system": "民间信俗",
  "tag": "生活行业神",
  "region": "多地民间生活信仰",
  "role": "民间职能神条目；地域、称谓和祭祀方式可能不同。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "yuchi",
  "name": "尉迟恭",
  "alias": "尉迟敬德",
  "system": "民间信俗",
  "tag": "生活行业神",
  "region": "多地民间生活信仰",
  "role": "民间职能神条目；地域、称谓和祭祀方式可能不同。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "well_god",
  "name": "井神",
  "alias": "井泉神",
  "system": "民间信俗",
  "tag": "生活行业神",
  "region": "多地民间生活信仰",
  "role": "民间职能神条目；地域、称谓和祭祀方式可能不同。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "bed_god",
  "name": "床神",
  "alias": "床母",
  "system": "民间信俗",
  "tag": "生活行业神",
  "region": "多地民间生活信仰",
  "role": "民间职能神条目；地域、称谓和祭祀方式可能不同。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "toilet_god",
  "name": "厕神",
  "alias": "紫姑",
  "system": "民间信俗",
  "tag": "生活行业神",
  "region": "多地民间生活信仰",
  "role": "民间职能神条目；地域、称谓和祭祀方式可能不同。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "big_an",
  "name": "比干",
  "alias": "文财神",
  "system": "民间信俗",
  "tag": "生活行业神",
  "region": "多地民间生活信仰",
  "role": "民间职能神条目；地域、称谓和祭祀方式可能不同。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "fanli",
  "name": "范蠡",
  "alias": "陶朱公",
  "system": "民间信俗",
  "tag": "生活行业神",
  "region": "多地民间生活信仰",
  "role": "民间职能神条目；地域、称谓和祭祀方式可能不同。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "liuhai",
  "name": "刘海",
  "alias": "刘海蟾",
  "system": "民间信俗",
  "tag": "生活行业神",
  "region": "多地民间生活信仰",
  "role": "民间职能神条目；地域、称谓和祭祀方式可能不同。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "hehe",
  "name": "和合二仙",
  "alias": "寒山、拾得",
  "system": "民间信俗",
  "tag": "生活行业神",
  "region": "多地民间生活信仰",
  "role": "民间职能神条目；地域、称谓和祭祀方式可能不同。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "songzi",
  "name": "送子娘娘",
  "alias": "送子神",
  "system": "民间信俗",
  "tag": "生活行业神",
  "region": "多地民间生活信仰",
  "role": "民间职能神条目；地域、称谓和祭祀方式可能不同。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "qiniangma",
  "name": "七娘妈",
  "alias": "七星娘娘",
  "system": "民间信俗",
  "tag": "生活行业神",
  "region": "多地民间生活信仰",
  "role": "民间职能神条目；地域、称谓和祭祀方式可能不同。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "zhusheng",
  "name": "注生娘娘",
  "alias": "注生妈",
  "system": "民间信俗",
  "tag": "生活行业神",
  "region": "多地民间生活信仰",
  "role": "民间职能神条目；地域、称谓和祭祀方式可能不同。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "niulang",
  "name": "牛郎",
  "alias": "牛郎星",
  "system": "民间信俗",
  "tag": "生活行业神",
  "region": "多地民间生活信仰",
  "role": "民间职能神条目；地域、称谓和祭祀方式可能不同。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "zhinv",
  "name": "织女",
  "alias": "织女星",
  "system": "民间信俗",
  "tag": "生活行业神",
  "region": "多地民间生活信仰",
  "role": "民间职能神条目；地域、称谓和祭祀方式可能不同。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "luban",
  "name": "鲁班",
  "alias": "公输班",
  "system": "民间信俗",
  "tag": "生活行业神",
  "region": "多地民间生活信仰",
  "role": "民间职能神条目；地域、称谓和祭祀方式可能不同。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "huangdaopo",
  "name": "黄道婆",
  "alias": "黄婆",
  "system": "民间信俗",
  "tag": "生活行业神",
  "region": "多地民间生活信仰",
  "role": "民间职能神条目；地域、称谓和祭祀方式可能不同。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "shennong",
  "name": "神农",
  "alias": "炎帝神农",
  "system": "民间信俗",
  "tag": "生活行业神",
  "region": "多地民间生活信仰",
  "role": "民间职能神条目；地域、称谓和祭祀方式可能不同。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "silkworm",
  "name": "蚕神",
  "alias": "蚕花娘娘",
  "system": "民间信俗",
  "tag": "生活行业神",
  "region": "多地民间生活信仰",
  "role": "民间职能神条目；地域、称谓和祭祀方式可能不同。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "mawang",
  "name": "马王爷",
  "alias": "马神",
  "system": "民间信俗",
  "tag": "生活行业神",
  "region": "多地民间生活信仰",
  "role": "民间职能神条目；地域、称谓和祭祀方式可能不同。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "sun_simiao",
  "name": "孙思邈",
  "alias": "药王",
  "system": "民间信俗",
  "tag": "生活行业神",
  "region": "多地民间生活信仰",
  "role": "民间职能神条目；地域、称谓和祭祀方式可能不同。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "huatuo",
  "name": "华佗",
  "alias": "神医华佗",
  "system": "民间信俗",
  "tag": "生活行业神",
  "region": "多地民间生活信仰",
  "role": "民间职能神条目；地域、称谓和祭祀方式可能不同。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "dukang",
  "name": "杜康",
  "alias": "酒神",
  "system": "民间信俗",
  "tag": "生活行业神",
  "region": "多地民间生活信仰",
  "role": "民间职能神条目；地域、称谓和祭祀方式可能不同。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "lu_yu",
  "name": "陆羽",
  "alias": "茶神",
  "system": "民间信俗",
  "tag": "生活行业神",
  "region": "多地民间生活信仰",
  "role": "民间职能神条目；地域、称谓和祭祀方式可能不同。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "zhongkui",
  "name": "钟馗",
  "alias": "钟天师",
  "system": "民间信俗",
  "tag": "生活行业神",
  "region": "多地民间生活信仰",
  "role": "民间职能神条目；地域、称谓和祭祀方式可能不同。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "dongyue",
  "name": "东岳大帝",
  "alias": "东岳天齐仁圣大帝",
  "system": "民间信俗",
  "tag": "生活行业神",
  "region": "多地民间生活信仰",
  "role": "民间职能神条目；地域、称谓和祭祀方式可能不同。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "wuyue",
  "name": "五岳大帝",
  "alias": "五岳山神",
  "system": "民间信俗",
  "tag": "自然神",
  "region": "山川水域与自然现象",
  "role": "自然神条目；需按具体山川、河湖及地方传统区分。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "mountain",
  "name": "山神",
  "alias": "山岳神",
  "system": "民间信俗",
  "tag": "自然神",
  "region": "山川水域与自然现象",
  "role": "自然神条目；需按具体山川、河湖及地方传统区分。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "hebo",
  "name": "河伯",
  "alias": "河神",
  "system": "民间信俗",
  "tag": "自然神",
  "region": "山川水域与自然现象",
  "role": "自然神条目；需按具体山川、河湖及地方传统区分。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "watergod",
  "name": "水神",
  "alias": "水府神",
  "system": "民间信俗",
  "tag": "自然神",
  "region": "山川水域与自然现象",
  "role": "自然神条目；需按具体山川、河湖及地方传统区分。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "fengbo",
  "name": "风伯",
  "alias": "风师",
  "system": "民间信俗",
  "tag": "自然神",
  "region": "山川水域与自然现象",
  "role": "自然神条目；需按具体山川、河湖及地方传统区分。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "yushi",
  "name": "雨师",
  "alias": "雨神",
  "system": "民间信俗",
  "tag": "自然神",
  "region": "山川水域与自然现象",
  "role": "自然神条目；需按具体山川、河湖及地方传统区分。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "huode",
  "name": "火德星君",
  "alias": "火神",
  "system": "民间信俗",
  "tag": "自然神",
  "region": "山川水域与自然现象",
  "role": "自然神条目；需按具体山川、河湖及地方传统区分。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "zhurong",
  "name": "祝融",
  "alias": "祝融氏",
  "system": "民间信俗",
  "tag": "自然神",
  "region": "山川水域与自然现象",
  "role": "自然神条目；需按具体山川、河湖及地方传统区分。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "donghailong",
  "name": "东海龙王",
  "alias": "敖广",
  "system": "民间信俗",
  "tag": "自然神",
  "region": "山川水域与自然现象",
  "role": "自然神条目；需按具体山川、河湖及地方传统区分。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "nanhailong",
  "name": "南海龙王",
  "alias": "敖钦",
  "system": "民间信俗",
  "tag": "自然神",
  "region": "山川水域与自然现象",
  "role": "自然神条目；需按具体山川、河湖及地方传统区分。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "xihailong",
  "name": "西海龙王",
  "alias": "敖闰",
  "system": "民间信俗",
  "tag": "自然神",
  "region": "山川水域与自然现象",
  "role": "自然神条目；需按具体山川、河湖及地方传统区分。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "beihailong",
  "name": "北海龙王",
  "alias": "敖顺",
  "system": "民间信俗",
  "tag": "自然神",
  "region": "山川水域与自然现象",
  "role": "自然神条目；需按具体山川、河湖及地方传统区分。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "yanluo",
  "name": "阎罗王",
  "alias": "阎罗天子",
  "system": "民间信俗",
  "tag": "冥司神灵",
  "region": "多地民间冥司传统",
  "role": "冥司神灵条目；不同经典、仪式与地方叙事并不完全相同。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "shidian",
  "name": "十殿阎王",
  "alias": "十王",
  "system": "民间信俗",
  "tag": "冥司神灵",
  "region": "多地民间冥司传统",
  "role": "冥司神灵条目；不同经典、仪式与地方叙事并不完全相同。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "pan_guan",
  "name": "判官",
  "alias": "阴司判官",
  "system": "民间信俗",
  "tag": "冥司神灵",
  "region": "多地民间冥司传统",
  "role": "冥司神灵条目；不同经典、仪式与地方叙事并不完全相同。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "heiwuchang",
  "name": "黑无常",
  "alias": "范无救",
  "system": "民间信俗",
  "tag": "冥司神灵",
  "region": "多地民间冥司传统",
  "role": "冥司神灵条目；不同经典、仪式与地方叙事并不完全相同。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "baiwuchang",
  "name": "白无常",
  "alias": "谢必安",
  "system": "民间信俗",
  "tag": "冥司神灵",
  "region": "多地民间冥司传统",
  "role": "冥司神灵条目；不同经典、仪式与地方叙事并不完全相同。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "niutou",
  "name": "牛头",
  "alias": "牛头神将",
  "system": "民间信俗",
  "tag": "冥司神灵",
  "region": "多地民间冥司传统",
  "role": "冥司神灵条目；不同经典、仪式与地方叙事并不完全相同。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "mamian",
  "name": "马面",
  "alias": "马面神将",
  "system": "民间信俗",
  "tag": "冥司神灵",
  "region": "多地民间冥司传统",
  "role": "冥司神灵条目；不同经典、仪式与地方叙事并不完全相同。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "mengpo",
  "name": "孟婆",
  "alias": "孟婆神",
  "system": "民间信俗",
  "tag": "冥司神灵",
  "region": "多地民间冥司传统",
  "role": "冥司神灵条目；不同经典、仪式与地方叙事并不完全相同。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "yuefei",
  "name": "岳飞",
  "alias": "岳王爷",
  "system": "民间信俗",
  "tag": "历史人物神化",
  "region": "全国及地方信仰",
  "role": "历史人物神格化条目；生平史实与后世信仰传说分开介绍。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "baozheng",
  "name": "包拯",
  "alias": "包公",
  "system": "民间信俗",
  "tag": "历史人物神化",
  "region": "全国及地方信仰",
  "role": "历史人物神格化条目；生平史实与后世信仰传说分开介绍。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "wentianxiang",
  "name": "文天祥",
  "alias": "文信国公",
  "system": "民间信俗",
  "tag": "历史人物神化",
  "region": "全国及地方信仰",
  "role": "历史人物神格化条目；生平史实与后世信仰传说分开介绍。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "zhangxun",
  "name": "张巡",
  "alias": "张睢阳",
  "system": "民间信俗",
  "tag": "历史人物神化",
  "region": "全国及地方信仰",
  "role": "历史人物神格化条目；生平史实与后世信仰传说分开介绍。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "xuyuan",
  "name": "许远",
  "alias": "许忠烈",
  "system": "民间信俗",
  "tag": "历史人物神化",
  "region": "全国及地方信仰",
  "role": "历史人物神格化条目；生平史实与后世信仰传说分开介绍。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "zhangfei",
  "name": "张飞",
  "alias": "张桓侯",
  "system": "民间信俗",
  "tag": "历史人物神化",
  "region": "全国及地方信仰",
  "role": "历史人物神格化条目；生平史实与后世信仰传说分开介绍。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "wuzixu",
  "name": "伍子胥",
  "alias": "伍员",
  "system": "民间信俗",
  "tag": "历史人物神化",
  "region": "全国及地方信仰",
  "role": "历史人物神格化条目；生平史实与后世信仰传说分开介绍。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "chenjinggu",
  "name": "陈靖姑",
  "alias": "临水夫人 · 顺天圣母",
  "system": "地方信仰",
  "tag": "地方信仰",
  "region": "福建、闽台、岭南、浙江、四川等",
  "role": "地方神祇条目；所列地域是主要线索，不代表信仰仅限当地。",
  "source": "regional",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "baosheng",
  "name": "保生大帝",
  "alias": "吴夲 · 大道公",
  "system": "地方信仰",
  "tag": "地方信仰",
  "region": "福建、闽台、岭南、浙江、四川等",
  "role": "地方神祇条目；所列地域是主要线索，不代表信仰仅限当地。",
  "source": "regional",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "qingshui",
  "name": "清水祖师",
  "alias": "麻章上人",
  "system": "地方信仰",
  "tag": "地方信仰",
  "region": "福建、闽台、岭南、浙江、四川等",
  "role": "地方神祇条目；所列地域是主要线索，不代表信仰仅限当地。",
  "source": "regional",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "kaizhang",
  "name": "开漳圣王",
  "alias": "陈元光",
  "system": "地方信仰",
  "tag": "地方信仰",
  "region": "福建、闽台、岭南、浙江、四川等",
  "role": "地方神祇条目；所列地域是主要线索，不代表信仰仅限当地。",
  "source": "regional",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "guangze",
  "name": "广泽尊王",
  "alias": "郭忠福",
  "system": "地方信仰",
  "tag": "地方信仰",
  "region": "福建、闽台、岭南、浙江、四川等",
  "role": "地方神祇条目；所列地域是主要线索，不代表信仰仅限当地。",
  "source": "regional",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "sanping",
  "name": "三平祖师",
  "alias": "杨义中",
  "system": "地方信仰",
  "tag": "地方信仰",
  "region": "福建、闽台、岭南、浙江、四川等",
  "role": "地方神祇条目；所列地域是主要线索，不代表信仰仅限当地。",
  "source": "regional",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "baima",
  "name": "白马尊王",
  "alias": "白马三郎",
  "system": "地方信仰",
  "tag": "地方信仰",
  "region": "福建、闽台、岭南、浙江、四川等",
  "role": "地方神祇条目；所列地域是主要线索，不代表信仰仅限当地。",
  "source": "regional",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "wufu",
  "name": "五福大帝",
  "alias": "五灵公 · 五瘟神",
  "system": "地方信仰",
  "tag": "地方信仰",
  "region": "福建、闽台、岭南、浙江、四川等",
  "role": "地方神祇条目；所列地域是主要线索，不代表信仰仅限当地。",
  "source": "regional",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "wangye",
  "name": "王爷",
  "alias": "代天巡狩王爷",
  "system": "地方信仰",
  "tag": "地方信仰",
  "region": "福建、闽台、岭南、浙江、四川等",
  "role": "地方神祇条目；所列地域是主要线索，不代表信仰仅限当地。",
  "source": "regional",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "sanshan",
  "name": "三山国王",
  "alias": "巾山、明山、独山之神",
  "system": "地方信仰",
  "tag": "地方信仰",
  "region": "福建、闽台、岭南、浙江、四川等",
  "role": "地方神祇条目；所列地域是主要线索，不代表信仰仅限当地。",
  "source": "regional",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "hongsheng",
  "name": "洪圣大王",
  "alias": "南海广利洪圣大王",
  "system": "地方信仰",
  "tag": "地方信仰",
  "region": "福建、闽台、岭南、浙江、四川等",
  "role": "地方神祇条目；所列地域是主要线索，不代表信仰仅限当地。",
  "source": "regional",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "xianfuren",
  "name": "冼夫人",
  "alias": "谯国夫人",
  "system": "地方信仰",
  "tag": "地方信仰",
  "region": "福建、闽台、岭南、浙江、四川等",
  "role": "地方神祇条目；所列地域是主要线索，不代表信仰仅限当地。",
  "source": "regional",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "shuangzhong",
  "name": "双忠公",
  "alias": "张巡、许远",
  "system": "地方信仰",
  "tag": "地方信仰",
  "region": "福建、闽台、岭南、浙江、四川等",
  "role": "地方神祇条目；所列地域是主要线索，不代表信仰仅限当地。",
  "source": "regional",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "hugong",
  "name": "胡公大帝",
  "alias": "胡则",
  "system": "地方信仰",
  "tag": "地方信仰",
  "region": "福建、闽台、岭南、浙江、四川等",
  "role": "地方神祇条目；所列地域是主要线索，不代表信仰仅限当地。",
  "source": "regional",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "dongou",
  "name": "东瓯王",
  "alias": "驺摇",
  "system": "地方信仰",
  "tag": "地方信仰",
  "region": "福建、闽台、岭南、浙江、四川等",
  "role": "地方神祇条目；所列地域是主要线索，不代表信仰仅限当地。",
  "source": "regional",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "pingshui",
  "name": "平水大王",
  "alias": "平水王",
  "system": "地方信仰",
  "tag": "地方信仰",
  "region": "福建、闽台、岭南、浙江、四川等",
  "role": "地方神祇条目；所列地域是主要线索，不代表信仰仅限当地。",
  "source": "regional",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "wutong",
  "name": "五通神",
  "alias": "五显神",
  "system": "地方信仰",
  "tag": "地方信仰",
  "region": "福建、闽台、岭南、浙江、四川等",
  "role": "地方神祇条目；所列地域是主要线索，不代表信仰仅限当地。",
  "source": "regional",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "libing",
  "name": "李冰",
  "alias": "川主 · 李冰父子",
  "system": "地方信仰",
  "tag": "地方信仰",
  "region": "福建、闽台、岭南、浙江、四川等",
  "role": "地方神祇条目；所列地域是主要线索，不代表信仰仅限当地。",
  "source": "regional",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "chuanzhu",
  "name": "川主",
  "alias": "川主神",
  "system": "地方信仰",
  "tag": "地方信仰",
  "region": "福建、闽台、岭南、浙江、四川等",
  "role": "地方神祇条目；所列地域是主要线索，不代表信仰仅限当地。",
  "source": "regional",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "localgod",
  "name": "境主/社神",
  "alias": "境主 · 社神 · 地头爷",
  "system": "地方信仰",
  "tag": "地方信仰",
  "region": "福建、闽台、岭南、浙江、四川等",
  "role": "地方神祇条目；所列地域是主要线索，不代表信仰仅限当地。",
  "source": "regional",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "fuchenghuang",
  "name": "府城隍",
  "alias": "府城隍爷",
  "system": "地方信仰",
  "tag": "地方信仰",
  "region": "福建、闽台、岭南、浙江、四川等",
  "role": "地方神祇条目；所列地域是主要线索，不代表信仰仅限当地。",
  "source": "regional",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "xianchenghuang",
  "name": "县城隍",
  "alias": "县城隍爷",
  "system": "地方信仰",
  "tag": "地方信仰",
  "region": "福建、闽台、岭南、浙江、四川等",
  "role": "地方神祇条目；所列地域是主要线索，不代表信仰仅限当地。",
  "source": "regional",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "zhenchenghuang",
  "name": "镇城隍",
  "alias": "镇城隍爷",
  "system": "地方信仰",
  "tag": "地方信仰",
  "region": "福建、闽台、岭南、浙江、四川等",
  "role": "地方神祇条目；所列地域是主要线索，不代表信仰仅限当地。",
  "source": "regional",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "benshen",
  "name": "本主神",
  "alias": "本主",
  "system": "少数民族信仰",
  "tag": "少数民族信仰",
  "region": "云南白族、瑶族等地区",
  "role": "少数民族信仰条目；按自身传统记录，不套用道教层级。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 },
 {
  "id": "panwang",
  "name": "盘王",
  "alias": "盘瓠王",
  "system": "少数民族信仰",
  "tag": "少数民族信仰",
  "region": "云南白族、瑶族等地区",
  "role": "少数民族信仰条目；按自身传统记录，不套用道教层级。",
  "source": "folkTaxonomy",
  "rankLabel": "",
  "rankLevel": null,
  "peerGroup": ""
 }
];
const existingGodIds = new Set(GODS.map(g=>g.id));
for (const item of EXTRA_RECORDS) {
 if (existingGodIds.has(item.id)) continue;
 const category = item.tag;
 GODS.push({id:item.id,name:item.name,alias:item.alias,title:item.rankLabel||item.role,system:item.system,tags:[item.system,item.tag],period:'待按来源核实',domains:[category==='自然神'?'山川自然':category==='冥司神灵'?'冥司信仰':category==='佛教人物'?'佛教传统':category==='少数民族信仰'?'地方守护':category==='道教神系'?'道教传统':'民间信俗'],symbols:['图像资料待补'],lead:item.role,origin:`${item.name}作为${item.tag}条目纳入本图鉴。具体起源、时代与版本，后续按对应典籍、地方志或学术资料逐条核实。`,role:item.role,story:['条目与资料状态','本条已纳入神仙名录。不同地区和文献可能有异名或不同叙事，资料核实后会继续补充。'],note:item.id==='qinghua'?'部分道教神谱将太乙救苦天尊与东极青华大帝视为同一尊神；本图按别名合并，具体依据仍需逐经核对。':'初录条目：当前呈现名称、所属体系、地域线索与职能分类；未核实的谱系地位不作绝对排名。',sources:item.source?[item.source]:[],related:[],region:item.region,rank:item.rankLevel?{model:'dao_reference',level:item.rankLevel,label:item.rankLabel,peerGroup:item.peerGroup,scope:'常见道教神谱参考模型',basis:'武当山道教协会分类：四御辅佐三清；四御组内并列'}:null,portraitPending:true,editorialStatus:'初录待核'});
 existingGodIds.add(item.id);
}
const RANK_OVERRIDES = {
 yuanshi:{model:'dao_reference',level:1,label:'三清尊神',peerGroup:'sanqing',scope:'道教神系',basis:'中国道教协会三清介绍'},lingbao:{model:'dao_reference',level:1,label:'三清尊神',peerGroup:'sanqing',scope:'道教神系',basis:'中国道教协会三清介绍'},laojun:{model:'dao_reference',level:1,label:'三清尊神',peerGroup:'sanqing',scope:'道教神系',basis:'中国道教协会三清介绍'},yuhuang:{model:'dao_reference',level:2,label:'四御 · 辅佐三清',peerGroup:'四御',scope:'常见道教神谱参考模型',basis:'武当山道教协会分类：四御辅佐三清；四御组内并列'},xiwangmu:{model:'dao_reference',level:null,label:'重要女神/女仙',peerGroup:'upper_deities',scope:'道教与民间传统',basis:'不强行赋予统一层级'},zhenwu:{model:'dao_reference',level:null,label:'护国与星宿尊神',peerGroup:'protection_deities',scope:'道教与地方传统',basis:'具体谱系位置依经派与宫观'},doumu:{model:'dao_reference',level:null,label:'星宫尊神',peerGroup:'star_deities',scope:'道教星辰神系',basis:'星辰神群内部谱系待按经籍补充'},lvdongbin:{model:'dao_reference',level:null,label:'仙真/祖师',peerGroup:'immortals',scope:'道教仙真传统',basis:'仙真品位不等同天界行政层级'},shijia:{model:'buddhist_category',level:null,label:'佛',peerGroup:'buddhas',scope:'佛教教义分类',basis:'佛教类别，不与道教官阶横比'},guanyin:{model:'buddhist_category',level:null,label:'菩萨',peerGroup:'bodhisattvas',scope:'佛教教义分类',basis:'佛教类别，不与道教官阶横比'},wukong:{model:'literary_text',level:null,label:'小说人物',peerGroup:'xiyou',scope:'《西游记》',basis:'仅按指定文本说明'}
};
for (const g of GODS) if (RANK_OVERRIDES[g.id]) g.rank=RANK_OVERRIDES[g.id];
GODS.forEach((g,i)=>{if(!g.portraitPending){g.atlas=i<16?'a':'b';g.tile=i%16;}});
// 名录中逐位列出的道教星官、天帝、太岁、天将等，转为独立人物档案。
const DAOIST_ROSTERS = [
 {layer:2,kind:'三十二天帝',source:'thirtyTwo',entries:[
  ['郁䍀玉明','太皇黄曾天','东方第1天'],['须阿那田','太明玉完天','东方第2天'],['元育齐京','清明何童天','东方第3天'],['刘度内鲜','玄胎平育天','东方第4天'],['丑法轮','元明文举天','东方第5天'],['恬𢙓延','上明七曜摩夷天','东方第6天（异体待校）'],['正定光','虚无越衡天','东方第7天'],['曲育九昌','太极濛翳天','东方第8天'],
  ['理禁上真','赤明和阳天','南方第1天'],['空谣丑音','玄明恭华天','南方第2天'],['重光明','耀明宗飘天','南方第3天'],['摩夷妙辩','竺落皇笳天','南方第4天'],['阿娄生','虚明堂曜天','南方第5天（原转录字形待校）'],['郁密罗千','观明端靖天','南方第6天'],['龙罗菩提','玄明恭庆天','南方第7天'],['宛黎无延','太焕极瑶天','南方第8天'],
  ['开真定光','元载孔升天','西方第1天'],['婆娄阿贪','太安皇崖天','西方第2天'],['招真童','显定极风天','西方第3天'],['萨罗娄王','始黄孝芒天','西方第4天'],['闵巴狂','太黄翁重浮容天','西方第5天'],['明梵光','无思江由天','西方第6天'],['勃勃蓝','上揲阮乐天','西方第7天'],['飘弩穹隆','无极昙誓天','西方第8天'],
  ['慧觉昏','皓庭霄度天','北方第1天'],['梵行观生','渊通元洞天','北方第2天'],['那育丑瑛','太文翰宠妙成天','北方第3天'],['龙罗觉长','太素秀乐禁上天','北方第4天'],['总监鬼神','太虚无上常融天','北方第5天'],['眇眇行元','太释玉隆腾胜天','北方第6天'],['运上玄玄','龙变梵度天','北方第7天'],['大择法门','太极平育贾奕天','北方第8天'] ]},
 {layer:2,kind:'五方五帝',source:'fiveDirection',entries:[['青帝灵威仰','东方','东方五帝之一'],['赤帝赤熛怒','南方','南方五帝之一'],['黄帝含枢纽','中央','中央五帝之一'],['白帝白招拒','西方','西方五帝之一（异本作白招矩）'],['黑帝叶光纪','北方','北方五帝之一（异本作汁光纪）']]},
 {layer:3,kind:'北斗七元与辅星',source:'northDipper',entries:[['天枢宫阳明贪狼星君','第一星位','北斗七元第1位'],['天璇宫阴精巨门星君','第二星位','北斗七元第2位'],['天玑宫真人禄存星君','第三星位','北斗七元第3位'],['天权宫玄冥文曲星君','第四星位','北斗七元第4位'],['玉衡宫丹元廉贞星君','第五星位','北斗七元第5位'],['开阳宫北极武曲星君','第六星位','北斗七元第6位'],['摇光宫天关破军星君','第七星位','北斗七元第7位'],['左辅星君','辅星','北斗辅弼星，不插入七元次序'],['右弼星君','辅星','北斗辅弼星，不插入七元次序']]},
 {layer:3,kind:'南斗六司',source:'southDipper',entries:[['天府司命星君','第一星位','司命'],['天相司禄星君','第二星位','司禄'],['天梁延寿星君','第三星位','延寿'],['天同益算星君','第四星位','益算'],['天枢度厄星君','第五星位','度厄'],['天机上生星君','第六星位','上生']]},
 {layer:3,kind:'二十八宿星君',source:'twentyEight',entries:[['角木蛟','东方苍龙·角宿','东方七宿第1宿'],['亢金龙','东方苍龙·亢宿','东方七宿第2宿'],['氐土貉','东方苍龙·氐宿','东方七宿第3宿'],['房日兔','东方苍龙·房宿','东方七宿第4宿'],['心月狐','东方苍龙·心宿','东方七宿第5宿'],['尾火虎','东方苍龙·尾宿','东方七宿第6宿'],['箕水豹','东方苍龙·箕宿','东方七宿第7宿'],['斗木獬','北方玄武·斗宿','北方七宿第1宿'],['牛金牛','北方玄武·牛宿','北方七宿第2宿'],['女土蝠','北方玄武·女宿','北方七宿第3宿'],['虚日鼠','北方玄武·虚宿','北方七宿第4宿'],['危月燕','北方玄武·危宿','北方七宿第5宿'],['室火猪','北方玄武·室宿','北方七宿第6宿'],['壁水貐','北方玄武·壁宿','北方七宿第7宿'],['奎木狼','西方白虎·奎宿','西方七宿第1宿'],['娄金狗','西方白虎·娄宿','西方七宿第2宿'],['胃土雉','西方白虎·胃宿','西方七宿第3宿'],['昴日鸡','西方白虎·昴宿','西方七宿第4宿'],['毕月乌','西方白虎·毕宿','西方七宿第5宿'],['觜火猴','西方白虎·觜宿','西方七宿第6宿'],['参水猿','西方白虎·参宿','西方七宿第7宿'],['井木犴','南方朱雀·井宿','南方七宿第1宿'],['鬼金羊','南方朱雀·鬼宿','南方七宿第2宿'],['柳土獐','南方朱雀·柳宿','南方七宿第3宿'],['星日马','南方朱雀·星宿','南方七宿第4宿'],['张月鹿','南方朱雀·张宿','南方七宿第5宿'],['翼火蛇','南方朱雀·翼宿','南方七宿第6宿'],['轸水蚓','南方朱雀·轸宿','南方七宿第7宿']]},
 {layer:3,kind:'六十甲子太岁（一个宫观流传版本）',source:'taisuiRoster',entries:[['金辨','甲子','甲子太岁'],['陈材','乙丑','乙丑太岁'],['耿章','丙寅','丙寅太岁'],['沈兴','丁卯','丁卯太岁'],['赵达','戊辰','戊辰太岁'],['郭灿','己巳','己巳太岁'],['王清','庚午','庚午太岁'],['李素','辛未','辛未太岁'],['刘旺','壬申','壬申太岁'],['康志','癸酉','癸酉太岁'],['施广','甲戌','甲戌太岁'],['任保','乙亥','乙亥太岁'],['郭嘉','丙子','丙子太岁'],['汪文','丁丑','丁丑太岁'],['曾光','戊寅','戊寅太岁'],['龙仲','己卯','己卯太岁'],['董德','庚辰','庚辰太岁'],['郑但','辛巳','辛巳太岁'],['陆明','壬午','壬午太岁'],['魏仁','癸未','癸未太岁'],['方杰','甲申','甲申太岁'],['蒋崇','乙酉','乙酉太岁'],['白敏','丙戌','丙戌太岁'],['封济','丁亥','丁亥太岁'],['邹铛','戊子','戊子太岁'],['潘佐','己丑','己丑太岁'],['邬桓','庚寅','庚寅太岁'],['范宁','辛卯','辛卯太岁'],['彭泰','壬辰','壬辰太岁'],['徐华','癸巳','癸巳太岁'],['章词','甲午','甲午太岁'],['杨仙','乙未','乙未太岁'],['管仲','丙申','丙申太岁'],['唐杰','丁酉','丁酉太岁'],['姜武','戊戌','戊戌太岁'],['谢太','己亥','己亥太岁'],['卢秘','庚子','庚子太岁'],['杨信','辛丑','辛丑太岁'],['贺谔','壬寅','壬寅太岁'],['皮时','癸卯','癸卯太岁'],['李诚','甲辰','甲辰太岁'],['吴遂','乙巳','乙巳太岁'],['文哲','丙午','丙午太岁'],['缪丙','丁未','丁未太岁'],['徐浩','戊申','戊申太岁'],['程宝','己酉','己酉太岁'],['倪秘','庚戌','庚戌太岁'],['叶坚','辛亥','辛亥太岁'],['丘德','壬子','壬子太岁'],['朱得','癸丑','癸丑太岁'],['张朝','甲寅','甲寅太岁'],['万清','乙卯','乙卯太岁'],['辛亚','丙辰','丙辰太岁'],['杨彦','丁巳','丁巳太岁'],['黎卿','戊午','戊午太岁'],['傅党','己未','己未太岁'],['毛梓','庚申','庚申太岁'],['石政','辛酉','辛酉太岁'],['洪充','壬戌','壬戌太岁'],['虞程','癸亥','癸亥太岁']]},
 {layer:4,kind:'护法四帅',source:'fourHoly',entries:[['天蓬元帅','天蓬玉真寿元真君','四圣护法之一'],['天猷元帅','天猷仁执灵福真君','四圣护法之一'],['翊圣真君','翊圣保德储庆真君','四圣护法之一（又称翊圣黑煞）']]},
 {layer:7,kind:'五岳大帝',source:'fivePeaks',entries:[['南岳衡山大帝','南岳','五岳之一，与其他四岳并列'],['西岳华山大帝','西岳','五岳之一，与其他四岳并列'],['北岳恒山大帝','北岳','五岳之一，与其他四岳并列'],['中岳嵩山大帝','中岳','五岳之一，与其他四岳并列']]},
 {layer:7,kind:'四渎源王',source:'fourRivers',entries:[['东渎大淮源王','东渎·淮水','四渎之一；古代水系称谓'],['南渎大江源王','南渎·江水','四渎之一；古代水系称谓'],['西渎大河源王','西渎·黄河','四渎之一；古代水系称谓'],['北渎大济源王','北渎·济水','四渎之一；古代水系称谓']]},
 {layer:8,kind:'十殿阎王',source:'tenYama',entries:[['秦广王','第一殿','十殿序列第1位'],['楚江王','第二殿','十殿序列第2位'],['宋帝王','第三殿','十殿序列第3位'],['五官王','第四殿','十殿序列第4位'],['卞城王','第六殿','十殿序列第6位'],['泰山王','第七殿','十殿序列第7位'],['都市王','第八殿','十殿序列第8位'],['平等王','第九殿','十殿序列第9位'],['转轮王','第十殿','十殿序列第10位']]},
 {layer:9,kind:'三十六天将（中国道教协会所载一版）',source:'thirtySix',entries:[['蒋光','第1位','三十六天将名录第1位'],['钟英','第2位','三十六天将名录第2位'],['金游','第3位','三十六天将名录第3位'],['殷郊','第4位','三十六天将名录第4位'],['庞煜','第5位','三十六天将名录第5位'],['刘吉','第6位','三十六天将名录第6位'],['马胜','第8位','三十六天将名录第8位'],['温琼','第9位','三十六天将名录第9位'],['王菩','第10位','三十六天将名录第10位'],['康应','第11位','三十六天将名录第11位'],['朱彦','第12位','三十六天将名录第12位'],['目魁','第13位','三十六天将名录第13位'],['方角','第14位','三十六天将名录第14位'],['耻通','第15位','三十六天将名录第15位'],['邓郁光','第16位','三十六天将名录第16位'],['辛汉臣','第17位','三十六天将名录第17位'],['张元伯','第18位','三十六天将名录第18位'],['陶元信','第19位','三十六天将名录第19位'],['敬雷洁','第20位','三十六天将名录第20位（录名待校）'],['毕宗远','第21位','三十六天将名录第21位'],['吴明远','第23位','三十六天将名录第23位'],['李青天','第24位','三十六天将名录第24位'],['梅天顺','第25位','三十六天将名录第25位'],['熊光显','第26位','三十六天将名录第26位'],['石远信','第27位','三十六天将名录第27位'],['孔雷拮','第28位','三十六天将名录第28位（录名待校）'],['陈元远','第29位','三十六天将名录第29位'],['林大华','第30位','三十六天将名录第30位'],['周青远','第31位','三十六天将名录第31位'],['纪雷刚','第32位','三十六天将名录第32位'],['崔志旭','第33位','三十六天将名录第33位'],['江飞捷','第34位','三十六天将名录第34位'],['驾天祥','第35位','三十六天将名录第35位（录名待校）'],['高克','第36位','三十六天将名录第36位']]},
 {layer:9,kind:'六丁六甲',source:'sixDingJia',entries:[['司马卿','丁卯·六丁','六丁神之一'],['赵子玉','丁丑·六丁','六丁神之一（异本作赵子任）'],['张文通','丁亥·六丁','六丁神之一'],['臧文公','丁酉·六丁','六丁神之一'],['石叔通','丁未·六丁','六丁神之一'],['崔石巨卿','丁巳·六丁','六丁神之一（异文待校）'],['王文卿','甲子·六甲','六甲神之一'],['展子江','甲戌·六甲','六甲神之一'],['扈文长','甲申·六甲','六甲神之一'],['卫上卿','甲午·六甲','六甲神之一（异本作韦玉卿）'],['孟非卿','甲辰·六甲','六甲神之一'],['明文章','甲寅·六甲','六甲神之一']]},
 {layer:3,kind:'五曜星神',source:'fivePlanets',entries:[['岁星星君','木曜','五曜之一，传统对应木'],['荧惑星君','火曜','五曜之一，传统对应火'],['镇星星君','土曜','五曜之一，传统对应土'],['太白星君','金曜','五曜之一，传统对应金'],['辰星星君','水曜','五曜之一，传统对应水']]},
 {layer:3,kind:'四象星神',source:'fourSymbols',entries:[['青龙星君','东方苍龙','四象之一，关联东方七宿'],['白虎星君','西方白虎','四象之一，关联西方七宿'],['朱雀星君','南方朱雀','四象之一，关联南方七宿']]},
 {layer:5,kind:'全真七子',source:'immortalLineages',entries:[['马钰','北七真','全真七子之一；法脉群内并列'],['谭处端','北七真','全真七子之一；法脉群内并列'],['刘处玄','北七真','全真七子之一；法脉群内并列'],['丘处机','北七真','全真七子之一；法脉群内并列'],['王处一','北七真','全真七子之一；法脉群内并列'],['郝大通','北七真','全真七子之一；法脉群内并列'],['孙不二','北七真','全真七子之一；法脉群内并列']]},
 {layer:5,kind:'道教祖师与仙真候选名录',source:'daoInfoImmortals',entries:[['葛洪','祖师/仙真候选','列入底稿候选名录；具体尊号与神格待逐条核源'],['魏伯阳','祖师/仙真候选','列入底稿候选名录；具体尊号与神格待逐条核源'],['陈抟','祖师/仙真候选','列入底稿候选名录；具体尊号与神格待逐条核源'],['刘海蟾','祖师/仙真候选','列入底稿候选名录；须区分不同五祖组合版本'],['王重阳','祖师/仙真候选','列入底稿候选名录；须区分道派法脉与天庭神职'],['张伯端','祖师/仙真候选','列入底稿候选名录；须区分不同南宗五祖版本']]},
 {layer:8,kind:'酆都与五方鬼帝',source:'underworld',entries:[['酆都大帝','北阴酆都','道教阴府系统尊神'],['东方鬼帝','五方鬼帝·东方','五方鬼帝之一；底稿未确认统一个人名'],['南方鬼帝','五方鬼帝·南方','五方鬼帝之一；底稿未确认统一个人名'],['西方鬼帝','五方鬼帝·西方','五方鬼帝之一；底稿未确认统一个人名'],['北方鬼帝','五方鬼帝·北方','五方鬼帝之一；底稿未确认统一个人名'],['中央鬼帝','五方鬼帝·中央','五方鬼帝之一；底稿未确认统一个人名']]},
 {layer:9,kind:'四值功曹',source:'fourDuty',entries:[['值年功曹','年值','四值功曹之一；按职司称呼，个人名随版本'],['值月功曹','月值','四值功曹之一；按职司称呼，个人名随版本'],['值日功曹','日值','四值功曹之一；按职司称呼，个人名随版本'],['值时功曹','时值','四值功曹之一；按职司称呼，个人名随版本']]},
 {layer:8,kind:'水府所属尊神',source:'sanGuan',entries:[['水府扶桑大帝','水府尊神','《上清灵宝大法》仪式神谱所载水府尊神；与北阴酆都系统分支记录']]}

];
DAOIST_ROSTERS.push({layer:5,kind:'三茅真君',source:'daoInfoImmortals',entries:[['茅盈','大茅君','三茅真君之一；茅山传承并列组'],['茅固','中茅君','三茅真君之一；茅山传承并列组'],['茅衷','小茅君','三茅真君之一；茅山传承并列组']]});
const DAO_LAYER_TEXT={2:'诸天帝层',3:'日月星辰层',4:'三官与护法层',5:'传经名师与仙真法脉层',7:'山川地祇层',8:'冥府层',9:'科仪将吏层'};
const DAOIST_ROSTER_LINKS={
 '北斗七元与辅星':[['beidou','属于北斗七元与辅星名录']],
 '南斗六司':[['nandou','属于南斗六司名录']],
 '二十八宿星君':[['twenty_eight','属于二十八宿名录']],
 '六十甲子太岁（一个宫观流传版本）':[['taisui','属于六十甲子太岁名录；姓名按版本区分']],
 '护法四帅':[['zhenwu','同属所据版本的护法四帅']],
 '五岳大帝':[['wuyue','属于五岳大帝体系']],
 '十殿阎王':[['shidian','属于十殿阎王名录']],
 '酆都与五方鬼帝':[['yanluo','同属冥府信仰主题；不据此推定统属']],
 '四象星神':[['zhenwu','玄武星象与真武信仰相关；不同传统中身份关系须按来源区分']]
};
// 2026-11-30名录扩展：把此前只列群名的星官、雷部名目逐位建卡；个体职掌无据者不推定。
DAOIST_ROSTERS.push(
 {layer:3,kind:'十二元辰（《罗天大醮上品妙经》版本）',source:'yuanchen12',entries:[['神后元辰','子·鼠','十二元辰之一；按地支轮值'],['大吉元辰','丑·牛','十二元辰之一；按地支轮值'],['功曹元辰','寅·虎','十二元辰之一；按地支轮值'],['太冲元辰','卯·兔','十二元辰之一；按地支轮值'],['天罡元辰','辰·龙','十二元辰之一；按地支轮值'],['太乙元辰','巳·蛇','十二元辰之一；按地支轮值'],['胜光元辰','午·马','十二元辰之一；按地支轮值'],['小吉元辰','未·羊','十二元辰之一；按地支轮值'],['传送元辰','申·猴','十二元辰之一；按地支轮值'],['从魁元辰','酉·鸡','十二元辰之一；按地支轮值'],['河魁元辰','戌·犬','十二元辰之一；按地支轮值'],['登明元辰','亥·猪','十二元辰之一；按地支轮值']]},
 {layer:3,kind:'十二宫神（《真武本传》星宫版本）',source:'palaces12',entries:[['玄枵神君','子宫·宝瓶宫','十二宫神之一；古代十二次名'],['星纪神君','丑宫·磨羯宫','十二宫神之一；古代十二次名'],['析木神君','寅宫·人马宫','十二宫神之一；古代十二次名'],['大火神君','卯宫·天蝎宫','十二宫神之一；古代十二次名'],['寿星神君','辰宫·天秤宫','十二宫神之一；古代十二次名'],['鹑尾神君','巳宫·室女宫','十二宫神之一；古代十二次名'],['鹑火神君','午宫·狮子宫','十二宫神之一；古代十二次名'],['鹑首神君','未宫·巨蟹宫','十二宫神之一；古代十二次名'],['实沈神君','申宫·双子宫','十二宫神之一；古代十二次名'],['大梁神君','酉宫·金牛宫','十二宫神之一；古代十二次名'],['降娄神君','戌宫·白羊宫','十二宫神之一；古代十二次名'],['娵訾神君','亥宫·双鱼宫','十二宫神之一；古代十二次名']]},
 {layer:3,kind:'十一曜星君（《上清灵宝大法》版本）',source:'elevenLuminaries',entries:[['罗睺星君','交初·神首建星','十一曜之一；按该仪式名录称谓'],['计都星君','交中·神尾坠星','十一曜之一；按该仪式名录称谓'],['天一紫炁道星真君','紫炁','十一曜之一；暗曜名号按原典保留'],['太一月孛彗星真君','月孛','十一曜之一；彗曜名号按原典保留']]},
 {layer:3,kind:'三垣帝座星君（《灵宝领教济度金书》版本）',source:'threeWalls',entries:[['紫微垣帝座星君','紫微垣','三垣帝座之一；不代表紫微垣全部星官'],['太微垣帝座星君','太微垣','三垣帝座之一；不代表太微垣全部星官'],['天市垣帝座星君','天市垣','三垣帝座之一；不代表天市垣全部星官']]},
 {layer:6,kind:'三十六雷名目（《玉枢经籥》传录本）',source:'thunder36',entries:[['玉枢雷','第1名','玉枢院是注本所列雷府机构；本名号与雷部中枢相连'],['玉府雷','第2名','注本列有玉府雷霆诸司；本名号属于雷府官署意象'],['玉柱雷','第3名','“玉柱”作天界名号；该段未解释为个人职掌'],['上清大洞雷','第4名','“上清”“大洞”是道教经典传统名号；该段未单列职掌'],['火轮雷','第5名','名号含火轮意象；原文未说明其专属神迹'],['灌斗雷','第6名','传录专名；现存该段未解释“灌斗”的专属含义'],['风火雷','第7名','名号并举风与火；雷部整体掌风雨雷令，未将此职专派给本名'],['飞捷雷','第8名','名号含迅疾意象；原文未单列其行动故事'],['北极雷','第9名','指向北极天区名号；原文未说明它与其他雷名的上下级'],['紫微璇枢雷','第10名','名号含紫微与天枢星象词；各本字形有异'],['神霄雷','第11名','名号关联神霄天界与雷府传统'],['仙都雷','第12名','“仙都”是天界宫府意象；原文未单列个人传记'],['太乙轰天雷','第13名','名号含太乙与轰天意象；原文未单列专属事迹'],['紫府雷','第14名','“紫府”指向天界府署意象；原文未单列个人职掌'],['铁甲雷','第15名','名号含铁甲武将意象；原文未叙述单独人物故事'],['邵阳雷','第16名','专名见于该雷名录；原文未说明地名或人物对应'],['欻火雷','第17名','名号含火雷意象；各转录本用字有异'],['社令蛮雷','第18名','名号含社令与蛮雷称谓；现存转录未给专属传记'],['地祇鸣雷','第19名','名号连接地祇与雷声；传本异文较多'],['三界雷','第20名','名号对应天、地、人等三界观念；雷部整体奉令临三界'],['斩圹雷','第21名','传录专名；“圹”字所指及职掌尚无可靠注释'],['大威雷','第22名','名号强调威势；原文未单列其独立事迹'],['六波雷','第23名','传录名号；另有“大波雷”等异文，原文未说明六波所指'],['青草雷','第24名','传录专名；现有注本未解释青草与雷法的具体关系'],['八卦雷','第25名','名号连接雷法与八卦体系；原文未单列专属职掌'],['混元鹰犬雷','第26名','名号含鹰犬役使意象；《道法会元》另见相关雷名，不能据此合并传记'],['啸命风雷','第27名','名号含呼啸、号令与风雷意象；传本有“啸命风霆”等异文'],['火云雷','第28名','名号并举火与云；原文未单列个人神迹'],['禹步大统摄雷','第29名','名号含禹步科仪与统摄意象；原文未说明专属仪式步骤'],['太极雷','第30名','名号连接太极宇宙观；原文未单列个人职掌'],['剑火雷','第31名','名号含剑与火的法术意象；原文未叙述单独人物故事'],['内鉴雷','第32名','名号含内鉴意象；其他传本用字与排序有差异'],['外鉴雷','第33名','名号含外鉴意象；其他传本用字与排序有差异'],['神府天枢雷','第34名','名号结合神府与天枢星象意象；原文未单列职掌'],['大梵斗枢雷','第35名','名号结合大梵与斗枢星象意象；原文未单列专属职掌'],['玉晨雷','第36名','“玉晨”是道教天界名号；原文未单列个人传记']]}
);
const DAOIST_ADDITIONS=[];
function daoNarrative(roster,name,slot,position,index){
 const kind=roster.kind,ordinal=index+1,baseSources=[roster.source];
 let origin='',history='',role='',duty='',story=[];
 if(kind==='三十二天帝'){
  origin=`名号依据《太上洞玄灵宝无量度人上品妙经》三十二天帝名录；该经把${name}列为${slot}的主帝。`;
  history='可确认的历史是该名号进入道教经典所构建的四方天界体系。底稿采用的转录版本记录了天名与帝讳，但没有给这位帝君单列现实人物原型或个人传记。';
  role=`主${slot}。所据名录能确认的是“某天主帝”这一位置，没有为本条另列更细的个人职掌。`;
  duty=`主管范围：${slot}。更具体的个人职责，底稿所据经文未单独说明。`;
  story=[`经文位置：${slot}的主帝`,`异体字与校勘：帝讳按底稿所据转录保留；不把未校字改写成确定传记。`];
 }else if(kind==='五方五帝'){
  origin=`名号依据《上清灵宝大法》卷四十所列五方帝号；本条对应${slot}。`;
  history='五方帝号承接古代方位、五色与五行观念，后进入道教斋醮神谱。底稿特别区分“五方五帝”和“五灵五老天君”的异说，未把两套名号强行合并。';
  role=`代表五方体系中的${slot}帝尊，与该方位及相应五行配属。所据名录没有再列个人专属官署。`;
  duty=`主管范围：${slot}方位的帝尊职司；五方组内并列。`;
  story=[`五方位置：${slot}`,`版本提示：不同道书中五帝、五老及五色五行的对应关系有异，卡片按指定文本记录。`];
 }else if(kind==='北斗七元与辅星'){
  origin='北斗星君信仰源于古人对北斗七星的崇拜；中国道教协会条目列出七星星位及贪狼至破军的道教星名。';
  history='星辰崇拜逐步进入道教本命、祈禳与延生信仰。所据资料能确认本星在北斗星系中的位置；没有为每一位星君分别提供历史人物原型。';
  role=`北斗星系${slot}成员。北斗整体有“司生司杀、养物济人”的信仰职掌；现有来源未把这项整体职掌拆分成每位星君独占的一项。`;
  duty=`主管范围：属于北斗七元/辅星系统；具体个人分工未见所据来源逐星说明。`;
  story=[`星位：${slot} · ${position}`,`群体职掌：延生、祈禳等北斗信仰见于相关道经；不得据星名中的字面含义臆造个人职责。`];
 }else if(kind==='南斗六司'){
  origin='南斗六司名录见道教星神传统；底稿据永乐宫壁画保护研究院《朝元图人物解读：南斗六星》，并参考其所引《上清经》等资料。';
  history='南斗六星被人格化为六司星君，形成与北斗相并列的星官系统。现有材料主要记录星位、尊号和职掌，不提供独立人物生平。';
  role=`南斗${slot}星君，所列职掌为${position}。`;duty=`主管范围：${position}；此为南斗六司名录中的职司。`;
  story=[`南斗星位：${slot}`,`职司记载：${position}；六司与北斗系统并列，不互作上下级。`];
 }else if(kind==='二十八宿星君'){
  origin=`二十八宿是古代星宿体系；中国道教协会资料将其纳入道教星神传统。本条对应${slot}。`;
  history='二十八宿先是天区星宿划分，后在道教星神和护卫图像中人格化。底稿来源列明星宿及四方分组，未记每宿星君各自的个人传记。';
  role=`属于${slot}。目前来源确认的是星宿位置与方位分组，没有为本宿另列独立“主管事项”。`;
  duty=`主管范围：${slot}星宿位置；个人职能未见所据条目单列。`;
  story=[`星宿位置：${slot}`,`方位关系：二十八宿分属四象；分组说明天区位置，不表示四象之间有等级。`];
 }else if(kind.includes('六十甲子太岁')){
  origin=`姓名依据《道里仙风》所列六十甲子太岁名录；中国道教协会资料另说明六十元辰/太岁的体系。此卡记录${slot}对应的名讳版本。`;
  history='六十甲子太岁与干支纪年、值年信仰结合。名单中的姓名是特定流传版本的神名，不能仅凭同名就认定为某位历史人物。';
  role=`在该版本中轮值${slot}太岁。太岁属于按岁轮值的职司，六十位之间不是永久上下级。`;
  duty=`主管范围：${slot}年度值年守护（此为轮值系统中的对应关系，非永久辖区）。`;
  story=[`干支位次：${slot}`,`名录来源：该姓名采用一种流传版本；不同宫观、经忏可能出现异名。`];baseSources.push('taisuiOffice');
 }else if(kind==='五曜星神'){
  const planet=slot.replace('曜','星');
  origin=`五曜星神对应日月以外的五颗可见行星传统；本条登记${slot}的星神名号，依据底稿所列道教星神资料。`;
  history='行星观测与五行配属形成星辰信仰，后被人格化并纳入道教星神名录。底稿区分行星天体、五行配属和神格名号。';
  role=`作为${slot}星神，参与五曜星官体系；资料能确认星体与五行对应，未为该星君单列个人传记或独立官署。`;
  duty=`主管范围：${slot}及其五行配属（不扩展为未经来源支持的个别事务）。`;
  story=[`星曜：${slot}`,`天体对应：${planet}；人格化尊号和星体本身分开记录。`];
 }else if(kind==='四象星神'){
  origin='四象源于四方星象分区，后作为道教星神/护卫意象进入神谱。本条记录其方位象征身份。';
  history='四象与二十八宿相配属，是星象分区及护卫象征；其历史层次不等同于天庭行政官阶。玄武星象与真武信仰相互关联，但各传统对二者关系的表述需分别记录。';
  role=`作为${slot}方位象征，与相应星区相联系；不是一项已证实的单独行政职位。`;
  duty=`主管范围：${slot}的星象/护卫象征；具体神职按所据传统区分。`;
  story=[`方位：${slot}`,`历史关系：与${position}相关的星宿分区相配属；不据此自动与某一帝君合并为同一身份。`];
 }else if(kind.includes('三十六天将')){
  origin='名号与序次依据中国道教协会所载《三十六天将》名录；该页面列出一套三十六将名单。';
  history=`本条在该名录中列为${slot}。所据材料说明三十六天将是道教护法神将群，也指出名单中部分人物有历史原型；现有资料没有为${name}单列可核实的生平时序。`;
  role=`三十六天将名录成员，属于道教护法神将群。此来源未给${name}单独分配专门官职或独立任务。`;
  duty='主管范围：随护法神将群执行护持、禳灾等仪式性职能；个人分工未见来源单列。';
  story=[`名录位置：${slot}`,`版本与校勘：该名单为中国道教协会所载一版；底稿标出的疑似异体/讹字仍待校。`];
 }else if(kind==='六丁六甲'){
  origin='中国道教协会《六丁六甲》条目汇录了不同经本的神名；本条采用底稿选定的一版，并保留异名。';
  history='六丁六甲作为道教护法神将群，历史上进入禳灾、召将等仪式。协会资料引述汉代方士役使六丁六甲的记载；各经本的具体神名存在差异。';
  role=`属于${slot}。道教仪式中六丁六甲整体可被召请以禳灾、护持、制伏鬼神；所据资料未给本位另派独立专职。`;
  duty='主管范围：护法、禳灾等仪式性职能；个人分工未在所据名录中细分。';
  story=[`名录位置：${slot}`,`名讳版本：底稿采用《老君六甲符图》《三才图会》相关常见名录。中国道教协会条目另引《上清六甲祈祷秘法》一组不同名讳，证明六丁六甲至少存在不同文本版本；不将两版强行合并。`];baseSources.push('sixDingJiaVariants');
 }else if(kind==='护法四帅'){
  origin='名号依据中国道教协会“护法四帅”条目所引《道法会元》等资料。';
  history='四帅作为道教护法神将组合，在雷法、宫观奉祀等传统中持续流传；组合成员和尊号随文本有异。';
  role=`护法四帅之一，属于护法神将系统。所据组合来源确认其护法身份，但没有在此为${name}另列跨派通用的独立职掌。`;
  duty='主管范围：护法；具体法职依采用的雷法/经本，不跨版本合并。';
  story=[`组合位置：${slot}`,`经本边界：本卡采用底稿选定的四帅组合；其他“四元帅”名单另作版本。`];
 }else if(kind==='全真七子'){
  origin='本条名号依据底稿所引中国道教协会《诸真宝诰》及全真道资料中的全真七子/北七真名录。';
  history='全真七子属于金元以来全真道历史传承人物，后进入全真祖师信仰。当前名录资料支持其法脉成员身份，不以此推断天庭官职。';
  role=`全真七子之一（${slot}），属于全真道祖师法脉；法脉位置不是天庭行政职务。`;
  duty='主管范围：祖师与法脉传承；没有据此赋予统一天庭职司。';
  story=[`法脉位置：${slot}`,`历史性质：兼具历史人物与后世祖师尊奉，应将生平史料和神格发展分开考察。`];
 }else if(kind==='三茅真君'){
  origin='本条见于底稿所列三茅真君/茅山传承名录；当前依据为道教文化中心神仙总目索引。';
  history='三茅君构成茅山传承中的祖师神群。现有引用资料支持其群组身份，但未在底稿中提供足以确认个人年代、生平细节的逐条原始史料。';
  role=`三茅真君之一，名录尊号为${slot}；与另外二茅君在该传承群中并列。`;
  duty='主管范围：茅山祖师传承身份；不据此推导天庭具体官职。';
  story=[`传承尊号：${slot}`,`资料边界：个人生平和神迹需另查茅山志、碑刻及所据道书，本卡不把后世传说写成确定史实。`];
 }else if(kind==='道教祖师与仙真候选名录'){
  origin='本条姓名见于底稿候选名录与道教文化中心神仙总目索引；底稿尚未为此人物补足专门原典或传记来源。';
  history='目前只能确认其被后世道教人物/仙真索引收录；形成时间、具体法脉与尊号仍需专门传记、道书或宫观资料复核。';
  role=`底稿将其列为${slot}候选。现有来源不足以确认统一神职或天庭品位。`;
  duty='主管范围：现有底稿未找到可核实的专属神职；不作推断。';
  story=[`名录状态：${slot}`,`核查要求：后续须补一手传记、经典、碑刻或具体宫观奉祀资料后，才能确认其道教神格位置。`];
 }else if(kind==='五岳大帝'){
  origin=`名号依据中国道教协会《五岳大帝》及底稿所列山岳神谱；本条对应${slot}。`;
  history='五岳信仰源于古代山岳祭祀，后进入道教神仙体系。五岳大帝同级并列；东岳在部分祀典中有“为长”说法，不能套用到所有版本。';
  role=`作为${slot}山岳神祇，主管范围以该山及其相关祀典为中心。来源未证明五岳之间普遍存在统一上下属关系。`;
  duty=`主管范围：${slot}及相关山岳祭祀；具体地域职掌以地方祀典为准。`;
  story=[`山岳对应：${slot}`,`历史脉络：山川自然崇拜逐步被纳入道教神仙体系；地方称号和职能可能不同。`];
 }else if(kind==='四渎源王'){
  origin=`名号依据道教文化中心“四渎源王”资料与底稿所引历代祀典；本条对应${slot}。`;
  history='四渎神格与古代江河祭祀及国家祀典有关，后被纳入道教神谱。河道、古称、封号均随历史变迁，不能将古水系与今行政边界等同。';
  role=`对应${slot}，属于四渎水神名录。所据资料能确认水域关联与祀典身份，没有提供个人传记。`;
  duty=`主管范围：${slot}水域神职；具体治水/护民叙事须按地方祀典另核。`;
  story=[`水域对应：${slot}`,`版本边界：古代河名和封号存在时代表述差异。`];
 }else if(kind==='十殿阎王'){
  origin='名号与殿次据中国道教协会“十殿阎王”资料及底稿选定的十王序列。';
  history='十王冥府体系在道教、佛教与民间冥府观念交融中逐步发展。各版本的殿名、次序和辖属有差异，历史材料不能简化为单一不变官制。';
  role=`在所据版本中为${slot}。十王共同参与亡魂审理与冥府赏罚观念；现有底稿没有确认每殿跨版本通用的独立审判事项。`;
  duty=`主管范围：${slot}冥府审理职司；细分审判对象依选定经忏/民间版本。`;
  story=[`殿次：${slot}`,`读法提示：该顺序只对应本卡所选名录；不据殿名推定所有传统完全一致。`];
 }else if(kind==='酆都与五方鬼帝'){
  origin= name==='酆都大帝'?'名号据中国道教协会《酆都大帝》条目；该条目引道教文献并讨论酆都神格发展。':'本条是底稿按方位建立的五方鬼帝名录节点；所据资料尚未确认跨版本通行的个人名讳。';
  history= name==='酆都大帝'?'酆都/北阴神格随道教冥府观念发展，并与四川酆都地方化叙事相互影响；应区分道教经籍、地理名称和后世地方传说。':'五方鬼帝名目见于道教冥府传统，但名号、治所因文献而异；底稿未确认本方位对应的唯一人名。';
  role= name==='酆都大帝'?'道教阴府系统尊神，位于北阴/酆都冥府传统中；不据此推定其与各地阎王体系之间存在固定隶属。':`五方鬼帝之一，对应${slot}方位；个人名讳与辖区尚待按具体经本核定。`;
  duty= name==='酆都大帝'?'主管范围：北阴酆都冥府信仰；具体统辖体系按所据道书版本理解。':`主管范围：${slot}鬼帝方位；当前不臆造个人专职或辖区名称。`;
  story=[`冥府位置：${slot}`,`历史边界：道教冥府文献、地方地理传说和民间十殿体系分层记录。`];
 }else if(kind==='四值功曹'){
  origin='中国道教协会“四值功曹”条目将其解释为天庭值年、值月、值日、值时的四位值班神。';
  history='四值功曹从道教科仪中的值守/传令职司发展为民间熟悉的天庭值班神形象；个人姓名随经本与文学叙事变化。';
  role=`负责${slot}值守，是四值功曹中的${name}。`;
  duty=`主管范围：${slot}时段的值守与传递职司。`;
  story=[`职司：${slot}`,`名讳说明：本条采用职务称呼，不假定所有经本都对应同一位具名人物。`];
 }else if(kind==='水府所属尊神'){
  origin='名号据《上清灵宝大法》卷三十八斋醮神谱中的水府尊神记录。';
  history='该神在仪式神谱中的水府系统出现；底稿将水府与北阴酆都分支分开处理，避免把不同冥水神职合为一套官制。';
  role='水府尊神，属于水府仪式神班；具体辖区和个人传记须依所用科仪版本。';
  duty='主管范围：水府仪式职司；未据此推定其统领所有江河湖海神。';
  story=[`神班位置：${slot}`,`科仪边界：神位顺序依据所用斋醮文本，不外推为所有道教派别通用官阶。`];
 }else if(kind==='十二元辰（《罗天大醮上品妙经》版本）'){
  origin='名号与地支、生肖对应据《太上洞玄灵宝天尊说罗天大醮上品妙经》十二元辰段。';
  history='十二元辰是道教科仪中的元辰神群。该经以十二地支配十二位元辰神；底稿按子至亥重排展示，顺序只是循环序，不是高低。';
  role=`十二元辰之一，对应${slot}。此组体现干支轮值关系，不是十二生肖动物本身成神。`;
  duty=`主管范围：${slot}对应的元辰职司；经文未为本位另列独立个人传记。`;
  story=[`地支对应：${slot}`,`名录口径：依据《罗天大醮上品妙经》；本卡按子至亥排列，十二位相互轮值，不构成上下级。`];
 }else if(kind==='十二宫神（《真武本传》星宫版本）'){
  origin='名号据《太上说玄天大圣真武本传神咒妙经》所载十二宫神君与十二宫次；宫名同时保留古代十二次称谓。';
  history='十二宫名来自古代天文与星占体系，进入道教星神名录后出现宫神君人格化称号。不同道书对宫名、生肖次序及异名存在差异。';
  role=`十二宫神之一，见于${slot}。此卡只记录所据经典的星宫配属，不扩写为现代西方占星意义或个人命运断语。`;
  duty=`主管范围：${slot}星宫神位；个别神君职掌未在底稿所据文本中独立说明。`;
  story=[`宫次：${slot}`,`文本边界：采用《真武本传》所见一版宫次名称；其他宫神谱异名另存，不混成唯一标准。`];baseSources.push('palaceTradition');
 }else if(kind==='十一曜星君（《上清灵宝大法》版本）'){
  origin=`名号据《上清灵宝大法》卷三十八所列十一曜仪式神位；本条对应${slot}。`;
  history='道教星神材料并存九曜与十一曜等不同名数。此组在七曜基础上还列罗睺、计都、紫炁、月孛；本页按十一曜名录收录，不把不同文本归并为同一固定表。';
  role=`十一曜星神名录成员，属于${slot}。来源确认其星神名位，不支持补造独立生平或跨系统神职。`;
  duty=`主管范围：十一曜名录中的${slot}星曜；具体禳解职能以相应科仪原文为准。`;
  story=[`星曜位置：${slot}`,`名数说明：此为十一曜版本；九曜、七曜另有各自文本背景，不能视为道教唯一星神总表。`];baseSources.push('elevenLuminariesIndex');
 }else if(kind==='三垣帝座星君（《灵宝领教济度金书》版本）'){
  origin=`名号据《灵宝领教济度金书》卷六三垣帝座星君名目；本条对应${slot}。`;
  history='三垣星区分别为紫微垣、太微垣、天市垣；该道书将三垣帝座列为神谱名位。帝座三名只是所据仪式神谱的代表性条目，不等于三垣内全部星官名单。';
  role=`三垣帝座星君之一，对应${slot}。此分组用于记录星区名位，不据此排列三垣之间的固定高低。`;
  duty=`主管范围：${slot}帝座名位；具体职掌未在所据段落单列。`;
  story=[`星区：${slot}`,`名录边界：该卡记录三垣帝座代表名位，不声称已穷尽三垣全部星官。`];
 }else if(kind.startsWith('三十六雷名目')){
  origin=`${name}见于《玉枢经籥》卷二传录的三十六雷名目，列${slot}。同一段末又质疑“世传三十六雷”，说明名录本身存在版本与传录问题。此名是雷法神谱中的名目，不能直接当作有独立生平的历史人物。`;
  history='《九天应元雷声普化天尊玉枢宝经集注》写九天应元雷声普化天尊总司五雷、运心三界；雷师皓翁是雷司重臣，向天尊请问雷府制度。经注把雷霆写作传达天令、调度风雨、赏善罚恶并推动生发的力量。三十六雷名目处在这套雷府秩序中；经文没有逐名分配三十六种独立职务。';
  role=`${name}是雷部三十六雷名目中的${slot}。本条依据该名录说明其在雷法神谱中的位置；名号线索为：${position}。这条线索按名称用字说明意象，不等同原典明确规定的专属职能。`;
  duty='雷部整体奉雷祖敕令行雷，相关道经把雷霆用于风雨调度、斩邪、赏善罚恶与生发万物。本名目没有独立职掌记载。';
  story=[`名号线索：${position}`,`雷府叙事：经文写雷师皓翁向天尊询问雷府诸司的职责，天尊说明玉霄府统辖内院、中司、四府六院与诸有司，雷令由各司分职执行。经注还写雷帝面前列三十六面雷鼓，行雷法时击鼓，雷公雷神随声发动。这是整组雷神的出令叙事，文本没有单讲${name}个人故事。`];
  baseSources.push('thunder36Text');
 }else{
  origin=`名号依据${kind}相关道教资料；底稿记录其名目与${slot}位置。`;
  history='现有资料支持该神名录及支系归属；尚未提供可核实的独立人物生平时，不推定其历史原型。';
  role=`在${kind}中列于${slot}；个人职掌以来源明确记载为限。`;
  duty='主管范围：现有来源未单独说明个人专职，按其所在神群身份理解。';
  story=[`名录位置：${slot}`,`证据边界：所据来源未列个人生平或更细职掌，后续有原典资料再补。`];
 }
 const periodByKind={
  '三十二天帝':'经籍名录记载；文本断代与具体讳号异文待据版本考订',
  '五方五帝':'古代五方观念进入道教神谱；各文本对应关系有异说',
  '北斗七元与辅星':'古代北斗星辰崇拜，后纳入道教星辰与本命信仰',
  '南斗六司':'道教星官传统；底稿据《上清经》与永乐宫壁画资料',
  '二十八宿星君':'古代二十八宿体系，后在道教星神传统中人格化',
  '六十甲子太岁（一个宫观流传版本）':'干支纪年与值年太岁信仰；个人姓名依名录版本',
  '五曜星神':'古代行星观测与五行配属进入道教星神名录',
  '四象星神':'古代四方星象分区及其后续道教护卫信仰',
  '三十六天将（中国道教协会所载一版）':'道教护法神将名录传统；个人历史原型须逐一核实',
  '六丁六甲':'汉代已有相关役使记载，后纳入道教护法与禳灾科仪',
  '护法四帅':'道教护法神将传统；组合依经本有异',
  '全真七子':'金元以来全真道传承与后世祖师尊奉',
  '三茅真君':'茅山祖师传承传统；个人生平仍待原始史料核实',
  '道教祖师与仙真候选名录':'后世道教人物索引；个人时代与身份待专门来源核实',
  '五岳大帝':'古代山岳祭祀逐步纳入道教神仙体系',
  '四渎源王':'古代江河祀典与水神信仰；河名和封号随时代变化',
  '十殿阎王':'道教、佛教与民间冥府观念交融发展，版本有异',
  '酆都与五方鬼帝':'道教冥府神谱与地方酆都叙事共同发展',
  '四值功曹':'道教科仪值守职司及后世天庭值班神传统',
  '十二元辰（《罗天大醮上品妙经》版本）':'道教醮仪中的十二地支元辰神名录',
  '十二宫神（《真武本传》星宫版本）':'古代星次进入道教神谱后的十二宫神君名录',
  '十一曜星君（《上清灵宝大法》版本）':'道教科仪所见十一曜星神传统；名数因文本而异',
  '三垣帝座星君（《灵宝领教济度金书》版本）':'道教科仪星神名录中的三垣帝座名位',
  '三十六雷名目（《玉枢经籥》传录本）':'《玉枢经籥》所传雷法名目；该文本对三十六雷名单本身提出疑问',
  '水府所属尊神':'道教斋醮神谱中的水府仪式传统'
 };
 return {origin,history,role,duty,story,sources:baseSources,period:periodByKind[kind]||'道教经典、科仪或宫观名录传统；个体时代待据具体来源核实'};
}
for(const roster of DAOIST_ROSTERS){
 roster.entries.forEach((entry,index)=>{
  const [rawName,slot,position]=entry;
  const name=roster.kind==='二十八宿星君'?[...rawName][0]+'宿星君':rawName;
  if(GODS.some(g=>g.name===name))return;
  const id='dao_'+[...name].map(ch=>ch.codePointAt(0).toString(16)).join('_');
  const narrative=daoNarrative(roster,name,slot,position,index);
  DAOIST_ADDITIONS.push({id,name,alias:roster.kind==='二十八宿星君'?`${slot.split('·').pop()} · 二十八宿`:`${name} · ${slot}`,title:roster.kind,system:'道教神系',tags:['道教神系'],period:narrative.period,domains:[roster.kind,'道教神谱'],symbols:['图像资料待补'],lead:roster.kind.startsWith('三十六雷名目')?'雷部名号 · 雷祖统辖的雷法秩序':`${slot} · ${position}`,origin:narrative.origin,history:narrative.history,role:narrative.role,duty:narrative.duty,story:narrative.story,note:roster.kind.startsWith('三十六雷名目')?'名号线索按字面说明，不等同原典规定的专属职掌。':`层级参照：第${roster.layer}层（${DAO_LAYER_TEXT[roster.layer]||'道教神谱参照层'}）。${roster.kind==='三十二天帝'?'帝讳有异体、缺字或待校处，页面保留底稿录文，不擅自校改。':''}${roster.kind==='道教祖师与仙真候选名录'?'底稿将此人物列为待核候选；此卡仅作检索入口，不将候选身份表述为已确认的统一神位。':''}${roster.kind.includes('太岁')?'六十位按干支轮值，此版本不构成永久上下级。':''}${roster.kind.includes('三十六天将')?'采用中国道教协会所载一版，个别字形待校。':''}`,sources:narrative.sources,related:(DAOIST_ROSTER_LINKS[roster.kind]||[]).filter(([target])=>GODS.some(g=>g.id===target)),region:'按所据经典或名录传统',rank:{label:`第${roster.layer}层参照`,scope:`${slot} · ${index+1}`},daoLayer:roster.layer,daoBranch:roster.kind,daoSubgroup:roster.kind==='三十二天帝'?['东方','南方','西方','北方'][Math.floor(index/8)]:roster.kind==='二十八宿星君'?slot.split('·')[0]:'',portraitPending:true,editorialStatus:'已按底稿建档；画像待补'});
 });
}
GODS.push(...DAOIST_ADDITIONS);
Object.assign(SOURCE,{
 quanzhenBiography:{title:'道教文化中心资料库 · 七真年谱',url:'https://zh.daoinfo.org/index.php?title=%E4%B8%83%E7%9C%9F%E5%B9%B4%E8%AD%9C&variant=zh-hans'},
 quanzhenHistory:{title:'中国社会科学网 · 全真七子与齐鲁文化',url:'https://www.nopss.gov.cn/GB/219506/219508/219521/14640044.html'},
 quanzhenGov:{title:'威海市人民政府 · 全真教创立故事',url:'https://www.weihai.gov.cn/art/2022/1/16/art_58817_2784576.html'},
 thirtySixGenerals:{title:'中国道家养生网所录三十六天将名录与异名',url:'https://daoys.net/yangsheng/wudangwenhua/daojiaoshenxian/2016/0703/4169.html'},
 fourRiversText:{title:'《道法会元》卷三 · 四渎水府神系',url:'https://daozang.app/text/KR5g0029/juan/3/'},
 thirtyTwoText:{title:'道教文化中心资料库 · 三十二天帝名录',url:'https://zh.daoinfo.org/index.php?title=%E9%A1%AF%E5%AE%9A%E6%A5%B5%E9%A2%A8%E5%A4%A9%E5%B8%9D&variant=zh-hans'},
 taisuiList:{title:'三清宫 · 六十甲子太岁星君名录及异名',url:'https://www.sanching.org.tw/me70'}
});
const DAOIST_CANDIDATE_PROFILES={
 '葛洪':{origin:'葛洪（283—343）是东晋道教学者、炼丹家，著《抱朴子内篇》讨论神仙、金丹、符箓和养生。后世道教尊为葛仙翁、葛洪真人；他与三国吴道士葛玄不是同一人。',history:'葛洪出身江南士族，经历西晋末年动乱，曾任官并长期撰述。其《抱朴子》是研究早期道教神仙思想和炼丹术的重要文本。后世葛洪信仰与罗浮山、炼丹传说相连。',role:'历史身份是道教学者和炼丹术作者；后世尊为仙真、丹道祖师。神格尊奉不应替代其可考的著述和时代背景。',story:['《抱朴子》与炼丹','《抱朴子内篇》论证神仙可学，并记载金丹、守一、导引等方术。后世把作者葛洪奉为仙人，罗浮山遗迹和炼丹传说进一步连接其著作与神仙形象。'],sources:['daoInfoImmortals','masterPengzu']},
 '魏伯阳':{origin:'魏伯阳是传统上归名于《周易参同契》的东汉方士，后世尊为丹经祖师。其生平资料有限，作者年代、籍贯和文本层累仍有学术讨论，不宜将传记传说写成定论。',history:'《周易参同契》以《周易》象数、阴阳变化和炼丹术语解释修炼，被后世内丹、外丹传统反复注释。魏伯阳的仙传故事主要说明丹经的作者权威，历史传记与经典影响要分别记录。',role:'象征易学与炼丹传统的结合，是后世丹道尊奉的重要祖师；现存材料不足以确认统一的个人神职。',story:['《参同契》传承','后世丹家以《周易参同契》为重要经典，借阴阳、卦象和火候说明炼丹。魏伯阳作为经典归名作者进入祖师谱系，但这不能证明所有传文均出自同一时期、同一作者。'],sources:['daoInfoImmortals']},
 '陈抟':{origin:'陈抟（约871—989）是五代至北宋初年的隐士和道士，长期活动于华山。史传记其通易学、善睡养生；后世道教又尊为希夷祖师，并将多种易图、内丹传统与其相连。',history:'陈抟经历唐末、五代和宋初，曾受后周、宋廷召见而不仕。华山隐居、易学著述和睡功传说共同形成其形象；《无极图》等归属存在版本与学术考辨。',role:'历史上以隐逸、易学和养生闻名；后世为道教易学、内丹传统祖师。不能把后世托名著作未经考证地全部列为亲撰。',story:['华山隐居','陈抟拒绝入仕、隐居华山的事迹见于宋代史传。后世把他与《无极图》、太极图传承及睡功相连，形成兼具隐士、易学家与仙真的人物形象。'],sources:['daoInfoImmortals']},
 '刘海蟾':{origin:'刘海蟾又称刘操、海蟾子，是五代至宋初道士传说人物，后世尊为内丹祖师和全真北五祖之一。其生平常与燕地官员刘操相连，但史料和仙传叙述并不完全一致。',history:'仙传讲刘海蟾遇钟离权点化，弃官修炼；金蟾、钱串和“刘海戏金蟾”则是后世民间财神故事。全真道把他纳入祖师谱系，南北五祖名单的组合随道派传承而异。',role:'内丹祖师和全真祖师传承成员；民间形象又被赋予招财纳福寓意。祖师谱系与财神故事是不同的历史层次。',story:['金蟾与修道','刘海蟾仙传以弃官学道讲修炼，民间“刘海戏金蟾”则以钱串、金蟾表达招财。两种故事共享姓名，却承担不同的宗教和民俗意义。'],sources:['daoInfoImmortals']},
 '王重阳':{origin:'王重阳（1112—1170）是金代道士，全真道创始人。原名中孚，字允卿，出家后改名嚞，号重阳子；在山东传教并收全真七子。',history:'王重阳在终南山修道，金大定七年（1167）东行山东，度化马钰、谭处端、刘处玄、丘处机、王处一、郝大通、孙不二。其教法强调内丹修炼、清静和儒释道三教合一，弟子扩展出全真各支派。',role:'全真道创教祖师和传教者，不是天庭行政神职。后世尊其为重阳祖师，七真谱系由其师徒传承形成。',story:['山东传教与七真','王重阳在胶东传教并度化七名弟子，弟子各自弘道、建立支派。这个师徒网络使全真道从个人修炼传统发展为有宫观、经典和教团组织的宗派。'],sources:['daoInfoImmortals','quanzhenBiography','quanzhenGov']},
 '张伯端':{origin:'张伯端（984—1082，生年另有异说）是北宋道士，号紫阳真人，传统上归著《悟真篇》。南宗道教尊其为初祖，后世将其列入南五祖。',history:'张伯端活动于北宋，曾任地方小吏，后转向修道。其《悟真篇》以诗词阐述内丹修炼，影响宋元以来丹道。南宗五祖名单和传承次序为后世法脉建构，不同道派说法有异。',role:'内丹经典作者和南宗祖师；其主要影响来自丹法著述，而非天界官职。',story:['《悟真篇》','《悟真篇》借铅汞、阴阳、火候等术语讨论内丹，后世注家不断解释其修炼方法。张伯端由此被奉为南宗祖师，经典流传比神异传记更能说明其影响。'],sources:['daoInfoImmortals']}
};
for(const god of GODS.filter(g=>g.daoBranch==='道教祖师与仙真候选名录')){const profile=DAOIST_CANDIDATE_PROFILES[god.name];if(profile){Object.assign(god,profile);god.sources=[...new Set([...(god.sources||[]),...(profile.sources||[])])];god.note='历史人物、经典作者与后世祖师尊奉分别记录；法脉名单按道派版本理解。';}}
const DAOIST_ROSTER_ENRICHMENT={
 '三十二天帝':g=>{const slot=g.rank?.scope?.split(' · ')[0]||g.lead.split(' · ')[0],direction=g.daoSubgroup,order=(slot.match(/第\d+天/)||[])[0]||'';g.history=`《度人经》以四方各八天组织三十二天界，每一天配置一位天帝。${g.name}位于${direction}${order}，所主天名为“${slot}”。这条记录说明灵宝经教如何用方位、天名和帝讳构造宇宙层级。`;g.duty=`在《度人经》名录中为${slot}之主帝；其职责是作为该天界的统御尊神。经文未为每位天帝另写独立传记。`;g.story=[`${direction}${order}：${slot}`,`灵宝宇宙图景把三十二天分为四方，每方八重。斋醮存思时诵请诸天帝，构成道士上达天界、普度三界的仪式宇宙；${g.name}是其中这一重天的主名。`];g.sources=[...new Set([...g.sources,'thirtyTwoText'])];},
 '五方五帝':g=>{const d=g.rank?.scope?.split(' · ')[0]||g.lead.split(' · ')[0],map={东方:'青、木、春、生发',南方:'赤、火、夏、长养',中央:'黄、土、四时之中、统摄',西方:'白、金、秋、收敛',北方:'黑、水、冬、闭藏'},key=Object.keys(map).find(x=>d.includes(x))||'中央';g.history=`五方帝把方位和五色、五行、四时配成一组宇宙分类。${g.name}在所据名录中对应${d}，相应观念为${map[key]}；五帝是同组方位神，不是五位有共同传记的历史人物。`;g.duty=`对应${d}帝位及其方位秩序；这一组以五方、五色和五行配属表达天地运行，组内并列。`;g.story=[`方位与配属：${d}`,`传统以五方区分天地秩序，并将${map[key]}相配。五帝名号用于斋醮、祈禳和宇宙方位叙述；所据名录没有为${g.name}记载独立神迹。`];},
 '四渎源王':g=>{const s=g.rank?.scope||g.lead,river=s.includes('淮')?'淮水':s.includes('江')?'长江':s.includes('黄河')?'黄河':'济水',source=s.includes('淮')?'桐柏山':s.includes('江')?'岷山':s.includes('黄河')?'昆仑':'王屋山';g.history=`古典“四渎”指江、河、淮、济四条重要水系。《道法会元》将${river}列入水府神系，并记录传统发源地为${source}。源王名位把国家河川祀典转入道教斋醮神谱。`;g.duty=`作为${river}水神，所辖关系依古代水系和祀典理解。古河道与现代水系不完全相同，地方祭祀范围须据流域资料核对。`;g.story=[`${river}源王`, `古人将江、河、淮、济称作四渎，视为通海大川。《道法会元》为${river}配置源王并记发源、庙祀地点；这体现水域神格与具体地理相连。`];g.sources=[...new Set([...g.sources,'fourRiversText'])];},
 '六十甲子太岁（一个宫观流传版本）':g=>{const stemBranch=g.rank?.scope?.split(' · ')[0]||'',pair=stemBranch.replace('太岁',''),number=g.rank?.scope?.match(/第(\d+)/)?.[1];g.history=`${g.name}是该宫观版本配置给${pair}年的值年太岁。六十甲子由十天干与十二地支循环组合，六十年一周；太岁姓名是仪式名录中的神名，不等于已核实的历史人物。`;g.duty=`轮值${pair}年，信众在岁首或太岁诞期礼斗祈安。轮值关系只对应干支年份，不表示个人永久辖区或上下级。`;g.story=[`${pair}值年`,`这套太岁名录把${g.name}配给${pair}。六十甲子轮完一周后回到甲子，姓名与干支的对应因宫观版本而异，页面保留所据版本并列出异名来源。`];g.sources=[...new Set([...g.sources,'taisuiList'])];},
 '北斗七元与辅星':g=>{const star=(g.alias.match(/天枢|天璇|天玑|天权|玉衡|开阳|摇光|左辅|右弼/)||[])[0]||g.rank?.scope||'',name=(g.alias.match(/贪狼|巨门|禄存|文曲|廉贞|武曲|破军/)||[])[0]||'';const ordinal={天枢:'第一星',天璇:'第二星',天玑:'第三星',天权:'第四星',玉衡:'第五星',开阳:'第六星',摇光:'第七星'}[star]||'辅弼星';g.history=`北斗七元把天枢、天璇、天玑、天权、玉衡、开阳、摇光七个星位人格化。${g.name}对应${star}${name?`、尊号${name}`:''}，处在北斗星群的${ordinal}位置；道教经法再把七星与本命、寿算和禳灾仪式联系起来。`;g.duty=`属于北斗${star}星位${name?`（${name}）`:''}，参与北斗整体的延生、禳灾和本命守护信仰。辅星左辅、右弼不计入七元主星次序。`;g.story=[`北斗位置：${star}`,`北斗七星可用来辨方向、定季节。道教把星位转为星君名号，并在拜斗科仪中为信众本命祈安。${g.name}的具体位置可由尊号与星位对应；辅星承担补充配位，不另立第八、第九星位。`];},
 '南斗六司':g=>{const office=(g.name.match(/司命|司禄|延寿|益算|度厄|上生/)||[])[0]||'',detail={司命:'记录命籍与生命禄命',司禄:'掌理禄籍与福分',延寿:'祈延年寿',益算:'增益寿算',度厄:'消解灾厄',上生:'主生籍与转生'}[office]||'按六司名目行职';g.history=`南斗六星被道教星神传统编为六司，形成与北斗相对的斗府名录。${g.name}列在${office}位，职名含义为${detail}。六司职名见于道教星神材料，不是六个历史人物的传记。`;g.duty=`${office}，即${detail}。这是南斗六司科仪名录为该位配置的职司；具体仪式按所用经本执行。`;g.story=[`${office}星位`,`南斗六司名录依星位列司命、司禄、延寿、益算、度厄、上生。${g.name}对应${office}，道士在延生、禳厄仪式中礼请南斗；这项职司来自星神名目，不是根据姓名字面推断。`];},
 '二十八宿星君':g=>{const slot=g.rank?.scope?.split(' · ')[0]||g.lead.split(' · ')[0],parts=slot.split('·'),quadrant=parts[0]?.trim()||'',mansion=parts[1]?.trim().replace('宿','')||g.name.replace('宿星君',''),number='角亢氐房心尾箕斗牛女虚危室壁奎娄胃昴毕觜参井鬼柳星张翼轸'.indexOf(mansion)+1,n=number>0?(number-1)%7+1:0,animals={角:'木蛟',亢:'金龙',氐:'土貉',房:'日兔',心:'月狐',尾:'火虎',箕:'水豹',斗:'木獬',牛:'金牛',女:'土蝠',虚:'日鼠',危:'月燕',室:'火猪',壁:'水貐',奎:'木狼',娄:'金狗',胃:'土雉',昴:'日鸡',毕:'月乌',觜:'火猴',参:'水猿',井:'木犴',鬼:'金羊',柳:'土獐',星:'日马',张:'月鹿',翼:'火蛇',轸:'水蚓'},animal=animals[mansion]||'';g.history=`${g.name}对应二十八宿中的${mansion}宿，是${quadrant}七宿中的第${n}宿。古代天文学以二十八宿标记天区和月亮运行位置，道教将宿区人格化为星君；${g.name.replace('宿星君','')}${animal}是所采星神名号。`;g.duty=`作为${mansion}宿星君，对应${quadrant}天区的这一星宿位置。道教星官体系把二十八宿用于周天分区和星辰科仪；来源未给本宿单列与整组不同的专职。`;g.story=[`${quadrant}第${n}宿：${mansion}`,`二十八宿每方七宿，合围周天。${mansion}宿与${quadrant}相配，在古代用来标识月行天区，进入道教神谱后才成为星君名位。该版本称其为${g.name.replace('宿星君','')}${animal}；这是星宿神号，不是个人传记。`];},
 '六丁六甲':g=>{const slot=g.rank?.scope?.split(' · ')[0]||'',stem=slot.split('·')[0]||'',cycle=stem.endsWith('丁')?'六丁':'六甲',branch=stem.slice(-1),gender=cycle==='六丁'?'阴干丁神':'阳干甲神',role=cycle==='六丁'?'丁神及其玉女配属':'甲神将及其护卫配属';g.history=`${g.name}列在${cycle}名录中，对应${stem}。六丁、六甲源于干支方术和遁甲传统，后纳入道教符箓、召将与禳灾科仪；不同经典的姓名、五行将号和玉女配属有异。`;g.duty=`作为${stem}的${gender}，属于${cycle}护法神将群。道教法术传统将六丁六甲用于护身、禳灾、制伏鬼神和行法召将；本条记录干支名位，不附会历史生平。`;g.story=[`${stem}神位`,`六丁六甲以天干配将，${branch}支确定本名在该组中的位置。常用一版给${stem}配置${g.name}，另有经本采用不同名讳；道士以符箓或咒法召请整组神将，职能来自仪式系统。`];},
 '五曜星神':g=>{const map={'岁星星君':['木星','木','约十二年运行一周天，古代用于纪岁'],'荧惑星君':['火星','火','因颜色和运行变化而得占候之名'],'镇星星君':['土星','土','古代称填星或镇星，约二十八年运行一周天'],'太白星君':['金星','金','晨见称启明、昏见称长庚'],'辰星星君':['水星','水','常见于晨昏近太阳处']},[planet,element,astro]=map[g.name]||['行星','五行之一','进入道教星辰名录'];g.history=`${g.name}对应可见行星${planet}，传统配属${element}。古人长期观测其亮度、颜色和运行周期，形成五曜占候；道教再把行星尊为星君，纳入星辰科仪。`;g.duty=`作为${planet}神格，关联${element}及其星曜运行。五曜配属用于传统宇宙分类和斋醮星神名录，不推断个人性格、命运或单独行政职责。`;g.story=[`${planet}与${element}`,`${astro}。${g.name}保留行星天体的古代观测名和道教尊号；天体、五行配属和神格是三个相连但不同的解释层次。`];},
 '四象星神':g=>{const map={'青龙星君':['东方','苍龙七宿','春季'], '白虎星君':['西方','白虎七宿','秋季'], '朱雀星君':['南方','朱雀七宿','夏季'], '玄武星君':['北方','玄武七宿','冬季']},[direction,group,season]=map[g.name]||['相应方位','四象星区','对应季节'];g.history=`四象把周天划为四方星区，每区配七宿和一种天象动物。${g.name}对应${direction}${group}，并与${season}相配；它首先是星区标识，后成为道教护卫神象。`;g.duty=`象征${direction}星区及${group}，在方位观念中承担护卫和镇守意涵。此项是四象的整体象征，不等同一个单独天庭官职。`;g.story=[`${direction}${group}`,`二十八宿按方位组成四组：苍龙、玄武、白虎、朱雀。${g.name}是${direction}${group}的拟人化尊名，和所在七宿共同标记天空区域；图像上的神兽形态来自星象想象。`];},
 '三十六雷名目（《玉枢经籥》传录本）':g=>{const slot=g.rank?.scope?.split(' · ')[0]||'',old=g.story?.[0]||'';g.history='雷部经注将雷霆写成奉天行令的神司体系：雷师皓翁向普化天尊请问雷府制度，天尊说明玉霄府内院、中司、四府六院和诸有司各有职掌。三十六雷名目置于这一雷府想象中；传录者同时质疑世传名单，说明文本本身保留校勘问题。';g.duty='作为《玉枢经籥》传录名录中的雷部名目，随雷府整体响应天尊法令。经注没有把风雨、斩邪、赏善罚恶等整组雷部职能逐一分配给每一个雷名。';g.story=[`雷府名目：${slot}`,`《玉枢宝经集注》描写雷师皓翁请问雷府诸司，天尊说明四府六院各司其职，并列三十六面雷鼓，击鼓时雷神奉令运行。${old.replace(/^名号线索：/,'')}。此处说明的是名录位置和雷府仪式背景，不是${g.name}的个人传记。`];},
 '全真七子':g=>{const biographies={'马钰':'山东宁海人，号丹阳子。王重阳弟子，王重阳逝后在终南祖庭传教，后被尊为遇仙派祖师。','谭处端':'山东宁海人，号长真子。随王重阳修道，后弘传全真教，形成南无派传承。','刘处玄':'山东东莱人，号长生子。曾任全真教掌教，传教著述，后世形成随山派。','丘处机':'山东栖霞人，号长春子。创全真龙门派，曾应成吉思汗之召西行，劝其止杀并讲养生。','王处一':'山东宁海人，号玉阳子。王重阳弟子，长期在山东传教，后世归入嵛山派。','郝大通':'山东宁海人，号广宁子、太古子。早年研习易学卜筮，后从王重阳修道，形成华山派。','孙不二':'山东宁海人，号清静散人。原为马钰之妻，随王重阳出家修道，后世尊为清静派祖师。'};g.origin=`${g.name}（${g.alias.split('·')[0].trim()}）是金代全真道祖师王重阳的七名弟子之一。${biographies[g.name]||''}`;g.history=`全真七子是十二世纪全真道扩展的核心人物，王重阳去世后各自在山东及北方传教，逐渐形成遇仙、南无、随山、龙门、嵛山、华山、清静等支派。${biographies[g.name]||''}他们是历史上的道士，后世再被神格化为北七真。`;g.duty=`作为全真道传承祖师，${g.name}的主要影响是弘道、收徒和形成法脉；祖师身份不等于天庭官职。${biographies[g.name]||''}`;g.story=[`${g.name}与全真传承`,`王重阳的弟子各自传教，形成不同全真支派。${biographies[g.name]||''}本条把生平、支派传承和后世祖师尊奉分开记录。`];g.sources=[...new Set([...g.sources,'quanzhenBiography','quanzhenHistory'])];},
 '三十六天将（中国道教协会所载一版）':g=>{const biog={殷郊:'殷郊在道教雷法和民间传说中有太岁元帅、护法神将身份；与《封神演义》中的殷郊故事相互影响。',关羽:'关羽是三国历史人物，后世封号、地方祀典和道教护法传统使其进入神将名录。',温琼:'温琼又称温元帅，地方传说和道教雷法奉为护法神将，形象与温州一带温元帅信仰有关。',赵公明:'赵公明由早期瘟神、护法形象发展为玄坛元帅和财神；进入天将名单时体现护法身份。'};g.history=`中国道教协会所录这一版将${g.name}列为${g.rank?.scope||g.lead}。${biog[g.name]||'现有名录只确认其为护法将群成员，未为该名另载可以核对的个人传记；名单成员不可由姓名字面补造故事。'}三十六将组合及异体字在其他名录中有差异。`;g.duty=`在所据版本中作为三十六天将成员，参与道场护法、禳灾和奉令行法。${biog[g.name]||'该名录没有单列个人专职。'}`;g.story=[`${g.name}在三十六将中的位置`,`该名单将天将按序排列，功能是记载一支护法神将群。${biog[g.name]||'对这一名号，当前可确认的是名录身份；没有可靠独立传记，故不编写个人经历。'}名单序次不等同所有道派的统一神阶。`];g.sources=[...new Set([...g.sources,'thirtySixGenerals'])];},
 '酆都与五方鬼帝':g=>{if(g.name==='酆都大帝')return;const direction=g.name.replace('鬼帝','');g.history=`${g.name}属于道教冥府神谱中的五方鬼帝名目，按${direction}方位构成阴府的地域秩序。五方编组与方位宇宙观相应；不同道书所列姓名、治所和职权不同，本条记录方位尊格，不把异本拼成一份履历。`;g.duty=`作为${direction}方鬼帝，处在五方阴司名录中，表示该方位的冥界神权。具体辖山、属吏和个人名号须按相应经本核对。`;g.story=[`${direction}方鬼帝`,`五方鬼帝把冥界按东、南、西、北、中组织起来，呈现道教神谱把地理方位用于阴府秩序的方式。本站条目对应${direction}方；不同文本列出的鬼帝姓名并不一致。`];},
 '四值功曹':g=>{const slot=g.rank?.scope?.split(' · ')[0]||g.lead.split(' · ')[0],map={年值:'按岁次递换，传达年度章奏',月值:'按月份轮值，记录月令事务',日值:'按日轮值，传达当日祈告',时值:'按时辰轮值，随科仪传令'},meaning=map[slot]||'按时间轮值并传达科仪文书';g.history=`四值功曹把天庭传令、值守职司分为年、月、日、时四个时间尺度。${g.name}对应${slot}，是按时间任职的神吏称谓，不是有固定姓名的历史人物。`;g.duty=`负责${slot}时段值守，按科仪传统传达章奏、记录时序事务；职名所示范围为${meaning}。个人名讳随经本和文学故事变化。`;g.story=[`${slot}功曹`,`四值功曹按年、月、日、时轮班，类似道教科仪中的时间值守神吏。${g.name}的身份由“${slot}”说明，指当期执事位置，不表示个人永久管辖某类信众。`];},
 '水府所属尊神':g=>{g.origin='水府扶桑大帝见于《上清灵宝大法》所载斋醮神谱，是水府仪式神班中的尊神名号。水府是道教水域神灵与水官职司的系统称谓，不等同四海龙王或北阴冥府。';g.history='道教斋醮常按天界、地府、水府组织奉请神班；扶桑大帝在所据科仪中以水府尊神身份出现。现存条目说明的是科仪名位，并未为其提供独立传记或稳定跨派谱系。';g.duty='作为水府神班尊神，在相关斋醮中接受奉请；具体辖域、属神和职掌以所用科仪原文为准，不推定其统领所有江河湖海。';g.story=['水府神班','斋醮仪式把水府神灵列入奉请系统，以处理与水域、亡魂和禳解相关的科仪事务。扶桑大帝在本条所据名录中占水府尊位，记录的是仪式身份，不是个人传记。'];},
 '三茅真君':g=>{const bios={'茅盈':'茅盈为三茅君传说中的长兄，尊称大茅君。茅山传承称其入句曲山修道，构成茅山祖庭叙事的核心。','茅固':'茅固为茅盈之弟，尊称中茅君；传说随兄修道于句曲山，在三茅君群中居中位。','茅衷':'茅衷为茅盈之弟，尊称小茅君；茅山传说称其与兄长同修并列入仙班。'};const bio=bios[g.name]||'';g.origin=`${g.name}是茅山三茅真君之一。${bio}三茅君的年代和升仙事迹来自茅山道教传说，不能视为已有同时代史料证实。`;g.history=`茅山传统以茅盈、茅固、茅衷三兄弟解释茅山仙真和句曲洞天的来源。${bio}后世上清道派以三茅君为祖师神群，地方志、宫观和道书不断扩展其传说。`;g.duty=`作为茅山祖师神群成员，${g.name}护持茅山道法与句曲洞天。大茅、中茅、小茅是三兄弟在传承中的称号，不是道教官僚体系里的职务。`;g.story=[`${g.alias.split('·')[0].trim()}传说`,`三茅君传说把茅山地名、洞天和祖师谱系联系起来。${bio}三人并列受奉，故事重点是茅山道法传承和山岳圣迹。`];},
 '十二元辰（《罗天大醮上品妙经》版本）':g=>{const slot=g.rank?.scope?.split(' · ')[0]||g.lead.split(' · ')[0],branch=slot.split('·')[0],animal=slot.split('·')[1]||'',hour={子:'夜半',丑:'鸡鸣',寅:'平旦',卯:'日出',辰:'食时',巳:'隅中',午:'日中',未:'日昳',申:'哺时',酉:'日入',戌:'黄昏',亥:'人定'}[branch]||'对应时辰';g.history=`《罗天大醮上品妙经》将十二元辰按十二地支编组。${g.name}对应${branch}支、${animal}，同时落在古代时辰${hour}；这套神名用于醮仪的岁时、时辰配属。`;g.duty=`对应${branch}支与${animal}，代表十二元辰轮值系统中的这一时辰/地支位置。经文把十二位作为整体奉请，并未为每一位另立个人传记。`;g.story=[`${branch}支元辰`,`十二地支既纪年，也纪月、日和时辰；${branch}对应${animal}，${g.name}是该配属在所据斋醮文本中的神名。生肖对应是传统历法分类。`];},
 '十二宫神（《真武本传》星宫版本）':g=>{const slot=g.rank?.scope?.split(' · ')[0]||g.lead.split(' · ')[0],part=slot.split('·'),branch=part[0]||'',palace=part[1]||'',name=g.name.replace('神君',''),months={玄枵:'十一月至十二月',星纪:'十二月至正月',析木:'正月至二月',大火:'二月至三月',寿星:'三月至四月',鹑尾:'四月至五月',鹑火:'五月至六月',鹑首:'六月至七月',实沈:'七月至八月',大梁:'八月至九月',降娄:'九月至十月',娵訾:'十月至十一月'}[name]||'相应季节区间';g.history=`${g.name}对应${branch}的古代星次“${name}”，所采《真武本传》版本又配作${palace}。十二次是沿黄道划分天区的中国古代星占框架，后来被人格化为宫神；它与现代占星解释须分开。`;g.duty=`在该版本星宫名录中守${branch}宫、对应${name}天区（传统历次约为${months}）。现存材料没有为此宫神另列个人故事或命运断语。`;g.story=[`${branch}宫：${name}`,`古代十二次把太阳周年视运动所经天区分段，供历法和星占使用。${g.name}把这一星区分类转为道教神名；${palace}是本传采用的宫名配对，异本另有写法。`];},
 '十一曜星君（《上清灵宝大法》版本）':g=>{const map={'罗睺星君':['罗睺','日月交会北交点的传统占星名','交初'], '计都星君':['计都','日月交会南交点的传统占星名','交中'], '天一紫炁道星真君':['紫炁','道教历法和星占中的紫炁暗曜','紫炁'], '太一月孛彗星真君':['月孛','传统星占中的月孛暗曜','月孛']},[designation,meaning,slot]=map[g.name]||[g.name,'十一曜中的一个曜名','对应曜位'];g.history=`《上清灵宝大法》十一曜名录将${g.name}列作${slot}，对应${meaning}。十一曜是在日月五星之外扩展的仪式星神系统，各道书另有七曜、九曜名数。`;g.duty=`作为十一曜名录中的${designation}，参与相关星曜禳解科仪。该名称属于传统天文占星分类，不是历史人物。`;g.story=[`${slot}名位`,`古代星占把日月运行中的节点和特殊星象人格化为曜神。${g.name}按《上清灵宝大法》列入十一曜仪式名单；这一名数说明所据科仪版本，不可与其他七曜、九曜名录混为一个定本。`];},
 '三垣帝座星君（《灵宝领教济度金书》版本）':g=>{const map={'紫微垣帝座星君':['紫微垣','北极周围的天帝居所象征区'], '太微垣帝座星君':['太微垣','天区中的朝廷象征区'], '天市垣帝座星君':['天市垣','天区中的市场与城邑象征区']},[wall,meaning]=map[g.name]||[g.name,'三垣中的星区'];g.history=`古代天文学把北天分为紫微垣、太微垣、天市垣三大星区。${g.name}对应${wall}，其帝座名位见于《灵宝领教济度金书》神谱；这是三垣的代表神位，不是该垣全部星官。`;g.duty=`对应${wall}帝座，象征${meaning}。科仪名录只列代表性帝座名位，未在所据段落为其另派职司。`;g.story=[`${wall}帝座`,`三垣以天区组织天廷想象：${meaning}。道书将帝座星位编入斋醮神谱，形成星象与仪式神名的连接；帝座名称不代表整垣只有一位星官。`];}
};
for(const god of GODS.filter(g=>g.system==='道教神系'&&g.daoBranch)){const enrich=DAOIST_ROSTER_ENRICHMENT[god.daoBranch];if(enrich)enrich(god);}
const DAOIST_ORIGIN_CONTEXT={
 '三十二天帝':g=>{const slot=g.rank?.scope?.split(' · ')[0]||'',direction=g.daoSubgroup,order=(slot.match(/第\d+天/)||[])[0]||'';g.origin=`${g.name}是灵宝经教宇宙图景中的天界主帝。三十二天按东、南、西、北四方各分八重，每一天有天名、帝讳与相应神界。该尊格来自道教经教构建的多层天界，不是历史人物。${direction}${order}，主${slot}。`;},
 '五方五帝':g=>{const d=g.rank?.scope?.split(' · ')[0]||'',map={东方:'青帝，配木与春',南方:'赤帝，配火与夏',中央:'黄帝，配土与四时中位',西方:'白帝，配金与秋',北方:'黑帝，配水与冬'},key=Object.keys(map).find(x=>d.includes(x))||'中央';g.origin=`五方五帝从古代方位、五色、五行和四时观念发展而来，并进入道教斋醮神谱。${g.name}属于${d}，传统配属${map[key]}。五帝是宇宙方位尊神，不是五位具有共同历史生平的人物。`;},
 '南斗六司':g=>{const office=(g.name.match(/司命|司禄|延寿|益算|度厄|上生/)||[])[0]||'';g.origin=`南斗六司源于对南斗星区的观测和人格化：六星各配司命、司禄、延寿、益算、度厄、上生等职司。${g.name}对应${office}位。道教斋醮将其用于祈寿、延生与禳厄，所见是星官神职的形成，不是独立人物传记。`;},
 '六十甲子太岁（一个宫观流传版本）':g=>{const pair=g.rank?.scope?.split(' · ')[0]||'';g.origin=`太岁信仰将古代岁星、太岁方位、干支纪年和岁时禳祭结合，后发展成六十位轮值神将。${g.name}是所采宫观名录中对应${pair}年的太岁尊神。姓名和干支配属属于版本化仪式名录，不代表已核实的历史人物。`;},
 '三十六天将（中国道教协会所载一版）':g=>{g.origin=`三十六天将是道教护法神将的群体名录，汇合雷部神将、地方护法和后世受奉的历史人物。${g.name}列于所采三十六将版本的${g.rank?.scope||g.lead}。成员和次序因法本、宫观而异；只有可追溯到具体人物传记者才单独叙述生平。`;},
 '六丁六甲':g=>{const slot=g.rank?.scope?.split(' · ')[0]||'',group=slot.includes('六丁')?'六丁':'六甲';g.origin=`六丁六甲从干支方术和遁甲传统发展为道教护法神将。六甲按甲子、甲戌等阳干支配将，六丁按丁卯、丁丑等阴干支配将；道士后来在符箓、召将和禳灾科仪中奉请。${g.name}对应${slot}，名讳因经本而异。`;},
 '十殿阎王':g=>{const hall=g.rank?.scope?.split(' · ')[0]||'';g.origin=`十殿阎王由汉地冥府信仰逐步形成：佛教十王观念、道教地府官僚结构和民间亡者审判故事交融，形成分殿审理的十王系统。${g.name}在所采版本中位于${hall}。不同经忏和地方图像的王名、殿次并不完全一致。`;},
 '四值功曹':g=>{const slot=g.rank?.scope?.split(' · ')[0]||'';g.origin=`四值功曹从道教科仪的值守、传章职司发展为天庭神吏名目，按年、月、日、时轮班。${g.name}代表${slot}值守岗位。这里的名称是随时间更替的神职，不是一位固定姓名、固定生平的历史人物。`;},
 '十二元辰（《罗天大醮上品妙经》版本）':g=>{const slot=g.rank?.scope?.split(' · ')[0]||'',branch=slot.split('·')[0],animal=slot.split('·')[1]||'';g.origin=`十二元辰将十二地支及其生肖配属转为斋醮神名，用来表达岁时、时辰与个人本命的循环秩序。${g.name}对应${branch}支、${animal}，属于《罗天大醮》传统中的一位元辰神。此神格来自历法配属进入仪式神谱，不是独立传记人物。`;},
 '十二宫神（《真武本传》星宫版本）':g=>{const slot=g.rank?.scope?.split(' · ')[0]||'',palace=slot.split('·')[1]||'';g.origin=`十二宫神把中国古代星次、十二宫位和道教星神观念结合起来。${g.name}在所采《真武本传》版本对应${palace}，其宫名与次序用于描述天区运行和星占，不是现代西方占星中的个人性格判定。`;},
 '十一曜星君（《上清灵宝大法》版本）':g=>{const map={'罗睺星君':'传统星占中的日月交会节点','计都星君':'传统星占中的日月交会节点','天一紫炁道星真君':'中国星占所称的紫炁暗曜','太一月孛彗星真君':'中国星占所称的月孛暗曜'},meaning=map[g.name]||'特殊曜星名';g.origin=`道教星曜科仪在日月五星之外还配置罗睺、计都、紫炁、月孛等暗曜，合成十一曜神群。${g.name}对应${meaning}，反映古代天文占候和仪式星神的结合；不同道书另有七曜、九曜体系。`;},
 '三垣帝座星君（《灵宝领教济度金书》版本）':g=>{const map={'紫微垣帝座星君':'北极周围天区','太微垣帝座星君':'象征天廷朝会的天区','天市垣帝座星君':'象征城邑市井的天区'},area=map[g.name]||'三垣星区';g.origin=`中国古代天文学把北天划分为紫微垣、太微垣、天市垣，分别形成天帝居所、天廷朝会和城邑市井的星象意涵。${g.name}是道教科仪从${area}提取的帝座名位，属于星官神谱而非历史人物。`;}
};
for(const god of GODS.filter(g=>g.system==='道教神系'&&g.daoBranch)){const enrich=DAOIST_ORIGIN_CONTEXT[god.daoBranch];if(enrich)enrich(god);}
// A shared roster is a documented relation: connect adjacent entries while naming
// the exact roster context so co-listing is not mistaken for kinship or command.
for(const branch of [...new Set(GODS.filter(g=>g.system==='道教神系'&&g.daoBranch).map(g=>g.daoBranch))]){
 const peers=GODS.filter(g=>g.system==='道教神系'&&g.daoBranch===branch);
 peers.forEach((god,index)=>{
  const existing=new Set((god.related||[]).map(([id])=>id));
  for(const peerIndex of [index-1,index+1]){const peer=peers[peerIndex];if(!peer||existing.has(peer.id))continue;god.related.push([peer.id,`同列“${branch}”名录；相邻序次只依所采版本，不表示亲属或直属`]);existing.add(peer.id);}
 });
}
// 中国道教协会条目引《度星经》为二十八宿分别载有“字”；只作为尊号异称显示。
const twentyEightCourtesyNames={角:'君帝',亢:'君明',氐:'君上',房:'君真',心:'君贞',尾:'君利',箕:'君长',斗:'君子',牛:'君居',女:'君陈',虚:'君通',危:'君参',室:'君王',壁:'君婴',奎:'君时',娄:'君利',胃:'君明',昴:'君玉',毕:'君进',觜:'君明',参:'君成',井:'君节',鬼:'君居',柳:'君迁',星:'君明',张:'君府',翼:'君信',轸:'君乾'};
for(const god of GODS.filter(g=>g.daoBranch==='二十八宿星君')){
 const mansion=god.name.replace('宿星君',''),courtesy=twentyEightCourtesyNames[mansion];
 if(!courtesy)continue;
 god.alias=`${god.alias} · 字${courtesy}`;
 god.note=`${god.note||''}《度星经》引文另载本宿星君字${courtesy}；此为尊号异称，不替代常用宿名。中国道教协会条目西方一处作“昂宿”，本图按通行星名写“昴宿”，保留来源异文。`;
 god.sources=[...new Set([...(god.sources||[]),'twentyEightCanon'])];
}
const daoPersonSources={'张三丰':['masterZhang'],'彭祖':['masterPengzu'],'刘海蟾':['masterSouthernFive'],'王重阳':['masterWang'],'张伯端':['masterZhangBoduan']};
for(const god of GODS.filter(g=>daoPersonSources[g.name])){
 god.sources=[...new Set([...(god.sources||[]),...daoPersonSources[god.name]])];
 god.note=`${god.note||''}本条另附对应人物专题/宝诰来源；史传叙述、后世仙真尊奉与天庭神职分开理解。`;
}
const SYSTEMS = ['全部神明','道教','佛教','民间与本土源流'];
const RELATIONS = {
 dao: {name:'道教神系',subtitle:'宋以来斋醮神谱十层参照 · 自上而下',description:'本图依底稿采用宋以来若干斋醮科仪神谱归纳的十层结构，作为可追溯参照，不是道教统一颁布的唯一官阶表。三清并列，常见四御并列且位于三清之后；只有底稿明确的支系内部顺序才按次序展示。道派法脉、修行仙阶、地方神职是不同维度；同层分类不自动表示直属、隶属或高低。跨传统神祇只在条目中说明来源，不增加主分类。',groups:[
 {name:'第一层｜三清、四御与昊天尊神',detail:'三清为最高尊神且内部并列；常见四御位于其后、四御内部并列。六御及昊天尊神的组合按具体神谱版本区分。',ids:['yuanshi','lingbao','laojun','yuhuang','ziwei','gouchen','houtu','qinghua','changsheng','dongwanggong','xiwangmu'],names:['三清：元始天尊、灵宝天尊、道德天尊（太上老君）','常见四御：玉皇大帝、中天紫微北极大帝、勾陈上宫天皇大帝、承天效法后土皇地祇','扩展尊神：东王公、西王母、南极长生大帝、东极青华大帝；不插入四御内部排序']},
 {name:'第二层｜诸天帝、五方五老与三十二天帝',detail:'五方五帝同组并列。三十二天帝依四方八天和原典天名分组；讳名有异体与待校字，按底稿所选经典版本展示。',ids:[],names:['五方五帝：东方青帝灵威仰、南方赤帝赤熛怒、中央黄帝含枢纽、西方白帝白招拒、北方黑帝叶光纪','三十二天帝：东方八天郁䍀玉明、须阿那田、元育齐京、刘度内鲜、丑法轮、恬𢙓延、正定光、曲育九昌','南方八天：理禁上真、空谣丑音、重光明、摩夷妙辩、阿娄生、郁密罗千、龙罗菩提、宛黎无延','西方八天：开真定光、婆娄阿贪、招真童、萨罗娄王、闵巴狂、明梵光、勃勃蓝、飘弩穹隆','北方八天：慧觉昏、梵行观生、那育丑瑛、龙罗觉长、总监鬼神、眇眇行元、运上玄玄、大择法门','九天上帝先列神群入口；成员名录依具体经本补录，不臆造个人层级']},
 {name:'第三层｜日月星辰、斗府与星宿',detail:'斗府与星官按各自经典星位排列；北斗与南斗彼此并列，六十太岁按干支轮值，不是永久高低序列。',ids:['doumu','beidou','nandou','sun_god','moon_god','kuixing','wenchang','fuxing','luxing','shouxing','taisui','twenty_eight'],names:['日宫太阳帝君、月府太阴皇君；五曜：岁星、荧惑、镇星、太白、辰星','北斗七元按星位：贪狼、巨门、禄存、文曲、廉贞、武曲、破军；左辅、右弼为辅星','南斗六司：天府司命、天相司禄、天梁延寿、天同益算、天枢度厄、天机上生','二十八宿按四象分组：东方角亢氐房心尾箕；北方斗牛女虚危室壁；西方奎娄胃昴毕觜参；南方井鬼柳星张翼轸','六十甲子太岁：金辨、陈材、耿章、沈兴、赵达、郭灿、王清、李素、刘旺、康志、施广、任保、郭嘉、汪文、曾光、龙仲、董德、郑但、陆明、魏仁、方杰、蒋崇、白敏、封济、邹铛、潘佐、邬桓、范宁、彭泰、徐华、章词、杨仙、管仲、唐杰、姜武、谢太、卢秘、杨信、贺谔、皮时、李诚、吴遂、文哲、缪丙、徐浩、程宝、倪秘、叶坚、丘德、朱得、张朝、万清、辛亚、杨彦、黎卿、傅党、毛梓、石政、洪充、虞程（此为一种宫观流传版本）','文昌帝君、魁星、福禄寿星、九曜、十二元辰等按各自星神资料另列']},
 {name:'第四层｜三官三元与四圣护法',detail:'三官按上元一品、中元二品、下元三品排列；四圣护法按所选《道法会元》组合并列，不在组内排名。',ids:['tianguan','diguan','shuiguan','zhenwu'],names:['天官紫微大帝（赐福）→地官清虚大帝（赦罪）→水官洞阴大帝（解厄）','护法四帅：天蓬元帅、天猷元帅、翊圣真君、真武大帝（同组并列）']},
 {name:'第五层｜传经名师、祖师与仙真法脉',detail:'法脉传承和修行仙阶不是天庭行政职务；跨教派不比较高低。群组内部按各自传统并列或沿用底稿版本次序。',ids:['zhang_daoling','ge_xuan','xu_xun','sa_shoujian','sanmao','zhang_sanfeng','lvdongbin','lixian','zhongli','zhangguo','hexiang','lancaihe','hanxiang','caoguo','magu','pengzu'],names:['四大天师：张道陵、葛玄、许逊、萨守坚（并列）','全真七子：马钰、谭处端、刘处玄、丘处机、王处一、郝大通、孙不二（按底稿所引宝诰次序）','三茅真君：茅盈、茅固、茅衷（并列）；八仙：铁拐李、钟离权、吕洞宾、张果老、何仙姑、蓝采和、韩湘子、曹国舅（并列）','全真五祖/南五祖等名单有派别异说；葛洪、魏伯阳、陈抟等为仙真/祖师候选，须逐条补专门来源','仙阶（天仙、神仙、地仙、人仙、鬼仙）是修炼品位模型，不等同官职']},
 {name:'第六层｜雷部、风雨雷电与水府职司',detail:'按神职和科仪编制归类；雷部四府六院、将吏随道法版本；龙王等水神不因同属水域就构成统一家谱。',ids:['leizun','leigong','dianmu','fengbo','yushi','longwang','donghailong','nanhailong','xihailong','beihailong','mazu'],names:['九天应元雷声普化天尊为雷部主神；下设四府、六院及各道法所载雷将','风伯、雨师、电母与龙王、水府神依职司和经本分别记录','妈祖/天妃：民间海神信仰起源，后有道教经典、封号与宫观奉祀身份；来源层次在人物档案中并列说明']},
 {name:'第七层｜五岳、四渎、诸山与洞天福地',detail:'五岳同级并列；地方山川神按地域资料建档，不推导全国统一隶属关系。',ids:['dongyue','wuyue','mountain','hebo','watergod'],names:['五岳大帝：东岳泰山、南岳衡山、西岳华山、北岳恒山、中岳嵩山（并列；特定祀典称东岳为长时另记）','四渎：淮、江、河、济；五镇、四海及洞天福地仙官依具体地方志、祀典和经典展开']},
 {name:'第八层｜北阴酆都、冥府与水府所属神灵',detail:'酆都、五方鬼帝、十殿阎王与水府分支各自成系；不同版本的辖属和序次分开保存。',ids:['yanluo','shidian','pan_guan','heiwuchang','baiwuchang','niutou','mamian','mengpo'],names:['酆都大帝；五方鬼帝（东、南、西、北、中央，名号按文献版本）','十殿：秦广、楚江、宋帝、五官、阎罗、卞城、泰山、都市、平等、转轮王；序次依所选文本','水府扶桑大帝及属神独立成支，不与北阴系统合为一条隶属链']},
 {name:'第九层｜功曹、使者、天将与科仪役吏',detail:'列举的是科仪神班和职司名录；各经本名讳与编制有异。',ids:['wanglingguan'],names:['三十六天将（中国道教协会所载一版，异体/疑讹字按底稿保留）：蒋光、钟英、金游、殷郊、庞煜、刘吉、关羽、马胜、温琼、王菩、康应、朱彦、目魁、方角、耻通、邓郁光、辛汉臣、张元伯、陶元信、敬雷洁、毕宗远、赵公明、吴明远、李青天、梅天顺、熊光显、石远信、孔雷拮、陈元远、林大华、周青远、纪雷刚、崔志旭、江飞捷、驾天祥、高克','六丁六甲：六丁司马卿、赵子玉、张文通、臧文公、石叔通、崔石巨卿；六甲王文卿、展子江、扈文长、卫上卿、孟非卿、明文章（版本异名见底稿）','四值功曹：值年、值月、值日、值时功曹；金童玉女、香官、使者、直符等按科仪建名录']},
 {name:'第十层｜城隍、土地、社神与家宅基层神',detail:'只在道教科仪/神谱明确纳入时归入道教主类；具体地方辖区和姓名需地方志、庙志或碑刻依据。',ids:['chenghuang','tudi','zaojun','localgod'],names:['城隍神按府县、城镇建节点；土地正神、社令按村社、庙境建节点','灶君、门神等保留民间起源与道教科仪身份的分别说明，不设全国统一姓名或官阶']}
 ],source:['sanqing','sanGuan','wudangHierarchy','yudi','zhenwu','doumu','hierarchy','regional','folkTaxonomy','thirtyTwo','thirtySix','sixDingJia','sixDingJiaVariants','fourDuty','underworld','tenYama','fiveDirection','northDipper','southDipper','twentyEight','twentyEightCanon','taisuiRoster','fourHoly','fivePeaks','fourRivers','immortalLineages','daoInfoImmortals','fivePlanets','fourSymbols','thunder36','yuanchen12','palaces12','palaceTradition','threeWalls','elevenLuminaries','elevenLuminariesIndex','masterZhang','masterWang','masterZhangBoduan','masterPengzu','masterFour','masterSouthernFive']},
 ancient: {name:'上古神话',subtitle:'创世、始祖与自然想象',description:'上古神话保存了不同地区与时代的起源故事，不能合并成唯一家谱。下列分支是主题分类，不是统一的血缘或上下级。',groups:[{name:'天地开辟',detail:'盘古创世叙事',ids:['pangu']},{name:'生命与文明',detail:'女娲补天 · 伏羲画卦',ids:['nuwa','fuxi']},{name:'昆仑与月亮',detail:'不同文献中的仙境想象',ids:['xiwangmu','change']}],source:['pangu','huainan','yi','shanhai']},
 buddhist: {name:'佛教人物',subtitle:'尊号、造像与教义象征',description:'佛与菩萨的身份应按佛教传统理解。文殊、普贤常与释迦牟尼组成造像组合；四大菩萨的并列也不表示行政隶属。',groups:[{name:'佛',detail:'佛的教义类别 · 不按道教天庭官阶排名',ids:['shijia','amitabha','yaoshi','dipankara','mile']},{name:'菩萨',detail:'佛教教义与信仰类别 · 不表示彼此隶属',ids:['guanyin','wenshu','puxian','dizang','dashizhi','zhunti']},{name:'护法、童子与罗汉',detail:'寺院护法及经典人物类别',ids:['weituo','sudhana','longnü','arhats']}],source:['buddhism']},
 folk: {name:'民间信俗',subtitle:'从一方水土，到人间烟火',description:'民间神灵常跨越宗教边界，其神职随地域和时代变化。城隍、土地、龙王都是神职类型，未必是全国同一个人物。',groups:[{name:'家庭与生活',detail:'家宅、门井床厕等神职类型',ids:['zaojun','tudi','well_god','bed_god','toilet_god','qin_qiong','yuchi']},{name:'财禄、婚姻与生育',detail:'按民间职能归类，不代表神祇互为上下级',ids:['guanyu','zhaogongming','big_an','fanli','fuxing','luxing','shouxing','liuhai','hehe','yuelao','songzi','qiniangma','zhusheng','niulang','zhinv']},{name:'行业与技艺',detail:'祖师、医药和生产生活信仰',ids:['luban','huangdaopo','shennong','silkworm','mawang','sun_simiao','huatuo','dukang','lu_yu']},{name:'自然与冥司',detail:'按神职和传统分类，不作同层排名',ids:['dongyue','wuyue','mountain','hebo','watergod','fengbo','yushi','huode','zhurong','longwang','donghailong','nanhailong','xihailong','beihailong','yanluo','shidian','pan_guan','heiwuchang','baiwuchang','niutou','mamian','mengpo','zhongkui']},{name:'地方守护',detail:'按具体地域与社区传统收录',ids:['mazu','chenjinggu','baosheng','qingshui','kaizhang','guangze','sanping','baima','wufu','wangye','sanshan','zhenwu','hongsheng','xianfuren','shuangzhong','hugong','dongou','pingshui','wutong','libing','chuanzhu','localgod','fuchenghuang','xianchenghuang','zhenchenghuang']}],source:['folk','folkTaxonomy','tudi','mazu','guan','zhao']},

 local: {name:'地方信仰',subtitle:'按地域与社区展开',description:'地方神祇的地位以具体地域、时代和庙宇传统为范围；此处展示地域分布与本地守护身份，不套用全国统一排名。',groups:[{name:'闽台与福建',detail:'信俗传播圈 · 地方尊号各有版本',ids:['mazu','chenjinggu','baosheng','qingshui','kaizhang','guangze','sanping','baima','wufu','wangye','qiniangma','zhusheng']},{name:'粤东、潮汕与客家',detail:'岭南地方神祇',ids:['sanshan','zhenwu','hongsheng','xianfuren','shuangzhong']},{name:'浙江与江南',detail:'浙中、温州及江南神祇',ids:['hugong','dongou','pingshui','wutong','dongyue']},{name:'四川与西南',detail:'川渝及云南地区信仰',ids:['wenchang','erlang','libing','chuanzhu','benshen']},{name:'村社与地方守护',detail:'需要具体村社/庙境来源确认',ids:['localgod','fuchenghuang','xianchenghuang','zhenchenghuang','tudi','chenghuang']}],source:['regional','chenJinggu','sanshan']},
};

// 底稿点名补齐：对异名并入已有实体，对缺失神祇新增独立条目；此批为初录待核。
GODS.push(
 {id:'garan',name:'伽蓝护法',alias:'伽蓝神 · 伽蓝',title:'寺院护法神',system:'佛教人物',tags:['佛教人物','民间信俗'],period:'佛教传统与汉地寺院信仰',domains:['寺院护持'],symbols:['图像资料待补'],lead:'护持伽蓝道场。',origin:'伽蓝是僧伽居住和修行的园林、寺院之称，汉地寺院信仰中也形成伽蓝护法神的称谓。',role:'作为寺院护法类别收录；不同寺院所奉对象和具体身份可能不同。',story:['寺院护法类别','部分汉地寺院将关帝纳入伽蓝护法信仰，但“伽蓝”本身也可指护法神职类别。'],note:'不将伽蓝护法类别一概等同于关羽；关帝伽蓝信仰与寺院个案需按来源分别说明。',sources:['buddhism'],related:[['guanyu','部分寺院传统中的伽蓝信仰相关']],region:'汉地佛教寺院',rank:null,portraitPending:true,editorialStatus:'初录待核'},
 {id:'jigong',name:'济公',alias:'济公活佛 · 济颠',title:'高僧形象与民间信仰人物',system:'民间信俗',tags:['民间信俗','佛教人物','历史人物神化'],period:'南宋人物形象，后世传说发展',domains:['济世救困','民间慈悲'],symbols:['图像资料待补'],lead:'游戏人间，济困扶危。',origin:'济公形象以南宋僧人道济为历史原型，在后世讲唱、戏曲和民间信仰中不断丰富。',role:'兼具僧人形象、民间传说人物与地方信仰对象等层面。',story:['传说中的济世僧','相关故事多经后世文学与民间讲述演化，应与南宋史料区分。'],note:'“活佛”等尊称反映民间崇奉，不据此换算为佛教教义中的佛位。',sources:['folkTaxonomy'],related:[],region:'浙江天台及多地传播',rank:null,portraitPending:true,editorialStatus:'初录待核'},
 {id:'bixia',name:'碧霞元君',alias:'泰山娘娘 · 天仙玉女碧霞元君',title:'泰山信仰女神',system:'地方信仰',tags:['地方信仰','民间信俗','道教神系'],period:'宋元以来信仰发展',domains:['护佑妇孺','地方守护','泰山信仰'],symbols:['图像资料待补'],lead:'泰山信仰中的重要女神。',origin:'碧霞元君信仰与泰山及其周边地区的历史传播密切相关，尊号、职能及神谱位置随时代和地区变化。',role:'在北方特别是泰山信仰中受到广泛奉祀，也与祈嗣、护佑等民间实践相关。',story:['泰山女神信仰','本条以泰山及地方信仰为范围，不把地方尊崇转换成全国神谱统一排名。'],note:'不同文献对其来历、尊号和与其他女神的关系存在差异，后续应按具体来源补充。',sources:['folkTaxonomy'],related:[],region:'山东泰山及华北多地',rank:null,portraitPending:true,editorialStatus:'初录待核'},
 {id:'leigong',name:'雷公',alias:'雷神 · 雷公爷',title:'雷电自然神',system:'民间信俗',tags:['民间信俗','自然神','道教神系'],period:'古代雷神信仰',domains:['雷电','驱邪','自然神职'],symbols:['图像资料待补'],lead:'雷霆力量的神格化形象。',origin:'雷神观念见于古代神话、道教神系与地方民间传统，形象和职司并非单一固定。',role:'按自然神职收录；与雷部尊神、小说人物雷震子分别建档。',story:['雷神与雷部','不同传统中的雷公、雷神与雷部神将称谓相关但不宜混为同一身份。'],note:'不与九天应元雷声普化天尊或雷震子直接合并。',sources:['folkTaxonomy','hierarchy'],related:[['leizun','同属雷电信仰主题，身份不同']],region:'多地民间信仰',rank:null,portraitPending:true,editorialStatus:'初录待核'},
 {id:'dianmu',name:'电母',alias:'闪电娘娘',title:'雷电自然神',system:'民间信俗',tags:['民间信俗','自然神'],period:'古代雷电神话与民间信仰',domains:['闪电','自然神职'],symbols:['图像资料待补'],lead:'雷雨神话中的闪电神格。',origin:'电母常与雷公共同出现在民间雷雨神话和通俗叙事中，名称、形象和关系因地区与文本而异。',role:'作为雷电自然神收录，不据常见搭档关系推导其在其他神系中的固定隶属。',story:['雷公与电母','在许多民间叙述中，雷公、电母共同构成雷雨神话组合。'],note:'具体形象和职司需要按地方资料及文本版本核实。',sources:['folkTaxonomy'],related:[['leigong','常见雷雨神话搭档']],region:'多地民间信仰',rank:null,portraitPending:true,editorialStatus:'初录待核'},
 {id:'wuchang_pair',name:'黑白无常',alias:'无常二爷 · 范无救与谢必安',title:'冥司使者组合',system:'民间信俗',tags:['民间信俗','冥司神灵'],period:'民间信仰与地方叙事',domains:['冥司','引魂','地方守护'],symbols:['图像资料待补'],lead:'民间冥司信仰中的成对使者形象。',origin:'黑无常、白无常在多地民间信仰和通俗叙事中成对出现，姓名与身份有地域版本。',role:'此条作为组合入口；黑无常与白无常仍保留独立条目。',story:['一对无常使者','点击可分别查看黑无常与白无常条目。'],note:'地方版本对名号、形象和职司存在差异，不将某一版本视为全国统一说法。',sources:['folkTaxonomy'],related:[['heiwuchang','组合成员'],['baiwuchang','组合成员']],region:'多地民间信仰',rank:null,portraitPending:true,editorialStatus:'初录待核'}
);

// 关系视图将新条目放入合适的文化/地域入口；并列只表示同组展示，不代表统一等级。
RELATIONS.buddhist.groups.push({name:'高僧形象与寺院信仰',detail:'历史人物、民间传说与寺院护法分别理解',ids:['jigong','garan']});
RELATIONS.folk.groups.find(g=>g.name==='自然与冥司').ids.push('leigong','dianmu','wuchang_pair');
RELATIONS.local.groups.push({name:'泰山与华北',detail:'碧霞元君与泰山地方信仰',ids:['bixia']});
RELATIONS.folk.name='民间与本土源流';
RELATIONS.folk.subtitle='源流类型 · 地方传统 · 跨教派流变';
RELATIONS.folk.description='本视图按源流和文化传播展示神祇，不建立统一等级。地方、历史与自然崇拜可能进入道教神谱或佛教寺院传统；佛教尊格也可能在汉地民间广泛流传。卡片并列表示同一人物在多种传统中的身份，不代表教派隶属或神职相同。';
RELATIONS.folk.groups.push(
 {name:'本土与地方信仰进入道教神谱',detail:'土地、城隍等地方神职，关羽等历史人物神化，以及妈祖、碧霞元君等地方信仰，均在特定历史条件下进入道教神谱、科仪或宫观奉祀；各自时间和方式不同。',ids:['tudi','chenghuang','guanyu','mazu','bixia']},
 {name:'历史人物进入佛教寺院护法传统',detail:'关羽本为历史人物，经民间神化后，部分汉地寺院奉为伽蓝护法。伽蓝是护法类别，不能把所有伽蓝神都等同于关羽。',ids:['guanyu','garan']},
 {name:'佛教尊格在汉地民间传播',detail:'观音、地藏、弥勒源自佛教传统，在汉地形成广泛的民间崇奉和地方表达；这是佛教尊格的本土化传播，不表示其源头属于本土民间神。',ids:['guanyin','dizang','mile']},
 {name:'历史僧人形象的民间演化',detail:'济公以南宋僧人道济为历史原型，后世讲唱、戏曲和民间信仰不断丰富其形象；民间尊称不换算为佛教教义中的佛位。',ids:['jigong']}
);
RELATIONS.folk.source.push('daoMazu','bixiaTaianArchive','daoistGuan','guandiGaran');
RELATIONS.folk.groups.push(...RELATIONS.local.groups.map(group=>({...group,name:`地方信仰｜${group.name}`})));
RELATIONS.folk.source=[...new Set([...RELATIONS.folk.source,...RELATIONS.local.source])];
delete RELATIONS.local;

// 将传统十层参照细分成可读的支系子层；子层用于展开，不将不同支系说成彼此直属。
const legacyDaoGroups=RELATIONS.dao.groups;
legacyDaoGroups.forEach((group,index)=>group.ids.forEach(id=>{const god=GODS.find(g=>g.id===id);if(god&&!god.daoLayer)god.daoLayer=index+1;}));
for(const id of ['nezha','erlang','guanyu','zhaogongming','jiutianxuannv','bixia']){const god=GODS.find(g=>g.id===id);if(god&&!god.daoLayer)god.daoLayer=god.name==='哪吒'||god.name==='二郎神'||god.name==='九天玄女'?5:6;}
for(const god of GODS.filter(g=>g.system==='道教神系'&&!g.daoLayer))god.daoLayer=5;
legacyDaoGroups.forEach((group,index)=>{group.ids=[...new Set([...group.ids,...GODS.filter(g=>g.daoLayer===index+1).map(g=>g.id)])];});
legacyDaoGroups[2].ids=[...new Set([...legacyDaoGroups[2].ids,'zhenwu'])];
legacyDaoGroups[8].ids=[...new Set([...legacyDaoGroups[8].ids,'guanyu','zhaogongming'])];
for(const id of new Set(legacyDaoGroups.flatMap(group=>group.ids))){const god=GODS.find(item=>item.id===id);if(!god)continue;if(god.system!=='道教神系'){god.system='道教神系';if(!god.tags.includes('道教神系'))god.tags.push('道教神系');god.note=`本站主分类按所据道教科仪/神谱将其收入道教名录；民间、地方或文学源流仍以“来历与故事”及来源字段为准。${god.note||''}`;}}
const daoGods=GODS.filter(g=>g.system==='道教神系');
for(const god of daoGods){if(!god.history)god.history=`历史线索：${god.period||'见所列来源'}。${god.story?.[1]||god.origin}`;if(!god.duty)god.duty=god.role||'所据来源尚未说明个人职掌。';}
const byIds=ids=>ids.map(id=>daoGods.find(g=>g.id===id)).filter(Boolean).map(g=>g.id);
const byBranch=(branch,filter=()=>true)=>daoGods.filter(g=>g.daoBranch===branch&&filter(g)).map(g=>g.id);
const fineGroups=[];
const addFineGroup=(level,name,detail,ids)=>{const valid=[...new Set(ids)].filter(id=>daoGods.some(g=>g.id===id));if(!valid.length)return;for(const id of valid){const god=daoGods.find(g=>g.id===id);if(!god.fineLayer){god.fineLayer=level;god.rank={label:`细分层 ${level}`,scope:'神谱参照分类；与其他支系不自动构成上下级'};}}fineGroups.push({name:`${level}｜${name}`,detail,ids:valid});};
const B={emperors:'三十二天帝',directional:'五方五帝',planets:'五曜星神',north:'北斗七元与辅星',south:'南斗六司',mansions:'二十八宿星君',tai:'六十甲子太岁（一个宫观流传版本）',four:'护法四帅',seven:'全真七子',mao:'三茅真君',peaks:'五岳大帝',rivers:'四渎源王',yama:'十殿阎王',generals:'三十六天将（中国道教协会所载一版）',dingjia:'六丁六甲',symbols:'四象星神',candidates:'道教祖师与仙真候选名录',underworld:'酆都与五方鬼帝',duty:'四值功曹',water:'水府所属尊神',yuanchen:'十二元辰（《罗天大醮上品妙经》版本）',palaces:'十二宫神（《真武本传》星宫版本）',eleven:'十一曜星君（《上清灵宝大法》版本）',walls:'三垣帝座星君（《灵宝领教济度金书》版本）',thunder:'三十六雷神名目（《玉枢宝经集注》版本）'};
addFineGroup('1.1','三清','三清并列，为道教最高尊神；此组内部不作高低排序。',byIds(['yuanshi','lingbao','laojun']));
addFineGroup('1.2','常见四御','四御同组并列；在常见神谱模型中承接三清之后的辅佐尊神组合。',byIds(['yuhuang','ziwei','gouchen','houtu']));
addFineGroup('1.3','其他上界尊神','东王公、西王母、南极长生与东极青华等保留各自传统，不挤入四御内部位次。',byIds(['qinghua','changsheng','dongwanggong','xiwangmu']));
addFineGroup('2.1','五方五帝','按五方并列；五方帝与五老天君等名称系统不自动合并。',byBranch(B.directional));
for(const [level,direction] of [['2.2','东方'],['2.3','南方'],['2.4','西方'],['2.5','北方']])addFineGroup(level,`三十二天帝｜${direction}八天`,'按《度人经》四方天序分组；此处展示经文内名录次序，不代表跨支系官阶。',byBranch(B.emperors,g=>g.daoSubgroup===direction));
addFineGroup('3.1','日月宫神','日宫与月府神并列，称号按所据经文记录。',byIds(['sun_god','moon_god']));
addFineGroup('3.2','五曜星神','按木、火、土、金、水五曜分列；行星名称与人格化神号分别记录。',byBranch(B.planets));
addFineGroup('3.3','斗姆与北斗星系','斗姆与北斗星官按星系关系呈现；母神/辅星关系不直接换算成行政位阶。',byIds(['doumu','beidou']).concat(byBranch(B.north)));
addFineGroup('3.4','南斗六司','按南斗六星常见星位排列；南斗与北斗互为并列斗府。',byIds(['nandou']).concat(byBranch(B.south)));
for(const [level,direction] of [['3.5','东方苍龙'],['3.6','北方玄武'],['3.7','西方白虎'],['3.8','南方朱雀']])addFineGroup(level,`二十八宿｜${direction}`,'按方位星宿次序展示；四象为方位分组标识，不据此推导四象之间的高低。',byIds(['twenty_eight']).concat(byBranch(B.mansions,g=>g.daoSubgroup===direction)));
addFineGroup('3.9','六十甲子太岁','六十位按干支轮值；内部按甲子循环顺序，不是永久高低序列。',byIds(['taisui']).concat(byBranch(B.tai)));
addFineGroup('3.10','文运与福禄寿星','按文运、福禄寿等职能专题归类，不表示彼此隶属。',byIds(['wenchang','kuixing','fuxing','luxing','shouxing']));
addFineGroup('3.11','四象星神','四象是四方星象/护卫神兽；玄武星象与真武信仰相关，但不据此直接合并全部身份。',byBranch(B.symbols).concat(byIds(['zhenwu'])));
addFineGroup('3.12','十一曜星君','按《上清灵宝大法》卷三十八一版列十一曜；九曜、七曜等名数各有文本脉络，不作唯一标准。',byIds(['sun_god','moon_god']).concat(byBranch(B.planets),byBranch(B.eleven)));
addFineGroup('3.13','十二元辰','依《罗天大醮上品妙经》配子至亥与生肖；按轮值序排列，不构成高低。',byBranch(B.yuanchen));
addFineGroup('3.14','十二宫神','依《真武本传》一版星宫名称排列；与十二元辰分开记录，异名见卡片来源。',byBranch(B.palaces));
addFineGroup('3.15','三垣帝座星君','列举道书所载三垣帝座代表名位，不等于紫微、太微、天市垣全部星官。',byBranch(B.walls));
addFineGroup('4.1','三官三元大帝','按上元一品、中元二品、下元三品的底稿次序展示；该序不用于与三清、四御比较。',byIds(['tianguan','diguan','shuiguan']));
addFineGroup('4.2','护法四帅','按底稿所据护法四帅版本并列；组内不另排次序。',byIds(['zhenwu']).concat(byBranch(B.four)));
addFineGroup('5.1','四大天师','四人组成常见并列名录，不等同天庭职官序列。',byIds(['zhang_daoling','ge_xuan','xu_xun','sa_shoujian']));
addFineGroup('5.2','全真七子','全真法脉内部的七真名录；本页沿用底稿所引次序，不能用于跨派比较。',byBranch(B.seven));
addFineGroup('5.3','三茅真君','茅山传承三真并列；同时保留“三茅真君”群组入口。',byIds(['sanmao']).concat(byBranch(B.mao)));
addFineGroup('5.4','八仙','仙真群像并列，民间流传顺序不是正式神阶。',byIds(['lixian','zhongli','lvdongbin','zhangguo','hexiang','lancaihe','hanxiang','caoguo']));
addFineGroup('5.5','其他祖师、真人与仙真候选','传承、修行与天庭职司是不同维度；候选条目会保留待核标记。',byIds(['zhang_sanfeng','magu','pengzu','huangshigong']).concat(byBranch(B.candidates)));
addFineGroup('6.1','雷部主尊','九天应元雷声普化天尊作为雷部主尊单列；雷部机构因道法版本而异。',byIds(['leizun']));
addFineGroup('6.2','雷部三十六雷名目','经文将这些名目置于雷祖统辖、雷师传令的雷府秩序中；《玉枢经籥》同时质疑传世三十六雷名单。逐条说明名号位置、雷部整体职能和字面线索，字面释读不等同原典规定的个人职掌。',byBranch(B.thunder));
addFineGroup('6.3','风雨雷电职司','雷公、电母、风伯、雨师按职司分别立卡，不强并为同一组织层级。',byIds(['leigong','dianmu','fengbo','yushi']));
addFineGroup('6.4','龙王与水域神','四海龙王及其他水神按水域职司归组；具体人名谱系依经典/地方版本。',byIds(['longwang','donghailong','nanhailong','xihailong','beihailong','hebo','watergod']));
addFineGroup('6.5','天妃/妈祖','保留民间海神信仰起源及后续道教经典、封号和宫观奉祀身份。',byIds(['mazu']));
addFineGroup('6.6','道教神谱中的民间与兼祀神','列入本图的依据是相应道教科仪/神谱身份；人物档案保留民间、地方或文学来源。',byIds(['nezha','erlang','guanyu','zhaogongming','jiutianxuannv','bixia']));
addFineGroup('7.1','五岳大帝','五岳同层并列；特定祀典中的“东岳为长”另按文本说明。',byIds(['dongyue','wuyue']).concat(byBranch(B.peaks)));
addFineGroup('7.2','四渎源王','四渎并列；古代水系名称及封号随时代变化。',byIds(['hebo']).concat(byBranch(B.rivers)));
addFineGroup('7.3','诸山川、镇山与洞天福地','按地域、山川和洞天福地来源建立专题，不推导全国固定辖区。',byIds(['mountain','watergod']));
addFineGroup('8.1','酆都北阴尊神','单列酆都大帝及其北阴系统来源。',byBranch(B.underworld,g=>g.name==='酆都大帝'));
addFineGroup('8.2','五方鬼帝','按五方分组；个人名与辖属有文献版本差异，未核定者不补造姓名。',byBranch(B.underworld,g=>g.name.includes('鬼帝')));
addFineGroup('8.3','十殿阎王','按底稿所据十殿版本列出；阎罗王与其余殿王的统属关系依选定文本，不作普遍化。',byIds(['shidian']).concat(byBranch(B.yama)));
addFineGroup('8.4','冥司判官与使者','判官、无常、牛头马面、孟婆等按冥司职能归组。',byIds(['yanluo','pan_guan','heiwuchang','baiwuchang','niutou','mamian','mengpo']));
addFineGroup('8.5','水府尊神','水府体系另成支系，不与北阴酆都并成一条隶属链。',byBranch(B.water));
addFineGroup('9.1','三十六天将','依中国道教协会所载一版按原编号排列；异体、疑讹字保留待校。',byBranch(B.generals).concat(byIds(['guanyu','zhaogongming'])));
addFineGroup('9.2','六丁神','按丁支六神名录排列；异本姓名在卡片来源说明中标注。',byBranch(B.dingjia,g=>g.rank?.scope?.includes('六丁')));
addFineGroup('9.3','六甲神','按甲支六神名录排列；异本姓名在卡片来源说明中标注。',byBranch(B.dingjia,g=>g.rank?.scope?.includes('六甲')));
addFineGroup('9.4','四值功曹','按年、月、日、时值守职司列示；具体姓名随经本变化。',byBranch(B.duty));
addFineGroup('9.5','宫观护法与其他科仪将吏','护法、功曹、使者等按职务和科仪名录归类；并非每个名称都代表跨经本固定个体。',byIds(['wanglingguan']));
addFineGroup('10.1','城隍神','按城市、府县或庙境逐项建档，不推导全国统一辖区体系。',byIds(['chenghuang']));
addFineGroup('10.2','土地正神与社令','按村社、庙境和道场所在地记载，具体尊号依地方来源。',byIds(['tudi']));
addFineGroup('10.3','家宅神','灶神等人物保留民间来源与道教科仪身份，不建立统一官阶。',byIds(['zaojun']));
addFineGroup('10.4','境主与地方守护神','只有有道教科仪/神谱依据的条目才在本图列入；地方资料仍是其具体身份的依据。',byIds(['localgod']));
const assignedFine=new Set(fineGroups.flatMap(group=>group.ids));
const leftFine=daoGods.filter(g=>!assignedFine.has(g.id));
if(leftFine.length)addFineGroup('10.5','其他已收录道教条目','保留在道教主类；待根据具体经籍/科仪证据继续细分其职司位置。',leftFine.map(g=>g.id));
RELATIONS.dao.groups=fineGroups;
RELATIONS.dao.name='道教神系 · 细分层级';
RELATIONS.dao.subtitle='十层历史参照下的分支细目';
RELATIONS.dao.description='本图保留宋以来斋醮神谱归纳的十层主参照，并拆成更细的支系子层（如三十二天帝四方、二十八宿、十一曜、十二元辰、十二宫神、三垣帝座、雷部三十六雷、六丁六甲和冥府各支）。子层编号用于阅读导航；不同支系之间不自动表示严格隶属或高低。只有底稿明确的经文星位、值序、轮值或上下元等，才显示支系内部次序。道派法脉、修行仙阶、地方神职彼此分开；卡片标明具体经本/宫观版本，异名不合并成唯一标准。';

// 佛教名录扩充：身份类别、经典谱系与汉地寺院版本分开展示，不套用道教官阶。
Object.assign(SOURCE,{
 buddhistFour:{title:'湛山精舍 · 中国佛教四大菩萨与道场传统',url:'https://www.chamshantemple.org/messages/aboutus/index.php?attachId=0&channelId=3&itemId=4050&langCd=CN&sectionId=816'},
 sutraMedicine:{title:'《药师琉璃光如来本愿功德经》· 十二药叉大将',url:'https://www.shidianguji.com/book/S01954/chapter/1m4915ucala2b'},
 sutraLotus:{title:'《妙法莲华经》· 观世音普门品及相关品',url:'https://zh.wikisource.org/zh-hans/妙法莲华经'},
 sutraAmitabha:{title:'《佛说阿弥陀经》· 大藏经文本',url:'https://www.dazangjing.org/zhuyin/pdf/fojiaodachengjingzhouhekan.pdf'},
 sutraDharmasthiti:{title:'《大阿罗汉难提蜜多罗所说法住记》· 玄奘译',url:'https://zh.wikisource.org/zh-hant/大阿羅漢難提蜜多羅所說法住記'},
 devasTwentyFour:{title:'湛山精舍 · 二十四诸天供天名单（一寺院版本）',url:'https://www.chamshantemple.org/messages/news/index.php?attachId=0&channelId=2&itemId=3131&langCd=CN&sectionId=589'},
 devasTradition:{title:'新浪佛学 · 汉地二十四诸天编组与来源差异',url:'https://fo.sina.com.cn/intro/basic/2013-06-07/104810505.shtml'},
 guandiGaran:{title:'新华网 · 关公与伽蓝殿',url:'https://www.xinhuanet.com/politics/2017-02/09/c_129471962.htm'},
 daoMazu:{title:'道教文化中心资料库 · 妈祖与道教天妃信仰',url:'https://zh.daoinfo.org/index.php?title=%E5%A4%A9%E5%A6%83%E5%A8%98%E5%A8%98&variant=zh-hans'},
 bixiaTaianArchive:{title:'泰安市档案馆 · 泰山神与碧霞元君信仰演变',url:'https://dag.taian.cn/art/2020/4/7/art_70238_8994135.html'},
 daoistGuan:{title:'中国道教协会 · 关元帅信仰来源与演变',url:'https://taoist.org.cn/getDjzsById.do?id=78'},
 arhatResearch:{title:'香港佛友会 · 十六罗汉信仰与《法住记》',url:'https://www.buddhisthk.org/zh-hans/learning/bl_dmuj04jzxI5iJWigJOFyMWItXd13STsd'},
 kingsFour:{title:'故宫博物院 · 四大天王与佛教造像',url:'https://www.dpm.org.cn/collection/religion/231241.html'}
});

const BUDDHIST_RECORDS=[];
function addBuddhist(r){
 const sourceKeys=r.sources||['buddhistFour'];
 const role=r.role||'经文将其列为护法众成员；未给出统一的个人传记或独立职掌。';
 BUDDHIST_RECORDS.push({
  id:r.id,name:r.name,alias:r.alias||r.name,title:r.title||r.group,system:'佛教人物',
  tags:['佛教人物',r.group,...(r.tags||[])],period:r.period||'佛典传统；汉地供奉形态随时代、宗派和寺院而异',
  domains:r.domains||[r.group,'佛教信仰'],symbols:r.symbols||['图像资料待补'],
  lead:r.lead||role,origin:r.origin||`此尊名见于${r.sourceName||'佛教经典或汉地寺院名录'}。本条按${r.group}身份收录；不同经典、译名或寺院版本可能有差异。`,
  history:r.history||`其可核查的依据是${r.sourceName||'所列经典/寺院资料'}中的名号或群体位置。经文未提供的个人历史生平不作补写。`,
  role,duty:r.duty||role,story:[r.storyTitle||`${r.group}中的位置`,r.story||`${r.name}作为${r.group}尊格收录。具体身份依卡片所列经典或寺院版本，不推导为跨宗派统一神职。`],
  note:r.note||'佛教人物类别不构成道教式的统一官阶；网页按身份、经典或寺院来源分组。',
  sources:sourceKeys,related:r.related||[],region:r.region||'汉传佛教经典与寺院传统',rank:null,portraitPending:true,
  editorialStatus:'名录录入；画像待补'
 });
}

// 佛：四尊新增佛及密教五方佛系统之一。既有释迦、弥勒卡片继续沿用。
[
 {id:'amitabha',name:'阿弥陀佛',alias:'无量光佛 · 无量寿佛',group:'佛',sourceName:'《无量寿经》《佛说阿弥陀经》',sources:['sutraAmitabha'],period:'大乘净土经典形成与汉地净土信仰发展',lead:'以无量光、无量寿与极乐净土信仰为核心。',origin:'阿弥陀佛是净土经典中的西方极乐世界教主。汉地净土信仰发展后，成为寺院与民间最常见佛名之一。',history:'名号与本愿见净土诸经；汉地念佛与净土宗传统进一步发展其信仰形态。',role:'净土经典叙述其本愿与极乐世界，汉地信仰以称名念佛、往生净土为核心。',domains:['净土信仰','接引愿力'],story:'《阿弥陀经》叙述极乐世界庄严，并列举六方诸佛称赞、劝信。',related:[['guanyin','净土三圣之一'],['dashizhi','净土三圣之一']]},
 {id:'yaoshi',name:'药师琉璃光如来',alias:'药师佛 · 大医王佛',group:'佛',sourceName:'《药师琉璃光如来本愿功德经》',sources:['sutraMedicine'],period:'大乘药师经典传入汉地后持续流传',lead:'东方净琉璃世界教主，发十二大愿。',origin:'《药师经》记其为东方净琉璃世界教主，叙述其因地本愿与成佛功德。',history:'药师信仰随汉译经典、造像和药师法会在汉地传播；其经中愿力不可改写成现实医疗保证。',role:'经中发十二大愿，信仰重点包括消灾、祈福、延寿与护念病苦众生。',domains:['药师信仰','护佑祈愿'],story:'经末十二药叉大将发愿护持受持药师名号、读诵经典者。',related:[['yaksha_gongpilu','十二药叉大将之一']]},
 {id:'dipankara',name:'燃灯佛',alias:'定光佛 · 锭光佛',group:'佛',sourceName:'佛典授记与本生故事传统',sources:['buddhism'],period:'早期佛典及大乘佛教叙事传统',lead:'为过去世释迦牟尼授记的古佛。',origin:'佛典叙事中，释迦往昔曾于燃灯佛前受未来成佛的授记。',history:'“燃灯授记”经不同佛典、譬喻与造像传统长期流传；各版本叙事细节有差异。',role:'象征过去佛与授记因缘；具体神职经文未载。',domains:['过去佛','授记'],story:'以过去世因缘授记未来成佛，是燃灯佛在汉地佛教叙事中的主要位置。',note:'此为佛典宗教叙事，不应将其授记故事等同现代史料。'},
 {id:'vairocana',name:'毗卢遮那佛',alias:'大日如来（依宗派语境）',group:'佛',sourceName:'《华严经》及密教经典/仪轨',sources:['buddhistFour'],period:'华严与密教经典传统',lead:'华严法界观及密教尊格中的重要佛。',origin:'毗卢遮那见于华严经典；“大日如来”主要是密教语境常用名号，二者关系和解释应按宗派文献标注。',history:'随华严思想、唐密及造像仪轨在汉地传播，寺院主尊配置并不完全一致。',role:'华严语境中象征法界佛身；密教仪轨中可作为本尊。',domains:['华严法界','密教本尊'],story:'华藏世界与毗卢遮那的关系，是华严经典图景的重要部分。',note:'不把毗卢遮那和大日如来在所有语境中不加说明地合并。'},
 {id:'akshobhya',name:'阿閦佛',alias:'不动佛',group:'佛',sourceName:'《阿閦佛国经》',sources:['buddhism'],period:'大乘佛教东方佛国经典传统',lead:'东方妙喜世界教主，名义含不动。',origin:'阿閦佛及妙喜世界见于《阿閦佛国经》等大乘经典。',history:'汉地佛教经典、净土与密教造像传统均有传播；具体修持仪轨依宗派而异。',role:'经文描述其本愿、净土与菩萨行；个人现实职掌无从谈起。',domains:['东方佛国','大乘经典'],story:'以妙喜世界与不动行愿为主题的佛国叙事。'},
 {id:'ratnasambhava',name:'宝生佛',alias:'宝生如来',group:'佛',sourceName:'密教五方佛/五智如来系统',sources:['sutraLotus'],period:'密教经典与曼荼罗传统',lead:'五方佛系统中的南方如来。',origin:'宝生佛列于密教五方佛或五智如来系统；相关方位、色相与象征依具体仪轨。',history:'随密教经典及坛城造像传统传入汉地，并非所有汉传宗派共奉的主尊。',role:'在五智系统中象征平等性智等义理，不能当作普遍佛教的行政排序。',domains:['密教五方佛','五智如来'],note:'只在明确标注密教系统时与毗卢遮那、阿閦、阿弥陀等并列。'},
 {id:'amoghasiddhi',name:'不空成就佛',alias:'不空成就如来',group:'佛',sourceName:'密教五方佛/五智如来系统',sources:['sutraLotus'],period:'密教经典与曼荼罗传统',lead:'五方佛系统中的北方如来。',origin:'不空成就佛列于密教五方佛或五智如来系统；名号与象征依据具体仪轨。',history:'随密教经典及坛城造像传统传入汉地，并非所有汉传宗派共奉的主尊。',role:'在五智系统中象征成所作智等义理，不形成全佛教统一职官位次。',domains:['密教五方佛','五智如来'],note:'仅按密教五方佛系统收录，避免泛化为所有寺院通行主尊。'}
].forEach(addBuddhist);

// 菩萨：经典中可具名的常见尊格；“三十三观音”等图谱不拆成三十三个无版本卡片。
[
 {id:'dashizhi',name:'大势至菩萨',alias:'势至菩萨',group:'菩萨',sourceName:'《观无量寿佛经》',sources:['sutraAmitabha'],lead:'净土三圣之一，常与观音并列于阿弥陀佛两侧。',origin:'大势至菩萨见净土经典，汉地寺院常与阿弥陀佛、观世音组成西方三圣。',history:'其经典身份由净土经文确立，汉地造像和念佛传统中广泛流传。',role:'经文及净土传统以智慧光明、念佛摄受等义理说明其愿力。',domains:['净土信仰','智慧光明'],story:'净土三圣造像是其在汉传寺院最常见的呈现方式。',related:[['amitabha','净土三圣之一'],['guanyin','净土三圣之一']]},
 {id:'xukongzang',name:'虚空藏菩萨',alias:'虚空孕菩萨',group:'菩萨',sourceName:'《虚空藏菩萨经》等大乘经典',sources:['sutraLotus'],lead:'以虚空譬喻广大福德与智慧。',origin:'虚空藏菩萨见于汉译大乘经典及相关陀罗尼传统。',history:'随经典翻译、密教仪轨与汉地造像传播；不同仪轨对形象持物有差异。',role:'经典语境涉及智慧、福德与记忆等信仰主题；专属职司依具体经轨说明。',domains:['智慧','福德'],story:'“虚空藏”名号以虚空譬喻广大的含藏与利益。'},
 {id:'chugaizhang',name:'除盖障菩萨',alias:'除一切盖障菩萨',group:'菩萨',sourceName:'大乘经典及密教曼荼罗仪轨',sources:['sutraLotus'],lead:'以除障碍、助修行的菩萨象征。',origin:'此尊名见大乘与密教尊格系统，具体经典位置依所采用译本和仪轨核验。',history:'在汉传密教曼荼罗与相关造像中出现，不是所有汉传寺院的共同主尊。',role:'象征去除修行障碍；经轨之外不附加个人传记。',domains:['护法修行','除障'],note:'本条作为密教名录入口，后续应补具体底本、卷品与图像版本。'},
 {id:'jingangshou',name:'金刚手菩萨',alias:'秘密主 · 执金刚',group:'菩萨',sourceName:'大乘及密教经典',sources:['sutraLotus'],lead:'以金刚威力护持佛法与密教教法。',origin:'金刚手/秘密主作为菩萨或护法尊格见于大乘、密教经典；不同文本称谓和身份侧重不同。',history:'随密教经典和仪轨传入汉地；须按文本区分菩萨尊格、金刚力士与其他“执金刚”称呼。',role:'在相应经典中承担护法、请问或护持密法等角色。',domains:['密教护法','金刚威力'],note:'不与密迹金刚、门神金刚力士直接视为同一人物。'},
 {id:'yaowang',name:'药王菩萨',alias:'药王',group:'菩萨',sourceName:'《妙法莲华经·药王菩萨本事品》',sources:['sutraLotus'],lead:'法华经中以精进供养为核心的菩萨典范。',origin:'《法华经·药王菩萨本事品》讲述其本事与供养行。',history:'随法华经典及礼忏、造像传统在汉地流传。',role:'象征为法精进、供养与菩萨行；名号不表示替代医疗。',domains:['法华信仰','精进供养'],story:'其经典故事围绕菩萨本事及供养如来展开。',related:[['yaoshang','法华经典中常与药王并提']]},
 {id:'yaoshang',name:'药上菩萨',alias:'药上',group:'菩萨',sourceName:'法华经典相关叙事',sources:['sutraLotus'],lead:'与药王菩萨相应的法华经典尊格。',origin:'药上菩萨见于法华经典相关叙事，汉地常与药王并列。',history:'其供奉和造像远不如药王普遍；具体故事按所据法华译本核对。',role:'经文未确立类似医药管理的现实神职；不因名号推演治病职能。',domains:['法华信仰','菩萨眷属'],related:[['yaowang','法华经典中常并提']]},
 {id:'changbujing',name:'常不轻菩萨',alias:'不轻菩萨',group:'菩萨',sourceName:'《妙法莲华经·常不轻菩萨品》',sources:['sutraLotus'],lead:'礼敬众生、坚信其皆能成佛。',origin:'《法华经》记载常不轻菩萨以礼敬众生为行持，并因坚持而遭遇毁骂、迫害。',history:'作为法华经中的修行典范在汉地流传。',role:'象征尊重众生、忍辱与菩萨道实践。',domains:['法华信仰','忍辱'],story:'其名号来自“不敢轻视汝等，汝等皆当作佛”的行持叙事。'},
 {id:'miaoyin',name:'妙音菩萨',alias:'妙音',group:'菩萨',sourceName:'《妙法莲华经·妙音菩萨品》',sources:['sutraLotus'],lead:'以赴娑婆礼佛及应化说法见称。',origin:'《法华经·妙音菩萨品》叙述妙音菩萨从东方净光庄严国来到娑婆世界。',history:'作为法华经会众和应化菩萨进入汉地读诵、造像传统。',role:'经文写其以种种形象应化说法；不可只按名字解释为音乐神。',domains:['法华信仰','应化说法']},
 {id:'zhunti',name:'准提菩萨',alias:'准提佛母 · 七俱胝佛母',group:'菩萨',sourceName:'《七俱胝佛母所说准提陀罗尼经》等',sources:['sutraLotus'],lead:'汉传密教及准提法门常见本尊。',origin:'准提尊格见陀罗尼经和密教仪轨，汉地形成准提法门及相应造像。',history:'唐宋以来汉译经轨与修法传播影响其汉地信仰；各仪轨的称号、持物和手臂数须分别记录。',role:'作为陀罗尼本尊与修持对象；具体功德依所据经轨，不做现实保证。',domains:['密教本尊','陀罗尼'],note:'“佛母”是尊号，不应直接解释为世俗生育神。'},
 {id:'mazhili',name:'摩利支天',alias:'摩利支天菩萨 · 摩利支尊天',group:'护法诸天',sourceName:'佛教陀罗尼与密教仪轨传统',sources:['devasTradition'],lead:'密教及汉地诸天系统中常见的护法尊格。',origin:'摩利支天源于古印度神格传统，后进入佛教陀罗尼与密教护法体系。',history:'随佛教密教经典与仪轨在汉地传播，形象、性别表述及法门依传承而异。',role:'相关仪轨有护持、避障等信仰功能；应标出具体经轨，不保证现实效果。',domains:['密教护法','诸天信仰']}
].forEach(addBuddhist);

// 药师经十二药叉大将：经文具名并说其各有七千眷属，职责为发愿护持药师法门。
[
 ['yaksha_gongpilu','宫毗罗大将'],['yaksha_fazheluo','伐折罗大将'],['yaksha_miqiluo','迷企罗大将'],['yaksha_antiluo','安底罗大将'],['yaksha_eniluo','頞你罗大将'],['yaksha_shandiluo','珊底罗大将'],['yaksha_yindiluo','因达罗大将'],['yaksha_boyiluo','波夷罗大将'],['yaksha_mohuluo','摩虎罗大将'],['yaksha_zhendaluo','真达罗大将'],['yaksha_zhaoduluo','招杜罗大将'],['yaksha_pijieluo','毗羯罗大将']
].forEach(([id,name],i)=>addBuddhist({id,name,alias:`${name} · 十二药叉大将第${i+1}位`,group:'护法诸天',sourceName:'《药师琉璃光如来本愿功德经》',sources:['sutraMedicine'],period:'药师佛经典护法众',lead:'十二药叉大将之一，发愿护持药师法门。',origin:`《药师经》具名列为十二药叉大将之一，并记其有七千药叉眷属。汉译经本间个别字形存在异文。`,history:'其可确认的来源是药师经名录；经文未提供独立历史传记。',role:'与其余十一大将共同发愿护持药师如来法门及受持者；经文没有给出十二位各自不同的专属职掌。',domains:['药师经护法','夜叉众'],story:'本尊属于药师法会中的护法会众，不按生肖配属等后世说法冒充经文原文。',note:'异译、异名和后起生肖配属须另记版本，不混入该经原始名录。'}));

// 十六罗汉：按玄奘译《法住记》传统建档；姓名转写存在版本异文。
[
 ['arhat_pindola','宾度罗跋啰惰阇','宾头卢尊者'],['arhat_kanakavatsa','迦诺迦伐蹉',''],['arhat_kanakabharadvaja','迦诺迦跋厘惰阇',''],['arhat_subinda','苏频陀',''],['arhat_nakula','诺距罗',''],['arhat_bhadra','跋陀罗',''],['arhat_karika','迦理迦',''],['arhat_vajraputra','伐阇罗弗多罗',''],['arhat_jivaka','戍博迦',''],['arhat_pantha','半托迦',''],['arhat_rahula','罗怙罗','罗睺罗'],['arhat_nagasena','那伽犀那','那迦犀那'],['arhat_angaja','因揭陀',''],['arhat_vanavasa','伐那婆斯',''],['arhat_ajita','阿氏多','阿逸多'],['arhat_cudapanthaka','注荼半托迦','周利盘陀伽']
].forEach(([id,name,alias],i)=>addBuddhist({id,name,alias:alias||name,group:'罗汉',sourceName:'玄奘译《大阿罗汉难提蜜多罗所说法住记》',sources:['sutraDharmasthiti','arhatResearch'],period:'唐代玄奘译本所传十六大阿罗汉名录',lead:`十六大阿罗汉第${i+1}位；姓名转写随译本有异。`,origin:'《法住记》以十六大阿罗汉及其眷属、住处为主题，列其受嘱护持正法。汉地十六罗汉造像传统由此广泛发展。',history:'所据文本为唐玄奘译《法住记》；后世十六、十八、五百罗汉造像名单不可混作同一版。',role:'作为罗汉尊者，参与护持正法的群体传统；经文中有关个人住处与名号请以所选译本为准。',domains:['十六罗汉','护持正法'],story:'此条先按十六罗汉群体成员收录；其独立事迹或专属神职若无经典依据则不另行补写。',note:'罗汉为证果佛弟子身份，不等同天神；不同汉译姓名应保留异名字段。'}));

// 四大天王及汉地寺院二十四诸天系统。二十四天名单和次序存在寺院版本差异。
[
 ['deva_dhrtarastra','持国天王','东方天王','持琵琶等造像特征因地区而异。'],['deva_virudhaka','增长天王','南方天王','常见持剑造像；护持南方。'],['deva_virupaksa','广目天王','西方天王','常见持龙/蛇等造像；护持西方。'],['deva_vaisravana','多闻天王','北方天王','毗沙门天王；常见持伞、塔等造像，亦发展出财宝信仰。'],
 ['deva_mahadeva','摩醯首罗天','二十四诸天的一寺院版本','古印度湿婆相关神格进入佛教天众/护法语境。'],['deva_mani','大摩尼支天','二十四诸天的一寺院版本','不同汉译、图像和仪轨对其名号及身份说明不一；依寺院名录收录。'],['deva_vajrapani','金刚密迹尊天','二十四诸天的一寺院版本','金刚护法尊格；不可未经依据与金刚手菩萨合并。'],['deva_sanji','散脂大将','二十四诸天的一寺院版本','夜叉大将类护法；个体传记依所据经典核验。'],['deva_skanda','韦驮天','汉地寺院常见护法','印度护法传统在汉地发展为寺院天将形象，常守护寺院和僧众。'],['deva_bodhitree','菩提树王尊天','二十四诸天的一寺院版本','树神护法传统与佛陀成道叙事相连。'],['deva_prthivi','坚牢地神','地神护法','佛典中有地神护持佛法的叙事；地神职能依经本。'],['deva_hariti','诃利帝母','鬼子母 · 诃利帝喃天 · 鬼子圣母天','古印度鬼母神格被佛教收摄为护法；二十四天名单中的诃利帝喃、鬼子圣母等常是同一尊格的异译/别称，不另重复造卡。'],['deva_sun','日宫太阳尊天','日天子','列于汉地供天诸天版本；日天信仰源头与解释依经轨。'],['deva_moon','月宫太阴尊天','月天子','列于汉地供天诸天版本；月天信仰源头与解释依经轨。'],['deva_sagara','娑竭罗龙王','龙王护法','龙众中的龙王尊格，见大乘经典及汉地龙王信仰。'],['deva_yama','阎摩罗王','阎摩王 · 焰摩罗王','古印度阎摩传统进入佛教宇宙观；汉地阎罗审判形态又有后续发展。'],['deva_star_palace','星宫月府尊天','二十四诸天的一寺院版本','星曜/星宫诸天在部分寺院二十四天名单中出现，具体神格随版本而异。'],['deva_kinara','紧那罗王','天龙八部之一','天界音乐众/护法众；“紧那罗类”与特定紧那罗王不可混淆。'],['deva_thunder','雷神大将尊天','汉地本土神祇的寺院吸收版本','部分寺院二十四天名单纳入汉地雷神；本源不是佛教核心经典统一尊格。'],['deva_brahma','大梵王尊天','梵天 · 大梵天','古印度神祇，佛典中作为天众、护法及请佛说法者。'],['deva_indra','大帝释尊天','帝释天 · 释提桓因','古印度因陀罗神格进入佛教宇宙观，常作为护法天主和佛典会众。'],['deva_mahakala','大黑天','摩诃迦罗','印度湿婆相关神格进入佛教密教护法传统；汉地不同地区发展出不同造像及福德信仰。'],['deva_sarasvati','大辩才天','辩才天女 · 辩才天','印度萨拉斯瓦蒂传统进入佛教诸天系统，常关联辩才、学艺。'],['deva_mahadevi','大功德天','吉祥天女 · 功德天','印度吉祥女神传统进入佛教诸天系统，常关联福德、吉祥。']
].forEach(([id,name,alias,role])=>addBuddhist({id,name,alias,group:'护法诸天',sourceName:'汉地寺院二十/二十四诸天供天传统（具体名单按寺院版本）',sources:['devasTwentyFour','devasTradition'],period:'印度天众传统及汉地寺院供天仪轨',lead:role,origin:`${role}其名见于汉地寺院供天名录或佛典相关传统。二十天、二十四天名单并非全寺统一。`,history:'此尊格的来源可能是古印度天神、佛教护法或汉地本土神祇。具体采用哪一种身份，以卡片来源标出的寺院名单/经典为准。',role,domains:['诸天护法','寺院供天'],story:`汉地供天仪轨将诸天作为护法会众礼请；此名单仅代表所列寺院版本，不等于佛教统一神职体系。`,note:'诸天仍属于佛教宇宙观中的天众，不是佛果；同名异译、兼祀和本土吸收须按来源区分。'}));

for(const record of BUDDHIST_RECORDS){
 const existing=GODS.find(g=>g.id===record.id);
 if(existing){const tile=existing.tile,atlas=existing.atlas;Object.assign(existing,record);if(tile!==undefined)existing.tile=tile;if(atlas!==undefined)existing.atlas=atlas;}
 else GODS.push(record);
}
for(const id of ['guanyin','shijia','wenshu','puxian','dizang','dashizhi','mile']){const god=GODS.find(g=>g.id===id);if(god)god.sources=[...new Set([...(god.sources||[]),'sutraLotus','buddhistFour'])];}
// 佛教图谱按身份类型展开，既不模拟官阶，也不丢失经文群体名录。
RELATIONS.buddhist={
 name:'汉传佛教',subtitle:'汉地佛教 · 按佛、菩萨、罗汉、护法诸天分层',
 description:'佛教没有一张跨宗派统一的神职官阶表。本图按经典身份和汉地寺院供奉类别分层；同层并列不代表彼此隶属。佛、菩萨、罗汉与天众身份有别；二十/二十四诸天为不同寺院版本，汉地吸收的关帝等另标来源。经典中称“无量”的众生不伪造为封闭名单。',
 groups:[
  {name:'佛｜本师、净土与经典佛国',detail:'按佛典和宗派语境展示，不作佛与佛之间的行政排名。',ids:['shijia','amitabha','yaoshi','vairocana','akshobhya','dipankara','ratnasambhava','amoghasiddhi','mile'],names:['五方佛、过去七佛、十方诸佛属于有经典依据的系列名目；具体卡片按采用的经本或仪轨版本继续扩充。']},
  {name:'菩萨｜汉地常见尊格与经典菩萨',detail:'四大菩萨为汉地重要并列传统；其余菩萨按经文与宗派系统收录。',ids:['guanyin','wenshu','puxian','dizang','dashizhi','xukongzang','chugaizhang','jingangshou','yaowang','yaoshang','changbujing','miaoyin','zhunti','mile','sudhana','longnü']},
  {name:'罗汉｜十六大阿罗汉',detail:'采用玄奘译《法住记》传统；异译名放入卡片别名，十八罗汉和五百罗汉保留版本入口。',ids:BUDDHIST_RECORDS.filter(g=>g.id.startsWith('arhat_')).map(g=>g.id)},
  {name:'护法诸天｜药师经十二药叉大将',detail:'十二位在《药师经》中具名并共同发愿护法；经文未分配每位不同的专属职掌。',ids:BUDDHIST_RECORDS.filter(g=>g.id.startsWith('yaksha_')).map(g=>g.id)},
  {name:'护法诸天｜四大天王及供天诸天',detail:'供天名单按湛山精舍公开的一种二十四诸天版本；同一尊格的异译合并，别的寺院版本另行注明。',ids:BUDDHIST_RECORDS.filter(g=>g.id.startsWith('deva_')).map(g=>g.id)},
  {name:'汉地寺院吸收与伽蓝护法',detail:'关帝本源为中国历史人物，经民间神化后被部分汉地寺院奉为伽蓝护法；伽蓝神是护法类别，不能一概等同关羽。',ids:['guanyu','garan'],source:['guandiGaran']}
 ],source:['sutraMedicine','sutraAmitabha','sutraLotus','sutraDharmasthiti','buddhistFour','devasTwentyFour','devasTradition','guandiGaran','kingsFour','arhatResearch']
};

// Cross-tradition membership is explicit and source-backed; this does not merge the Daoist and Buddhist systems.
for(const [id,keys] of Object.entries({guanyu:['daoistGuan','guandiGaran'],mazu:['daoMazu'],bixia:['bixiaTaianArchive']})){
 const g=GODS.find(x=>x.id===id);if(g)g.sources=[...new Set([...(g.sources||[]),...keys])];
}
const guanYuRecord=GODS.find(g=>g.id==='guanyu');
if(guanYuRecord){if(!guanYuRecord.tags.includes('佛教人物'))guanYuRecord.tags.push('佛教人物');guanYuRecord.related=[...(guanYuRecord.related||[]),['garan','部分汉地寺院中的伽蓝护法信仰']];}

// 汉地寺院罗汉名录扩展：仅录汉族地区寺院实际流传的一种版本；独立职掌无据者不补造。
Object.assign(SOURCE,{xiyuan500:{title:'苏州西园戒幢律寺 · 五百罗汉目录（寺院版本）',url:'https://www.jcedu.org/201601/9062.html'}});
const XIYUAN_ROHAN_NAMES=["阿若憍陈如尊者","阿泥楼尊者","有贤无垢尊者","须跋陀罗尊者","迦留陀夷尊者","闻声得果尊者","旃檀藏王尊者","施幢无垢尊者","憍梵般提尊者","因陀得惠尊者","迦那行那尊者","婆苏槃豆尊者","法界四乐尊者","优楼频螺尊者","佛陀密多尊者","那提迦叶尊者","那罗延日尊者","佛陀难提尊者","末田底迦尊者","难陀多化尊者","优波毱多尊者","僧迦耶舍尊者","教说常住尊者","商那和修尊者","达摩波罗尊者","伽那迦叶尊者","定果德业尊者","庄严无忧尊者","忆持因缘尊者","迦那提婆尊者","破邪神通尊者","坚持三字尊者","阿㝹楼驮尊者","鸠摩罗多尊者","毒龙皈依尊者","同声稽首尊者","伐苏蜜多尊者","阇提首那尊者","僧伽耶舍尊者","慈愍世间尊者","献花提记尊者","眼光定力尊者","伽耶舍那尊者","莎底比丘尊者","波阇提婆尊者","法王菩提尊者","法藏永劫尊者","善住尊者","除忧尊者","大忍尊者","无边自在尊者","妙惧尊者","严土尊者","金髻尊者","雷德尊者","雷音尊者","香像尊者","马头尊者","明首尊者","金首尊者","敬首尊者","众首尊者","辨德尊者","孱提尊者","悟达尊者","法灯尊者","离垢尊者","境界尊者","马胜尊者","天王尊者","无胜尊者","月净尊者","不动尊者","休息尊者","调达尊者","普光尊者","智积尊者","宝幢尊者","善惠尊者","善眼尊者","宝涌尊者","宝凤尊者","惠积尊者","慧持尊者","宝胜尊者","道仙尊者","帝网尊者","明网尊者","宝光尊者","善调尊者","奋迅尊者","修道尊者","大相尊者","持世尊者","光英尊者","权教尊者","善思尊者","法眼尊者","电光尊者","宝伏尊者","善星尊者","罗旬尊者","慈地尊者","庆友尊者","世友尊者","满宿尊者","阐陀尊者","大天尊者","净藏尊者","净眼尊者","波罗密尊者","俱那含尊者","三昧声尊者","菩萨声尊者","钵多罗尊者","无边身尊者","贤劫首尊者","金刚味尊者","十乘味尊者","婆私吒尊者","心平等尊者","不可比尊者","乐覆藏尊者","火焰身尊者","颇罗堕尊者","断烦恼尊者","薄俱罗尊者","利婆多尊者","护妙法尊者","最胜意尊者","须弥灯尊者","没特伽尊者","弥沙塞尊者","善圆满尊者","波头摩尊者","智慧灯尊者","栴檀藏尊者","迦难留尊者","香焰幢尊者","阿湿毗尊者","摩尼宝尊者","福首尊者","利婆弥尊者","舍遮独尊者","断业尊者","欢喜智尊者","乾陀罗尊者","莎伽陀尊者","须弥望尊者","持善法尊者","提多迦尊者","水潮声尊者","智慧海尊者","众具德尊者","不思议尊者","弥遮仙尊者","尼驮伽尊者","首正念尊者","净居提尊者","阇夜多尊者","秦摩利尊者","义法胜尊者","施婆罗尊者","阐提魔尊者","王住道尊者","无垢行尊者","可波罗尊者","声皈依尊者","禅定果尊者","不退法尊者","僧伽耶尊者","达摩真尊者","受胜果尊者","心胜修尊者","会法藏尊者","常欢喜尊者","威仪多尊者","头陀僧尊者","议洗肠尊者","德净悟尊者","无垢藏尊者","降伏魔尊者","阿僧伽尊者","金富乐尊者","顿悟尊者","周陀婆尊者","住世间尊者","灯遵者尊者","甘露法尊者","自在王尊者","须达那尊者","超法雨尊者","德妙法尊者","士应真尊者","坚固心尊者","声响应尊者","应赴供尊者","尘劫空尊者","光明灯尊者","自明尊尊者","和伦调尊者","净除垢尊者","去诸业尊者","慈仁尊尊者","无尽慈尊者","飒陀怒尊者","那罗达尊者","行愿持尊者","天眼尊尊者","无尽智尊者","遍具足尊者","宝盖尊尊者","神通化尊者","思善识尊者","喜信尊者","摩诃南尊者","无量光尊者","金光慧尊者","伏虎施尊者","幻光空尊者","金刚明尊者","莲花净尊者","拘那意尊者","贤首尊尊者","调定藏尊者","利益罗尊者","无垢称尊者","大音声尊者","大威光尊者","明世果尊者","最上尊尊者","蠲慢意尊者","最无比尊者","超绝伦尊者","月菩提尊者","持世界尊者","定花至尊者","最胜幢尊者","弃恶法尊者","无碍行尊者","普庄严尊者","常悲慜尊者","大尘障尊者","光焰明尊者","智眼明尊者","坚固行尊者","澍云雨尊者","不动罗尊者","普光明尊者","心观净尊者","那罗德尊者","法上尊尊者","师子尊尊者","精进辨尊者","乐说果尊者","观无边尊者","破邪见尊者","师子翻尊者","无忧德尊者","行无边尊者","智仁慈尊者","具足仪尊者","如意杂尊者","大识妙尊者","劫宾那尊者","普焰光尊者","高远行尊者","得佛智尊者","寂静行尊者","悟真常尊者","破魔贼尊者","灭恶趣尊者","性海通尊者","妙法通尊者","愍不息尊者","摄众心尊者","道大众尊者","常隐行尊者","菩萨慈尊者","拔众苦 尊者","寻声应尊者","数劫空尊者","注法水尊者","得法空尊者","慧广增尊者","六根尽尊者","跋陀罗尊者","思萨埵尊者","注茶迦尊者","钵利罗尊者","解空无垢尊者","伏陀蜜多尊者","富那夜舍尊者","伽耶天眼尊者","不著世间尊者","解空第一尊者","罗度无尽尊者","金刚破魔尊者","愿护世间尊者","无忧禅定尊者","无作惠善尊者","十劫惠善尊者","旃檀德香尊者","金山觉意尊者","无业索净尊者","摩诃刹利尊者","无量本行尊者","一念解空尊者","观身无常尊者","千劫悲愿尊者","瞿罗那舍尊者","解空定空尊者","成就因缘尊者","坚通精进尊者","萨陀波仑尊者","乾陀诃利尊者","解空自在尊者","摩诃法那尊者","见人飞腾尊者","不空不有尊者","周利槃特尊者","瞿沙比丘尊者","师子比丘尊者","修行不著尊者","毕陵伽蹉尊者","摩利不动尊者","三昧甘露尊者","解空无名尊者","七佛难提尊者","金刚精进尊者","方便法藏尊者","观行月轮尊者","阿那邠提尊者","拂尘三昧尊者","摩诃俱絺尊者","辟支转智尊者","山顶龙众尊者","罗网思维尊者","劫宾覆藏尊者","神通亿旦尊者","具寿俱提尊者","梵胜尊者","光曜尊者","直意尊者","摩帝尊者","慧宽尊者","昙摩尊者","欢喜尊者","游戏尊者","道世尊者","明照尊者","普等尊者","慧作尊者","助欢尊者","难胜尊者","善德尊者","宝涯尊者","观身尊者","华王尊者","德首尊者","喜见尊者","善宿尊者","善意尊者","爱光尊者","华光尊者","善见尊者","善根尊者","德顶尊者","妙臂尊者","龙猛尊者","弗沙尊者","德光尊者","散结尊者","净正尊者","善观尊者","大力尊者","梵音天尊者","因地果尊者","觉胜解尊者","精进山尊者","不动意尊者","修善业尊者","阿逸多尊者","孙陀尊者","圣峰惠尊者","曼殊行尊者","阿利多尊者","法轮山尊者","众和合尊者","法无住尊者","天鼓声尊者","如意轮尊者","首光焰尊者","无比校尊者","多伽楼尊者","利利婆多尊者","普贤行尊者","持三昧尊者","威德声尊者","利婆尊者","名无尽尊者","阿那悉尊者","普胜山尊者","辨才王尊者","行化国尊者","声龙种尊者","誓南山尊者","富伽耶尊者","行传法尊者","香金首尊者","摩拏罗尊者","光普现尊者","惠依王尊者","降魔军尊者","首焰光尊者","持大医尊者","藏律行尊者","德自在尊者","服龙王尊者","萨和坛尊者","直福德尊者","须那剎尊者","憙见尊尊者","韦蓝王尊者","提婆长尊者","成大利尊者","法首尊者","苏频陀尊者","众德首尊者","金刚藏尊者","瞿伽利尊者","日照明尊者","除疑网尊者","无量明尊者","除众忧尊者","无垢德尊者","光明網尊者","善修行尊者","坐清凉尊者","无忧眼尊者","去盖障尊者","惠金刚尊者","义成就尊者","善住义尊者","信证尊尊者","行敬端尊者","德普洽尊者","师子作尊者","行忍慈尊者","无相空尊者","勇精进尊者","胜清净尊者","有性空尊者","净那罗尊者","法自在尊者","师于颊尊者","大贤光尊者","摩诃罗尊者","音调敏尊者","师子臆尊者","坏魔军尊者","分别身尊者","净解脱尊者","质直行尊者"];
const xiyuanArhatIds=[];
for(const name of XIYUAN_ROHAN_NAMES){
 const existing=GODS.find(g=>g.system==='佛教人物'&&g.name===name);
 if(existing){existing.sources=[...new Set([...(existing.sources||[]),'xiyuan500'])];existing.note=(existing.note||'')+' 同名也列于苏州西园戒幢律寺五百罗汉名录（寺院版本）。';xiyuanArhatIds.push(existing.id);continue;}
 const id='xiyuan_arhat_'+[...name].map(ch=>ch.codePointAt(0).toString(16)).join('_');
 addBuddhist({id,name,alias:name,group:'罗汉',sourceName:'苏州西园戒幢律寺五百罗汉名录（参照2004年版、2009年再印）',sources:['xiyuan500'],period:'汉地寺院罗汉堂传统；西园寺名录版本',lead:'列名于西园寺五百罗汉名录。',origin:'此尊号出现在苏州西园戒幢律寺公开的五百罗汉目录中，属于汉地寺院罗汉堂供奉名录。',history:'所据是西园寺公开目录，页面注明参照西园寺2004年第一版、2009年第二次印刷。该寺院名录与《法住记》十六罗汉名单属于不同层次和版本。',role:'当前可核实的是寺院名录中的尊号与罗汉身份；该目录没有为每一位尊者分别提供个人生平或专属神职，本卡不臆造。',domains:['汉地寺院罗汉','西园寺名录'],storyTitle:'西园寺罗汉堂名录',story:'汉地寺院五百罗汉尊号在不同历史碑刻、寺院和版本间有差异；本条明确采用西园寺公开名录。',note:'罗汉是佛弟子证果身份，不等同天神；同一人物可能在其他名录中有异译或异名。',region:'苏州西园戒幢律寺及其汉地罗汉堂名录传统'});
 const record=BUDDHIST_RECORDS.pop();GODS.push(record);xiyuanArhatIds.push(id);
}
const arhatGroupIndex=RELATIONS.buddhist.groups.findIndex(g=>g.name.startsWith('罗汉｜'));
RELATIONS.buddhist.groups.splice(arhatGroupIndex+1,0,{name:'罗汉｜西园寺五百罗汉名录（汉地寺院版本）',detail:`按苏州西园戒幢律寺公开名录整理，去重后录入 ${xiyuanArhatIds.length} 个具名尊号。该寺院版本不等同经典统一名单；每位尊者没有传记依据的部分明确留白。`,ids:xiyuanArhatIds});
RELATIONS.buddhist.subtitle='汉地佛教 · 经典尊格与寺院名录分层';
RELATIONS.buddhist.description='本页只呈现汉族地区汉传佛教的经典传统、寺院供奉和本土化形态，不展开印度佛教与藏传佛教各自的神祇系统。若汉地供奉尊格有外来来源，会在卡片里说明其源流。佛、菩萨、罗汉、天众身份不同，不构成统一官阶；五百罗汉等名单按具体寺院版本标注。';
if(!RELATIONS.buddhist.source.includes('xiyuan500'))RELATIONS.buddhist.source.push('xiyuan500');
Object.assign(SOURCE,{buddhas35:{title:'《三十五佛名礼忏文》名录与礼忏传统',url:'https://www.hrfjw.com/foxue/changshi/201668.html'}});
const HAN_35_BUDDHAS=['释迦牟尼佛','金刚不坏佛','宝光佛','龙尊王佛','精进军佛','精进喜佛','宝火佛','宝月光佛','现无愚佛','宝月佛','无垢佛','离垢佛','勇施佛','清净佛','清净施佛','娑留那佛','水天佛','坚德佛','旃檀功德佛','无量掬光佛','光德佛','无忧德佛','那罗延佛','功德华佛','莲华光游戏神通佛','财功德佛','德念佛','善名称功德佛','红炎幢王佛','善游步功德佛','斗战胜佛','善游步佛','周匝庄严功德佛','宝华游步佛','宝莲华善住娑罗树王佛'];
const han35Ids=[];
for(const name of HAN_35_BUDDHAS){
 const existing=GODS.find(g=>g.system==='佛教人物'&&g.name===name);
 if(existing){existing.sources=[...new Set([...(existing.sources||[]),'buddhas35'])];han35Ids.push(existing.id);continue;}
 const id='han35_buddha_'+[...name].map(ch=>ch.codePointAt(0).toString(16)).join('_');
 addBuddhist({id,name,alias:name,group:'佛',sourceName:'汉传佛教三十五佛礼忏名录',sources:['buddhas35'],period:'大乘礼忏传统；汉地佛教仪轨传承',lead:'列名于汉传佛教三十五佛礼忏名录。',origin:'此佛名见汉传大乘礼忏所持三十五佛名录；具体译名依所用礼忏文本。',history:'三十五佛礼忏名录见大乘经典及后续汉地仪轨传统；各仪轨的译名、用字可能有异。',role:'在礼忏仪轨中作为礼敬、忏悔对象；名录未为每位佛分别设置专属现实职司。',domains:['三十五佛礼忏','大乘佛名'],storyTitle:'三十五佛名录中的位置',story:'本条用于标记尊名及其在汉地礼忏名录中的位置；若所据仪轨无独立传记或愿力说明，不补造。',note:'三十五佛是特定礼忏名录，不等于“佛教全部诸佛”的封闭名单。'});
 const record=BUDDHIST_RECORDS.pop();GODS.push(record);han35Ids.push(id);
}
RELATIONS.buddhist.groups.splice(1,0,{name:'佛｜三十五佛礼忏名录（汉传仪轨）',detail:'依据汉地礼忏所持名录；这是一个具名仪轨序列，不代表佛教全部诸佛，也不形成佛与佛间官阶。',ids:han35Ids});
if(!RELATIONS.buddhist.source.includes('buddhas35'))RELATIONS.buddhist.source.push('buddhas35');

// Source-backed completion pass for foundational figures and previously thin Han-Buddhist entries.
const CARD_RESEARCH_UPDATES={
 nuwa:{history:'《淮南子·览冥训》保存女娲炼五色石补天、断鳌足立四极等叙事。抟土造人等传说见于其他文本与后世传承，不应合并成一部古籍中的单一原貌。',duty:'女娲不是统一神谱中的行政神职。此处按神话传统说明其创世、补天与生命起源意象。'},
 fuxi:{history:'《周易·系辞下》以“包牺氏”叙述观象作卦、结网等文化发明；后世文献逐渐将其与伏羲、人文始祖传统联系起来。',duty:'伏羲的职能属于文化英雄与始祖神话叙事，不是道教天庭官职。'},
 pangu:{history:'《三五历纪》归于三国时期吴人徐整，原书已经失传。《艺文类聚》卷一保存其天地混沌、盘古出生、清阳升天、浊阴成地及盘古随天地生长的引文。唐代澄观《华严经疏钞》还保存另一篇较完整的盘古叙事，写到龙身人首、开目为昼、闭目为夜及死后化生万物。两篇文本的内容和传承位置不同；身体化生细节不能全部算作《三五历纪》原文。',duty:'盘古是创世神话中的开辟者。天地分化和身体化生分别解释宇宙结构与自然万物的来历；这类叙事职能不等于宗教官职。'},
 change:{history:'嫦娥奔月故事见于汉代《淮南子》及高诱注释传统。后世月宫、玉兔、桂树与中秋团圆叙事不断叠加，版本不可倒推为汉代文本原貌。',duty:'古籍并未为嫦娥建立统一的天庭职司；此条记录月亮神话与后世民俗文化形象。'},
 guanyin:{history:'观世音菩萨的经典形象见于汉译大乘经，汉地随经典讲诵、造像与观音信俗逐渐发展出多种形象；白衣观音等只是其中一类。',duty:'佛教经典以观世音闻声救苦、随类应化说明其愿行；这是宗教教义与信仰表述，不是行政职务。'},
 shijia:{history:'释迦牟尼是佛教创始者的尊称。其生平叙事主要见于佛教传记与经典传统；汉地供奉、造像和称谓随佛教传播发展。',duty:'佛陀作为觉悟者与教法导师受到尊奉；“如来”是佛的尊号之一，不等同天庭官位。'},
 wenshu:{history:'文殊师利作为智慧菩萨见于大乘经典。汉地五台山文殊信仰、寺院造像与讲经传统进一步塑造了中国佛教中的文殊形象。',duty:'文殊菩萨象征般若智慧与教化，不属于道教式的官僚神职序列。'},
 puxian:{history:'普贤菩萨见于大乘经典，汉地以峨眉山为重要道场，并发展出骑白象等常见造像形式；具体图像随经典和寺院传统而异。',duty:'普贤以行愿、实践菩萨道的教义形象受到尊奉，不是行政职官。'},
 dizang:{history:'地藏菩萨信仰以大乘经典为依据，在汉地发展出九华山道场、地藏忏仪与僧形造像等传统；经典叙事和地方信俗应分别说明。',duty:'地藏的愿行主要以救度苦难众生的佛教信仰表达，不应解释为现实世界的司法或行政职务。'},
 mile:{history:'弥勒作为未来佛见于大乘经典。汉地寺院中常见的布袋和尚式弥勒形象，是五代以后逐步形成的本土化造像传统，与早期弥勒菩萨像有别。',duty:'弥勒的经典身份是未来成佛者；布袋形象所承载的宽厚寓意属于后世汉地造像与民俗接受。'},
 wukong:{history:'孙悟空是明代小说《西游记》塑造的文学人物，其形象与更早的取经故事、说唱和戏曲传统有关。小说中的神职与经历不能当作宗教经典记载。',duty:'孙悟空的身份和称号依《西游记》等文学文本而定，不是传统宗教的统一神职。'},
 lijing:{history:'托塔天王李靖是佛教毗沙门天王、历史人物李靖传说与中国小说戏曲长期融合的形象；《西游记》《封神演义》各有不同设定。',duty:'本卡只记录小说中的统兵、护法等角色；不可据文学描写推定历史李靖或所有寺院天王信仰的职掌。'},
 leizhenzi:{history:'雷震子是《封神演义》塑造的角色，身世、学艺和风雷双翅均属于小说叙事。不能因其名字和能力将其等同雷公、雷祖或雷部神职。',duty:'在《封神演义》中作为助周神将参与战争；没有独立的传统宗教神职依据。'},
 jiangziya:{history:'姜尚（姜子牙）见于周初历史传统；《封神演义》在此基础上加入昆仑学道、辅周伐纣和主持封神等文学设定。历史人物与小说角色需分开叙述。',duty:'“封神者”是《封神演义》的叙事职能，不是各宗教神谱中通行的封神官职。'},
 yuelao:{history:'月下老人的经典故事见唐代传奇《续玄怪录·定婚店》，以婚姻簿册和红绳叙述姻缘。后世月老庙、画像与民俗不断丰富这一形象。',duty:'月老是后世民间姻缘信俗中的象征神灵；红绳牵缘属于传说意象，不构成可考的现实职权。'},
 weituo:{period:'汉传佛教护法信仰；唐代以后寺院造像传统',origin:'韦驮（韦天将军）是佛教护法天神。故宫博物院资料记其梵名音译及汉地寺院造像位置；常见形象为武将装束、手执金刚杵。',history:'故宫博物院资料指出，道宣在唐初记载其事迹后，韦驮像逐渐安置于寺院天王殿弥勒像之后、面向大雄宝殿。',role:'在汉传寺院中承担护持佛法、守护道场的护法象征；寺院造像仪轨和具体说法可能有别。',duty:'护持佛法与寺院道场；此为宗教护法身份，不是世俗行政职务。',story:['天王殿中的护法','汉地寺院常以韦驮像与弥勒像相对，形成可辨认的殿堂布局。此布局是寺院传统，不等于所有寺院完全一致。'],sources:['weituoPalace','buddhism'],note:'韦驮信仰源自佛教传统，汉地塑像服饰与位置属于本土寺院发展；不与道教王灵官混同。',editorialStatus:'已补核心来源与汉地寺院形态；画像待补'},
 sudhana:{period:'大乘《华严经·入法界品》及汉地善财五十三参图像传统',origin:'善财童子是《华严经·入法界品》中的求法者。其参访善知识、最终参普贤的叙事，构成汉地熟悉的“五十三参”传统。',history:'《华严经》叙述善财受文殊指引而遍访善知识；历访人数在不同译本、注疏和计数方式中有差异，故以通行“五十三参”称呼并保留文本口径。',role:'作为求法与参学的菩萨道典范，其身份来自《华严经》叙事，不是独立护法神职。',duty:'代表发心求法、参学善知识的修行形象；没有世俗或天庭职官。',story:['参访善知识','善财从文殊受教后遍访善知识，最终参礼普贤。汉地壁画与造像常将其作为观音胁侍或华严经变人物。'],sources:['sudhanaDictionary','buddhism'],note:'善财童子是经典人物。参访次数和具体名单应依所采用的《华严经》译本与注疏，不把图像组合误当作统一传记。',editorialStatus:'已补核心经典依据；画像待补'},
 longnü:{period:'汉译《妙法莲华经·提婆达多品》及汉地观音造像传统',origin:'龙女在《妙法莲华经·提婆达多品》中是娑竭罗龙王之女，因献宝与成佛叙事而闻名；后世常作为观音胁侍形象之一。',history:'故宫博物院所引《法华经》叙事记龙女年八岁、听文殊讲经、向佛献宝并示现成佛。此为经典宗教叙事，不是可考历史事件。',role:'经典故事用于阐释成佛可能与修行证悟；不另推演龙女具有普遍龙族行政职权。',duty:'在汉地佛教中作为《法华经》人物及观音造像相关胁侍被尊奉；没有独立的普遍神职。',story:['龙女献宝','《法华经·提婆达多品》写龙女献宝后成佛。后世观音造像中常见龙女形象，但造像组合并非所有寺院固定一致。'],sources:['longnüPalace','sutraLotus'],note:'龙女此条以《法华经》人物为主，不与民间龙女、龙王眷属或其他地域传说自动合并。',editorialStatus:'已补核心经典依据；画像待补'},
 arhats:{period:'《法住记》十六罗汉传统与汉地十八罗汉造像发展',origin:'汉地十八罗汉是由十六罗汉信仰发展而来的本土组合。故宫博物院资料指出，其形成与唐末罗汉图像增绘、北宋题赞及后世寺院造像有关。',history:'《法住记》列十六罗汉；十八罗汉组合在汉地逐渐出现，但后增两位名单长期不一。故宫博物院所述张玄、贯休等图像传统只是其形成线索之一，不应把某一名单写成唯一标准。',role:'罗汉为证果佛弟子身份；十八罗汉以群像供奉与护持正法意象流传，名单按寺院、时代和文本版本有别。',duty:'作为汉地寺院罗汉堂中的群像受到礼敬；个别尊者的组合身份和排序依具体造像、名录版本记录。',story:['十六如何成为十八','汉地十八罗汉并非《法住记》原有固定名单。不同寺院和艺术作品对后增两位的选择不一，故本条只作为组合入口。'],sources:['arhatsPalace','arhatResearch'],note:'此条是群体名录入口，不是一位单独人物。汉地十八罗汉与藏传十八罗汉的名单和体系不可混为一谈。',editorialStatus:'已补汉地组合形成与版本差异；画像待补'},
  garan:{period:'汉地寺院伽蓝护法传统；各寺供奉对象有异',origin:'伽蓝首先指僧伽居住、修行的寺院，也可指护持寺院的护法神类别。汉地寺院的伽蓝殿供奉对象并不统一，近世常见关帝伽蓝信仰。',history:'伽蓝护法类别源于佛教寺院传统；新华网资料概述其在中国寺院中由多种护法形象发展，并记述关羽被汉地佛教吸纳为伽蓝护法的流传故事。',role:'这是护法类别或殿堂供奉称谓，不必然指同一位神。关帝只是汉地寺院中常见的一种伽蓝尊奉对象。',duty:'护持寺院与僧团道场；具体供奉对象依寺院传统，不把类别误作一位固定人物。',story:['从寺院到护法名号','“伽蓝”既可指寺院，也可指护法类别。部分汉地寺院尊关帝为伽蓝护法，但各寺供奉习惯不同。'],sources:['garanXinhua','buddhism'],note:'伽蓝护法不是关羽的唯一身份，也不代表所有寺院都奉关羽为伽蓝。',editorialStatus:'已补类别边界与汉地奉祀说明'},
 qin_qiong:{period:'唐代历史人物；门神形象见于后世民俗与图像传统',origin:'秦琼（秦叔宝）是唐初武将，后来与尉迟恭并列成为常见门神。门神形象属于历史人物逐步进入家宅信仰与年节习俗的结果。',history:'唐代史籍记载秦琼的军事经历；后世门神图像、年画和春节张贴习俗将秦琼与尉迟恭组合。不能把小说中的人物经历直接当作正史。',role:'民间家宅门神之一，常与尉迟恭成对出现，象征守门、辟邪与纳福；各地门神组合并不相同。',duty:'民俗中的守门护宅象征，不是有统一道教品秩的天庭神官。',story:['从唐将到门神','历史上的秦琼与门神图像中的秦叔宝不是同一层面的材料；后者体现了民间将忠勇武将纳入家宅守护的过程。'],sources:['folkTaxonomy','folk'],note:'门神组合地域差异很大；此处记录秦琼与尉迟恭这一常见年画组合，不视为唯一门神系统。',editorialStatus:'已补历史人物与民俗神格区分；画像待补'},
 yuchi:{period:'唐代历史人物；门神形象见于后世民俗与图像传统',origin:'尉迟恭（尉迟敬德）是唐初武将，后世民间常将他与秦琼并列为门神。武将门神是家宅守护信俗，不等于历史人物生前的官职。',history:'尉迟恭的历史身份见唐代史籍；其作为门神的形象经年画、小说、戏曲和春节习俗传播。门神传说版本繁多，不能把某一故事当成神格形成的唯一证据。',role:'常见武将门神之一，通常与秦琼分列门扇，承担守门、镇宅的象征意义。',duty:'民间家宅守护象征；没有全国统一的宗教官阶或单一职掌体系。',story:['武将守门','秦琼、尉迟恭常见于成对门神画。不同地区和建筑类型还会供奉其他门神，组合具有地方性。'],sources:['folkTaxonomy','folk'],note:'尉迟恭的历史生平与后世门神传说需分开阅读。',editorialStatus:'已补历史人物与民俗神格区分；画像待补'},
 well_god:{period:'长期民间家宅与村落信俗；各地仪式有异',origin:'井神是围绕水井形成的家宅、村落守护信仰类别。它不是一位全国统一、姓名固定的神；不同地方可与水神、龙王或井边祭祀观念交叠。',history:'井神信俗与传统生活中取水、护井和禁忌有关，常以地方祭祀或家宅神名目出现。现有材料不足以为其指定一个统一创始年代或固定经典来源。',role:'民俗层面祈求水源安全、饮水丰足并维护用水禁忌；具体礼俗因地而异。',duty:'井、水源与取水秩序的地方性守护象征；并非道教统一神职。',story:['水井边的敬畏','传统村落把水井视为共同生活资源，围绕井形成禁忌、祭祀和守护观念，井神由此体现人与水源的关系。'],sources:['folkTaxonomy','householdDeities'],note:'“井神”是类别名。若后续获得具体村落碑刻、庙志或田野资料，应另建地方版本卡。',editorialStatus:'已说明信仰类别与证据边界；画像待补'},
 bed_god:{period:'长期家宅信俗；名称、职能与祭俗存在地域差异',origin:'床神是围绕卧床、睡眠与家庭生活形成的民间信仰类别。其形象与称谓并不统一，部分地区还与床母、床婆等生育和幼儿保护信仰相连。',history:'历史文献和地方习俗保存了床神、床母等不同称呼与祭俗；相关记载不能概括成全国一致的单一人物传记。',role:'民俗中祈愿安睡、护佑孩童或家庭生活平安；具体功能取决于当地传统。',duty:'家宅生活与寝居空间的守护象征，不属于固定道教官阶。',story:['床边的护佑','围绕寝居和婴幼儿形成的祭俗，使床神信仰进入日常家庭生活；各地称谓、仪式和职能不完全相同。'],sources:['folkTaxonomy','bedDeities'],note:'本卡按信仰类别收录；“床神”“床母”等称谓不可未经材料核对就合并为同一尊神。',editorialStatus:'已说明地方差异与类别边界；画像待补'},
 toilet_god:{period:'传统家宅信俗；地方与时代材料有差异',origin:'厕神是与家宅厕所空间相关的民间信仰类别。中国民俗中存在紫姑等特定传说人物，但“厕神”类别与紫姑故事并非处处完全等同。',history:'古代岁时记和后世民俗资料保存了正月迎紫姑等习俗。不同文献对紫姑身份、故事和所司事项有异说，需按具体文本标注。',role:'相关信俗常用于占验、祈福或解释家宅空间禁忌；具体做法因地域和时代而异。',duty:'家宅空间的民俗性神灵类别；不能据类别名推定全国统一职掌。',story:['紫姑与厕神类别','部分地区将紫姑纳入厕神或厕中占验习俗，但各地厕神信俗并不都指紫姑。'],sources:['folkTaxonomy','householdDeities'],note:'厕神是类别入口。紫姑若有独立地方或文献条目，应与类别卡分开并明确版本。',editorialStatus:'已说明类别与紫姑传说的关系边界；画像待补'},
 niulang:{period:'先秦诗歌意象至汉代星宿故事；后世七夕民俗持续演变',origin:'牛郎织女故事与牵牛、织女星宿观念相连。《诗经》已有牵牛、织女星名，但早期诗句不等于后世完整爱情故事。',history:'牛郎织女相会的叙事在汉代以后逐步发展，后与七夕乞巧、地方传说和戏曲文学交织。各地故事在人物身份、相会日期和情节上有差异。',role:'作为星宿神话与七夕故事人物，承载季节星象、相会传说和民俗节日意义；不属于统一宗教官阶。',duty:'星宿传说中的人物形象；不设固定宗教职司。',story:['星名与相会故事','早期星名记录、汉代星宿叙事与后世牛郎织女爱情故事属于不同历史层次，阅读时应避免混为一个定型文本。'],sources:['folkTaxonomy','niulangZhinu'],note:'七夕传说包含多个地区版本；此卡记录通行故事线索，不宣称存在唯一原始版本。',editorialStatus:'已补文献层次与传说版本说明；画像待补'},
 zhinv:{period:'先秦诗歌意象至汉代星宿故事；后世七夕民俗持续演变',origin:'织女与牵牛星相对的星宿意象见早期文献；完整的织女下凡、婚姻和天河阻隔故事经过长期演变，后成为七夕传说核心。',history:'《诗经》中的织女意象尚非后世完整爱情故事。汉代以来的星宿叙事、民间传说及七夕乞巧习俗共同塑造了今日熟悉的织女形象。',role:'作为星宿神话与七夕传说人物，常与纺织、巧艺和节令故事相连；这些是文学与民俗意象，不是统一神职。',duty:'织女星拟人化及七夕故事中的人物身份；没有可据以排列的宗教官阶。',story:['织女星与七夕','织女从星名意象发展为纺织仙女和爱情故事人物，体现了天象解释、文学叙事与岁时节俗的层累。'],sources:['folkTaxonomy','niulangZhinu'],note:'不同地区的织女故事、七夕仪式与乞巧对象各有差别。',editorialStatus:'已补文献层次与民俗演变说明；画像待补'},
 qiniangma:{period:'闽台七娘妈与七夕信俗；地方祭仪有异',origin:'七娘妈是闽台民间信仰中与儿童成长、成年礼和七夕相关的神灵。其与织女、七星娘娘等观念存在地方关联，但称谓和神格并非各地完全一致。',history:'闽台地方资料记录七娘妈祭祀与儿童契约、成年礼等习俗；具体仪式、年龄节点和神祇解释随地区而异。',role:'部分闽台信俗中祈求儿童平安成长，并在特定年龄举行还愿或成年礼仪式；不可外推为全国统一职掌。',duty:'地方信仰中的儿童守护与成长礼俗，属于区域性信俗，不是汉地佛道共通神职。',story:['七夕与成长礼俗','闽台部分地区把七夕与七娘妈祭祀、儿童成长仪式相联，显示同一节日可发展出不同地方信仰。'],sources:['folkTaxonomy','niulangZhinu'],note:'本卡注明闽台地域范围；需按具体县市补录仪式资料，避免将一地实践概括成全国习俗。',editorialStatus:'已补区域范围与信俗边界；画像待补'},
 hehe:{period:'唐宋以来寒山、拾得传说；清代以后和合神像广泛流传',origin:'和合二仙通常指寒山、拾得。故宫博物院资料将二人传说与唐代僧人形象、清代雍正时期敕封及后世民间和合寓意联系起来。',history:'寒山、拾得的僧人传说先在诗文与寺院传统中流传，后被塑造成象征和合、姻缘与家庭美满的民间形象；具体敕封故事与称号须按文献版本理解。',role:'民间常作为和睦、团圆、婚姻美满的吉祥象征；不同图像会持荷、盒等物，寓意来自谐音和后世图像传统。',duty:'祝愿关系和合的民俗象征，不是全国统一的婚姻行政神职。',story:['寒山拾得与“和合”','僧人传说经后世敕封、图像和吉祥寓意转化为和合二仙信仰，体现历史人物形象与民俗神格的层累。'],sources:['folkTaxonomy','hehePalace'],note:'两位人物的历史、禅宗传说与民间神像寓意应分层叙述。',editorialStatus:'已补人物传说与民俗寓意；画像待补'},
 liuhai:{period:'五代至宋元传说逐步形成；明清戏曲与图像广泛传播',origin:'刘海戏金蟾是中国民间传说和道教相关图像传统中的人物故事。刘海常被联系到五代、十国间刘操等历史人物，但其传说生平与历史身份不能简单等同。',history:'后世故事逐渐加入金蟾、钱串和点化情节，形成招财纳福的吉祥图像；不同地区、文献和戏曲版本对刘海身份说法不一。',role:'民间图像中常寓意招财、纳福与修道得道；“戏金蟾”故事不构成可核实的历史传记。',duty:'后世民间信俗和吉祥图像中的人物，不宜据此列入道教统一神阶。',story:['刘海戏金蟾','金蟾与钱串成为招财图像的重要符号。故事经过戏曲、年画和地方信仰传播，刘海的历史原型仍需区分不同说法。'],sources:['folkTaxonomy','liuhaiShaanxi'],note:'人物原型有多种考证说法；卡片采用“传说形象”口径，不将单一说法写成定论。',editorialStatus:'已补传说形象与历史原型的不确定性；画像待补'},
 zhusheng:{period:'闽台及东南沿海妇幼信俗；各地神格组合有异',origin:'注生娘娘是汉地部分地区，尤其闽台信仰中与求子、孕产和幼儿保护相关的女神。其神像、配祀和称谓因宫庙传统而异。',history:'地方庙宇、仪式和学术田野记录显示，注生娘娘信仰与妇女生育经验及地方祈愿相连；现有材料不足以确认一个全国统一的起源年代或唯一经典来源。',role:'在部分地区被祈求保佑求子、孕产平安及婴幼儿成长；具体分工依当地庙宇仪式说明。',duty:'区域性妇幼信俗神灵；不是道教或佛教普遍教义中的统一职官。',story:['求子与护幼信俗','注生娘娘信仰反映地方社会对生育、母婴平安的祈愿。不同宫庙可能与临水夫人、七娘妈等共同奉祀，但不可因此自动合并神格。'],sources:['folkTaxonomy','zhushengTaiwan'],note:'需以具体地区的庙志、碑记和田野记录逐项补证；“注生”“送子”不可不加辨析地当作同一尊格。',editorialStatus:'已补区域信仰与来源边界；画像待补'},
 songzi:{period:'中国民间求子与护幼信俗；尊格随地区而异',origin:'“送子娘娘”常是民间对具有送子、护幼功能的女神或神像的通称，不一定指唯一固定人物。观音、碧霞元君、临水夫人等在不同地区均可能承担相关祈愿。',history:'求子信俗附着于多种地方神祇与寺庙实践，形成时代、地域各异的送子形象。尚无依据将其统一追溯为同一位神或确定同一套经典职掌。',role:'作为求子、孕产或儿童平安祈愿的功能性称谓；具体对象应以当地庙宇主祀和仪式记录为准。',duty:'民俗功能类别，而非单一神祇实体或统一宗教神职。',story:['功能称谓而非唯一人物','“送子”说明信众祈求的功能，不能单凭称呼判断神祇身份；应结合神像、庙名、地方传说和仪式记录。'],sources:['folkTaxonomy','householdDeities'],note:'后续如确认具体神像所指，可另设人物卡并与本类别建立“地方奉祀/功能相关”关系。',editorialStatus:'已厘清功能类别与具体神祇差异；画像待补'},
 zhongkui:{period:'唐代以来钟馗故事；宋以后驱傩与年画传播',origin:'钟馗是中国驱邪传说人物。唐代以来的钟馗故事经笔记、绘画、岁时仪式和戏曲传播，关于其生平及封号有不同版本。',history:'唐人笔记及后世文献保存了钟馗受命驱鬼等叙事，宋以后钟馗像逐渐成为岁末辟邪图像。传说不能作为真实历史人物传记。',role:'民间岁时与家宅图像中常作为驱鬼辟邪者；具体仪式和所司事项依地域传统。',duty:'民俗驱邪形象，不是道教神谱中地位固定、职掌统一的最高神或官职。',story:['由传说进入岁时图像','钟馗故事被历代绘画与年节习俗反复改写，因而存在多种形象和身世版本。'],sources:['folkTaxonomy','folk'],note:'民间钟馗信仰与道教驱邪仪式、小说戏曲中的具体故事需分别标明来源。',editorialStatus:'已补文献层次与信仰边界；画像待补'},
 huode:{period:'历代火神信仰；灶神、火德星君与地方火神有别',origin:'火德星君是传统五行、星宿与火神信仰中的尊号之一；民间不同地区还奉祝融、火神、窑神或灶神，不能一概视为同一尊神。',history:'火神崇拜与防火、冶炼、灶火等生活实践相连。道教科仪、星宿信仰和地方庙祀中“火德”称谓有所发展，但单一全国统一谱系并不存在。',role:'常见祈求消灾、防火、护佑行业或调摄火候的象征；具体对象随庙宇和仪式而定。',duty:'火神信俗类别中的尊号；需按具体经典或庙祀来源辨析，不作统一官阶说明。',story:['火从日用到神祇','火兼具生活资源与灾害风险，因而形成灶火、炉火、行业火神和星宿火德等多层信仰。'],sources:['folkTaxonomy','householdDeities'],note:'本卡仅说明“火德星君”常见称谓及其多源性；不与祝融、灶君或各地火神自动合并。',editorialStatus:'已补多源传统与尊格边界；画像待补'},
 zhurong:{period:'先秦神话文献所见；后世火神与南方神话传统发展',origin:'祝融见于先秦至两汉文献中的神话与古史叙事，常与火、南方或古帝王谱系相联系。其身份在不同文本中并不一致。',history:'《山海经》《左传》《国语》《史记》等传统各自保存相关说法；祝融既可能作为神名，也被纳入古帝王谱系，不能简单整理成单一生平。',role:'神话叙事中与火政、南方或古代部族历史记忆相关；这些身份随文献传统而异。',duty:'属于上古神话与古史传说人物，不是后世道教天庭职司的直接同义词。',story:['神名与古史人物','不同古籍将祝融安置在不同谱系中，体现神话、古史和祭祀传统交错，不宜强定唯一版本。'],sources:['folkTaxonomy','shanhai'],note:'后世火神信俗可能借用祝融名号，但不能据此把所有火神信仰并为一个体系。',editorialStatus:'已补古籍多版本与后世信俗区分；画像待补'},
 ziwei:{period:'中古道教星辰信仰与天界神系；尊号、统摄说法依经典传统',origin:'紫微大帝即中天紫微北极大帝。道教宝诰将其置于紫微星宫，统摄星辰运行；三官信仰中“天官紫微大帝”也使用紫微名号，二者须按具体经典和称号语境辨析。',history:'中国道教协会所载《星主宝诰》称中天紫微北极大帝为万星教主；其尊格又与天文星官、天界秩序观念相结合。不同经典的神系结构并非完全一致。',role:'道教天界星辰尊神，常与北极、紫微垣及星辰统摄观念相联；不宜把其与三官中的天官紫微帝君因名号相近而直接合并。',duty:'象征统御星辰与天象秩序；这是宗教经典中的神职描述，不等于现实行政等级。',sources:['baoGao','starsAndPost'],note:'“紫微大帝”“天官紫微大帝”等名号须保留文本差异；层级位置依具体道经或道教科仪说明。画像为当代想象插画，不是历史造像复原。',editorialStatus:'资料与来源已补；画像为当代想象插画',portraitImage:'assets/ziwei.webp',portraitPending:false},
 gouchen:{period:'道教四御体系与星辰神学传统；层次因道经、宫观谱系而异',origin:'勾陈上宫天皇大帝见于道教宝诰，与紫微北极等尊神共同出现。宝诰称其佐理玄化、统御星辰；其具体位置按道教经典体系说明。',history:'中国道教协会公开《天皇宝诰》提供勾陈尊号与神职表述。后世常将其列入四御，但各类神谱的成员、次序和称号并非所有时代完全相同。',role:'道教上界尊神，常见解释侧重辅佐天界秩序、统御星辰与兵革权衡。',duty:'在部分道教神谱中列四御之一；宝诰性神职属于信仰文本，不应扩写为无差别统辖所有诸神。',sources:['baoGao'],note:'当前按道教宝诰和常见四御体系说明，未将不同神谱中的位序差异抹平。',editorialStatus:'已补道教协会宝诰来源与体系限定；画像待补'},
 houtu:{period:'先秦地祇祭祀传统；后世道教尊号与神格发展',origin:'后土皇地祇承接古代地祇祭祀传统，在道教中形成尊号和神格。道教《后土宝诰》以坤元、生育万物、依托岳渎山川等语说明其信仰意义。',history:'道教协会公开宝诰文本可确认后土尊号与道教礼诰中的地母神学；古代后土祭祀、各地后土庙和后世女神化的发展需分阶段理解。',role:'道教地祇尊神，象征大地承载、化育万物；地方祭祀中也常与土地、社神等信仰相接，但身份层次不能一概等同。',duty:'主地祇与坤元化育的宗教意象；具体祭祀与神职解释因历史、经典和地方传统而异。',sources:['baoGao','folkTaxonomy'],note:'后土皇地祇与地方土地神不是简单同级异名；本条按尊神传统收录。',editorialStatus:'已补道教宝诰与古代地祇传统说明；画像待补'},
 tianguan:{period:'道教三官信仰；三元节俗自中古以来持续发展',origin:'天官是天、地、水三官之一，常尊称上元一品赐福天官紫微大帝。中国道教协会资料说明三官信仰由天地水自然崇拜、早期道教祈禳实践与三元节俗逐步交织形成。',history:'道教协会资料引述三官手书传统及上元、中元、下元节日演变，并记载宋明以来三官职掌和民间天官赐福图像的发展。',role:'在三官信仰中主赐福，与地官赦罪、水官解厄构成三元对应；各时期经典对其统摄范围有变化。',duty:'三官体系中对应上元赐福；不应与星辰神系中的中天紫微北极大帝仅凭相同紫微名号合并。',sources:['threeOfficials'],related:[['diguan','三官之一，同属中元体系'],['shuiguan','三官之一，同属下元体系']],note:'三官体系的具体神谱叙事有多种版本；此卡优先采用道教协会公开资料。',editorialStatus:'已补道教协会来源与三官名号辨析；画像待补'},
 diguan:{period:'道教三官信仰；中元节与赦罪礼俗',origin:'地官是天地水三官之一，常称中元二品赦罪地官清虚大帝。道教文献把地官与中元七月望日、赦罪和地祇系统联系起来。',history:'道教协会公开三官资料梳理三官与早期道教祈祷、三元节形成及后世神职解释的演变，显示地官职掌并非自始至终固定不变。',role:'在三官对应关系中主赦罪，常与中元节祭祀相联；不可据民间仪式将其直接等同十殿阎罗或后土。',duty:'三官体系中对应中元赦罪；属于宗教仪式和宇宙论职掌，不是现实司法官职。',sources:['threeOfficials'],related:[['tianguan','三官之一，同属上元体系'],['shuiguan','三官之一，同属下元体系']],note:'地官与地府官僚神祇是不同神格传统，存在叙事交集时应另列来源。',editorialStatus:'已补道教协会来源与职掌范围；画像待补'},
 shuiguan:{period:'道教三官信仰；下元节与解厄礼俗',origin:'水官是天地水三官之一，常称下元三品解厄水官洞阴大帝。其传统与古代水神崇拜、道教三官祈禳和下元节俗相结合。',history:'道教协会资料记载水官信仰与早期三官手书、三元节日及历代职掌解释的变化；道经中水官尊号和所统神灵亦有不同表述。',role:'在三官对应关系中主解厄，与下元十月望日礼俗相联；不能泛化成所有水神或龙王的总称。',duty:'三官体系中对应下元解厄；水府、河伯等神灵与水官的统属说法应依具体经文辨析。',sources:['threeOfficials'],related:[['tianguan','三官之一，同属上元体系'],['diguan','三官之一，同属中元体系']],note:'水官不等同于各地河神、海神或龙王。',editorialStatus:'已补道教协会来源与神格边界；画像待补'},
 wanglingguan:{period:'宋代道教护法传统；明代以后宫观供奉与灵官信仰发展',origin:'王灵官常称都天纠察大灵官。中国道教协会资料记其名王善、与萨守坚传法故事和明永乐年间受封等传统说法。',history:'相关传记主要见道教传说及后世神仙书，不宜当作未经争议的正史。明代以后王灵官在道观山门、殿堂中常见，成为护法神像的重要类型。',role:'道教护法尊神，形象常见赤面、金甲、执鞭，强调纠察、护法和镇守道场。',duty:'道教宫观中的护法与纠察象征；所属天将体系在不同道书、宫观传承中有差异。',sources:['lingguanDaoist','fourHoly'],note:'王灵官与佛教韦驮同属护法形象但来源和神系不同，不应合并。',editorialStatus:'已补道教协会人物资料与护法语境；画像待补'},
 leizun:{period:'中古以来雷法与道教雷神信仰；雷祖宝诰传统',origin:'九天应元雷声普化天尊又称雷祖。道教协会公开雷祖宝诰称其总司五雷、宣说玉枢经；相关经典对其化生来源有多种说法。',history:'道教协会指出雷祖来历存在不同传统，并引《无上九霄玉清大梵紫微玄都雷霆玉经》等解释；不可将某一来源说法当作唯一版本。',role:'道教雷法尊神，象征统摄雷霆与降魔护生。雷部各神将和雷法职司须按具体经书、科仪分别辨认。',duty:'总司五雷是宝诰中的神职表达；不应把雷公、电母及所有自然雷电神灵自动并为其下属。',sources:['thunderPatriarch','baoGao'],note:'雷祖神格包含多个经典和雷法谱系，卡片保留异说，不按小说《封神演义》替代道教文献。',editorialStatus:'已补道教协会雷祖宝诰及异说提示；画像待补'},
 beidou:{period:'古代北斗星辰崇拜；后续纳入道教星斗与延生科仪',origin:'北斗星君是由北斗七星观念发展出的道教星辰尊神。中国道教协会资料引《史记·天官书》及《北斗本生经》说明北斗信仰与星官、阴阳、四时和延生观念的结合。',history:'北斗崇拜早于道教形成，后经道经、斋醮与民间礼斗传统发展；七星各自尊号及神格在不同经本中存在差异。',role:'道教星斗信仰中常用于祈禳、延生与礼斗；星官宇宙论和个人命运信仰属于宗教传统，不是天文学上的人格实体。',duty:'统摄北斗星辰、护佑延生为常见信仰解释；本条指群体尊格入口，不代表七星中每一位神名完全固定。',sources:['starsAndPost'],note:'本条为北斗星君群体入口；若各星君分别建卡，应另注具体经本的异名版本。',editorialStatus:'已补道教协会资料与群体名录边界；画像待补'},
 chenjinggu:{period:'唐代人物传说与闽东临水宫信俗；宋以后封号及传播扩展',history:'国家级非遗资料称陈靖姑传说与唐代福州仓山、祈雨救民故事相关，并记录其信仰以古田临水宫为重要中心，传播至闽台及多地。传说故事与可独立考证的唐代史料须区分。',duty:'地方信俗中尊为妇女、儿童保护神；闽东临水宫信仰兼有道教科仪、祈福和地方社会组织功能。',sources:['chenjingguICH','regional'],editorialStatus:'已补国家级非遗来源与地方范围；画像待补'},
 baosheng:{period:'北宋吴夲传说与闽台保生大帝信俗',history:'国家级非遗资料将保生大帝信俗与福建青礁慈济宫、吴真人祭典和闽台地方文化联系起来；吴夲的医者身份及神异传说应区分史料与信仰叙事。',duty:'闽台民间尊为医神、祈求健康与疾病康复；具体仪式和医药传说属于地方信仰实践。',sources:['baoshengICH','regional'],editorialStatus:'已补国家级非遗资料与奉祀范围；画像待补'},
 qingshui:{period:'北宋高僧普足（1047—1101）及安溪清水岩信俗',history:'国家级非遗资料记清水祖师法号普足、俗名陈荣祖（又作陈昭应），为北宋泉州安溪高僧，后由安溪清水岩信俗传播至闽粤、港澳台及海外华人社群。',duty:'作为地方佛教高僧崇拜与民间护佑信仰对象，常见祈安、谢恩和巡境仪式；具体灵验传说按地区标注。',sources:['qingshuiICH','regional'],editorialStatus:'已补国家级非遗来源与历史身份；画像待补'},
 sanping:{period:'晚唐高僧义中禅师；福建平和三平寺信俗',history:'三平祖师通常指晚唐高僧义中禅师。国家级非遗资料记录三平祖师信俗以福建平和为中心，并传播至闽台多地；僧人传记与圆寂后的神异传说应分层阅读。',duty:'在地方佛教与民间信俗中受尊奉，仪式兼具礼佛、祈安及乡土共同体活动；并非汉传佛教通行的普遍菩萨或佛位。',sources:['sanpingICH','regional'],editorialStatus:'已补国家级非遗信俗资料与身份层次；画像待补'},
 wangye:{period:'闽南沿海与闽台社区王爷信俗；地区间差异显著',history:'国家级非遗及联合国教科文组织资料显示，“王爷”常见于沿海社区代天巡狩、迎王送王和送王船信俗。王爷可能是多位瘟神、地方神或历史人物的合称，没有唯一统一传记。',duty:'在相关地方仪式中祈求御灾、逐疫、护境与社区平安；其神名、数目、仪式周期及奉祀对象均依地方传统而异。',sources:['wangyeICH','regional'],editorialStatus:'已补国家级非遗来源与合称性质；画像待补'},
 jigong:{period:'南宋僧道济；地方传说及文学形象持续累积',history:'国家级非遗资料说明济公传说以南宋禅僧道济为基础，在天台形成地方口头文学传统，后经小说、戏曲、绘画和影视不断增饰。',duty:'济公不是佛教经典中的独立菩萨或统一神职；信众多以其济困扶危、惩恶扬善的传说形象表达民间愿望。',sources:['jigongICH','folkTaxonomy'],editorialStatus:'已补非遗传说源流与僧人、文学形象区分；画像待补'}
 ,dongyue:{period:'古代泰山祭祀；汉代礼制化，后纳入道教神系与东岳信俗',history:'中国道教协会资料指出，五岳祭祀早于道教；汉代开始形成制度，后逐步神化。东岳大帝与泰山祭祀、地方庙会及民间冥府叙事叠加发展。',duty:'作为东岳泰山神，传统上主山岳与地方护佑；在后世道教和民间叙事中又与幽冥考校、寿夭祸福联系。职掌随文本和时代变化。',sources:['fivePeaks','regional'],editorialStatus:'已补道教协会五岳祭祀史；职掌保留时代差异；画像待补'}
 ,wuyue:{period:'先秦祭山传统；汉代礼制发展，后被道教神仙体系吸纳',history:'五岳祭祀在殷周礼制中已有记载，汉代形成较稳定的国家祭祀制度；道教兴起后，各岳又被联系到洞天福地和山岳神仙传统。',duty:'这是五岳尊神的群体入口，分别对应东岳泰山、南岳衡山、西岳华山、北岳恒山、中岳嵩山；不构成五位神的统一上下级。',sources:['fivePeaks'],note:'各岳大帝名号和地方庙祀须逐岳标注；群体条目不替代个人卡片。',editorialStatus:'已补道教协会祭祀史与群体边界；画像待补'}
 ,hebo:{period:'先秦河神祭祀与文学叙事；后世道教河神体系发展',history:'河伯在先秦文献与祭祀传统中已见，身份常与黄河水神相联系；《庄子》《楚辞》等文学叙事又塑造不同形象。后世各地河神不可全部等同黄河河伯。',duty:'传统上与河流水域及相关祭祀相连；在道教神谱中的统辖范围依具体经书、流域与地方祀典而异。',sources:['fourRivers','folkTaxonomy'],note:'“河伯”可作黄河神名，也可被地方泛化为河神称谓，应依语境区分。',editorialStatus:'已补古籍、祭祀与地方河神区分；画像待补'}
 ,watergod:{period:'古代水神崇拜；多地域、多神格并存',history:'水神信仰源自对江河、湖海、泉井等水域的长期祭祀。道教经典、国家祀典与地方社区发展出河伯、四渎、龙王等不同神格，不能合并成一位“水神”。',duty:'本卡是水域神灵的主题入口，记录护水、祈雨、禳灾等信仰功能；具体职掌必须以地区和祭祀对象为准。',sources:['folkTaxonomy','fourRivers'],note:'功能类别卡，不是一尊固定神；请转入河伯、四渎神或地方水神条目查看具体源流。',editorialStatus:'已说明类别性质与信仰分流；画像待补'}
 ,fengbo:{period:'先秦风神祭祀与天象观念；后世道教及民间形象发展',history:'风伯见于古代祭祀和文献，是风的神格化称谓。后世出现飞廉等不同风神形象，文学作品又有独立塑造，名称、身份和谱系不始终一致。',duty:'传统祈禳中关联风候、农事与行旅；并非全国统一的单一神像或固定道教品秩。',sources:['folkTaxonomy','hierarchy'],note:'风伯与飞廉、风师等称呼需结合具体文献判断是否同指。',editorialStatus:'已补尊名多源及职能边界；画像待补'}
 ,yushi:{period:'先秦雨神祭祀；道教雷雨神系与地方祈雨仪式持续发展',history:'雨师作为降雨相关神灵见于早期国家祭祀和文献；后世道教科仪、雷部信仰及地方祈雨仪式又形成多种称谓与组合。',duty:'与祈雨、止雨和农事节令相关；“雨师”是职能性尊称，不能未经核对就等同某一位固定神。',sources:['folkTaxonomy','hierarchy'],note:'不与雷祖、龙王或风伯自动合并；相关仪式可能共同出现。',editorialStatus:'已补古代祭祀与后世仪式差异；画像待补'}
 ,donghailong:{period:'龙王水神信仰；东海神话、道教仪式与小说叙事交叠',history:'东海龙王属于龙王信仰中的海域尊格。海神祭祀、龙王祈雨传统与小说神话长期相互影响；《西游记》等文学作品中的宫廷设定不能代替所有道教或地方传统。',duty:'民间多祈求海域平安、风雨调和与水族护佑；不同沿海地区主祀龙神的名号和仪式各异。',sources:['folkTaxonomy','xiyou'],note:'四海龙王群体的尊号及分工在小说和地方信俗中不尽相同。',editorialStatus:'已补海域尊格与文学、信俗区分；画像待补'}
 ,nanhailong:{period:'龙王水神信仰；南海沿岸地方祭祀发展',history:'南海龙王是四海龙王观念中的海域神格之一，后与沿海龙王庙、祈雨仪式及文学故事结合；不同传统对称号和方位分配可能有异。',duty:'民间常祈风调雨顺、海上平安；不应从小说情节推定为全部南海信仰共同接受的唯一职掌。',sources:['folkTaxonomy','xiyou'],note:'本卡按常见四海龙王名录收录，地方海神信俗需另按地区说明。',editorialStatus:'已补海域尊格与地方差异；画像待补'}
 ,xihailong:{period:'龙王水神信仰；西海神话与四海龙王名录传统',history:'西海龙王为四海龙王名录中的西方海域尊格。其形象在道教祈雨、民间水神信仰及小说演义之间不断发展，不存在一部跨时代统一的龙王传记。',duty:'通常关联西海水域和风雨祈禳；具体所统水域、族属和神通应按所据文本分别标注。',sources:['folkTaxonomy','xiyou'],note:'龙王为多传统共有题材，本条保留汉地道教、民间和小说之间的区别。',editorialStatus:'已补名录语境与版本差异；画像待补'}
 ,beihailong:{period:'龙王水神信仰；北海尊格与四海名录传统',history:'北海龙王是四海龙王观念中的北方海域尊格，其传说随道教祈雨、地方龙王庙及小说演义发展，具体称号和谱系依文本而异。',duty:'民间常作为祈雨、护水与海域平安的信仰对象；不得将文学故事中的固定官阶视作所有地方传统。',sources:['folkTaxonomy','xiyou'],note:'本条为四海龙王之一的名录卡；各地实际主祀神名及庙祀对象可能不同。',editorialStatus:'已补名录语境与地方差异；画像待补'}
 ,yanluo:{period:'印度佛教阎魔观念传入；汉地地府信仰与道教冥府传统交融',history:'阎罗王与佛教Yama观念有关，传入汉地后与中国祖先祭祀、冥界审判观念及道教地府体系相互影响，形成多层次冥府神格。',duty:'常见信仰叙事中掌冥界审判，但不同经典、寺院和民间故事对阎罗与十殿体系的关系、位序并不完全相同。',sources:['tenYama','underworld'],note:'阎罗王与十殿阎王、酆都大帝不可直接当作同一层级或同一人物。',editorialStatus:'已补佛教源流与汉地冥府融合脉络；画像待补'}
 ,shidian:{period:'汉地佛教与道教冥府观念交汇；宋以后十王信仰成熟',history:'十殿阎王属于汉地冥府体系发展出的群体名录，融合佛教十王信仰、道教冥府官僚观与民间亡者审判叙事。不同经卷、仪式和地方图像的王名与次第可能有差别。',duty:'在度亡、追荐和善恶报应叙事中分殿审理亡者；这是宗教仪式和劝善信仰结构，不是现实司法组织。',sources:['tenYama','underworld'],note:'本卡为群体入口；十位各自名号、配对日期和判案职掌须依具体版本逐项说明。',editorialStatus:'已补汉地冥府的复合源流与名录限定；画像待补'}
 ,pan_guan:{period:'汉地冥府官僚想象；道教斋醮与民间善恶报应故事发展',history:'判官是冥府文书和审判叙事中的职官类别，文学、戏曲和地方信俗不断增添崔判官等具体形象；“判官”本身不是一位唯一神祇。',duty:'传说中负责核验生死簿、审判或传达冥府文书；职能随故事版本而变，不形成统一固定神职。',sources:['underworld','folkTaxonomy'],note:'本卡按职官类别收录；若涉及崔府君等具体人物，应分别建卡并列出来源。',editorialStatus:'已说明类别性质与文学版本差异；画像待补'}
 ,heiwuchang:{period:'汉地民间冥府差役信俗；城隍与地方庙祀体系吸收',history:'黑无常是黑白无常组合中的一位冥府差役形象，相关形象在道教科仪、城隍庙祀、笔记和戏曲中逐步丰富；名称和故事因地域而异。',duty:'常见民间叙事中协助拘魂、引导亡者或巡察阴阳；属于冥府差役类别，不是全国统一神谱中的高阶主神。',sources:['underworld','folkTaxonomy'],note:'黑白无常的姓名、外貌、职责及与城隍神的关系均有地方版本。',editorialStatus:'已补冥府差役身份与地方差异；画像待补'}
 ,baiwuchang:{period:'汉地民间冥府差役信俗；城隍与地方庙祀体系吸收',history:'白无常常与黑无常并列为无常神，来源涉及佛教无常观、汉地冥府差役想象与地方城隍信俗；后世戏曲和民间图像进一步定型。',duty:'在部分传说中负责拘魂、引路或察访亡者；“无常”本义及宗教教义与民间人格化神像需分开。',sources:['underworld','folkTaxonomy'],note:'黑白无常是成对流传的民间形象，身份与职掌不存在跨地域唯一标准。',editorialStatus:'已补教义概念与民间神像区分；画像待补'}
 ,niutou:{period:'汉地冥府图像与民间亡者审判信俗；多源合流',history:'牛头常与马面组成冥府差役形象，来源与佛教护法、地狱图像和汉地冥府叙事交错；具体经典出处和地方造型应分别考订。',duty:'民间图像中承担守关、拘魂或押送亡者等角色；不同寺观和文学故事的安排不一。',sources:['underworld','folkTaxonomy'],note:'牛头马面属于形象组合，不宜将造像题材直接解释成统一宗教神职。',editorialStatus:'已补多源形象与版本提示；画像待补'}
 ,mamian:{period:'汉地冥府图像与民间亡者审判信俗；多源合流',history:'马面常与牛头构成冥府差役组合，在汉地地狱图像、寺庙壁画和民间故事中逐步定型；其来源不宜简化成单一经文人物。',duty:'常见叙事中负责押送、守关或拘魂；不是佛教诸天或道教高阶尊神。',sources:['underworld','folkTaxonomy'],note:'牛头马面的称谓和职掌以具体造像、仪式和故事文本为准。',editorialStatus:'已补多源形象与等级边界；画像待补'}
 ,mengpo:{period:'汉地轮回观念、冥府叙事与民间文学逐步形成',history:'孟婆是汉地冥界传说中的人物，饮孟婆汤、忘却前生的完整形象在后世笔记、小说和民间叙事中逐渐定型；不是佛教原始经典中的固定天神。',duty:'民间故事中在转生前提供忘却前世的汤药，承担轮回叙事功能；其职掌属于民间冥府想象。',sources:['underworld','folkTaxonomy'],note:'孟婆传说各版本差异明显，不把民间故事写成佛教教义的唯一解释。',editorialStatus:'已补民间传说与佛教教义边界；画像待补'},
 luban:{period:'春秋时期鲁国工匠公输般；后世奉为百工祖师',history:'国家级非遗资料记载，鲁班是春秋人物公输般的异名，《墨子》已有相关事迹。其发明传说与成神、行业祖师信仰是后世民间逐步累积的文化层。',duty:'木作、建筑等行业尊为祖师，象征技艺传承与工匠智慧；传说中的所有发明不能直接当作可考历史事实。',sources:['lubanICH','folkTaxonomy'],editorialStatus:'已补非遗项目来源与历史人物、行业祖师区分；画像待补'},
 huangdaopo:{period:'宋元间纺织革新者；明清以来江南纺织行业纪念信俗',history:'国家级非遗网站专题指出，黄道婆的史书记载不多，而江南地区长期保存其棉纺织技艺与民间祭祀记忆。她作为纺织行业俗神，是纪念与敬奉形成的民间文化身份。',duty:'纺织行业的技艺祖师与纪念对象，寄托对纺织技术、劳动智慧和行业兴盛的敬意；不应编造统一宗教神职。',sources:['huangdaopoICH','folkTaxonomy'],editorialStatus:'已补非遗研究来源与史料边界；画像待补'},
 silkworm:{period:'先秦以来蚕桑生产传统；各地蚕神、先蚕礼俗并存',history:'国家级非遗资料记载，中国蚕桑生产历史悠久，各地形成祭蚕神、轧蚕花等不同传统。蚕神不是唯一固定人物，有的地区将其与嫘祖等传说相连，有的仅按蚕神类别祭祀。',duty:'祈求蚕茧丰收、蚕桑顺利和丝业兴旺；这是农业生产与行业民俗职能，不构成宗教神阶。',sources:['silkwormICH','folkTaxonomy'],note:'后续应按含山轧蚕花等具体地方传统分别建档，避免把不同蚕神认作同一神格。',editorialStatus:'已补国家级非遗依据与类别边界；画像待补'},
 sun_simiao:{period:'唐代医药家与道士；后世尊奉为药王',history:'孙思邈是唐代医学家、道士，著有《备急千金要方》等医药文献。其“药王”尊号和行业祭祀体现历史人物在后世被奉为医药保护神的过程。',duty:'医药行业奉为祖师和医神，象征医德、济世与医疗技艺；信俗职能不同于其历史医书内容。',sources:['huangdaopoICH','folkTaxonomy'],editorialStatus:'已补历史人物与职业神格区分；画像待补'},
 huatuo:{period:'东汉末年医者；后世医学与民间信仰持续纪念',history:'华佗的生平事迹见于《三国志》《后汉书》相关传记，五禽戏等叙述也进入后世养生传统。历史医学记载、后世医神祭祀与文学改写应分开。',duty:'民间和部分行业传统中被奉为医神，象征医术、疗疾与济世；不应把传说中的全部疗效当作史实。',sources:['taoistHealth','folkTaxonomy'],editorialStatus:'已补史传与后世医神信仰边界；画像待补'},
 dukang:{period:'先秦至汉代文献中的酿酒先祖传说；地方祭祀延续',history:'商务部老字号数字博物馆汇集《世本》《吕氏春秋》《说文解字》等不同文献中关于仪狄、少康、杜康酿酒的异说，也记录陕西白水地方庙会和杜康传说。杜康身份不可简化成唯一确定的历史人物。',duty:'后世尊为酒祖或酿酒行业象征，寄托对酿造技艺、酒业兴盛和饮酒文化的纪念；无统一宗教官职。',sources:['duKangMuseum','folkTaxonomy'],note:'古籍关于初作酒者的记载有异说，地方杜康传说与文献考证并列呈现。',editorialStatus:'已补商务部博物馆资料与古籍异说；画像待补'},
 zhangxun:{period:'唐代安史之乱中睢阳守将；宋以后双忠信俗发展',history:'国家级非遗资料记载，宋代为纪念张巡、许远殉国而建“双忠”祠庙，相关信俗后在多地传播。唐代史事与后世地方神化、庙祀应分别说明。',duty:'与许远并称双忠，作为忠烈纪念和地方守护信仰对象；具体巡境、祭典属于地方传统。',sources:['doubleLoyaltyICH','regional'],editorialStatus:'已补非遗信俗来源与历史、祭祀层次；画像待补'},
 xuyuan:{period:'唐代睢阳守城官员；宋以后与张巡并祀为双忠',history:'许远是安史之乱期间睢阳守城人物。国家级非遗资料记载，宋代起为纪念张巡、许远而建祠，后形成双忠信俗并在多地传播。',duty:'与张巡合祀，象征守城忠烈、地方伦理记忆和社区祈福；并非道教或佛教统一神职。',sources:['doubleLoyaltyICH','regional'],editorialStatus:'已补非遗信俗来源与双忠合祀背景；画像待补'},
 lixian:{period:'八仙之一；传说与道教神仙信仰长期演变',history:'铁拐李是八仙名录中的人物，其身世故事在不同文献、戏曲和图像传统中有多种版本。常见“跛足、铁杖、葫芦”形象属于后世八仙图像程式，不能当作单一历史传记。',duty:'作为八仙之一象征修道成仙与济世传说；没有跨文本统一的道教行政职司。',sources:['ludongbin','hierarchy'],note:'八仙故事各有版本；本卡记录名录身份与常见图像，不将文学细节写成历史事实。',editorialStatus:'已补八仙名录来源与传说边界；画像待补'},
 zhongli:{period:'八仙之一；道教正阳祖师传统与钟吕内丹传承',history:'钟离权（汉钟离）既见于八仙传说，也被道教全真传统尊为正阳祖师。历史人物身份与后世仙传、内丹师承叙事需分别看待。',duty:'在全真道祖师谱系和钟吕内丹传承中具有重要象征位置；作为八仙人物时则参与群仙故事，不是统一天庭官职。',sources:['ludongbin','masterFour','hierarchy'],editorialStatus:'已补祖师传统与八仙文学身份区分；画像待补'},
 zhangguo:{period:'八仙之一；唐代以来张果老仙传与道教信仰发展',history:'张果老传说与唐代张果故事相关，史书、仙传和后世戏曲的记载并不完全一致。倒骑白驴等特征是流传广泛的图像符号。',duty:'作为八仙之一象征长生、隐逸与变化之术；无可证的单一历史神职。',sources:['ludongbin','hierarchy'],editorialStatus:'已补传说层次与图像符号说明；画像待补'},
 hexiang:{period:'八仙之一；宋元以来女性仙真与民间传说发展',history:'何仙姑的身世传说有多种版本，常见叙事与唐宋地方人物、修道得仙故事相连。后世八仙图像将她塑造为女性仙人，不能据传说推定统一史实。',duty:'作为八仙之一体现修道、济世和女性仙真形象；没有独立的通行行政职司。',sources:['ludongbin','hierarchy'],note:'何仙姑事迹存在地域与文本异说，卡片不指定唯一出生地或生平版本。',editorialStatus:'已补八仙名录与异说提示；画像待补'},
 lancaihe:{period:'八仙之一；元明戏曲与图像传统逐步定型',history:'蓝采和的性别、身世和时代在传说中多有变化，早期叙事与后世八仙图像并不完全相同。花篮是其常见造像标志，属于艺术传统。',duty:'作为八仙之一参与群仙传说；没有史料支持的固定天庭官职或单一现实职掌。',sources:['ludongbin','hierarchy'],note:'保留蓝采和形象的性别与身世异说，不把后世画像标签当作历史结论。',editorialStatus:'已补文本变化与图像传统；画像待补'},
 hanxiang:{period:'八仙之一；唐代韩湘传说与后世仙传交织',history:'韩湘子常与唐代韩湘、韩愈家族传说相联系，但仙化故事与可考历史人物需分开；后世戏曲和八仙图像塑造了吹笛仙人的典型形象。',duty:'作为八仙之一象征音乐、修道和点化传说；《韩湘子化度韩昌》等文学故事不等同正史。',sources:['ludongbin','hierarchy'],note:'韩湘与韩愈亲属关系及仙化经历在文献、传说间有不同讲法。',editorialStatus:'已补历史人物与仙传文学区分；画像待补'},
 caoguo:{period:'八仙之一；宋元以来皇亲贵胄入仙传的故事传统',history:'曹国舅是八仙之一，后世传说常将其设定为宋代皇亲曹氏。其身世和入道故事主要来自仙传、戏曲和民间说唱，缺乏可据以确认为统一历史传记的材料。',duty:'作为八仙之一体现弃贵修道的劝诫主题；没有可证的世俗官职延续为神职。',sources:['ludongbin','hierarchy'],note:'“国舅”身份属于流传中的人物设定，具体对应的历史曹氏说法不一。',editorialStatus:'已补传说来源与历史身份边界；画像待补'},
 dongwanggong:{period:'魏晋道教文献见载；中古以来东王公与西王母并尊叙事发展',history:'中国道教协会资料指出，东王公一名见晋葛洪《枕中书》，又称扶桑大帝；其前身说法与先秦太阳神和东君观念相关。道经、仙传和民间叙述存在不同神谱。',duty:'道教传说中常与西王母分掌男女仙真或作为仙界尊神；具体职掌取决于所依据的经典，不能据称号强排单一等级。',sources:['dongwanggongDaoist','baoGao'],note:'东王公的起源和与太阳神的关系属于学术及道教文献中的演变线索，不是无争议单一结论。',editorialStatus:'已补道教协会文献依据与源流异说；画像待补'},
 changsheng:{period:'中古道教尊神；宝诰及寿星信仰传统',history:'南极长生大帝见于道教宝诰与道场礼仪，尊号常作玉清真王。南极星辰观念、延生信仰与后世寿星图像相互影响，但“南极长生大帝”与民间寿星形象不完全等同。',duty:'道教传统中主延生、济苦与统理相关天界事务；民间寿星图像则更偏重长寿祝愿。两类职能需按材料区分。',sources:['baoGao','hierarchy'],note:'此卡主要描述道教尊神，不把民间南极仙翁的所有传说自动并入。',editorialStatus:'已补道教宝诰依据与民间寿星区分；画像待补'},
 sun_god:{period:'古代日神崇拜；后世道教日宫星君信仰发展',history:'日宫尊神承接中国古代祭日与太阳崇拜传统，后被道教星辰神学吸纳。称号、配属星官和图像在不同经本、宫观中可能有异。',duty:'象征太阳运行、光明和昼夜秩序；具体神职依所据道经说明，不将日神自然崇拜等同某一固定历史人物。',sources:['hierarchy','zhuTianDaoist'],editorialStatus:'已补古代祭日与道教星官的层次说明；画像待补'},
 moon_god:{period:'古代月神崇拜；道教太阴星君信仰与月宫叙事发展',history:'中国道教协会资料将太阴星君源流联系到古代月亮崇拜与祭月传统。道教星官、月宫传说和民间嫦娥故事逐渐交织，具体尊格并非始终相同。',duty:'象征月亮与夜间星辰秩序；具体祈禳职掌依经典、科仪和地方传统而定，不与嫦娥或月兔自动合并。',sources:['moonDaoist','zhuTianDaoist'],note:'太阴星君、月宫皇君、嫦娥等称谓须依文本语境分别标示。',editorialStatus:'已补道教协会资料与同题材人物边界；画像待补'},
 wenchang:{period:'中古以来文昌信仰与科举祭祀发展；道教帝君体系吸纳',history:'文昌帝君由星辰信仰、地方梓潼神传说和士人祭祀等传统融合发展。中国道教协会资料以《文昌帝君阴骘文》说明其劝善教化传统，地方文昌阁祭祀又与读书、科举愿望相关。',duty:'常见信仰中护佑文运、读书与科举，同时以劝善积德为教化重点；不同地区对梓潼帝君与文昌帝君的关系说明不一。',sources:['wenchangDaoist','daoInfoImmortals'],note:'文昌星、梓潼神、文昌帝君在历史上逐渐融合，不能将后世复合神格倒推为起初同一身份。',editorialStatus:'已补道教协会劝善资料与文昌信仰合流说明；画像待补'},
 taisui:{period:'干支纪年与岁神信仰；六十甲子太岁名录形成',history:'中国道教协会资料将太岁解释为值年岁神，并列出六十元辰传统；相关信仰结合干支纪时、方位禁忌和道教安太岁仪式逐步发展。',duty:'传统中主值年、斡运时序并关联岁年祸福；安太岁属于岁时祈禳信俗，不代表每一位太岁都具有同一独立故事。',sources:['taiSuiDaoist','taisuiOffice'],note:'本卡为六十甲子太岁群体入口；逐年太岁姓名、排序及异名按不同名录注明。',editorialStatus:'已补道教协会名录与岁神类别说明；画像待补'},
 twenty_eight:{period:'先秦以来二十八宿天文体系；道教星官人格化发展',history:'二十八宿原是中国古代天文星区名称，后在道教经书、斋醮和民间星命观念中逐渐人格化为星君。各宿的具体神名和职掌依据不同经本。',duty:'在道教星辰传统中对应星宿运行、风雨和人间岁时等信仰职掌；本条是二十八宿群体入口，非二十八位神的单一固定传记。',sources:['twentyEightDaoist','twentyEightCanon'],note:'星区名、星官名与后世神像并非完全同一层次；个别宿神应另据具体经书建卡。',editorialStatus:'已补道教协会星宿资料与群体条目边界；画像待补'},
 xianfuren:{period:'南北朝至隋初岭南历史人物；后世岭南地方信俗发展',history:'国家级非遗资料将冼夫人信俗与其历史记忆、岭南地方社会及军坡节等仪式联系起来。作为历史人物的政治活动与后世被尊为地方保护神的信俗应分层叙述。',duty:'岭南部分地区尊为护境、安民和维系社区共同体的地方神；祭典的具体内容因茂名、海南等地区而异。',sources:['xianfurenICH','regional'],editorialStatus:'已补国家级非遗来源与历史、神格层次；画像待补'},
 qinghua:{period:'中古道教尊神；青华、太乙救苦等尊号须依经本辨析',history:'现有道教神谱将青华大帝列为上界尊神，相关道经和科仪中又见太乙救苦天尊、青华大帝等名称。不同典籍的称谓关系和谱系位置需要逐本对照，本卡不把所有同题名号自动合并。',duty:'道教救苦济度传统中与青华宫阙、度亡仪式和救苦尊神观念相联；具体职掌依所据经典、科仪和宫观传承。',sources:['hierarchy','baoGao'],note:'青华大帝与太乙救苦天尊是否同指，须逐条注明来源语境，不仅凭称号或图像相似合并。',editorialStatus:'已明确名号与尊格待逐经核对；画像待补'},
 nandou:{period:'古代南斗星区崇拜；道教星斗与延生信仰发展',history:'南斗原为中国古代星区名称，后与道教星辰信仰相结合。道教协会资料引述南斗主寿命、爵禄及“南斗注生、北斗注死”等传统说法；诸经对星君名号、分职存在差异。',duty:'道教礼斗信仰中常与注生、延寿相联；本条为星君群体入口，不将其视为七位职掌完全统一的单一神。',sources:['southDipper','northDipper'],note:'南斗、北斗信仰的职掌说法随文献而变；“注生/注死”是传统信仰表述，不应当作现实命运结论。',editorialStatus:'已补道教协会星斗资料与经典异文提示；画像待补'},
 kuixing:{period:'北斗星官与科举文运信仰交织；宋元以后图像传播广',history:'魁星本与北斗魁宿、星官观念相连，后世逐渐发展为掌文运、科举的民间神像。踢斗、执笔等形象是后世图像传统，不是固定古代星官造型。',duty:'读书人祈求文运、考试顺遂的对象；与文昌帝君相关但并非在所有地方信俗中同一神格。',sources:['folkTaxonomy','hierarchy'],note:'魁星与文昌信仰常并祀或相互关联，应分别记录来源和地方组合。',editorialStatus:'已补星官源流与文运信仰发展；画像待补'},
 fuxing:{period:'福禄寿三星民间组合；与天官赐福等信仰互有交涉',history:'福星作为赐福吉祥观念的人格化尊格，后与禄星、寿星形成常见三星图像。不同地域对福星具体身份的解释并不统一。',duty:'象征福运、家庭安宁与生活顺遂；属于民间吉祥信仰功能，非统一道教行政神职。',sources:['folkTaxonomy','threeOfficials'],note:'民间图像中的福星有时与天官、其他历史人物形象融合，不能不加说明地认作同一尊神。',editorialStatus:'已补三星组合与天官信仰区分；画像待补'},
 luxing:{period:'古代星官与禄位观念；后世福禄寿三星图像发展',history:'禄星与传统星官、官禄观念相关，后进入福禄寿三星的吉祥图像组合。具体星名对应及神像身份在不同资料中说法不一。',duty:'象征仕途、俸禄和事业兴旺；此为民间祝愿含义，不等于现实官职或固定道教神阶。',sources:['folkTaxonomy','hierarchy'],note:'若采用张仙、文昌等具体人物解释禄星，应注明所据地方或图像传统。',editorialStatus:'已补星官、吉祥图像与职官含义区分；画像待补'},
 shouxing:{period:'南极星辰崇拜；后世寿星与南极仙翁形象演变',history:'寿星源于古代南极星崇拜及国家祈寿礼俗，后来与南极老人、南极仙翁和道教长生尊神形象交织。星官、道教帝君与民间老寿星并非始终同一形象。',duty:'祈寿、祝寿与长生祝愿的象征；不等同于南极长生大帝的所有经典神职。',sources:['baoGao','hierarchy','folkTaxonomy'],note:'长生大帝、寿星、南极仙翁在部分传统中有关联，但人物卡按具体材料保留层次。',editorialStatus:'已补星辰源流与民间形象区分；画像待补'},
 zhang_daoling:{period:'东汉道教教团创立传统；后世尊为祖天师',history:'中国道教协会资料记张道陵为东汉时期创立道教教团的天师，传承叙事与五斗米道、正一道的形成有关。其生平材料同时包含早期史料、道教祖师传和后世神异传说。',duty:'正一道奉为祖天师，象征教团与符箓传统的开创；雷法、天师治鬼等故事须按具体道书辨明。',sources:['masterFour','fourHoly','hierarchy'],editorialStatus:'已补道教协会祖天师资料与史料层次；画像待补'},
 ge_xuan:{period:'三国吴道士传说；灵宝传统与后世四大天师名录',history:'葛玄是道教仙传和灵宝经教传统中的重要人物，常与葛洪家族、葛洪著述及灵宝经法叙事相联；具体师承、经书传授和神异事迹需依道书分别考核。',duty:'在四大天师与灵宝传统叙述中作为祖师、传法人物受到尊奉；相关“雷霆职掌”来自道教经典神授叙事，不是史实行政职务。',sources:['masterFour','hierarchy'],editorialStatus:'已补四天师名录语境与传法叙事边界；画像待补'},
 xu_xun:{period:'东晋许逊传说；江西净明道及地方许真君信仰发展',history:'许逊（许真君）与东晋治水、斩蛟和济世故事相连，信仰中心在江西南昌西山地区。历史人物、净明道祖师传统和民间水患传说应分别说明。',duty:'道教净明传统奉为祖师，地方信仰中祈求护境、治水与消灾；其职掌随宗派、道场和地方传统而异。',sources:['masterFour','hierarchy'],note:'许逊传说不应与灌口二郎、李冰等治水神格直接合并。',editorialStatus:'已补祖师与地方信仰层次；画像待补'},
 sa_shoujian:{period:'宋代道士传说；雷法祖师与萨祖信仰发展',history:'萨守坚（萨祖）在道教传承中被奉为雷法祖师之一，相关事迹主要见于道书和祖师传记；受王灵官、雷法传承等叙事带有宗教传说性质。',duty:'象征道教雷法、驱邪和济度传统；各派科仪对萨祖法脉和职司说明不同。',sources:['fourHoly','hierarchy'],note:'萨守坚作为道教祖师与雷部天将名录中的相近称谓需逐项核对，避免同名混同。',editorialStatus:'已补祖师传统与雷法语境；画像待补'},
 zhang_sanfeng:{period:'元明间张三丰传说与武当道教发展；历史年代有争议',history:'中国道教协会资料梳理张三丰修道思想与相关史料，也指出其传记存在多种记载。武当山祖师信仰、太极拳传说和小说塑造应分别标注。',duty:'后世全真道与武当传统尊为重要祖师；太极拳始创等说法有多种来源，不能仅凭民间传说视为确定史实。',sources:['masterZhang','wudangHierarchy'],note:'张三丰的生卒年代、籍贯和传承关系存在史料争议。',editorialStatus:'已补道教协会专题与争议边界；画像待补'},
 magu:{period:'古代仙女传说；东晋葛洪《神仙传》及后世祝寿信俗流传',history:'麻姑故事见于葛洪《神仙传》等仙传传统，后与沧海桑田叙事、寿诞祝愿和女性仙真图像结合。不同文献对其居处、时代和事迹说法不一。',duty:'常作为长寿、仙寿与女仙形象被祝颂；“麻姑献寿”是后世吉祥图像传统，不构成统一道教职官。',sources:['hierarchy','folkTaxonomy'],editorialStatus:'已补古代仙传与后世祝寿图像区分；画像待补'},
 bixia:{period:'泰山古代祭祀与宋元以来碧霞元君信俗发展',history:'泰山地方档案资料记录碧霞元君在泰山宫观祭祀、朝山和民间信俗中的传播。道教尊号与地方民间祈子、护佑信仰逐步交叠；具体封号沿革应依据碑刻、庙志和官方祭祀材料分别核对。',duty:'泰山及华北多地信众祈求护佑、子嗣和出行平安；这些属于地方奉祀实践，不代表道教神谱中存在统一行政职掌。',sources:['bixiaTaianArchive','regional'],note:'碧霞元君与泰山女神传统相连，地方信仰中的职能和尊号各有发展。',editorialStatus:'已补泰安档案来源与地方信俗说明；画像待补'},
 shennong:{period:'先秦至两汉神农、炎帝叙事；各地农耕祭祀与始祖记忆延续',history:'国家级非遗资料指出，炎帝神农传说从春秋战国以来不断见于文献，后世祭祀持续发展。神农尝百草、教民稼穑属于上古文化英雄叙事，不等同于可按现代史料完整复原的个人生平。',duty:'象征农业、医药与文明发端；地方祭祀常祈求五谷丰登、追念农耕和医药文化。',sources:['shenNongICH','shanhai'],note:'神农与炎帝在多种古籍及地方传统中逐渐合流，具体谱系保留文献差异。',editorialStatus:'已补非遗传说来源与历史人物界限；画像待补'},
 fanli:{period:'春秋时期越国大夫；后世商圣、文财神信俗形成',history:'范蠡是春秋越国政治人物，助越后泛舟经商的故事见于史传传统。后世因其经营致富、散财济人形象而奉为文财神；财神神格属于后起信俗，不能回推为其生前宗教身份。',duty:'商人和地方信俗中象征诚信经营、聚财与散财济民；具体财神图像与奉祀范围因地而异。',sources:['fanliText','folkTaxonomy'],note:'范蠡历史事迹、陶朱公商业传说与文财神信仰分层呈现。',editorialStatus:'已补人物史料、商圣传说与财神信俗层次；画像待补'},
 wuzixu:{period:'春秋吴国大夫；海宁潮神祭祀中的重要奉祀人物',history:'伍子胥是春秋时期吴国大夫。国家级非遗资料记载，浙江海宁潮神祭祀所奉潮神人物有多种，伍子胥是其中较著名的一位；具体潮神身份随地区而异。',duty:'在海宁部分潮神祭祀中作为钱塘江潮神受到纪念，承载治潮、镇潮与地方护佑愿望；不代表全国潮神信仰只有伍子胥。',sources:['tideGodICH','folkTaxonomy'],note:'伍子胥的潮神身份属于特定区域传统，与其春秋政治人物身份分层说明。',editorialStatus:'已补非遗来源与潮神地方性；画像待补'},
 libing:{period:'战国秦蜀郡守传统；都江堰水利工程纪念与川主信俗发展',history:'李冰与都江堰水利工程及蜀地治水记忆相连。国家级非遗资料记都江堰清明放水活动以纪念李冰为重要内容；地方祭祀和神异传说属于后续信俗层。',duty:'四川地方奉祀中常作为治水、护堰和地方安澜的川主；具体庙祀身份与二郎神等相关神格需依地方谱系区分。',sources:['liBingICH','regional','erlang'],note:'李冰与李二郎、灌口二郎及“川主”在部分地方传统中有关联，不应视作全国统一同名。',editorialStatus:'已补非遗水利纪念资料与地方神化层次；画像待补'},
 chuanzhu:{period:'四川地方水神与治水守护信仰；不同地区主祀对象有别',history:'“川主”是四川部分地区对地方守护神的尊称，常见传统与李冰、都江堰水利和二郎神信俗相连；不同庙宇、县志和祭典可能指向不同尊格。',duty:'地方上祈求治水护堰、农田灌溉和区域安宁；本条按地域称谓类别处理，不把所有川主都自动等同李冰。',sources:['liBingICH','erlang','regional'],note:'应结合具体庙名、神像题记、碑刻和祭典资料确认“川主”所指。',editorialStatus:'已说明地方尊称及身份异同；画像待补'},
 shuangzhong:{period:'唐代张巡、许远；宋以后双忠祠祀与地方信俗扩展',history:'国家级非遗资料记载，宋代以来为纪念张巡、许远殉国而建祠，形成双忠信俗，后传播至多地。不同地方的祠祀和赛会各有沿革。',duty:'双忠作为忠烈纪念与地方守护信仰，兼具劝善、祈福和社区凝聚意义；不属于道教或佛教统一神职。',sources:['doubleLoyaltyICH','regional'],related:[['zhangxun','双忠之一，唐代睢阳守城人物'],['xuyuan','双忠之一，唐代睢阳守城人物']],editorialStatus:'已补国家级非遗来源与组合人物关系；画像待补'},
 fuchenghuang:{period:'历代府城守护神信俗；城隍位阶与地方官制、祀典相关',history:'城隍信仰源自城池、城壕守护观念，后与地方行政层级、历史人物崇祀和佛道冥界叙事交织。府城隍是地方历史称谓，奉祀对象与祭典须依具体府城资料核定。',duty:'传统上祈求守护城池、地方安宁与阴阳秩序；不应据“府”字推定全国完全一致的神阶。',sources:['cityGodICH','regional'],note:'本卡指府城层级的地方城隍类别；需要以具体府城庙志、碑刻和祀典补定人物身份。',editorialStatus:'已说明层级称谓与地方身份待核；画像待补'},
 xianchenghuang:{period:'府县制度下的地方城隍信俗；明清以来普遍纳入地方祀典',history:'县城隍多与地方城池守护、县级祀典及历史人物纪念相关。国家级非遗资料以西安迎城隍为例，显示城隍神可由地方水墉神、历史人物崇祀和城市守护传统逐渐融合。',duty:'地方上祈求县域安宁、护城与劝善；具体奉祀对象、品秩和祭祀方式依县志及地方制度而异。',sources:['cityGodICH','regional'],note:'“县城隍”是行政层级称谓，不是一位全国统一姓名的神。',editorialStatus:'已补非遗案例与行政层级边界；画像待补'},
 zhenchenghuang:{period:'乡镇及社区城隍信俗；地方守护神身份多样',history:'镇城隍属于地方城隍信仰的基层称谓。中国各地城隍可由自然神、历史人物或地方先贤逐步演化而来，具体形成史没有全国统一版本。',duty:'信众祈求镇域或社区安宁、守境和庙会顺利；属于区域性奉祀实践，不代表固定道教神职等级。',sources:['cityGodICH','regional'],note:'本条是地方城隍类别卡；需以具体镇名、庙志和碑记补成独立地方档案。',editorialStatus:'已说明类别性质与地方证据需求；画像待补'},
 panwang:{period:'瑶族始祖叙事与盘王节祭祀；不同支系传承各有差异',origin:'盘王（盘瓠）是瑶族传统始祖叙事中的重要祖先神。国家级非遗项目“瑶族盘王节”以纪念盘王为主要内容，相关祭仪和叙事因瑶族支系、地区而异。',history:'国家级非遗资料记载，盘王节承载瑶族祖先记忆、祭祀礼仪和《盘王大歌》等传统；不宜将某一地的仪式或传说说成全体瑶族唯一版本。',role:'作为瑶族部分社区的祖先神与民族文化记忆核心，在盘王节、还盘王愿等仪式中受到纪念。',duty:'属于少数民族信仰传统，不因个别地区交流或个案奉祀而默认归入道教、佛教神谱。',sources:['panwangICH'],note:'按具体瑶族支系和地域记录信仰实践；“盘王”与盘瓠的叙事关系依所据版本说明。',editorialStatus:'已补国家级非遗资料与民族、地域边界；画像待补'},
 benshen:{period:'白族村社本主信仰；各村本主身份与传说分别形成',origin:'“本主”是白族社区守护神的称谓，常与具体村落、历史人物、自然神或祖先传说相联系，并非全国唯一的一位神。',history:'国家级非遗项目资料记录白族本主崇拜与地方戏剧、祭祀及村社生活相连；本主身份及故事以各村庙宇、碑记和口述传统为准。',role:'作为特定白族社区的守护神，承载风调雨顺、清吉平安、六畜兴旺等地方祈愿。',duty:'本条是地方类别入口；每位本主需依村落和庙宇另建具体人物卡，不推定统一神阶或跨村同一身份。',sources:['benshenICH','regional'],note:'已有来源用于说明白族本主类别及其地方性，不能替代具体村落本主的专门调查。',editorialStatus:'已补非遗资料与类别边界；具体村落画像待补'},
 yuefei:{period:'南宋抗金将领与民族英雄记忆；南宋以来岳庙祭祀持续发展',origin:'岳飞是南宋将领，后世以岳王庙、岳飞传说及祭祀纪念其忠烈形象。历史人物、忠烈纪念和地方神明化层次应分别叙述。',history:'杭州岳王庙与多地岳庙承载岳飞纪念和春秋祭祀传统；湖北省民族宗教事务委员会资料记录武昌岳王庙的祭祀记忆。各地庙祀沿革不完全相同。',role:'在部分地方信俗中作为忠烈守护与地方祭祀对象；在现代公共文化中也主要作为历史人物和民族英雄受到纪念。',duty:'并非道教或佛教统一神职；如具体宫庙将岳飞纳入道教神谱，应标明该地奉祀依据。',sources:['yuewangTemple','regional'],note:'岳飞的历史事迹与后世神格、庙祀传说分层呈现；不可把地方神化说成其生前宗教身份。',editorialStatus:'已补官方祭祀资料并区分历史人物与后世奉祀；画像待补'}
};
 Object.assign(CARD_RESEARCH_UPDATES,{
  ziwei:{portraitImage:'assets/ziwei.webp',portraitPending:false,editorialStatus:'资料与来源已补；画像为当代想象插画'},
  gouchen:{portraitImage:'assets/gouchen.webp',portraitPending:false,editorialStatus:'资料与来源已补；画像为当代想象插画'},
  houtu:{portraitImage:'assets/houtu.webp',portraitPending:false,editorialStatus:'资料与来源已补；画像为当代想象插画'},
  qinghua:{portraitImage:'assets/qinghua.webp',portraitPending:false,editorialStatus:'尊格辨析待逐经核对；画像为当代想象插画'},
  changsheng:{portraitImage:'assets/changsheng.webp',portraitPending:false,editorialStatus:'资料与来源已补；画像为当代想象插画'},
  dongwanggong:{portraitImage:'assets/dongwanggong.webp',portraitPending:false,editorialStatus:'资料与来源已补；画像为当代想象插画'},
  tianguan:{portraitImage:'assets/tianguan.webp',portraitPending:false,editorialStatus:'资料与来源已补；画像为当代想象插画'},
  diguan:{portraitImage:'assets/diguan.webp',portraitPending:false,editorialStatus:'资料与来源已补；画像为当代想象插画'},
  shuiguan:{portraitImage:'assets/shuiguan.webp',portraitPending:false,editorialStatus:'资料与来源已补；画像为当代想象插画'},
  wanglingguan:{portraitImage:'assets/wanglingguan.webp',portraitPending:false,editorialStatus:'资料与来源已补；画像为当代想象插画'},
  leizun:{portraitImage:'assets/leizun.webp',portraitPending:false,editorialStatus:'资料与来源已补；画像为当代想象插画'},
  beidou:{portraitImage:'assets/beidou.webp',portraitPending:false,editorialStatus:'资料与来源已补；画像为当代想象插画'},
  nandou:{portraitImage:'assets/nandou.webp',portraitPending:false,editorialStatus:'资料与来源已补；画像为当代想象插画'},
  wenchang:{portraitImage:'assets/wenchang.webp',portraitPending:false,editorialStatus:'资料与来源已补；画像为当代想象插画'},
  kuixing:{portraitImage:'assets/kuixing.webp',portraitPending:false,editorialStatus:'资料与来源已补；画像为当代想象插画'},
  fuxing:{portraitImage:'assets/fuxing.webp',portraitPending:false,editorialStatus:'资料与来源已补；画像为当代想象插画'},
  luxing:{portraitImage:'assets/luxing.webp',portraitPending:false,editorialStatus:'资料与来源已补；画像为当代想象插画'},
  sun_god:{portraitImage:'assets/sun_god.webp',portraitPending:false,editorialStatus:'资料与来源已补；画像为当代想象插画'},
  moon_god:{portraitImage:'assets/moon_god.webp',portraitPending:false,editorialStatus:'资料与来源已补；画像为当代想象插画'},
  taisui:{portraitImage:'assets/taisui.webp',portraitPending:false,editorialStatus:'名录以六十甲子群体条目呈现；画像为代表性当代想象插画'},
  twenty_eight:{portraitImage:'assets/twenty_eight.webp',portraitPending:false,editorialStatus:'名录以二十八宿群体条目呈现；画像为代表性当代想象插画'},
  lixian:{portraitImage:'assets/lixian.webp',portraitPending:false,editorialStatus:'资料与来源已补；画像为当代想象插画'},
  zhongli:{portraitImage:'assets/zhongli.webp',portraitPending:false,editorialStatus:'资料与来源已补；画像为当代想象插画'},
  zhangguo:{portraitImage:'assets/zhangguo.webp',portraitPending:false,editorialStatus:'资料与来源已补；画像为当代想象插画'},
  hexiang:{portraitImage:'assets/hexiang.webp',portraitPending:false,editorialStatus:'资料与来源已补；画像为当代想象插画'}
 });
 const openLicensePortraits={
  kaizhang:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/Statue_of_Chen_Yuan_Guang_in_Taoyuan_Jingfu_Temple_20250429.jpg?width=900',portraitFit:'contain',portraitPending:false,portraitCredit:{label:'桃园景福宫开漳圣王像 · 阿道 · Wikimedia Commons · CC BY-SA 4.0',url:SOURCE.commonsKaizhang.url},sources:['commonsKaizhang'],editorialStatus:'采用桃园景福宫开漳圣王像照片；Commons标注作者阿道与 CC BY-SA 4.0 许可'},
  guangze:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/%E6%B8%85%E7%A6%8F%E5%BB%BA%E6%9C%A8%E9%9B%95%E5%B9%BF%E6%B3%BD%E5%B0%8A%E7%8E%8B%E5%9D%90%E5%83%8F.jpg?width=900',portraitFit:'contain',portraitPending:false,portraitCredit:{label:'清福建木雕广泽尊王坐像 · 闽台缘博物馆藏 · 三猎 · Wikimedia Commons · CC BY-SA 4.0',url:SOURCE.commonsGuangze.url},sources:['commonsGuangze'],editorialStatus:'采用闽台缘博物馆藏清代福建木雕广泽尊王坐像；作者与 CC BY-SA 4.0 许可已标注'},
  sanping:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/%E9%87%8C%E6%B8%AF%E5%A1%94%E6%A8%93%E4%B8%89%E5%9D%AA%E7%A5%96%E5%B8%AB%E5%BB%9F%E4%B8%89%E5%9D%AA%E7%A5%96%E5%B8%AB.jpg?width=900',portraitFit:'contain',portraitPending:false,portraitCredit:{label:'Sean Chiu · 里港塔楼三坪祖师庙三平祖师像 · Wikimedia Commons · CC BY-SA 4.0',url:SOURCE.commonsSanping.url},sources:['commonsSanping'],editorialStatus:'采用台湾屏东里港塔楼三坪祖师庙三平祖师像；作者与 CC BY-SA 4.0 许可已标注'},
  xianfuren:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/Xian_Furen%2C_WuShuangPu_%281694%2C_1996%29.jpg?width=720',portraitFit:'contain',portraitPending:false,portraitCredit:{label:'金古良《无双谱》冼夫人像（1694）· Wikimedia Commons · 公有领域标记',url:SOURCE.commonsXianfuren.url},sources:['commonsXianfuren'],editorialStatus:'采用金古良《无双谱》冼夫人像；原作刊于1694年，Commons标注为公有领域'},
  donghailong:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/%E5%9B%9B%E6%B5%B7%E9%BE%8D%E7%8E%8B.jpg?width=900',portraitFit:'contain',portraitPending:false,portraitCredit:{label:'清代《四海龙王》图 · 北京白云观藏 · Wikimedia Commons · 公有领域标记',url:SOURCE.commonsFourSea.url},sources:['commonsFourSea'],editorialStatus:'采用清代《四海龙王》合图；本图作为四海龙王共同图例，未区分东海龙王的个体形象'},
  nanhailong:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/%E5%9B%9B%E6%B5%B7%E9%BE%8D%E7%8E%8B.jpg?width=900',portraitFit:'contain',portraitPending:false,portraitCredit:{label:'清代《四海龙王》图 · 北京白云观藏 · Wikimedia Commons · 公有领域标记',url:SOURCE.commonsFourSea.url},sources:['commonsFourSea'],editorialStatus:'采用清代《四海龙王》合图；本图作为四海龙王共同图例，未区分南海龙王的个体形象'},
  xihailong:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/%E5%9B%9B%E6%B5%B7%E9%BE%8D%E7%8E%8B.jpg?width=900',portraitFit:'contain',portraitPending:false,portraitCredit:{label:'清代《四海龙王》图 · 北京白云观藏 · Wikimedia Commons · 公有领域标记',url:SOURCE.commonsFourSea.url},sources:['commonsFourSea'],editorialStatus:'采用清代《四海龙王》合图；本图作为四海龙王共同图例，未区分西海龙王的个体形象'},
  beihailong:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/%E5%9B%9B%E6%B5%B7%E9%BE%8D%E7%8E%8B.jpg?width=900',portraitFit:'contain',portraitPending:false,portraitCredit:{label:'清代《四海龙王》图 · 北京白云观藏 · Wikimedia Commons · 公有领域标记',url:SOURCE.commonsFourSea.url},sources:['commonsFourSea'],editorialStatus:'采用清代《四海龙王》合图；本图作为四海龙王共同图例，未区分北海龙王的个体形象'},
  silkworm:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/%E9%BB%83%E5%B8%9D%E5%A6%83%E8%A5%BF%E9%99%B5%E6%B0%8F%E6%95%99%E6%B0%91%E8%9A%95%EF%BC%88%E5%BB%BF%E4%B8%80%E5%8F%B2%E9%80%9A%E4%BF%97%E8%A1%8D%E7%BE%A9%EF%BC%89.jpg?width=900',portraitFit:'contain',portraitPending:false,portraitCredit:{label:'《廿一史通俗衍义》嫘祖教民蚕图（1736）· Wikimedia Commons · 公有领域标记',url:SOURCE.commonsSilkwormLeizu.url},sources:['commonsSilkwormLeizu'],editorialStatus:'采用清代《廿一史通俗衍义》嫘祖教民蚕图；作为蚕神传统图例，图中为嫘祖，非各地统一形象'},
  dukang:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/Du_Kang_1.jpg?width=900',portraitFit:'contain',portraitPending:false,portraitCredit:{label:'旧刊本杜康像 · Wikimedia Commons · 公有领域标记',url:SOURCE.commonsDukang.url},sources:['commonsDukang'],editorialStatus:'采用Commons所载旧刊本杜康像；具体绘制年代与作者未详'},
  libing:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/Li_Bing_Statue_2.JPG?width=720',portraitFit:'contain',portraitPending:false,portraitCredit:{label:'Mutt · 都江堰东汉李冰像 · Wikimedia Commons · CC BY-SA 4.0',url:SOURCE.commonsLiBing.url},sources:['commonsLiBing'],editorialStatus:'采用都江堰李冰造像照片；Commons记载为东汉造像，作者与 CC BY-SA 4.0 许可已标注'},
  yanluo:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/Yanluo.JPG?width=720',portraitFit:'contain',portraitPending:false,portraitCredit:{label:'古代阎罗王图 · Wikimedia Commons · 公有领域标记',url:SOURCE.commonsYanluo.url},sources:['commonsYanluo'],editorialStatus:'采用Commons所载古代阎罗王图；图源标注为公有领域'},
  shidian:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/%E5%8D%97%E5%AE%8B_%E9%87%91%E8%99%95%E5%A3%AB_%E5%8D%81%E7%8E%8B%E5%9C%96_%E8%BB%B8-Ten_Kings_of_Hell_MET_DP213863.jpg?width=900',portraitFit:'contain',portraitPending:false,portraitCredit:{label:'金处士《十王图》之一轴（南宋）· 大都会艺术博物馆 · CC0',url:SOURCE.commonsShidianMet.url},sources:['commonsShidianMet'],editorialStatus:'采用大都会艺术博物馆藏南宋《十王图》之一轴；CC0'},
  niutou:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/Chinese_Hell_Guard_-_Ox-Head.jpg?width=900',portraitFit:'contain',portraitPending:false,portraitCredit:{label:'ScribblingGeek · 新加坡虎豹别墅牛头像 · Wikimedia Commons · CC BY-SA 4.0',url:SOURCE.commonsNiutou.url},sources:['commonsNiutou'],editorialStatus:'采用新加坡虎豹别墅牛头像；作者与 CC BY-SA 4.0 许可已标注'},
  mamian:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/Haw_Par_Villa_2%2C_Dec_14.jpg?width=900',portraitFit:'contain',portraitPending:false,portraitCredit:{label:'Lds · 新加坡虎豹别墅马面像 · Wikimedia Commons · CC BY-SA 4.0',url:SOURCE.commonsMamian.url},sources:['commonsMamian'],editorialStatus:'采用新加坡虎豹别墅马面像；作者与 CC BY-SA 4.0 许可已标注'},
  mengpo:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/Meng_Po_at_Pavilion_of_Forgetfulness%2C_Haw_Par_Villa_%2814793853145%29.jpg?width=900',portraitFit:'contain',portraitPending:false,portraitCredit:{label:'Jnzl’s Photos · 新加坡虎豹别墅孟婆像 · Wikimedia Commons · CC BY 2.0',url:SOURCE.commonsMengpo.url},sources:['commonsMengpo'],editorialStatus:'采用新加坡虎豹别墅孟婆像；作者与 CC BY 2.0 许可已标注'},
  pan_guan:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/%E6%98%8E%E9%85%86%E9%83%BD%E4%BA%94%E9%81%93%E6%A1%88%E5%88%A4%E5%AE%98%E9%83%AD%E9%A1%98%E5%83%8F.jpg?width=720',portraitFit:'contain',portraitPending:false,portraitCredit:{label:'明代酆都五道案判官郭愿像 · Wikimedia Commons · 公有领域',url:SOURCE.commonsPanGuan.url},sources:['commonsPanGuan'],editorialStatus:'采用明代酆都五道案判官郭愿像；本图作为判官类别图例，郭愿为具体人物'},
  mawang:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/%E9%A6%AC%E5%85%83%E5%B8%A5%E7%95%AB%E5%83%8F.jpg?width=900',portraitFit:'contain',portraitPending:false,portraitCredit:{label:'北京白云观藏明代《马元帅画像》· Wikimedia Commons · 公有领域标记',url:SOURCE.commonsMawang.url},sources:['commonsMawang'],editorialStatus:'采用北京白云观藏明代《马元帅画像》；Commons 标注为公有领域'},
  niulang:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/%E6%B8%85%E5%94%90%E5%9F%B9%E8%8F%AF%E7%89%9B%E9%83%8E%E7%B9%94%E5%A5%B3.png?width=900',portraitFit:'contain',portraitPending:false,portraitCredit:{label:'唐培华《牛郎织女》扇面（清代）· 台北故宫博物院藏 · 公有领域标记',url:SOURCE.commonsNiulangZhinv.url},sources:['commonsNiulangZhinv'],editorialStatus:'采用台北故宫博物院藏清代唐培华《牛郎织女》扇面；两位人物同见于图中'},
  zhinv:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/%E6%B8%85%E5%94%90%E5%9F%B9%E8%8F%AF%E7%89%9B%E9%83%8E%E7%B9%94%E5%A5%B3.png?width=900',portraitFit:'contain',portraitPending:false,portraitCredit:{label:'唐培华《牛郎织女》扇面（清代）· 台北故宫博物院藏 · 公有领域标记',url:SOURCE.commonsNiulangZhinv.url},sources:['commonsNiulangZhinv'],editorialStatus:'采用台北故宫博物院藏清代唐培华《牛郎织女》扇面；两位人物同见于图中'},
  hebo:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/Hebo%2C_god_of_the_yellow_river_-_xiao_yuncong_-_lisaotu_-_1645.jpeg?width=900',portraitFit:'contain',portraitPending:false,portraitCredit:{label:'萧云从《离骚图》河伯图（1645）· 台北故宫博物院藏 · 公有领域标记',url:SOURCE.commonsHebo.url},sources:['commonsHebo'],editorialStatus:'采用台北故宫博物院藏《离骚图》河伯图；Commons 标注为公有领域'},
  dongyue:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/%E6%9D%B1%E5%B6%BD%EF%BC%88%E6%96%B0%E5%88%BB%E5%87%BA%E5%83%8F%E5%A2%9E%E8%A3%9C%E6%90%9C%E7%A5%9E%E8%A8%98%EF%BC%89.jpg?width=900',portraitFit:'contain',portraitPending:false,portraitCredit:{label:'《新刻出像增补搜神记》东岳图（1573）· Wikimedia Commons · 公有领域标记',url:SOURCE.commonsDongyue.url},sources:['commonsDongyue'],editorialStatus:'采用《新刻出像增补搜神记》东岳图；图版标注为1573年，Commons 标注为公有领域'},
  wuyue:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/%E4%BA%94%E5%B6%BD%E5%A4%A7%E5%B8%9D.jpg?width=900',portraitFit:'contain',portraitPending:false,portraitCredit:{label:'Ferol132 · 五岳大帝图 · Wikimedia Commons · CC BY-SA 4.0',url:SOURCE.commonsWuyue.url},sources:['commonsWuyue'],editorialStatus:'采用Ferol132上传的五岳大帝图；作者与 CC BY-SA 4.0 许可已标注'},
  fengbo:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/Chinese_Wind_God.png?width=720',portraitFit:'contain',portraitPending:false,portraitCredit:{label:'William Saunders · 中国风神图（1860年代至1870年代）· Getty · 公有领域标记',url:SOURCE.commonsFengbo.url},sources:['commonsFengbo'],editorialStatus:'采用Getty藏William Saunders中国风神图；Commons 标注为公有领域'},
  yushi:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/%E9%9B%BB%E7%A5%9E_%E9%A2%A8%E4%BC%AF_%E9%9B%A8%E5%B8%AB%EF%BC%88%E6%96%B0%E5%88%BB%E5%87%BA%E5%83%8F%E5%A2%9E%E8%A3%9C%E6%90%9C%E7%A5%9E%E8%A8%98%EF%BC%89.jpg?width=900',portraitFit:'contain',portraitPending:false,portraitCredit:{label:'《新刻出像增补搜神记》电神、风伯、雨师合图（1573）· Wikimedia Commons · 公有领域标记',url:SOURCE.commonsYushi.url},sources:['commonsYushi'],editorialStatus:'采用《新刻出像增补搜神记》电神、风伯、雨师合图；雨师为合图中的一像'},
  big_an:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/Bi_Gan.png?width=720',portraitFit:'contain',portraitPending:false,portraitCredit:{label:'清乾隆《历代名臣像解》比干像 · Wikimedia Commons · 公有领域标记',url:SOURCE.commonsBiGan.url},sources:['commonsBiGan'],editorialStatus:'采用清乾隆《历代名臣像解》比干像；Commons 标注为公有领域'},
  lu_yu:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/Lu_Yu.jpg?width=900',portraitFit:'contain',portraitPending:false,portraitCredit:{label:'Nat Krause · 西安大雁塔陆羽像 · Wikimedia Commons · 公有领域',url:SOURCE.commonsLuYu.url},sources:['commonsLuYu'],editorialStatus:'采用西安大雁塔陆羽像照片；作者将作品释放至公有领域'},
  xuyuan:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/NAJDA-290-0047_%E5%8F%A4%E8%81%96%E8%B3%A2%E5%83%8F%E4%BC%9D%E7%95%A57_%28%E8%A8%B1%E9%81%A0%29.jpg?width=900',portraitFit:'contain',portraitPending:false,portraitCredit:{label:'日本国立公文书馆藏清道光《古圣贤像传略》许远像 · Wikimedia Commons · 公有领域标记',url:SOURCE.commonsXuYuan.url},sources:['commonsXuYuan'],editorialStatus:'采用日本国立公文书馆藏清道光《古圣贤像传略》许远像；Commons 标注为公有领域'},
  baozheng:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/Portrait_of_Bao_Zheng_%28998-1061%29.jpg?width=900',portraitFit:'contain',portraitPending:false,portraitCredit:{label:'美国国家亚洲艺术博物馆弗利尔美术馆藏包拯像 · CC0',url:SOURCE.commonsBaoZheng.url},sources:['commonsBaoZheng'],editorialStatus:'采用弗利尔美术馆藏明代绢本包拯像数字图像；CC0'},
  wentianxiang:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/WenTianxiang.jpg?width=900',portraitFit:'contain',portraitPending:false,portraitCredit:{label:'《赵氏族谱》文天祥像（1937年刊本）· Wikimedia Commons · 公有领域',url:SOURCE.commonsWenTianxiang.url},sources:['commonsWenTianxiang'],editorialStatus:'采用《赵氏族谱》1937年刊本文天祥像；Commons 标注为公有领域'},
  zhangxun:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/Zhang_Xun.jpg?width=900',portraitFit:'contain',portraitPending:false,portraitCredit:{label:'《晚笑堂竹庄画传》张巡像（1921年刊本）· Wikimedia Commons · 公有领域',url:SOURCE.commonsZhangXun.url},sources:['commonsZhangXun'],editorialStatus:'采用《晚笑堂竹庄画传》张巡像；Commons 标注为公有领域'},
  zhangfei:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/Zhang_Fei.jpg?width=900',portraitFit:'contain',portraitPending:false,portraitCredit:{label:'Fanghong · 成都武侯祠张飞像 · Wikimedia Commons · CC BY-SA 3.0',url:SOURCE.commonsZhangFei.url},sources:['commonsZhangFei'],editorialStatus:'采用成都武侯祠张飞像照片；作者与 CC BY-SA 3.0 许可已标注'},
  wuzixu:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/20090926_Imgp5923_Wu_Zixu.jpg?width=900',portraitFit:'contain',portraitPending:false,portraitCredit:{label:'Jakub Hałun · 苏州盘门伍子胥纪念祠像 · Wikimedia Commons · CC BY-SA 3.0',url:SOURCE.commonsWuZixu.url},sources:['commonsWuZixu'],editorialStatus:'采用苏州盘门伍子胥纪念祠像照片；作者与 CC BY-SA 3.0 许可已标注'},
  amitabha:{portraitImage:'https://upload.wikimedia.org/wikipedia/commons/2/2d/20260515_Statue_of_Amitabha_Buddha.jpg',portraitPending:false,portraitCredit:{label:'Windmemories · Wikimedia Commons · CC BY-SA 4.0',url:SOURCE.commonsAmitabha.url},sources:['commonsAmitabha'],editorialStatus:'采用河南博物院藏唐代造像照片；作者与 CC BY-SA 4.0 图源已标注'},
  yaoshi:{portraitImage:'https://upload.wikimedia.org/wikipedia/commons/0/09/%E8%96%AC%E5%B8%AB%E4%BD%9B-Buddha_of_Medicine_Bhaishajyaguru_%28Yaoshi_fo%29_MET_DT227320.jpg',portraitPending:false,portraitCredit:{label:'大都会艺术博物馆 · Wikimedia Commons · CC0',url:SOURCE.commonsYaoshi.url},sources:['commonsYaoshi'],editorialStatus:'采用大都会艺术博物馆元代药师佛壁画数字图像；CC0'},
  sudhana:{portraitImage:'https://upload.wikimedia.org/wikipedia/commons/2/20/%E6%98%8E_%E5%BD%A9%E7%B9%AA%E6%9C%A8%E9%9B%95%E5%96%84%E8%B2%A1%E7%AB%A5%E5%AD%90%E5%83%8F%EF%BC%88%E6%A4%B4%E6%9C%A8%E8%83%8E%EF%BC%89-Pilgrim_Sudhana_%28Shancai_tongzi%29_MET_DP164010.jpg',portraitPending:false,portraitCredit:{label:'大都会艺术博物馆 · Wikimedia Commons · CC0',url:SOURCE.commonsSudhana.url},sources:['commonsSudhana'],editorialStatus:'采用大都会艺术博物馆明代善财童子像数字图像；CC0'}
  ,mazu:{portraitImage:'https://upload.wikimedia.org/wikipedia/commons/1/1b/%E5%AA%BD%E7%A5%96_the_statue_of_mazu.jpg',portraitPending:false,portraitCredit:{label:'Squirrel480c · Wikimedia Commons · CC BY-SA 4.0',url:SOURCE.commonsMazu.url},sources:['commonsMazu'],editorialStatus:'采用苗栗中港慈裕宫妈祖造像照片；作者与 CC BY-SA 4.0 图源已标注'},
  wenchang:{portraitImage:'https://upload.wikimedia.org/wikipedia/commons/c/c6/%E6%98%8E%E6%9C%AB%E9%BB%84%E6%9D%A8%E6%9C%A8%E9%9B%95%E6%96%87%E6%98%8C%E5%B8%9D%E5%90%9B%E5%9D%90%E5%83%8F.jpg',portraitPending:false,portraitCredit:{label:'明末造像数字图像 · Wikimedia Commons · 公有领域',url:SOURCE.commonsWenchang.url},sources:['commonsWenchang'],editorialStatus:'采用明末黄杨木雕文昌帝君造像；图源标为公有领域'},
  yuefei:{portraitImage:'https://upload.wikimedia.org/wikipedia/commons/f/f5/YF_statue.jpg',portraitPending:false,portraitCredit:{label:'JesseW900 · Wikimedia Commons · CC BY-SA 4.0',url:SOURCE.commonsYuefei.url},sources:['commonsYuefei'],editorialStatus:'采用杭州岳飞庙岳飞像照片；作者与 CC BY-SA 4.0 图源已标注'},
  chenjinggu:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/Statue_of_Chen_Jing-gu_%28deity%29_in_Museum_of_institute_of_Ethnology%2C_Academia_Sinica_02.jpg?width=720',portraitPending:false,portraitCredit:{label:'Tbatb · Wikimedia Commons · CC BY-SA 4.0',url:SOURCE.commonsChenjinggu.url},sources:['commonsChenjinggu'],editorialStatus:'采用中央研究院民族学研究所博物馆展出的陈靖姑造像；作者与 CC BY-SA 4.0 图源已标注'},
  baosheng:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/%E6%96%B0%E5%8C%96%E4%BF%9D%E7%94%9F%E5%A4%A7%E5%B8%9D%E5%AE%AE%E4%BF%9D%E7%94%9F%E5%A4%A7%E5%B8%9D%E5%83%8F.jpg?width=720',portraitPending:false,portraitCredit:{label:'Pbdragonwang · Wikimedia Commons · CC BY-SA 4.0',url:SOURCE.commonsBaosheng.url},sources:['commonsBaosheng'],editorialStatus:'采用新化保生大帝宫保生大帝像；作者与 CC BY-SA 4.0 图源已标注'},
  chenghuang:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/Chenghuangye.JPG?width=720',portraitPending:false,portraitCredit:{label:'Helanhuaren · Wikimedia Commons · CC BY-SA 3.0',url:SOURCE.commonsChenghuang.url},sources:['commonsChenghuang'],editorialStatus:'采用赤柱天后庙城隍造像照片；作者与 CC BY-SA 3.0 图源已标注'},
  dipankara:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/%E5%8C%97%E9%AD%8F_%E7%9F%B3%E9%9B%95%E7%87%83%E7%87%88%E4%BD%9B%E5%83%8F%EF%BC%88%E7%A0%82%E5%B2%A9%EF%BC%89-Buddha_Dipankara_%28Diguang%29_MET_DP164037.jpg?width=720',portraitPending:false,portraitCredit:{label:'大都会艺术博物馆 · Wikimedia Commons · CC0',url:SOURCE.commonsDipankara.url},sources:['commonsDipankara'],editorialStatus:'采用大都会艺术博物馆藏北魏石雕燃灯佛；数字图像按 CC0 开放'},
  weituo:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/Wei_Tuo_statue.jpg?width=720',portraitPending:false,portraitCredit:{label:'Bernard Gagnon · Wikimedia Commons · CC BY-SA 3.0',url:SOURCE.commonsWeiTuo.url},sources:['commonsWeiTuo'],editorialStatus:'采用台湾祥德寺韦驮像照片；作者与 CC BY-SA 3.0 图源已标注'},
  deva_skanda:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/Wei_Tuo_statue.jpg?width=720',portraitPending:false,portraitCredit:{label:'Bernard Gagnon · Wikimedia Commons · CC BY-SA 3.0',url:SOURCE.commonsWeiTuo.url},sources:['commonsWeiTuo'],editorialStatus:'采用与韦驮条目相同的台湾祥德寺造像照片；韦驮天为汉地寺院常见护法名号'},
  ratnasambhava:{portraitImage:'https://collectionapi.metmuseum.org/api/collection/v1/iiif/39035/100467/main-image',portraitFit:'contain',portraitPending:false,portraitCredit:{label:'大都会艺术博物馆 ·《宝生佛与二胁侍》· CC0',url:SOURCE.metRatnasambhava.url},sources:['metRatnasambhava'],editorialStatus:'采用大都会艺术博物馆藏《宝生佛与二胁侍》；中心主尊据馆藏题名识别，图像按 CC0 开放'},
  amoghasiddhi:{portraitImage:'https://collectionapi.metmuseum.org/api/collection/v1/iiif/38258/154247/main-image',portraitPending:false,portraitCredit:{label:'大都会艺术博物馆 ·《北方不空成就佛》· CC0',url:SOURCE.metAmoghasiddhi.url},sources:['metAmoghasiddhi'],editorialStatus:'采用大都会艺术博物馆藏北方不空成就佛像；馆方标为公有领域'},
  shennong:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/%E7%A5%9E%E8%BE%B2%E3%83%BB%E5%A4%8F%E5%86%AC%E5%B1%B1%E6%B0%B4%E5%9B%B3-Portrait_of_Emperor_Shennong_MET_DP231175.jpg?width=900',portraitPending:false,portraitCredit:{label:'大都会艺术博物馆 · 狩野探幽《神农·夏冬山水图》（1665）· CC0',url:SOURCE.commonsShennong.url},sources:['commonsShennong'],editorialStatus:'采用大都会艺术博物馆藏狩野探幽《神农·夏冬山水图》神农像；Commons 标注为 CC0'},
  zhurong:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/Zhurong01.jpg?width=900',portraitPending:false,portraitCredit:{label:'17世纪《山海经》插图 · Wikimedia Commons · 公有领域',url:SOURCE.commonsZhurong.url},sources:['commonsZhurong'],editorialStatus:'采用《山海经》明代刊本祝融图；Commons 标注为公有领域'},
  xu_xun:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/%E4%BB%99%E4%BD%9B%E5%A5%87%E8%B9%A4_%E5%8D%B7%E4%BA%8C_%E8%A8%B1%E7%9C%9F%E5%90%9B.png?width=900',portraitPending:false,portraitCredit:{label:'洪自诚《仙佛奇踪》卷二许真君像 · 公有领域',url:SOURCE.commonsXuXun.url},sources:['commonsXuXun'],editorialStatus:'采用《仙佛奇踪》卷二许真君像；图源条目将许真君归入许逊'},
  sanmao:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/%E4%B8%89%E8%8C%85%E7%9C%9F%E5%90%9B%EF%BC%88%E4%B8%89%E6%95%99%E6%BA%90%E6%B5%81%E6%90%9C%E7%A5%9E%E5%A4%A7%E5%85%A8%EF%BC%89.jpg?width=900',portraitPending:false,portraitCredit:{label:'唐吉訶德的侍從 ·《三教源流搜神大全》三茅真君像 · CC0',url:SOURCE.commonsSanmao.url},sources:['commonsSanmao'],editorialStatus:'采用《三教源流搜神大全》三茅真君像；作者与 CC0 许可已标注'},
  huangshigong:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/%E9%BB%83%E7%9F%B3%E5%85%AC%EF%BC%88%E6%96%B0%E5%88%BB%E5%87%BA%E5%83%8F%E5%A2%9E%E8%A3%9C%E6%90%9C%E7%A5%9E%E8%A8%98%EF%BC%89.jpg?width=900',portraitPending:false,portraitCredit:{label:'《新刻出像增补搜神记》（1600）黄石公像 · 公有领域',url:SOURCE.commonsHuangShigong.url},sources:['commonsHuangShigong'],editorialStatus:'采用《新刻出像增补搜神记》所载黄石公像；Commons 标注为公有领域'},
  sun_simiao:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/%E4%BB%99%E4%BD%9B%E5%A5%87%E8%B9%A4_%E5%8D%B7%E4%B8%89_%E5%AD%AB%E6%80%9D%E9%82%88.png?width=900',portraitPending:false,portraitCredit:{label:'洪自诚《仙佛奇踪》卷三孙思邈像 · 公有领域',url:SOURCE.commonsSunSimiao.url},sources:['commonsSunSimiao'],editorialStatus:'采用《仙佛奇踪》卷三孙思邈像；Commons 标注为公有领域'},
  huatuo:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/Huatuo-longshansi.jpg?width=900',portraitPending:false,portraitCredit:{label:'Tatsundo h · 台北龙山寺华佗像 · CC BY-SA 3.0',url:SOURCE.commonsHuatuo.url},sources:['commonsHuatuo'],editorialStatus:'采用台北龙山寺华佗像照片；作者与 CC BY-SA 3.0 许可已标注'},
  luban:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/Luban_sculpture_weifang_2010_06_06.jpg?width=900',portraitPending:false,portraitCredit:{label:'Rolfmueller · 潍坊鲁班雕塑 · CC BY-SA 3.0',url:SOURCE.commonsLuban.url},sources:['commonsLuban'],editorialStatus:'采用潍坊鲁班雕塑照片；作者与 CC BY-SA 3.0 许可已标注'},
  jigong:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/Monk_Jigong_seated_on_a_tiger%2C_Longquan_ware%2C_China%2C_Ming_dynasty%2C_1368-1644%2C_stoneware_with_glaze_-_Asian_Art_Museum_-_San_Francisco%2C_CA_-_DSC07565.jpg?width=900',portraitPending:false,portraitCredit:{label:'旧金山亚洲艺术博物馆旧藏 · Wikimedia Commons · CC0',url:SOURCE.commonsJigong.url},sources:['commonsJigong'],editorialStatus:'采用明代龙泉窑济公骑虎像；馆藏题名与 Commons 标注为济公像，图像按 CC0 开放'},
  bixia:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/Bixia_Yuanjun_%28Sovereign_of_the_Clouds_of_Dawn%29.jpg?width=900',portraitPending:false,portraitCredit:{label:'芝加哥艺术博物馆 · Wikimedia Commons · CC0',url:SOURCE.commonsBixia.url},sources:['commonsBixia'],editorialStatus:'采用芝加哥艺术博物馆藏碧霞元君青铜像；Commons 标注为 CC0'},
  leigong:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/%E6%98%8E_%E4%BD%9A%E5%90%8D_%E9%9B%B7%E7%A5%9E%E5%9C%96_%E8%BB%B8-Master_Thunder_%28Lei_Gong%29_MET_DT6121.jpg?width=900',portraitPending:false,portraitCredit:{label:'大都会艺术博物馆 · 明代《雷神图》（1542）· CC0',url:SOURCE.commonsLeigong.url},sources:['commonsLeigong'],editorialStatus:'采用大都会艺术博物馆藏明代《雷神图》；馆藏题名标为雷公，图像按 CC0 开放'},
  dianmu:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/Leigong_and_Dianmu.jpg?width=900',portraitFit:'contain',portraitPending:false,portraitCredit:{label:'LiuSanjie · 雷公、电母庙画 · Wikimedia Commons · CC BY-SA 4.0',url:SOURCE.commonsDianmuPair.url},sources:['commonsDianmuPair'],editorialStatus:'采用明确标注雷公与电母的庙画；此图为合绘，作者与 CC BY-SA 4.0 许可已标注'},
  heiwuchang:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/%E9%BB%91%E7%84%A1%E5%B8%B8.JPG?width=900',portraitPending:false,portraitCredit:{label:'Evo101469 · Wikimedia Commons · 公有领域',url:SOURCE.commonsHeiwuchang.url},sources:['commonsHeiwuchang'],editorialStatus:'采用台中庙宇黑无常像；作者标为公有领域'},
  baiwuchang:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/%E7%99%BD%E7%84%A1%E5%B8%B8.JPG?width=900',portraitPending:false,portraitCredit:{label:'Suzuki1314 · Wikimedia Commons · 公有领域',url:SOURCE.commonsBaiwuchang.url},sources:['commonsBaiwuchang'],editorialStatus:'采用台湾七爷（白无常）像；作者标为公有领域'},
  wuchang_pair:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/%E6%96%BD%E9%98%AE%E6%9D%91%E5%8C%85%E5%85%AC%E6%AE%BF_%E9%BB%91%E7%99%BD%E6%97%A0%E5%B8%B8%E5%A1%91%E5%83%8F.jpg?width=900',portraitFit:'contain',portraitPending:false,portraitCredit:{label:'源義信 · 施阮村包公殿黑白无常像 · CC BY-SA 4.0',url:SOURCE.commonsWuchangPair.url},sources:['commonsWuchangPair'],editorialStatus:'采用施阮村包公殿黑白无常合像；作者与 CC BY-SA 4.0 许可已标注'},
  zhang_daoling:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/ZhangDaoling.JPG?width=720',portraitPending:false,portraitCredit:{label:'Wikimedia Commons · 历史版画公有领域',url:SOURCE.commonsZhangDaoling.url},sources:['commonsZhangDaoling'],editorialStatus:'采用张道陵历史版画肖像；Commons 标注为公有领域旧作'},
  lancaihe:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/Album_of_18_Daoist_Paintings_-_16.jpg?width=900',portraitPending:false,portraitCredit:{label:'上海博物馆藏明代《道教人物图册》· Wikimedia Commons · 公有领域',url:SOURCE.commonsLanCaihe.url},sources:['commonsLanCaihe'],editorialStatus:'采用上海博物馆藏明代《道教人物图册》中的蓝采和像；原作比例为横幅，页面按卡片尺寸裁切'},
  hanxiang:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/Han_Xiangzi%2C_by_Ming_court_painter_Liu_Jun.jpg?width=900',portraitPending:false,portraitCredit:{label:'大都会艺术博物馆 · 韩湘子像 · CC0',url:SOURCE.commonsHanXiangzi.url},sources:['commonsHanXiangzi'],editorialStatus:'采用大都会艺术博物馆藏明代刘俊《韩湘子像》数字图像；CC0'},
  caoguo:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/Album_of_18_Daoist_Paintings_-_13.jpg?width=900',portraitPending:false,portraitCredit:{label:'上海博物馆藏明代《道教人物图册》· Wikimedia Commons · 公有领域',url:SOURCE.commonsCaoGuojiu.url},sources:['commonsCaoGuojiu'],editorialStatus:'采用上海博物馆藏明代《道教人物图册》中的曹国舅像；原作比例为横幅，页面按卡片尺寸裁切'},
  magu:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/Qing_Dynasty_Immortal_Magu.jpg?width=900',portraitPending:false,portraitCredit:{label:'华沙国家博物馆藏清代麻姑图 · Wikimedia Commons · 公有领域',url:SOURCE.commonsMagu.url},sources:['commonsMagu'],editorialStatus:'采用华沙国家博物馆藏清代麻姑图数字图像；Commons 标注为公有领域'},
  zhongkui:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/Shunzhi_Zhong_Kui_the_demon_queller.jpg?width=900',portraitPending:false,portraitCredit:{label:'故宫博物院藏顺治帝钟馗图 · Wikimedia Commons · 公有领域',url:SOURCE.commonsZhongkui.url},sources:['commonsZhongkui'],editorialStatus:'采用故宫博物院藏顺治帝钟馗图数字图像；Commons 标注为公有领域'},
  zhunti:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/%E5%AE%8B%E4%BA%BA%E7%95%AB%E6%BA%96%E6%8F%90%E5%83%8F_%E8%BB%B8.jpg?width=900',portraitPending:false,portraitCredit:{label:'台北故宫博物院藏宋人《准提像》· Wikimedia Commons · 公有领域',url:SOURCE.commonsZhunti.url},sources:['commonsZhunti'],editorialStatus:'采用台北故宫博物院藏宋人《准提像》数字图像；Commons 标注为公有领域'},
  dashizhi:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/MET_DP164042.jpg?width=900',portraitPending:false,portraitCredit:{label:'大都会艺术博物馆 · 大势至菩萨像 · CC0',url:SOURCE.commonsDashizhi.url},sources:['commonsDashizhi'],editorialStatus:'采用大都会艺术博物馆藏大势至菩萨像数字图像；CC0'},
  vairocana:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/%E5%94%90_%E9%9D%92%E9%93%9C%E9%95%80%E9%87%91%E5%A4%A7%E6%97%A5%E5%A6%82%E6%9D%A5%E5%83%8F-Buddha_Vairocana_%28Dari%29_MET_DP231136.jpg?width=900',portraitPending:false,portraitCredit:{label:'大都会艺术博物馆 · 唐代大日如来像 · CC0',url:SOURCE.commonsVairocanaChina.url},sources:['commonsVairocanaChina'],editorialStatus:'采用大都会艺术博物馆藏唐代中国大日如来像数字图像；CC0'},
  akshobhya:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/%E5%A4%A7%E7%90%86%E5%B4%87%E5%9C%A3%E5%AF%BA%E5%8D%83%E5%AF%BB%E5%A1%94%E5%87%BA%E5%9C%9F-%E9%87%91%E9%98%BF%E9%96%A6%E4%BD%9B%E5%9D%90%E5%83%8F-%E5%A4%A7%E7%90%86%E5%9B%BD-%E4%BA%91%E5%8D%97%E7%9C%81%E5%8D%9A%E7%89%A9%E9%A6%86_2025-09-18.jpg?width=900',portraitPending:false,portraitCredit:{label:'云南省博物馆藏大理国阿閦佛像 · Kcx36 · CC BY-SA 4.0',url:SOURCE.commonsAkshobhyaDali.url},sources:['commonsAkshobhyaDali'],editorialStatus:'采用云南省博物馆藏大理国金阿閦佛像照片；作者与 CC BY-SA 4.0 许可已标注'},
  dizang:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/%E6%B8%85%E5%9C%B0%E8%97%8F%E7%8E%8B%E8%8F%A9%E8%90%A8%E5%83%8F02.jpg?width=900',portraitPending:false,portraitCredit:{label:'清代地藏王菩萨像 · Wikimedia Commons · 公有领域',url:SOURCE.commonsKsitigarbhaQing.url},sources:['commonsKsitigarbhaQing'],editorialStatus:'采用清代地藏王菩萨铜像数字图像；Commons 标注为公有领域'},
  fuxi:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/%E4%BC%8F%E7%BE%B2%E5%83%8F.jpg?width=900',portraitPending:false,portraitCredit:{label:'Shizhao · 天水伏羲庙 · Wikimedia Commons · CC BY-SA 3.0',url:SOURCE.commonsFuxi.url},sources:['commonsFuxi'],editorialStatus:'采用天水伏羲庙伏羲像照片；作者与 CC BY-SA 3.0 图源已标注'},
  nuwa:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/Nuwa2.jpg?width=900',portraitPending:false,portraitCredit:{label:'E. T. C. Werner · 1922 · Wikimedia Commons · 公有领域',url:SOURCE.commonsNuwa.url},sources:['commonsNuwa'],editorialStatus:'采用 1922 年《中国神话与传说》女娲插图；Commons 标注为公有领域'},
  zhang_sanfeng:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/%E6%AD%A6%E5%BD%93%E5%B1%B1%E5%A4%AA%E6%9E%81%E5%BC%A0%E4%B8%89%E4%B8%B0.JPG?width=900',portraitPending:false,portraitCredit:{label:'Gisling · 武当山逍遥谷塑像 · Wikimedia Commons · CC BY 3.0',url:SOURCE.commonsZhangSanfeng.url},sources:['commonsZhangSanfeng'],editorialStatus:'采用武当山逍遥谷张三丰塑像照片；作者与 CC BY 3.0 图源已标注'},
  jiutianxuannv:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/Ninen.jpg?width=720',portraitPending:false,portraitCredit:{label:'Kckckc777 · Wikimedia Commons · CC0',url:SOURCE.commonsXuannv.url},sources:['commonsXuannv'],editorialStatus:'采用 Commons 标注为九天玄女的图像；作者与 CC0 许可已标注'},
  qin_qiong:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/Chinese-new-year-symbols-gods-of-gate.jpg?width=900',portraitPosition:'left center',portraitPending:false,portraitCredit:{label:'广州陈氏宗祠门神图 · Wikimedia Commons · 公有领域',url:SOURCE.commonsGatePair.url},sources:['commonsGatePair'],editorialStatus:'采用广州陈氏宗祠门神图左侧秦叔宝像；Commons 标注为公有领域'},
  yuchi:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/Chinese-new-year-symbols-gods-of-gate.jpg?width=900',portraitPosition:'right center',portraitPending:false,portraitCredit:{label:'广州陈氏宗祠门神图 · Wikimedia Commons · 公有领域',url:SOURCE.commonsGatePair.url},sources:['commonsGatePair'],editorialStatus:'采用广州陈氏宗祠门神图右侧尉迟恭像；Commons 标注为公有领域'},
  ge_xuan:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/Guo_Xu_album_dated_1503_%287%29.jpg?width=900',portraitPending:false,portraitCredit:{label:'郭诩《葛仙吐火图》（1503）· 上海博物馆藏 · 公有领域',url:SOURCE.commonsGeXuan.url},sources:['commonsGeXuan'],editorialStatus:'采用上海博物馆藏郭诩《葛仙吐火图》数字图像；Commons 标注为公有领域'},
  sa_shoujian:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/%E8%96%A9%E7%9C%9F%E4%BA%BA%EF%BC%88%E4%B8%89%E6%95%99%E6%BA%90%E6%B5%81%E6%90%9C%E7%A5%9E%E5%A4%A7%E5%85%A8%EF%BC%89.jpg?width=900',portraitPending:false,portraitCredit:{label:'《三教源流搜神大全》萨真人图 · 唐吉訶德的侍從 · CC0',url:SOURCE.commonsSaShoujian.url},sources:['commonsSaShoujian'],editorialStatus:'采用《三教源流搜神大全》萨真人图；作者与 CC0 许可已标注'},
  shouxing:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/Die%20Gottheit%20des%20langen%20Lebens%20Shouxing%20und%20die%20acht%20daoistischen%20Unsterblichen%2C%20Inventarnummer%20C272S%20(23).jpg?width=900',portraitPending:false,portraitCredit:{label:'Friedenstein Stiftung Gotha · 17—18世纪寿星与八仙群像 · CC BY 4.0',url:SOURCE.commonsShouxing.url},sources:['commonsShouxing'],editorialStatus:'采用Friedenstein Stiftung Gotha藏寿星与八仙群像；作者机构与 CC BY 4.0 许可已标注'},
  pengzu:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/%E4%BB%99%E4%BD%9B%E5%A5%87%E8%B9%A4%20%E5%8D%B7%E4%B8%80%20%E5%BD%AD%E7%A5%96.png?width=900',portraitPending:false,portraitCredit:{label:'洪自诚编《仙佛奇踪》卷一彭祖图 · 公有领域',url:SOURCE.commonsPengzu.url},sources:['commonsPengzu'],editorialStatus:'采用《仙佛奇踪》彭祖图；Commons 标注为公有领域'},
  longnü:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/%E7%8F%90%E5%8D%8E%E8%A7%82%E9%9F%B3%E8%8F%A9%E8%90%A8%E5%8F%8A%E5%96%84%E8%B4%A2%E9%BE%99%E5%A5%B3%E7%BB%84%E5%83%8F%2020240612.jpg?width=900',portraitFit:'contain',portraitPending:false,portraitCredit:{label:'观音、善财童子与龙女组像 · Wikimedia Commons · CC BY-SA 4.0',url:SOURCE.commonsLongnu.url},sources:['commonsLongnu'],editorialStatus:'采用观音、善财童子与龙女组像；作者与 CC BY-SA 4.0 图源已标注'},
  arhats:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/%E6%98%8E%20%E4%B8%81%E9%9B%B2%E9%B5%AC%20%E5%8D%81%E5%85%AB%E7%BE%85%E6%BC%A2%E5%9C%96%20%E5%8D%B7-Eighteen%20Luohans%20MET%20DP216183.jpg?width=900',portraitFit:'contain',portraitPending:false,portraitCredit:{label:'丁云鹏《十八罗汉图卷》（1609）· 大都会艺术博物馆 · CC0',url:SOURCE.commonsArhats.url},sources:['commonsArhats'],editorialStatus:'采用大都会艺术博物馆藏丁云鹏《十八罗汉图卷》数字图像；CC0'},
  liuhai:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/%E6%B8%85%20%E7%85%99%E6%99%B6%E5%8A%89%E6%B5%B7%E5%83%8F-Daoist%20Immortal%20Liu%20Hai%20MET%2032%20100%20442%20O4%20sf.jpg?width=900',portraitPending:false,portraitCredit:{label:'清代烟晶刘海像 · 大都会艺术博物馆 · CC0',url:SOURCE.commonsLiuHai.url},sources:['commonsLiuHai'],editorialStatus:'采用大都会艺术博物馆藏清代烟晶刘海像数字图像；CC0'},
  hehe:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/Hehe%20Erxian%2C%20China%2C%20Qing%20dynasty%2C%2018th%20century%20AD%2C%20wood%20-%20Spurlock%20Museum%2C%20UIUC%20-%20DSC06031.jpg?width=900',portraitPending:false,portraitCredit:{label:'Daderot · 伊利诺伊大学 Spurlock Museum 清代木雕 · CC0',url:SOURCE.commonsHehe.url},sources:['commonsHehe'],editorialStatus:'采用伊利诺伊大学 Spurlock Museum 藏清代木雕和合二仙照片；作者与 CC0 许可已标注'},
  fanli:{portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/Fanli.jpg?width=900',portraitPending:false,portraitCredit:{label:'明人绘范蠡像 · Wikimedia Commons · 公有领域标记',url:SOURCE.commonsFanli.url},sources:['commonsFanli'],editorialStatus:'采用明人绘范蠡像；Commons 标注为公有领域作品的忠实复制图'}
 };
 GODS.forEach(g=>{const patch=CARD_RESEARCH_UPDATES[g.id];if(patch)Object.assign(g,patch);});
 const luXinzhongTenKings=[
  {id:'dao_79e6_5e7f_738b',name:'秦广王',file:'Ten Kings of Hell, Qinguang Wang (Shinkō Ō) by Lu Xinzhong.jpg'},
  {id:'dao_695a_6c5f_738b',name:'楚江王',file:'Ten Kings of Hell, Chujiang Wang (Shokō Ō) by Lu Xinzhong.jpg'},
  {id:'dao_5b8b_5e1d_738b',name:'宋帝王',file:'Ten Kings of Hell, Songdi Wang (Sōtei Ō) by Lu Xinzhong.jpg'},
  {id:'dao_4e94_5b98_738b',name:'五官王',file:'Ten Kings of Hell, Wuguan Wang (Gokan Ō) by Lu Xinzhong.jpg'},
  {id:'dao_535e_57ce_738b',name:'卞城王',file:'Ten Kings of Hell, Biancheng Wang (Henjō Ō) by Lu Xinzhong.jpg'},
  {id:'dao_6cf0_5c71_738b',name:'泰山王',file:'Ten Kings of Hell, Taishan Wang (Taizan Ō) by Lu Xinzhong.jpg'},
  {id:'dao_90fd_5e02_738b',name:'都市王',file:'Ten Kings of Hell, Doushi Wang (Toshi Ō) by Lu Xinzhong.jpg'},
  {id:'dao_5e73_7b49_738b',name:'平等王',file:'Ten Kings of Hell, Pingdeng Wang (Byōdō Ō) by Lu Xinzhong.jpg'},
  {id:'dao_8f6c_8f6e_738b',name:'转轮王',file:'Ten Kings of Hell, Wudao Zhuanlun Wang (Godō Tenrin Ō) by Lu Xinzhong.jpg'},
  {id:'yanluo',name:'阎罗王',file:'Ten Kings of Hell, Yanluo Wang (Enra Ō) by Lu Xinzhong.jpg'}
 ];
 luXinzhongTenKings.forEach(({id,name,file})=>{
  const encoded=encodeURIComponent(file);
  const sourceKey=`commonsLuXinzhong_${id}`;
  const sourceUrl=`https://commons.wikimedia.org/wiki/File:${encoded}`;
  SOURCE[sourceKey]={title:`陆信忠《十王图》${name}像（奈良国立博物馆藏；ColBase · CC BY 4.0）`,url:sourceUrl};
  openLicensePortraits[id]={portraitImage:`https://commons.wikimedia.org/wiki/Special:FilePath/${encoded}?width=900`,portraitFit:'contain',portraitPending:false,portraitCredit:{label:`陆信忠《十王图》${name}像 · 奈良国立博物馆 · ColBase · CC BY 4.0`,url:sourceUrl},sources:[sourceKey],editorialStatus:`采用陆信忠《十王图》${name}单幅；奈良国立博物馆藏，ColBase标注 CC BY 4.0`};
 });
 const quanzhenPortraits=[
  {id:'dao_9a6c_94b0',name:'马钰',file:'Changchun-Temple-Master-and-disciples-painting-0316 (马钰).jpg'},
  {id:'dao_8c2d_5904_7aef',name:'谭处端',file:'Changchun-Temple-Master-and-disciples-painting-0316 (谭处端).jpg'},
  {id:'dao_5218_5904_7384',name:'刘处玄',file:'Changchun-Temple-Master-and-disciples-painting-0316 (刘处玄).jpg'},
  {id:'dao_4e18_5904_673a',name:'丘处机',file:'Changchun-Temple-Master-and-disciples-painting-0316 (丘处机).jpg'},
  {id:'dao_738b_5904_4e00',name:'王处一',file:'Changchun-Temple-Master-and-disciples-painting-0316 (王处一).jpg'},
  {id:'dao_90dd_5927_901a',name:'郝大通',file:'Changchun-Temple-Master-and-disciples-painting-0316 (郝大通).jpg'},
  {id:'dao_5b59_4e0d_4e8c',name:'孙不二',file:'Changchun-Temple-Master-and-disciples-painting-0316 (孙不二).jpg'},
  {id:'dao_738b_91cd_9633',name:'王重阳',file:'Changchun-Temple-Master-and-disciples-painting-0316 (王重阳).jpg'}
 ];
 quanzhenPortraits.forEach(({id,name,file})=>{
  const encoded=encodeURIComponent(file);
  const sourceKey=`commonsQuanzhen_${id}`;
  const sourceUrl=`https://commons.wikimedia.org/wiki/File:${encoded}`;
  SOURCE[sourceKey]={title:`武汉长春观全真七子壁画${name}像局部（Vmenkov拍摄；Wikimedia Commons · CC BY-SA 3.0）`,url:sourceUrl};
  openLicensePortraits[id]={portraitImage:`https://commons.wikimedia.org/wiki/Special:FilePath/${encoded}?width=720`,portraitFit:'contain',portraitPending:false,portraitCredit:{label:`武汉长春观壁画${name}像 · Vmenkov拍摄 · Wikimedia Commons · CC BY-SA 3.0`,url:sourceUrl},sources:[sourceKey],editorialStatus:`采用武汉长春观师徒壁画中的${name}单人局部图；摄影者与 CC BY-SA 3.0 许可已标注`};
 });
 const daoistPortraits=[
  {id:'dao_845b_6d2a',name:'葛洪',file:'Chinese woodcut, Famous medical figures; Portrait of Ge Hong Wellcome L0039323.jpg',credit:'Wellcome Collection · Gan Bozong（传）· CC BY 4.0',note:'采用《本草蒙筌》明万历刻本葛洪木刻像；馆藏记录将图像归于唐代甘伯宗'},
  {id:'dao_9b4f_4f2f_9633',name:'魏伯阳',file:'仙佛奇蹤 卷三 魏伯陽.png',credit:'《仙佛奇踪》卷三 · Wikimedia Commons · 公有领域标记',note:'采用《仙佛奇踪》卷三魏伯阳像；原书作者洪自诚，图像为古籍插图'},
  {id:'dao_9648_629f',name:'陈抟',file:'仙佛奇蹤 卷三 陳希夷.png',credit:'《仙佛奇踪》卷三 · Wikimedia Commons · 公有领域标记',note:'采用《仙佛奇踪》卷三陈希夷像；陈希夷为陈抟别称'},
  {id:'dao_5f20_4f2f_7aef',name:'张伯端',file:'Zhang Boduan.jpg',credit:'汪云鹏《有像列仙全传》（1600）· Wikimedia Commons · 公有领域标记',note:'采用汪云鹏《有像列仙全传》张伯端像；图版标注出版于1600年'}
 ];
 daoistPortraits.forEach(({id,name,file,credit,note})=>{
  const encoded=encodeURIComponent(file);
  const sourceKey=`commonsDaoist_${id}`;
  const sourceUrl=`https://commons.wikimedia.org/wiki/File:${encoded}`;
  SOURCE[sourceKey]={title:`${name}像（${credit}）`,url:sourceUrl};
  openLicensePortraits[id]={portraitImage:`https://commons.wikimedia.org/wiki/Special:FilePath/${encoded}?width=900`,portraitFit:'contain',portraitPending:false,portraitCredit:{label:credit,url:sourceUrl},sources:[sourceKey],editorialStatus:note};
 });
 const folkPortraits=[
  {id:'qingshui',name:'清水祖师',file:'Patriarch Chin Swee (清水祖师）.jpg',credit:'Slabain258 · Wikimedia Commons · CC BY-SA 4.0',note:'采用 Commons 所载清水祖师像照片；作者与 CC BY-SA 4.0 许可已标注'},
  {id:'sanshan',name:'三山国王',file:'田心宫正像1.jpg',credit:'Ixioini · 汕头达濠田心宫三山国王正像 · Wikimedia Commons · CC BY-SA 3.0',note:'采用汕头达濠田心宫三山国王正像照片作合祀群像图例；作者与 CC BY-SA 3.0 许可已标注'},
  {id:'hongsheng',name:'洪圣大王',file:'Sam Shing Temple, Tuen Tsz Wai 13.jpg',credit:'Underwaterbuffalo · 三圣庙主坛洪圣像（中）· Wikimedia Commons · CC BY-SA 4.0',note:'采用屯子围三圣庙主坛群像作图例；来源标注中间像为洪圣，左右为侯王与元帅；CC BY-SA 4.0 已标注'}
 ];
 folkPortraits.forEach(({id,name,file,credit,note})=>{
  const encoded=encodeURIComponent(file);
  const sourceKey=`commonsFolk_${id}`;
  const sourceUrl=`https://commons.wikimedia.org/wiki/File:${encoded}`;
  SOURCE[sourceKey]={title:`${name}像（${credit}）`,url:sourceUrl};
  openLicensePortraits[id]={portraitImage:`https://commons.wikimedia.org/wiki/Special:FilePath/${encoded}?width=900`,portraitFit:'contain',portraitPending:false,portraitCredit:{label:credit,url:sourceUrl},sources:[sourceKey],editorialStatus:note};
 });
 SOURCE.commonsMetAstralScroll={title:'明传仇英《五星二十八宿神形图》卷（大都会艺术博物馆藏；CC0）',url:'https://commons.wikimedia.org/wiki/File:DP205784.jpg'};
 const astralFigureNames=[
  '岁星星君','荧惑星君','镇星星君','太白星君','辰星星君',
  '角宿星君','亢宿星君','氐宿星君','房宿星君','心宿星君','尾宿星君','箕宿星君',
  '斗宿星君','牛宿星君','女宿星君','虚宿星君','危宿星君','室宿星君','壁宿星君',
  '奎宿星君','娄宿星君','胃宿星君','昴宿星君','毕宿星君','觜宿星君','参宿星君',
  '井宿星君','鬼宿星君','柳宿星君','星宿星君','张宿星君','翼宿星君','轸宿星君'
 ];
 astralFigureNames.forEach(name=>{
  const g=GODS.find(item=>item.name===name);
  if(g&&g.portraitPending)openLicensePortraits[g.id]={portraitImage:'https://commons.wikimedia.org/wiki/Special:FilePath/DP205784.jpg?width=1200',portraitFit:'contain',portraitPending:false,portraitCredit:{label:'明传仇英《五星二十八宿神形图》卷 · 大都会艺术博物馆 · CC0',url:SOURCE.commonsMetAstralScroll.url},sources:['commonsMetAstralScroll'],editorialStatus:`采用明传仇英《五星二十八宿神形图》合卷作${name}图例；原图为群像卷，未单独裁定该神形象`};
 });
 const arhatGroupFile='Portraits of 500 Arhats (五百羅漢圖), written and inscribed by Emperor Qianlong of China, art by Wang Fangyue, 1757 - iiif-service gdc gdcwdl wd l 17 88 4 wdl 17884 001-full-pct 100-0-default.jpg';
 const arhatGroupUrl=`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(arhatGroupFile)}`;
 SOURCE.commonsWangFangyueArhats={title:'王方岳作《五百罗汉图》拓本（乾隆题识，1757；美国国会图书馆藏；公有领域标记）',url:arhatGroupUrl};
 const arhatGroupImage=`https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(arhatGroupFile)}?width=900`;
 GODS.filter(g=>g.title==='罗汉'&&g.portraitPending).forEach(g=>{
  openLicensePortraits[g.id]={portraitImage:arhatGroupImage,portraitFit:'contain',portraitPending:false,portraitCredit:{label:'王方岳《五百罗汉图》拓本 · 乾隆题识（1757）· 美国国会图书馆 · 公有领域标记',url:arhatGroupUrl},sources:['commonsWangFangyueArhats'],editorialStatus:'采用《五百罗汉图》一幅作罗汉群像图例；原图未逐一辨认本条人物，不作为单人肖像'};
 });
 const thirtyFiveBuddhasUrl='https://commons.wikimedia.org/wiki/File:35_Buddha.jpg';
 SOURCE.commonsThirtyFiveBuddhas={title:'《三十五佛》忏悔群像（Birajz，Wikimedia Commons，CC BY-SA 4.0）',url:thirtyFiveBuddhasUrl};
 const thirtyFiveBuddhasImage='https://commons.wikimedia.org/wiki/Special:FilePath/35%20Buddha.jpg?width=900';
 GODS.filter(g=>g.title==='佛'&&g.portraitPending).forEach(g=>{
  openLicensePortraits[g.id]={portraitImage:thirtyFiveBuddhasImage,portraitFit:'contain',portraitPending:false,portraitCredit:{label:'《三十五佛》忏悔群像 · Birajz · Wikimedia Commons · CC BY-SA 4.0',url:thirtyFiveBuddhasUrl},sources:['commonsThirtyFiveBuddhas'],editorialStatus:'采用藏传忏悔三十五佛群像作类别图例；三十五佛存在不同图像系统，本图未逐一对应本条汉文名录，不作为单人肖像'};
 });
 const akashagarbhaFile='大理崇圣寺千寻塔出土-铜虚空藏菩萨立像-大理国-云南省博物馆 2025-09-18.jpg';
 const akashagarbhaUrl=`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(akashagarbhaFile)}`;
 SOURCE.commonsAkashagarbhaDali={title:'大理国铜虚空藏菩萨立像 · 云南省博物馆 · Kcx36 · CC BY-SA 4.0',url:akashagarbhaUrl};
 const akashagarbha=GODS.find(g=>g.id==='xukongzang'&&g.portraitPending);
 if(akashagarbha)openLicensePortraits[akashagarbha.id]={portraitImage:`https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(akashagarbhaFile)}?width=900`,portraitFit:'contain',portraitPending:false,portraitCredit:{label:'大理国铜虚空藏菩萨立像 · 云南省博物馆 · Kcx36 · CC BY-SA 4.0',url:akashagarbhaUrl},sources:['commonsAkashagarbhaDali'],editorialStatus:'采用云南省博物馆藏大理国虚空藏菩萨立像照片；作者与 CC BY-SA 4.0 许可已标注'};
 const nivaranFile='Nivaranavishkambhin - (Bodhisattva).jpg';
 const nivaranUrl='https://commons.wikimedia.org/wiki/File:Nivaranavishkambhin_-_%28Bodhisattva%29.jpg';
 SOURCE.commonsSarvanivaranaVishkambhin={title:'除盖障菩萨图 · Himalayan Art Resources · CC0',url:nivaranUrl};
 const nivaran=GODS.find(g=>g.id==='chugaizhang'&&g.portraitPending);
 if(nivaran)openLicensePortraits[nivaran.id]={portraitImage:`https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(nivaranFile)}?width=900`,portraitFit:'contain',portraitPending:false,portraitCredit:{label:'除盖障菩萨图 · Himalayan Art Resources · CC0',url:nivaranUrl},sources:['commonsSarvanivaranaVishkambhin'],editorialStatus:'采用除盖障菩萨单尊绘像；Commons标注图像主体及 CC0 许可'};
 const eightBodhisattvasFile='Dirk Neven, Amitabha and Eight Great Bodhisattvas.jpg';
 const eightBodhisattvasUrl=`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(eightBodhisattvasFile)}`;
 SOURCE.commonsEightGreatBodhisattvasNeven={title:'阿弥陀佛与八大菩萨群像 · Dirk Neven · Aglag Buteel寺 · CC0',url:eightBodhisattvasUrl};
 const vajrapani=GODS.find(g=>g.id==='jingangshou'&&g.portraitPending);
 if(vajrapani)openLicensePortraits[vajrapani.id]={portraitImage:`https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(eightBodhisattvasFile)}?width=1200`,portraitPosition:'68% center',portraitFit:'cover',portraitPending:false,portraitCredit:{label:'阿弥陀佛与八大菩萨群像 · Dirk Neven · Aglag Buteel寺 · CC0',url:eightBodhisattvasUrl},sources:['commonsEightGreatBodhisattvasNeven'],editorialStatus:'采用阿弥陀佛与八大菩萨群像局部；Commons图注列出金刚手菩萨，本图仍为群像裁切，不作为单人造像'};
 const easternKingFile='大理國（十一至十二世紀） 青銅鎏金東方 持國天王像-Guardian Protector of the East (Dongfang chiguo tianwang) MET DP170243.jpg';
 const easternKingUrl=`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(easternKingFile)}`;
 SOURCE.commonsEasternGuardianKingMet={title:'大理国东持国天王像 · 大都会艺术博物馆 · CC0',url:easternKingUrl};
 const easternKing=GODS.find(g=>g.id==='deva_dhrtarastra'&&g.portraitPending);
 if(easternKing)openLicensePortraits[easternKing.id]={portraitImage:`https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(easternKingFile)}?width=900`,portraitFit:'contain',portraitPending:false,portraitCredit:{label:'大理国东持国天王像 · 大都会艺术博物馆 · CC0',url:easternKingUrl},sources:['commonsEasternGuardianKingMet'],editorialStatus:'采用大理国持国天王像；Met馆藏名与 Commons 图注标为东方守护者'};
 const southernKingFile='H063462 Zōchō-ten (Virūḍhaka) 1114-0.jpg';
 const southernKingUrl='https://commons.wikimedia.org/wiki/File:H063462_Z%C5%8Dch%C5%8D-ten_%28Vir%C5%AB%E1%B8%8Dhaka%29_1114-0.jpg';
 SOURCE.commonsSouthernGuardianKing={title:'增长天王像 · 奈良国立博物馆 · ColBase · CC BY 4.0',url:southernKingUrl};
 const southernKing=GODS.find(g=>g.id==='deva_virudhaka'&&g.portraitPending);
 if(southernKing)openLicensePortraits[southernKing.id]={portraitImage:`https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(southernKingFile)}?width=900`,portraitFit:'contain',portraitPending:false,portraitCredit:{label:'增长天王像 · 奈良国立博物馆 · ColBase · CC BY 4.0',url:southernKingUrl},sources:['commonsSouthernGuardianKing'],editorialStatus:'采用奈良国立博物馆藏增长天像；该像原属兴福寺四天王组像，作日本造像图例'};
 const westernKingFile='Koumokuten.JPG';
 const westernKingUrl='https://commons.wikimedia.org/wiki/File:Koumokuten.JPG';
 SOURCE.commonsWesternGuardianKing={title:'广目天王像 · 东大寺 · Wicki · 公有领域',url:westernKingUrl};
 const westernKing=GODS.find(g=>g.id==='deva_virupaksa'&&g.portraitPending);
 if(westernKing)openLicensePortraits[westernKing.id]={portraitImage:`https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(westernKingFile)}?width=900`,portraitFit:'contain',portraitPending:false,portraitCredit:{label:'广目天王像 · 东大寺 · Wicki · 公有领域',url:westernKingUrl},sources:['commonsWesternGuardianKing'],editorialStatus:'采用东大寺广目天王像，作者标注为公有领域'};
 const northernKingFile='Vaiśravaṇa (Tamonten).jpg';
 const northernKingUrl='https://commons.wikimedia.org/wiki/File:Vai%C5%9Brava%E1%B9%87a_%28Tamonten%29.jpg';
 SOURCE.commonsNorthernGuardianKing={title:'多闻天王像 · 奈良国立博物馆 · ColBase · CC BY 4.0',url:northernKingUrl};
 const northernKing=GODS.find(g=>g.id==='deva_vaisravana'&&g.portraitPending);
 if(northernKing)openLicensePortraits[northernKing.id]={portraitImage:`https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(northernKingFile)}?width=900`,portraitFit:'contain',portraitPending:false,portraitCredit:{label:'多闻天王像 · 奈良国立博物馆 · ColBase · CC BY 4.0',url:northernKingUrl},sources:['commonsNorthernGuardianKing'],editorialStatus:'采用奈良国立博物馆藏多闻天像；该像为日本四天王造像'};
 const yakshaGroupFile='Kofukuji Monastery The Twelve Generals of Yakushi (423).jpg';
 const yakshaGroupUrl=`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(yakshaGroupFile)}`;
 SOURCE.commonsTwelveYakshaGroup={title:'兴福寺药师十二神将群像 · Wikimedia Commons · 公有领域',url:yakshaGroupUrl};
 const yakshaGroupImage=`https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(yakshaGroupFile)}?width=900`;
 const yakshaNames=['yaksha_gongpilu','yaksha_fazheluo','yaksha_miqiluo','yaksha_antiluo','yaksha_eniluo','yaksha_shandiluo','yaksha_yindiluo','yaksha_boyiluo','yaksha_mohuluo','yaksha_zhendaluo','yaksha_zhaoduluo','yaksha_pijieluo'];
 yakshaNames.forEach(id=>{
  const g=GODS.find(item=>item.id===id&&item.portraitPending);
  if(g)openLicensePortraits[id]={portraitImage:yakshaGroupImage,portraitFit:'contain',portraitPending:false,portraitCredit:{label:'兴福寺药师十二神将群像 · Wikimedia Commons · 公有领域',url:yakshaGroupUrl},sources:['commonsTwelveYakshaGroup'],editorialStatus:'采用兴福寺药师十二神将群像作类别图例；本图未逐一对应本条人物，不作为单人肖像'};
 });
 const yakshaIndividualFiles=[
  ['yaksha_fazheluo','Vajra of Twelve Heavenly Generals.jpg','伐折罗大将'],
  ['yaksha_yindiluo','Indra of Twelve Heavenly Generals.jpg','因达罗大将'],
  ['yaksha_boyiluo','Pajra of Twelve Heavenly Generals.jpg','波夷罗大将'],
  ['yaksha_zhendaluo','Kinnara of Twelve Heavenly Generals.jpg','真达罗大将'],
  ['yaksha_zhaoduluo','Catura of Twelve Heavenly Generals.jpg','招杜罗大将']
 ];
 yakshaIndividualFiles.forEach(([id,file,name])=>{
  const sourceKey=`commonsYaksha_${id}`;
  const sourceUrl=`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}`;
  const g=GODS.find(item=>item.id===id);
  SOURCE[sourceKey]={title:`兴福寺十二神将${name}像 · 小川一真摄（1888）· Wikimedia Commons · 公有领域`,url:sourceUrl};
  if(g)openLicensePortraits[id]={portraitImage:`https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=900`,portraitFit:'contain',portraitPending:false,portraitCredit:{label:`兴福寺十二神将${name}像 · 小川一真摄（1888）· 公有领域`,url:sourceUrl},sources:[sourceKey],editorialStatus:`采用兴福寺十二神将${name}单人像；Commons图注列出该尊日文名，照片标注为公有领域`};
 });
 const madouTaiSuiPortraits=[
  ['甲子','金辨'],['丙寅','耿章'],['辛未','李素'],['癸酉','康志'],['乙亥','任保'],['丙子','郭嘉'],
  ['丁丑','汪文'],['庚辰','董德'],['癸未','魏仁'],['丙戌','白敏'],['壬辰','彭泰'],['丙申','管仲'],
  ['戊戌','姜武'],['丙午','文哲'],['戊申','徐浩'],['庚戌','倪秘'],['壬子','丘德'],['癸丑','朱得'],
  ['戊午','黎卿'],['庚申','毛梓'],['辛酉','石政'],['壬戌','洪充'],['癸亥','虞程']
 ];
 madouTaiSuiPortraits.forEach(([ganzhi,name])=>{
  const god=GODS.find(g=>g.title==='六十甲子太岁（一个宫观流传版本）'&&g.name===name&&g.alias?.endsWith(ganzhi));
  if(!god||!god.portraitPending)return;
  const file=`麻豆代天府${ganzhi}太歲${name}大將軍神像.jpg`;
  const encoded=encodeURIComponent(file);
  const sourceKey=`commonsMadouTaiSui_${god.id}`;
  const sourceUrl=`https://commons.wikimedia.org/wiki/File:${encoded}`;
  SOURCE[sourceKey]={title:`麻豆代天府${ganzhi}太歲${name}大將軍神像（Outlookxp · Wikimedia Commons · CC BY-SA 4.0）`,url:sourceUrl};
  openLicensePortraits[god.id]={portraitImage:`https://commons.wikimedia.org/wiki/Special:FilePath/${encoded}?width=900`,portraitFit:'contain',portraitPending:false,portraitCredit:{label:`麻豆代天府${ganzhi}太歲${name}像 · Outlookxp · CC BY-SA 4.0`,url:sourceUrl},sources:[sourceKey],editorialStatus:`采用麻豆代天府${ganzhi}太歲${name}单人神像；本图所示干支与名录一致，作者及 CC BY-SA 4.0 许可已标注`};
 });
 const madouTaiSuiNameVariants={'庚午':'王济','戊寅':'鲁先','己丑':'傅佑','癸巳':'徐单'};
 GODS.filter(g=>g.title==='六十甲子太岁（一个宫观流传版本）'&&g.portraitPending&&!openLicensePortraits[g.id]).forEach(g=>{
  const ganzhi=g.alias?.split(' · ').pop();
  const imageName=madouTaiSuiNameVariants[ganzhi]||g.name;
  const file=`麻豆代天府${ganzhi}太歲${imageName}大將軍神像.jpg`;
  const encoded=encodeURIComponent(file);
  const sourceKey=`commonsMadouTaiSui_${g.id}`;
  const sourceUrl=`https://commons.wikimedia.org/wiki/File:${encoded}`;
  SOURCE[sourceKey]={title:`麻豆代天府${ganzhi}太歲${imageName}大將軍神像（Outlookxp · Wikimedia Commons · CC BY-SA 4.0）`,url:sourceUrl};
  const nameVariant=imageName!==g.name;
  openLicensePortraits[g.id]={portraitImage:`https://commons.wikimedia.org/wiki/Special:FilePath/${encoded}?width=900`,portraitFit:'contain',portraitPending:false,portraitCredit:{label:`麻豆代天府${ganzhi}太歲${imageName}像 · Outlookxp · CC BY-SA 4.0`,url:sourceUrl},sources:[sourceKey],editorialStatus:nameVariant?`采用麻豆代天府${ganzhi}太岁${imageName}像作同干支图例；本名录记名为${g.name}，不据此认定为同名人物。摄影者与 CC BY-SA 4.0 许可已标注`:`采用麻豆代天府${ganzhi}太岁${imageName}单人神像；本图所示干支与名录一致，摄影者与 CC BY-SA 4.0 许可已标注`};
 });
 const chaoyuanFile='元 马君祥等 朝元图（永乐宫三清殿壁画）.jpg';
 const chaoyuanUrl=`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(chaoyuanFile)}`;
 SOURCE.commonsYongleChaoyuan={title:'元代永乐宫《朝元图》全景 · 国家艺术档案 · 公有领域标记',url:chaoyuanUrl};
 const chaoyuanImage=`https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(chaoyuanFile)}?width=2400`;
 const thirtyTwoEmperors=GODS.filter(g=>g.title==='三十二天帝'&&g.portraitPending);
 thirtyTwoEmperors.forEach((g,index)=>{
  const position=thirtyTwoEmperors.length>1?`${Math.round(index*100/(thirtyTwoEmperors.length-1))}% center`:'center';
  openLicensePortraits[g.id]={portraitImage:chaoyuanImage,portraitPosition:position,portraitFit:'cover',portraitPending:false,portraitCredit:{label:'元代永乐宫《朝元图》全景 · 国家艺术档案 · 公有领域标记',url:chaoyuanUrl},sources:['commonsYongleChaoyuan'],editorialStatus:'采用永乐宫元代《朝元图》全景局部作群像图例；壁画含三十二天帝君，本局部未按姓名定位，不作为单人肖像'};
 });
 const northDipperFile='北斗九皇星君.jpg';
 const northDipperUrl=`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(northDipperFile)}`;
 SOURCE.commonsNorthDipperNine={title:'清代《北斗九皇星君》绢本 · 北京白云观藏 · 公有领域标记',url:northDipperUrl};
 const northDipperImage=`https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(northDipperFile)}?width=900`;
 GODS.filter(g=>g.title==='北斗七元与辅星'&&g.portraitPending).forEach(g=>{
  openLicensePortraits[g.id]={portraitImage:northDipperImage,portraitFit:'contain',portraitPending:false,portraitCredit:{label:'清代《北斗九皇星君》绢本 · 北京白云观藏 · 公有领域标记',url:northDipperUrl},sources:['commonsNorthDipperNine'],editorialStatus:'采用北京白云观藏《北斗九皇星君》群像作北斗星君图例；未按本条姓名逐位辨认，不作为单人肖像'};
 });
 const southDipperFile='南斗六司星君畫像.jpg';
 const southDipperUrl=`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(southDipperFile)}`;
 SOURCE.commonsSouthDipperSix={title:'清代《南斗六司星君画像》绢本 · 北京白云观藏 · 公有领域标记',url:southDipperUrl};
 const southDipperImage=`https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(southDipperFile)}?width=900`;
 GODS.filter(g=>g.title==='南斗六司'&&g.portraitPending).forEach(g=>{
  openLicensePortraits[g.id]={portraitImage:southDipperImage,portraitFit:'contain',portraitPending:false,portraitCredit:{label:'清代《南斗六司星君画像》绢本 · 北京白云观藏 · 公有领域标记',url:southDipperUrl},sources:['commonsSouthDipperSix'],editorialStatus:'采用北京白云观藏《南斗六司星君画像》群像作南斗星君图例；未按本条姓名逐位辨认，不作为单人肖像'};
 });
 const fiveDirectionalFile='五方之神（新刻出像增補搜神記）.jpg';
 const fiveDirectionalUrl=`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(fiveDirectionalFile)}`;
 SOURCE.commonsFiveDirections={title:'《新刻出像增補搜神記》五方之神图（1573）· 公有领域标记',url:fiveDirectionalUrl};
 const fiveDirectionalImage=`https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(fiveDirectionalFile)}?width=900`;
 GODS.filter(g=>g.title==='五方五帝'&&g.portraitPending).forEach(g=>{
  openLicensePortraits[g.id]={portraitImage:fiveDirectionalImage,portraitFit:'contain',portraitPending:false,portraitCredit:{label:'《新刻出像增補搜神記》五方之神图（1573）· 公有领域标记',url:fiveDirectionalUrl},sources:['commonsFiveDirections'],editorialStatus:'采用1573年《新刻出像增補搜神記》五方之神图作群像图例；未按本条姓名逐位辨认，不作为单人肖像'};
 });
 const yuanchenAnimals={'子':'Rat','丑':'Ox','寅':'Tiger','卯':'Rabbit','辰':'Dragon','巳':'Snake','午':'Horse','未':'Goat','申':'Monkey','酉':'Rooster','戌':'Dog','亥':'Pig'};
 GODS.filter(g=>g.title==='十二元辰（《罗天大醮上品妙经》版本）'&&g.portraitPending).forEach(g=>{
  const branch=g.alias?.split(' · ').pop()?.slice(0,1);
  const animal=yuanchenAnimals[branch];
  if(!animal)return;
  const file=`20250906 Yuhuang Temple - ${animal} Zodiac.jpg`;
  const encoded=encodeURIComponent(file);
  const sourceKey=`commonsYuhuangYuanchen_${g.id}`;
  const sourceUrl=`https://commons.wikimedia.org/wiki/File:${encoded}`;
  SOURCE[sourceKey]={title:`府城玉皇庙十二元辰殿${branch}${g.alias?.split('·').pop()?.slice(-1)}生肖像（Windmemories · CC BY-SA 4.0）`,url:sourceUrl};
  openLicensePortraits[g.id]={portraitImage:`https://commons.wikimedia.org/wiki/Special:FilePath/${encoded}?width=900`,portraitFit:'contain',portraitPending:false,portraitCredit:{label:`府城玉皇庙十二元辰殿${branch}支生肖像 · Windmemories · CC BY-SA 4.0`,url:sourceUrl},sources:[sourceKey],editorialStatus:`采用府城玉皇庙十二元辰殿${branch}支生肖造像；按本条地支配属作图例，不作为${g.name}单人像；摄影者与 CC BY-SA 4.0 许可已标注`};
 });
 const baoanGeneralsFile='大龍峒保安宮三十六官將神像群2T 1238.jpg';
 const baoanGeneralsUrl=`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(baoanGeneralsFile)}`;
 SOURCE.commonsBaoanThirtySixOfficialGenerals={title:'台北大龍峒保安宮三十六官將木雕群像 · 林高志 · CC BY-SA 4.0',url:baoanGeneralsUrl};
 const baoanGeneralsImage=`https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(baoanGeneralsFile)}?width=1200`;
 GODS.filter(g=>g.title==='三十六天将（中国道教协会所载一版）'&&g.portraitPending).forEach(g=>{
  openLicensePortraits[g.id]={portraitImage:baoanGeneralsImage,portraitFit:'contain',portraitPending:false,portraitCredit:{label:'台北大龍峒保安宮三十六官將木雕群像 · 林高志 · CC BY-SA 4.0',url:baoanGeneralsUrl},sources:['commonsBaoanThirtySixOfficialGenerals'],editorialStatus:'采用台北大龍峒保安宮三十六官將木雕群像作将神类图例；该组与本名录所据中国道教协会一版不同，未按姓名逐位对应'};
 });
 const elevenLuminaryPortraits=[
  ['罗睺星君','交初罗睺星君','20250906 Eleven Radiant Stars in Yuhuang Temple 08.jpg'],
  ['计都星君','交终计都星君','20250906 Eleven Radiant Stars in Yuhuang Temple 10.jpg'],
  ['天一紫炁道星真君','天一紫炁星君','20250906 Eleven Radiant Stars in Yuhuang Temple 02.jpg'],
  ['太一月孛彗星真君','太一月孛星君','20250906 Eleven Radiant Stars in Yuhuang Temple 03.jpg']
 ];
 elevenLuminaryPortraits.forEach(([name,caption,file])=>{
  const g=GODS.find(item=>item.name===name&&item.title==='十一曜星君（《上清灵宝大法》版本）'&&item.portraitPending);
  if(!g)return;
  const encoded=encodeURIComponent(file);
  const sourceUrl=`https://commons.wikimedia.org/wiki/File:${encoded}`;
  const sourceKey=`commonsYuhuangElevenLuminary_${g.id}`;
  SOURCE[sourceKey]={title:`府城玉皇庙十一耀星殿${caption}像 · Windmemories · CC BY-SA 4.0`,url:sourceUrl};
  openLicensePortraits[g.id]={portraitImage:`https://commons.wikimedia.org/wiki/Special:FilePath/${encoded}?width=900`,portraitFit:'contain',portraitPending:false,portraitCredit:{label:`府城玉皇庙十一耀星殿${caption}像 · Windmemories · CC BY-SA 4.0`,url:sourceUrl},sources:[sourceKey],editorialStatus:`采用府城玉皇庙十一耀星殿题名为“${caption}”的单尊造像作图；与本名录对应条目名称略有差异，按星曜名号对应，不据此判定为同一造像传统`};
 });
 const lingyinDevasFiles=[
  'Statue of the Twenty-Four Devas (二十四諸天 Èrshísì Zhūtiān) in Lingyin Temple (靈隱寺 Língyǐnsì); Hangzhou, China Part 1.jpg',
  'Statue of the Twenty-Four Devas (二十四諸天 Èrshísì Zhūtiān) in Lingyin Temple (靈隱寺 Língyǐnsì); Hangzhou, China Part 2.jpg'
 ];
 GODS.filter(g=>g.title==='护法诸天'&&g.portraitPending).forEach((g,index)=>{
  const file=lingyinDevasFiles[index%lingyinDevasFiles.length];
  const encoded=encodeURIComponent(file);
  const sourceUrl=`https://commons.wikimedia.org/wiki/File:${encoded}`;
  const sourceKey=`commonsLingyinTwentyFourDevas_${g.id}`;
  SOURCE[sourceKey]={title:`杭州灵隐寺二十四诸天群像（Nyarlathotep1001 · CC BY-SA 4.0）`,url:sourceUrl};
  openLicensePortraits[g.id]={portraitImage:`https://commons.wikimedia.org/wiki/Special:FilePath/${encoded}?width=1200`,portraitFit:'contain',portraitPending:false,portraitCredit:{label:'杭州灵隐寺二十四诸天群像 · Nyarlathotep1001 · CC BY-SA 4.0',url:sourceUrl},sources:[sourceKey],editorialStatus:'采用杭州灵隐寺二十四诸天群像作佛教护法天部图例；本名录所列诸天未按姓名逐位对应，不作为单人肖像'};
 });
 const fivePeakPortraits=[
  ['南岳衡山大帝','南嶽（新刻出像增補搜神記）.jpg'],
  ['西岳华山大帝','西嶽（新刻出像增補搜神記）.jpg'],
  ['北岳恒山大帝','北嶽（新刻出像增補搜神記）.jpg'],
  ['中岳嵩山大帝','中嶽（新刻出像增補搜神記）.jpg']
 ];
 fivePeakPortraits.forEach(([name,file])=>{
  const g=GODS.find(item=>item.name===name&&item.title==='五岳大帝'&&item.portraitPending);
  if(!g)return;
  const encoded=encodeURIComponent(file);
  const sourceUrl=`https://commons.wikimedia.org/wiki/File:${encoded}`;
  const sourceKey=`commonsWuyueWoodcut_${g.id}`;
  SOURCE[sourceKey]={title:`1573年《新刻出像增補搜神記》${name==='中岳嵩山大帝'?'中嶽':name.slice(0,2)}图 · 公有领域标记`,url:sourceUrl};
  openLicensePortraits[g.id]={portraitImage:`https://commons.wikimedia.org/wiki/Special:FilePath/${encoded}?width=900`,portraitFit:'contain',portraitPending:false,portraitCredit:{label:`1573年《新刻出像增補搜神記》${name==='中岳嵩山大帝'?'中嶽':name.slice(0,2)}图 · 公有领域标记`,url:sourceUrl},sources:[sourceKey],editorialStatus:'采用1573年《新刻出像增補搜神記》对应岳神木刻图作本条图像；按山岳名号对应，不作为某座现存神像的照片'};
 });
 const sanmaoFile='三茅真君（新刻出像增補搜神記）.jpg';
 const sanmaoUrl=`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(sanmaoFile)}`;
 const sanmaoImage=`https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(sanmaoFile)}?width=900`;
 GODS.filter(g=>g.title==='三茅真君'&&g.portraitPending).forEach(g=>{
  const sourceKey=`commonsSanmaoGroup_${g.id}`;
  SOURCE[sourceKey]={title:'《新刻出像增補搜神記》三茅真君图（1573）· 公有领域标记',url:sanmaoUrl};
  openLicensePortraits[g.id]={portraitImage:sanmaoImage,portraitFit:'contain',portraitPending:false,portraitCredit:{label:'《新刻出像增補搜神記》三茅真君图（1573）· 公有领域标记',url:sanmaoUrl},sources:[sourceKey],editorialStatus:'采用《新刻出像增補搜神記》三茅真君合像作群体图例；图中人物未按茅盈、茅固、茅衷逐一定位，不作为单人肖像'};
 });
 const fourSymbolPortraits=[
  ['青龙星君','水陆画宝宁寺 角亢氐房心尾箕星君 道教二十八宿之东方七宿，四象之一——青龙.jpg','东方七宿与青龙'],
  ['白虎星君','水陆画宝宁寺 奎娄胃昴毕觜参星君。道教二十八宿之西方七宿，四象之一——白虎.jpg','西方七宿与白虎'],
  ['朱雀星君','水陆画宝宁寺 井鬼柳星张翼轸星君。 道教二十八宿之南方七宿，四象之一——朱雀.jpg','南方七宿与朱雀']
 ];
 fourSymbolPortraits.forEach(([name,file,caption])=>{
  const g=GODS.find(item=>item.name===name&&item.title==='四象星神'&&item.portraitPending);
  if(!g)return;
  const encoded=encodeURIComponent(file);
  const sourceUrl=`https://commons.wikimedia.org/wiki/File:${encoded}`;
  const sourceKey=`commonsBaoningFourSymbols_${g.id}`;
  SOURCE[sourceKey]={title:`宝宁寺明代水陆画${caption} · 公有领域标记`,url:sourceUrl};
  openLicensePortraits[g.id]={portraitImage:`https://commons.wikimedia.org/wiki/Special:FilePath/${encoded}?width=900`,portraitFit:'contain',portraitPending:false,portraitCredit:{label:`宝宁寺明代水陆画${caption} · 公有领域标记`,url:sourceUrl},sources:[sourceKey],editorialStatus:`采用宝宁寺明代水陆画${caption}作图；画中同时绘有二十八宿星君，作对应方位与四象图例，不作为本条单人肖像`};
 });
 const fivePalaceNames=['玄枵神君','星纪神君','大火神君','鹑首神君','大梁神君'];
 const palaceFile='水陆画宝宁寺 宝瓶金牛天蝎巨蟹磨羯宫神.jpg';
 const palaceEncoded=encodeURIComponent(palaceFile);
 const palaceUrl=`https://commons.wikimedia.org/wiki/File:${palaceEncoded}`;
 const palaceImage=`https://commons.wikimedia.org/wiki/Special:FilePath/${palaceEncoded}?width=900`;
 fivePalaceNames.forEach(name=>{
  const g=GODS.find(item=>item.name===name&&item.title==='十二宫神（《真武本传》星宫版本）'&&item.portraitPending);
  if(!g)return;
  const sourceKey=`commonsBaoningPalaces_${g.id}`;
  SOURCE[sourceKey]={title:'宝宁寺明代水陆画《宝瓶金牛天蝎巨蟹磨羯宫神》· 公有领域标记',url:palaceUrl};
  openLicensePortraits[g.id]={portraitImage:palaceImage,portraitFit:'contain',portraitPending:false,portraitCredit:{label:'宝宁寺明代水陆画《宝瓶金牛天蝎巨蟹磨羯宫神》· 公有领域标记',url:palaceUrl},sources:[sourceKey],editorialStatus:'采用宝宁寺明代水陆画所绘五宫神群像作图；本条宫名包含于画题所列星宫，不按画中人物位置对应个人肖像'};
 });
 const fourRiverFile='四瀆（三教源流搜神大全）.jpg';
 const fourRiverEncoded=encodeURIComponent(fourRiverFile);
 const fourRiverUrl=`https://commons.wikimedia.org/wiki/File:${fourRiverEncoded}`;
 const fourRiverImage=`https://commons.wikimedia.org/wiki/Special:FilePath/${fourRiverEncoded}?width=900`;
 GODS.filter(g=>g.title==='四渎源王'&&g.portraitPending).forEach(g=>{
  const sourceKey=`commonsFourRiversWoodcut_${g.id}`;
  SOURCE[sourceKey]={title:'《三教源流搜神大全》四瀆之神图 · 唐吉訶德的侍從 · CC0 1.0',url:fourRiverUrl};
  openLicensePortraits[g.id]={portraitImage:fourRiverImage,portraitFit:'contain',portraitPending:false,portraitCredit:{label:'《三教源流搜神大全》四瀆之神图 · 唐吉訶德的侍從 · CC0 1.0',url:fourRiverUrl},sources:[sourceKey],editorialStatus:'采用《三教源流搜神大全》四渎神合像作图；画中人物未按淮、江、河、济逐一定位，不作为单人肖像'};
 });
 const fourValueFile='四值功曹畫像.jpg';
 const fourValueEncoded=encodeURIComponent(fourValueFile);
 const fourValueUrl=`https://commons.wikimedia.org/wiki/File:${fourValueEncoded}`;
 const fourValueImage=`https://commons.wikimedia.org/wiki/Special:FilePath/${fourValueEncoded}?width=900`;
 GODS.filter(g=>g.title==='四值功曹'&&g.portraitPending).forEach(g=>{
  const sourceKey=`commonsBaiyunFourValues_${g.id}`;
  SOURCE[sourceKey]={title:'北京白云观藏明代《四值功曹画像》· 公有领域标记',url:fourValueUrl};
  openLicensePortraits[g.id]={portraitImage:fourValueImage,portraitFit:'contain',portraitPending:false,portraitCredit:{label:'北京白云观藏明代《四值功曹画像》· 公有领域标记',url:fourValueUrl},sources:[sourceKey],editorialStatus:'采用北京白云观藏明代《四值功曹画像》作四值功曹合像参考；画中未按值年、值月、值日、值时逐一辨认，不作为单人肖像'};
 });
 const fireStarFile='火德星君, British Museum.jpg';
 const fireStarEncoded=encodeURIComponent(fireStarFile);
 const fireStarUrl=`https://commons.wikimedia.org/wiki/File:${fireStarEncoded}`;
 GODS.filter(g=>g.name==='火德星君'&&g.portraitPending).forEach(g=>{
  const sourceKey=`commonsBritishMuseumFireStar_${g.id}`;
  SOURCE[sourceKey]={title:'清代《火德星君》画页 · 大英博物馆藏 · 公有领域标记',url:fireStarUrl};
  openLicensePortraits[g.id]={portraitImage:`https://commons.wikimedia.org/wiki/Special:FilePath/${fireStarEncoded}?width=900`,portraitFit:'contain',portraitPending:false,portraitCredit:{label:'清代《火德星君》画页 · 大英博物馆藏 · 公有领域标记',url:fireStarUrl},sources:[sourceKey],editorialStatus:'采用大英博物馆藏清代《火德星君》画页；馆藏题记为“火德星君”，与本条名号相同'};
 });
 const fengduFile='酆都大帝畫像.jpg';
 const fengduEncoded=encodeURIComponent(fengduFile);
 const fengduUrl=`https://commons.wikimedia.org/wiki/File:${fengduEncoded}`;
 const fengduImage=`https://commons.wikimedia.org/wiki/Special:FilePath/${fengduEncoded}?width=900`;
 const fengduGod=GODS.find(g=>g.name==='酆都大帝'&&g.title==='酆都与五方鬼帝'&&g.portraitPending);
 if(fengduGod){
  const sourceKey=`commonsBaiyunFengdu_${fengduGod.id}`;
  SOURCE[sourceKey]={title:'北京白云观藏清代《酆都大帝画像》· 公有领域标记',url:fengduUrl};
  openLicensePortraits[fengduGod.id]={portraitImage:fengduImage,portraitFit:'contain',portraitPending:false,portraitCredit:{label:'北京白云观藏清代《酆都大帝画像》· 公有领域标记',url:fengduUrl},sources:[sourceKey],editorialStatus:'采用北京白云观藏清代《酆都大帝画像》；馆藏记录标为酆都大帝'};
 }
 const fertilityPortraits=[
  ['送子娘娘','Songzi Niangniang (送子娘娘).jpg','新加坡送子娘娘神龛照片','ScribblingGeek · CC BY-SA 4.0'],
  ['注生娘娘','20250409 153133 Koxinga and Zhusheng Niangniang statues in Wuri Chaotian Temple.jpg','台中乌日朝天宫开台圣王与注生娘娘塑像','Saimmx · CC0 1.0']
 ];
 fertilityPortraits.forEach(([name,file,label,credit])=>{
  const g=GODS.find(item=>item.name===name&&item.portraitPending);
  if(!g)return;
  const encoded=encodeURIComponent(file);
  const sourceUrl=`https://commons.wikimedia.org/wiki/File:${encoded}`;
  const sourceKey=`commonsFertilityGoddess_${g.id}`;
  SOURCE[sourceKey]={title:`${label} · ${credit}`,url:sourceUrl};
  openLicensePortraits[g.id]={portraitImage:`https://commons.wikimedia.org/wiki/Special:FilePath/${encoded}?width=900`,portraitFit:'contain',portraitPending:false,portraitCredit:{label:`${label} · ${credit}`,url:sourceUrl},sources:[sourceKey],editorialStatus:name==='送子娘娘'?'采用题名为“Songzi Niangniang”的新加坡神龛照片；本图仅作该名号图像参考':'采用台中乌日朝天宫注生娘娘与开台圣王合照；按照片题名定位注生娘娘造像'};
 });
 const qiniangGod=GODS.find(g=>g.name==='七娘妈'&&g.portraitPending);
 if(qiniangGod){
  const qiniangFile='萬春宮七媽會神像照片.jpg';
  const qiniangEncoded=encodeURIComponent(qiniangFile);
  const qiniangUrl=`https://commons.wikimedia.org/wiki/File:${qiniangEncoded}`;
  const sourceKey=`commonsWanchunSevenMothers_${qiniangGod.id}`;
  SOURCE[sourceKey]={title:'台中万春宫七妈会神像群 · Outlookxp · CC BY-SA 4.0',url:qiniangUrl};
  openLicensePortraits[qiniangGod.id]={portraitImage:`https://commons.wikimedia.org/wiki/Special:FilePath/${qiniangEncoded}?width=1200`,portraitFit:'contain',portraitPending:false,portraitCredit:{label:'台中万春宫七妈会神像群 · Outlookxp · CC BY-SA 4.0',url:qiniangUrl},sources:[sourceKey],editorialStatus:'采用台中万春宫七妈会神像群作地方信仰图例；照片未单独标出七位中的某一位，不作为单人肖像'};
 }
 const thunderGroupFile='五雷神（三教源流搜神大全）-1.jpg';
 const thunderGroupEncoded=encodeURIComponent(thunderGroupFile);
 const thunderGroupUrl=`https://commons.wikimedia.org/wiki/File:${thunderGroupEncoded}`;
 const thunderGroupImage=`https://commons.wikimedia.org/wiki/Special:FilePath/${thunderGroupEncoded}?width=900`;
 GODS.filter(g=>g.title==='三十六雷神名目（《玉枢宝经集注》版本）'&&g.portraitPending).forEach(g=>{
  const sourceKey=`commonsFiveThunderGroup_${g.id}`;
  SOURCE[sourceKey]={title:'《三教源流搜神大全》五雷神图 · 唐吉訶德的侍從 · CC0 1.0',url:thunderGroupUrl};
  openLicensePortraits[g.id]={portraitImage:thunderGroupImage,portraitFit:'contain',portraitPending:false,portraitCredit:{label:'《三教源流搜神大全》五雷神图 · 唐吉訶德的侍從 · CC0 1.0',url:thunderGroupUrl},sources:[sourceKey],editorialStatus:'采用《三教源流搜神大全》五雷神图作雷神类群像参考；本条所列三十六雷神名目与该图未逐名对应，不作为单人肖像'};
 });
 const pendingCommons=[
  {name:'臧文公',file:'zangwengong-ming-print.png',image:'assets/zangwengong-ming-print.png',label:'《三才图会·人物十卷》丁酉神将臧文公图（明刊本）· 公有领域',url:'https://www.shidianguji.com/zh/book/HY7188/chapter/1l19q73m7z7kf',note:'图题为“丁酉，神将臧文公”，出自《三才图会》明刊本；鸡首武将是该版插图样式，不代表后世统一造像'},
  {name:'黄道婆',file:'Huangdaopo Memorial inner.jpg',label:'黄道婆纪念馆内部照片 · Tigerzeng · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Huangdaopo_Memorial_inner.jpg',note:'采用黄道婆纪念馆内部照片作纪念信俗图例；不是黄道婆肖像'},
  {name:'川主',file:'李冰石像.jpg',label:'都江堰伏龙观李冰石像 · Shizhao · CC BY-SA 3.0',url:'https://commons.wikimedia.org/wiki/File:%E6%9D%8E%E5%86%B0%E7%9F%B3%E5%83%8F.jpg',note:'采用都江堰伏龙观李冰石像作李冰传统相关图例；川主在各地所指不同，本图不代表所有川主'},
  {name:'府城隍',file:'梓官中崙城隍廟城隍神像.jpg',label:'梓官中崙城隍庙城隍神像 · Pbdragonwang · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:%E6%A2%93%E5%AE%98%E4%B8%AD%E5%B4%99%E5%9F%8E%E9%9A%8D%E5%BB%9F%E5%9F%8E%E9%9A%8D%E7%A5%9E%E5%83%8F.jpg',note:'采用梓官中崙城隍庙神像作城隍图例；不对应本条所指的具体府城身份'},
  {name:'县城隍',file:'梓官中崙城隍廟城隍神像.jpg',label:'梓官中崙城隍庙城隍神像 · Pbdragonwang · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:%E6%A2%93%E5%AE%98%E4%B8%AD%E5%B4%99%E5%9F%8E%E9%9A%8D%E5%BB%9F%E5%9F%8E%E9%9A%8D%E7%A5%9E%E5%83%8F.jpg',note:'采用梓官中崙城隍庙神像作城隍图例；不对应本条所指的具体县城身份'},
  {name:'镇城隍',file:'梓官中崙城隍廟城隍神像.jpg',label:'梓官中崙城隍庙城隍神像 · Pbdragonwang · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:%E6%A2%93%E5%AE%98%E4%B8%AD%E5%B4%99%E5%9F%8E%E9%9A%8D%E5%BB%9F%E5%9F%8E%E9%9A%8D%E7%A5%9E%E5%83%8F.jpg',note:'采用梓官中崙城隍庙神像作城隍图例；不对应本条所指的具体镇域身份'},
  {name:'天蓬元帅',file:'翊圣宝德真君像，来源《道子墨宝》（Album of Daoist and Buddhist Themes），南宋（1200年代）纸本白描册页，传为道释画粉本，现藏美国克利夫兰艺术博物馆.jpg',label:'南宋《道子墨宝》四圣图 · 克利夫兰艺术博物馆开放图像 · CC0 1.0',url:'https://commons.wikimedia.org/wiki/File:%E7%BF%8A%E5%9C%A3%E5%AE%9D%E5%BE%B7%E7%9C%9F%E5%90%9B%E5%83%8F%EF%BC%8C%E6%9D%A5%E6%BA%90%E3%80%8A%E9%81%93%E5%AD%90%E5%A2%A8%E5%AE%9D%E3%80%8B%EF%BC%88Album_of_Daoist_and_Buddhist_Themes%EF%BC%89%EF%BC%8C%E5%8D%97%E5%AE%8B%EF%BC%881200%E5%B9%B4%E4%BB%A3%EF%BC%89%E7%BA%B8%E6%9C%AC%E7%99%BD%E6%8F%8F%E5%86%8C%E9%A1%B5%EF%BC%8C%E4%BC%A0%E4%B8%BA%E9%81%93%E9%87%8A%E7%94%BB%E7%B2%89%E6%9C%AC%EF%BC%8C%E7%8E%B0%E8%97%8F%E7%BE%8E%E5%9B%BD%E5%85%8B%E5%88%A9%E5%A4%AB%E5%85%B0%E8%89%BA%E6%9C%AF%E5%8D%9A%E7%89%A9%E9%A6%86.jpg',note:'采用《道子墨宝》四圣图；按馆藏说明对应画面最右侧天蓬元帅'},
  {name:'天猷元帅',file:'翊圣宝德真君像，来源《道子墨宝》（Album of Daoist and Buddhist Themes），南宋（1200年代）纸本白描册页，传为道释画粉本，现藏美国克利夫兰艺术博物馆.jpg',label:'南宋《道子墨宝》四圣图 · 克利夫兰艺术博物馆开放图像 · CC0 1.0',url:'https://commons.wikimedia.org/wiki/File:%E7%BF%8A%E5%9C%A3%E5%AE%9D%E5%BE%B7%E7%9C%9F%E5%90%9B%E5%83%8F%EF%BC%8C%E6%9D%A5%E6%BA%90%E3%80%8A%E9%81%93%E5%AD%90%E5%A2%A8%E5%AE%9D%E3%80%8B%EF%BC%88Album_of_Daoist_and_Buddhist_Themes%EF%BC%89%EF%BC%8C%E5%8D%97%E5%AE%8B%EF%BC%881200%E5%B9%B4%E4%BB%A3%EF%BC%89%E7%BA%B8%E6%9C%AC%E7%99%BD%E6%8F%8F%E5%86%8C%E9%A1%B5%EF%BC%8C%E4%BC%A0%E4%B8%BA%E9%81%93%E9%87%8A%E7%94%BB%E7%B2%89%E6%9C%AC%EF%BC%8C%E7%8E%B0%E8%97%8F%E7%BE%8E%E5%9B%BD%E5%85%8B%E5%88%A9%E5%A4%AB%E5%85%B0%E8%89%BA%E6%9C%AF%E5%8D%9A%E7%89%A9%E9%A6%86.jpg',note:'采用《道子墨宝》四圣图；按馆藏说明对应由右向左第二位天猷元帅'},
  {name:'翊圣真君',file:'翊圣宝德真君像，来源《道子墨宝》（Album of Daoist and Buddhist Themes），南宋（1200年代）纸本白描册页，传为道释画粉本，现藏美国克利夫兰艺术博物馆.jpg',label:'南宋《道子墨宝》四圣图 · 克利夫兰艺术博物馆开放图像 · CC0 1.0',url:'https://commons.wikimedia.org/wiki/File:%E7%BF%8A%E5%9C%A3%E5%AE%9D%E5%BE%B7%E7%9C%9F%E5%90%9B%E5%83%8F%EF%BC%8C%E6%9D%A5%E6%BA%90%E3%80%8A%E9%81%93%E5%AD%90%E5%A2%A8%E5%AE%9D%E3%80%8B%EF%BC%88Album_of_Daoist_and_Buddhist_Themes%EF%BC%89%EF%BC%8C%E5%8D%97%E5%AE%8B%EF%BC%881200%E5%B9%B4%E4%BB%A3%EF%BC%89%E7%BA%B8%E6%9C%AC%E7%99%BD%E6%8F%8F%E5%86%8C%E9%A1%B5%EF%BC%8C%E4%BC%A0%E4%B8%BA%E9%81%93%E9%87%8A%E7%94%BB%E7%B2%89%E6%9C%AC%EF%BC%8C%E7%8E%B0%E8%97%8F%E7%BE%8E%E5%9B%BD%E5%85%8B%E5%88%A9%E5%A4%AB%E5%85%B0%E8%89%BA%E6%9C%AF%E5%8D%9A%E7%89%A9%E9%A6%86.jpg',note:'采用《道子墨宝》四圣图；按馆藏说明对应由右向左第三位翊圣宝德真君'},
  {name:'刘海蟾',file:'Liu Haichan.jpg',label:'明万历刊《有像列仙全传》刘海蟾像 · 公有领域标记',url:'https://commons.wikimedia.org/wiki/File:Liu_Haichan.jpg',note:'采用《有像列仙全传》刘海蟾像；图像题名与条目名相合'},
  {name:'白马尊王',file:'山隴境白馬尊王廟 2024-09-10.jpg',label:'南竿山陇境白马尊王庙照片 · Foxy1219 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:%E5%B1%B1%E9%9A%B4%E5%A2%83%E7%99%BD%E9%A6%AC%E5%B0%8A%E7%8E%8B%E5%BB%9F_2024-09-10.jpg',note:'采用南竿山陇境白马尊王庙照片作祭祀地点图例；不作为白马尊王神像'},
  {name:'五通神',file:'埤腳五通宮五顯大帝聖像.jpg',label:'大村埤脚五通宫五显大帝圣像 · WTGhubert · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:%E5%9F%A4%E8%85%B3%E4%BA%94%E9%80%9A%E5%AE%AE%E4%BA%94%E9%A1%AF%E5%A4%A7%E5%B8%9D%E8%81%96%E5%83%8F.jpg',note:'采用大村埤脚五通宫五显大帝圣像作五通/五显信俗图例；当地题名为五显大帝，不据此合并各地不同神格'},
  {name:'王爷',file:'Statues of Zhenwu and Wang-yehs in Shengshou-gong.jpg',label:'台中圣寿宫玄天上帝与诸王爷神像 · Bunkichi Chang · CC BY 2.0',url:'https://commons.wikimedia.org/wiki/File:Statues_of_Zhenwu_and_Wang-yehs_in_Shengshou-gong.jpg',note:'采用台中圣寿宫玄天上帝与诸王爷合像作王爷信仰图例；未按图像分配具体王爷名号'},
  {name:'双忠公',file:'嘉義雙忠廟神像.jpg',label:'嘉义双忠庙神像 · Pbdragonwang · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:%E5%98%89%E7%BE%A9%E9%9B%99%E5%BF%A0%E5%BB%9F%E7%A5%9E%E5%83%8F.jpg',note:'采用嘉义双忠庙神像作张巡、许远合祀图例；照片未分别标出两尊神像'},
  {name:'五福大帝',file:'Celebration of birthday of Emperor Wufu at Xilai Temple in Tainan 2023-04-22.jpg',label:'台南西来庵五福大帝圣诞仪式现场 · 总统府摄影 · CC BY 2.0',url:'https://commons.wikimedia.org/wiki/File:Celebration_of_birthday_of_Emperor_Wufu_at_Xilai_Temple_in_Tainan_2023-04-22.jpg',note:'采用台南西来庵五福大帝圣诞仪式现场作信俗图例；照片记录仪式，不作为单尊神像肖像'},
  {name:'东瓯王',file:'东瓯王庙1.jpg',label:'东瓯王庙照片 · 三猎 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:%E4%B8%9C%E7%93%AF%E7%8E%8B%E5%BA%991.jpg',note:'采用东瓯王庙照片作祠庙图例；不作为东瓯王个人肖像'},
  {name:'司马卿',file:'Imperial Encyclopaedia - Spirits and the Supernatural - pic65 - 丁卯神將名司馬.svg',label:'《古今图书集成·神异典》丁卯神将图 · 公有领域标记',url:'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent('Imperial Encyclopaedia - Spirits and the Supernatural - pic65 - 丁卯神將名司馬.svg'),note:'采用《古今图书集成·神异典》丁卯神将图；原图题作“司马”，本名录采用“司马卿”版本'},
  {name:'赵子玉',file:'Imperial Encyclopaedia - Spirits and the Supernatural - pic68 - 丁丑神將名趙子玉.svg',label:'《古今图书集成·神异典》丁丑神将图 · 公有领域标记',url:'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent('Imperial Encyclopaedia - Spirits and the Supernatural - pic68 - 丁丑神將名趙子玉.svg'),note:'采用《古今图书集成·神异典》丁丑神将图；图题为赵子玉'},
  {name:'张文通',file:'Imperial Encyclopaedia - Spirits and the Supernatural - pic67 - 丁亥神將名張文通.svg',label:'《古今图书集成·神异典》丁亥神将图 · 公有领域标记',url:'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent('Imperial Encyclopaedia - Spirits and the Supernatural - pic67 - 丁亥神將名張文通.svg'),note:'采用《古今图书集成·神异典》丁亥神将图；图题为张文通'},
  {name:'石叔通',file:'Imperial Encyclopaedia - Spirits and the Supernatural - pic63 - 丁未神將名叔通.svg',label:'《古今图书集成·神异典》丁未神将图 · 公有领域标记',url:'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent('Imperial Encyclopaedia - Spirits and the Supernatural - pic63 - 丁未神將名叔通.svg'),note:'采用《古今图书集成·神异典》丁未神将图；原图题作“叔通”，本名录采用“石叔通”版本'},
  {name:'崔石巨卿',file:'Imperial Encyclopaedia - Spirits and the Supernatural - pic66 - 丁巳神將名崔巨卿.svg',label:'《古今图书集成·神异典》丁巳神将图 · 公有领域标记',url:'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent('Imperial Encyclopaedia - Spirits and the Supernatural - pic66 - 丁巳神將名崔巨卿.svg'),note:'采用《古今图书集成·神异典》丁巳神将图；原图题作“崔巨卿”，本名录采用“崔石巨卿”异名版本'},
  {name:'王文卿',file:'Imperial Encyclopaedia - Spirits and the Supernatural - pic69 - 甲子神將名王文卿.svg',label:'《古今图书集成·神异典》甲子神将图 · 公有领域标记',url:'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent('Imperial Encyclopaedia - Spirits and the Supernatural - pic69 - 甲子神將名王文卿.svg'),note:'采用《古今图书集成·神异典》甲子神将图；图题为王文卿'},
  {name:'展子江',file:'Imperial Encyclopaedia - Spirits and the Supernatural - pic70 - 甲戌神將名展子江.svg',label:'《古今图书集成·神异典》甲戌神将图 · 公有领域标记',url:'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent('Imperial Encyclopaedia - Spirits and the Supernatural - pic70 - 甲戌神將名展子江.svg'),note:'采用《古今图书集成·神异典》甲戌神将图；图题为展子江'},
  {name:'扈文长',file:'Imperial Encyclopaedia - Spirits and the Supernatural - pic71 - 甲申神將名扈文長.svg',label:'《古今图书集成·神异典》甲申神将图 · 公有领域标记',url:'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent('Imperial Encyclopaedia - Spirits and the Supernatural - pic71 - 甲申神將名扈文長.svg'),note:'采用《古今图书集成·神异典》甲申神将图；图题为扈文长'},
  {name:'卫上卿',file:'Imperial Encyclopaedia - Spirits and the Supernatural - pic72 - 甲午神將名衛玉卿.svg',label:'《古今图书集成·神异典》甲午神将图 · 公有领域标记',url:'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent('Imperial Encyclopaedia - Spirits and the Supernatural - pic72 - 甲午神將名衛玉卿.svg'),note:'采用《古今图书集成·神异典》甲午神将图；原图题作“卫玉卿”，本名录采用“卫上卿”版本'},
  {name:'孟非卿',file:'Imperial Encyclopaedia - Spirits and the Supernatural - pic73 - 甲辰神將名孟非卿.svg',label:'《古今图书集成·神异典》甲辰神将图 · 公有领域标记',url:'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent('Imperial Encyclopaedia - Spirits and the Supernatural - pic73 - 甲辰神將名孟非卿.svg'),note:'采用《古今图书集成·神异典》甲辰神将图；图题为孟非卿'},
  {name:'明文章',file:'Imperial Encyclopaedia - Spirits and the Supernatural - pic74 - 甲寅神將名明文章.svg',label:'《古今图书集成·神异典》甲寅神将图 · 公有领域标记',url:'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent('Imperial Encyclopaedia - Spirits and the Supernatural - pic74 - 甲寅神將名明文章.svg'),note:'采用《古今图书集成·神异典》甲寅神将图；图题为明文章'},
  {name:'厕神',file:'厠神（新刻出像增補搜神記）.jpg',label:'《新刻出像增補搜神記》厕神木刻图 · 公有领域标记',url:'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent('厠神（新刻出像增補搜神記）.jpg'),note:'采用《新刻出像增補搜神記》厕神木刻图；作为厕神类图例，不将各地厕神信仰合并为同一神格'},
  {name:'盘王',file:'槃瓠（新刻出像增補搜神記）.jpg',label:'《新刻出像增補搜神記》槃瓠图 · 公有领域标记',url:'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent('槃瓠（新刻出像增補搜神記）.jpg'),note:'采用《新刻出像增補搜神記》槃瓠图作瑶族盘王祖源神话图例；不作为各地盘王祭祀造像'},
  {name:'境主/社神',file:'Shrine of the Earth God - panoramio.jpg',label:'土地公社神神坛照片 · bjornman · CC BY-SA 3.0',url:'https://commons.wikimedia.org/wiki/File:Shrine_of_the_Earth_God_-_panoramio.jpg',note:'采用土地公社神神坛照片作社神图例；境主称谓与祭祀对象因地而异'},
  {name:'伽蓝护法',file:'义勇武安王像 hermitage museum.jpg',label:'西夏义勇武安王木刻（关羽像）· 冬宫博物馆藏 · 公有领域标记',url:'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent('义勇武安王像 hermitage museum.jpg'),note:'采用关羽像作部分汉地寺院奉关帝为伽蓝护法的图例；伽蓝护法是职能类别，不等同于关羽'}
  ,{name:'胡公大帝',file:'Hu Ze Statue.jpg',label:'方岩山胡则巨型雕像 · Tyj1982338 · CC BY 2.0',url:'https://commons.wikimedia.org/wiki/File:Hu_Ze_Statue.jpg',note:'采用浙江方岩山胡则雕像；胡公大帝对应胡则的民间尊称，不作为历史人物胡则的肖像复原'}
  ,{name:'药王菩萨',file:'病即消滅の図 薬王菩薩本事品.jpg',label:'柴又帝释天《药王菩萨本事品》浮雕 · Souka Kinmei · CC0 1.0',url:'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent('病即消滅の図 薬王菩薩本事品.jpg'),note:'采用柴又帝释天浮雕作《法华经》药王菩萨本事品图例；图像表现本事品情节，不作为固定造像样式'}
  ,{name:'常不轻菩萨',file:'Sculpture 常不軽菩薩受難.jpg',label:'柴又帝释天常不轻菩萨受难浮雕 · Souka Kinmei · CC BY 4.0',url:'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent('Sculpture 常不軽菩薩受難.jpg'),note:'采用柴又帝释天常不轻菩萨受难浮雕；图像表现其受难故事，不作为固定造像样式'}
  ,{name:'本主神',file:'Dali 2007 178.jpg',label:'大理金梭岛三星太子本主庙 · G41rn8 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Dali_2007_178.jpg',note:'采用大理金梭岛本主庙照片作本主信仰图例；照片未显示可辨认的本主神像，不代表其他村寨本主'}
  ,{name:'水府扶桑大帝',file:'東華帝君（新刻出像增補搜神記）.jpg',label:'《新刻出像增補搜神記》东华帝君木刻 · 公有领域标记',url:'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent('東華帝君（新刻出像增補搜神記）.jpg'),note:'采用《新刻出像增補搜神記》东华帝君木刻；东华帝君与扶桑大帝为相关名号，本图依据名号关联作图，不代表水府仪式中的固定造像'}
  ,{name:'析木神君',file:'DP205784.jpg',label:'明传仇英《五星二十八宿神形图》卷 · 大都会艺术博物馆 · CC0 1.0',url:'https://commons.wikimedia.org/wiki/File:DP205784.jpg',note:'采用五星二十八宿神形长卷作星神类别图例；画中人物未能与《真武本传》析木神君逐一对应'}
  ,{name:'寿星神君',file:'DP205784.jpg',label:'明传仇英《五星二十八宿神形图》卷 · 大都会艺术博物馆 · CC0 1.0',url:'https://commons.wikimedia.org/wiki/File:DP205784.jpg',note:'采用五星二十八宿神形长卷作星神类别图例；画中人物未能与《真武本传》寿星神君逐一对应'}
  ,{name:'鹑尾神君',file:'DP205784.jpg',label:'明传仇英《五星二十八宿神形图》卷 · 大都会艺术博物馆 · CC0 1.0',url:'https://commons.wikimedia.org/wiki/File:DP205784.jpg',note:'采用五星二十八宿神形长卷作星神类别图例；画中人物未能与《真武本传》鹑尾神君逐一对应'}
  ,{name:'鹑火神君',file:'DP205784.jpg',label:'明传仇英《五星二十八宿神形图》卷 · 大都会艺术博物馆 · CC0 1.0',url:'https://commons.wikimedia.org/wiki/File:DP205784.jpg',note:'采用五星二十八宿神形长卷作星神类别图例；画中人物未能与《真武本传》鹑火神君逐一对应'}
  ,{name:'实沈神君',file:'DP205784.jpg',label:'明传仇英《五星二十八宿神形图》卷 · 大都会艺术博物馆 · CC0 1.0',url:'https://commons.wikimedia.org/wiki/File:DP205784.jpg',note:'采用五星二十八宿神形长卷作星神类别图例；画中人物未能与《真武本传》实沈神君逐一对应'}
  ,{name:'降娄神君',file:'DP205784.jpg',label:'明传仇英《五星二十八宿神形图》卷 · 大都会艺术博物馆 · CC0 1.0',url:'https://commons.wikimedia.org/wiki/File:DP205784.jpg',note:'采用五星二十八宿神形长卷作星神类别图例；画中人物未能与《真武本传》降娄神君逐一对应'}
  ,{name:'娵訾神君',file:'DP205784.jpg',label:'明传仇英《五星二十八宿神形图》卷 · 大都会艺术博物馆 · CC0 1.0',url:'https://commons.wikimedia.org/wiki/File:DP205784.jpg',note:'采用五星二十八宿神形长卷作星神类别图例；画中人物未能与《真武本传》娵訾神君逐一对应'}
  ,{name:'紫微垣帝座星君',file:'DP205784.jpg',label:'明传仇英《五星二十八宿神形图》卷 · 大都会艺术博物馆 · CC0 1.0',url:'https://commons.wikimedia.org/wiki/File:DP205784.jpg',note:'采用五星二十八宿神形长卷作星神类别图例；画中人物未能与《灵宝领教济度金书》紫微垣帝座星君逐一对应'}
  ,{name:'太微垣帝座星君',file:'DP205784.jpg',label:'明传仇英《五星二十八宿神形图》卷 · 大都会艺术博物馆 · CC0 1.0',url:'https://commons.wikimedia.org/wiki/File:DP205784.jpg',note:'采用五星二十八宿神形长卷作星神类别图例；画中人物未能与《灵宝领教济度金书》太微垣帝座星君逐一对应'}
  ,{name:'天市垣帝座星君',file:'DP205784.jpg',label:'明传仇英《五星二十八宿神形图》卷 · 大都会艺术博物馆 · CC0 1.0',url:'https://commons.wikimedia.org/wiki/File:DP205784.jpg',note:'采用五星二十八宿神形长卷作星神类别图例；画中人物未能与《灵宝领教济度金书》天市垣帝座星君逐一对应'}
  ,{name:'床神',file:'云南甲马-床公床母.jpg',label:'云南甲马《床公床母》· Pygathrix · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent('云南甲马-床公床母.jpg'),note:'采用云南甲马《床公床母》作床神图例；地方称谓与形象可能不同'}
  ,{name:'井神',file:'家宅六神',image:'https://collections.culture.tw/ntm_collectionsweb/Image?FileName=MU5AK2MH0V06M6520NKWMQ0IM6M10SMWMJ0GM60VKP5JK50N5Y5F53M75IK75C&Size=640',label:'国立台湾博物馆《家宅六神》版画局部（井泉童子）· CC BY-NC',url:'https://collections.culture.tw/ntm_collectionsweb/Collection?GID=M6MF0AMG',note:'采用馆藏《家宅六神》版画局部，馆方辨认为井泉童子（井神）；图档授权为 CC BY-NC，非商业使用'}
  ,{name:'平水大王',file:'北竿白沙境平水尊王廟',image:'https://dcm.s3.hicloud.net.tw/new/collection/2020-06-15/12a59e88-3915-45df-a4f9-f75506643bfb/97df369f-0ec6-4756-9b8c-6caf649aaed0.jpg',label:'北竿白沙境平水尊王庙照片 · 连江县政府文化处 · OGDL 1.0',url:'https://tcmb.culture.tw/zh-tw/detail?id=155995&indexCode=Culture_Place',note:'采用主祀平水尊王的庙宇照片作信仰地点图例；不是平水大王神像'}
  ,{name:'药上菩萨',file:'Wat Tham Khao Rup Chang - 090 66 sa po mo he a si tuo ye (14642869976).jpg',label:'Wat Khao Rup Chang药上菩萨造像 · Photo Dharma/Anandajoti · CC BY 2.0',url:'https://commons.wikimedia.org/wiki/File:Wat_Tham_Khao_Rup_Chang_-_090_66_sa_po_mo_he_a_si_tuo_ye_(14642869976).jpg',note:'Commons将该造像归入药上菩萨（Bhaiṣajyasamudgata）类别；作为一处造像参考，不代表固定造像规范'}
  ,{name:'妙音菩萨',file:'妙音菩萨（《增补诸宗佛像图汇》）',image:'https://shimma.info/figure/ndl3442141/v02p013_07.jpg',label:'《增补诸宗佛像图汇》妙音菩萨图 · 国立国会图书馆藏本数字图 · 公有领域',url:'https://shimma.info/image/image_ndl3442141.html',note:'图版题名为妙音菩萨，出自日本佛像图谱；作为该图谱的造像参考，不代表各地统一形象'}
 ];
 pendingCommons.forEach(item=>{
  const g=GODS.find(x=>x.name===item.name&&x.portraitPending);
  if(!g)return;
  const encoded=encodeURIComponent(item.file);
  const sourceKey=`commonsPending_${g.id}`;
  SOURCE[sourceKey]={title:item.label,url:item.url};
  openLicensePortraits[g.id]={portraitImage:item.image||`https://commons.wikimedia.org/wiki/Special:FilePath/${encoded}?width=1000`,portraitFit:'contain',portraitPending:false,portraitCredit:{label:item.label,url:item.url},sources:[sourceKey],editorialStatus:item.note};
 });
 const ghostDirectionImages=[
  {name:'东方鬼帝',image:'assets/ghost-east.webp'},
  {name:'南方鬼帝',image:'assets/ghost-south.webp'},
  {name:'西方鬼帝',image:'assets/ghost-west.webp'},
  {name:'北方鬼帝',image:'assets/ghost-north.webp'},
  {name:'中央鬼帝',image:'assets/ghost-center.webp'}
 ];
 ghostDirectionImages.forEach(item=>{
  const g=GODS.find(x=>x.name===item.name&&x.portraitPending);
  if(!g)return;
  openLicensePortraits[g.id]={portraitImage:item.image,portraitFit:'cover',portraitPending:false,portraitCredit:null,sources:[],editorialStatus:'AI生成的方向示意图；按五方色彩和方位意象绘制，不是古籍、庙宇造像或历史肖像，不作为固定造像依据'};
 });
 const pendingReuse=[
  {name:'山神',file:'東嶽（三教源流搜神大全）.jpg',label:'《三教源流搜神大全》东岳大帝图 · 公有领域',url:'https://commons.wikimedia.org/wiki/File:%E6%9D%B1%E5%B6%BD%EF%BC%88%E4%B8%89%E6%95%99%E6%BA%90%E6%B5%81%E6%90%9C%E7%A5%9E%E5%A4%A7%E5%85%A8%EF%BC%89.jpg',note:'采用东岳大帝图作山神类图例；东岳大帝是泰山神格，不代表各地山神同一神格'},
  {name:'水神',file:'Hebo, god of the yellow river - xiao yuncong - lisaotu - 1645.jpeg',label:'萧云从《离骚图》河伯图（1645）· 台北故宫博物院藏 · 公有领域标记',url:'https://commons.wikimedia.org/wiki/File:Hebo,_god_of_the_yellow_river_-_xiao_yuncong_-_lisaotu_-_1645.jpeg',note:'采用萧云从《离骚图》河伯图作水神类图例；河伯是黄河神格，不代表各地水神同一神格'}
 ];
 pendingReuse.forEach(item=>{
  const g=GODS.find(x=>x.name===item.name&&x.portraitPending);
  if(!g)return;
  const encoded=encodeURIComponent(item.file);
  const sourceKey=`commonsPending_${g.id}`;
  SOURCE[sourceKey]={title:item.label,url:item.url};
  openLicensePortraits[g.id]={portraitImage:`https://commons.wikimedia.org/wiki/Special:FilePath/${encoded}?width=1000`,portraitFit:'contain',portraitPending:false,portraitCredit:{label:item.label,url:item.url},sources:[sourceKey],editorialStatus:item.note};
 });
 Object.entries(openLicensePortraits).forEach(([id,patch])=>{const g=GODS.find(item=>item.id===id);if(g){const sources=[...new Set([...(g.sources||[]),...(patch.sources||[])])];Object.assign(g,patch,{sources});}});
// Every catalog card exposes a history and role field. For records without a sourced
// account, surface the research gap explicitly instead of leaving a blank field or
// fabricating a biography/office. Editorial status keeps these cards visibly provisional.
GODS.forEach(g=>{
 if(!g.history)g.history=`现有图鉴条目尚未提供可核对的独立传记或神格形成史。当前可确认范围：${g.origin||'来源材料仍待补录'}；具体年代与演变待按文献、碑刻或地方志继续核实。`;
 if(!g.duty)g.duty=`现有条目未提供可由来源确认的专属职掌。当前仅能按已记录说明理解：${g.role||'职掌资料待补录'}；不据此推定其在其他教派或地方神谱中的等级。`;
 if(!g.editorialStatus)g.editorialStatus='资料卡已建档；具体来源与画像仍需逐项核验';
});
// Core Taoist profiles: replace catalog placeholders with deity-specific formation,
// transmission, office, and narrative content. Lists remain lists where sources give no biography.
const DAOIST_CORE_PROFILES={
ziwei:{origin:'紫微大帝的神格以北极星与紫微垣为天文基础。道教把北极中枢转化为统御星辰、协理天界的帝君；“中天紫微北极大帝”是神谱中的尊号。',history:'古代天文把北极附近星区视作天帝居所，紫微垣由此带有天廷象征。中古以后的道教神谱将紫微大帝编入四御，北斗、星官信仰又使其与星辰秩序相连。不同经本对四御组合和职司表述并不完全一致。',duty:'统御紫微垣及相关星辰神将，象征北极中枢和天界秩序。四御身份是神谱体系中的尊位，不是历代道教共有的单一官制。',story:['北极星与天廷','古人观星时以北极附近为天体运行的中心。神话把这个天文中枢想象成天帝居所，紫微大帝因此成为北极星区的人格化尊神。']},
gouchen:{origin:'勾陈大帝的尊号为“勾陈上宫天皇大帝”。勾陈本是北天星区名称，道教神谱据天文星官构建其神位，并将其列入四御之一。',history:'勾陈星区在古代星官体系中靠近北极。道教神谱把星区、天廷与天界统御观念结合，形成勾陈上宫天皇大帝。其与紫微大帝并列时各有名位，不能只按星象名称推定具体行政分工。',duty:'四御之一，神谱中与天界统御及星辰秩序相连。具体统辖范围须看相应经本，不以小说中的天庭职位代替道教仪式文本。',story:['星官成为帝君','勾陈原是星官名，后来进入道教帝君神谱。这个变化体现星辰崇拜由观测对象转为有尊号、宫府和仪式的神格过程。']},
houtu:{origin:'后土信仰从古代土地祭祀与“后土”神名发展而来。国家祀典中的后土与大地祭祀相关；道教尊号“承天效法后土皇地祇”把大地神格纳入帝君体系。',history:'先秦礼制已有祭后土的记载。汉代以来，后土祭祀与地祇观念持续发展，宋以后道教神谱常把后土列入四御。地方庙祀中的后土娘娘、土地神与此尊格有关联，但地域神格并不都等同四御后土。',duty:'象征大地承载、生养与地祇秩序；道教科仪中作为尊神奉请。地方祈土、农耕和生育信俗须按当地碑志和仪式另行辨认。',story:['祭地与地祇','古代祭天之外也有祭地礼仪。后土从大地祭祀对象发展为人格化尊神，后世庙宇、祭典和道教神谱共同保存了这条演变线索。']},
qinghua:{origin:'东极青华大帝常以“太乙救苦天尊”之名奉祀，核心信仰是救度亡魂、拔济苦难。道教救苦经典将其置于东方青华世界与救度仪式中。',history:'中古道教灵宝斋仪发展出系统的度亡科仪，青华救苦尊神在相关经教中承担济度亡者的核心角色。后世宫观常称太乙救苦天尊；与其他神谱中的青华大帝关系按具体文本理解。',duty:'在灵宝度亡传统中接引、救拔幽魂，使亡者离苦并趋向解脱。此职能来自道教救度仪式，不等同佛教地藏或冥府审判官。',story:['青华救苦','度亡科仪中，道士诵经、设醮、上章，请救苦尊神接引亡魂。青华大帝的形象由此与东方净土、救苦拔罪和普度亡灵相连。']},
changsheng:{origin:'南极长生大帝以南极星辰和长生信仰为基础，亦称南极仙翁、长生大帝。道教将南极老人星的人格化星神发展为掌寿命、延生的尊神。',history:'古代天文以南极老人星出现与否占候年岁安宁。星辰崇拜进入道教后，南极星神与延寿、注生仪式相联；后世又形成南极仙翁持杖、捧桃的图像。',duty:'关联寿命、延生与生命护佑；具体禳解仪式按延生斋醮文本执行。寿星图像和民间祝寿习俗是星神信仰的后续传播形态。',story:['老人星与祝寿','南方天空的老人星被视作长寿征兆，后转化为南极长生大帝。祝寿图中的白发老人、仙杖和寿桃，是这一星神传统进入民间生活后的图像表达。']},
dongwanggong:{origin:'东王公又称木公、东华帝君，早期传说把他安置在东海方丈仙山，统领男仙。后世道教仙传将其与东华帝君、全真祖师传承联系起来。',history:'汉魏以来的神仙传说中已有东王公与西王母相对的仙界主宰形象。中古道教吸收男仙统领观念，后来全真道以东华帝君为祖师传承之一；各文本的称谓和身份并非完全同一。',duty:'在部分仙传中统领男仙、考校仙籍；全真传承中作为东华帝君祖师尊奉。两种职能分属神谱和法脉语境。',story:['东华与西王母','神仙传说把东王公置于东海方丈、把西王母置于西方昆仑，以东西相对组织仙界。后世又将东王公称东华帝君，作为全真道祖师谱系中的传承尊神。']},
tianguan:{origin:'天官大帝是三官信仰中的上元一品，尊号常作上元一品赐福天官紫微大帝。三官信仰将天、地、水分别神格化，并纳入道教斋醮。',history:'天官、地官、水官与古代天地水祭祀及道教三元日信仰相关。中古道经已见三官考校罪福的说法；正月十五上元节逐渐与天官赐福联系，形成上元祈福仪式。',duty:'主上元赐福，并按三官传统考校善恶、记录功过。民间“天官赐福”图像来自这一信仰；各经本对品秩和具体仪式说法有异。',story:['上元赐福','正月十五上元节，人们以灯会、祈愿和斋醮迎接天官。天官赐福图常配蝙蝠等吉祥物，表达纳福愿望；图像是民俗表达，不是经文中的人物传记。']},
diguan:{origin:'地官大帝为三官之一，尊号常作中元二品赦罪地官清虚大帝。道教中元斋仪以七月十五为地官校籍赦罪的重要日期。',history:'三官经教把地官与地祇、罪籍和赦罪仪式联系起来。中元日后来与佛教盂兰盆、民间祭祖及道教中元斋交叠，节俗来源应分开辨认。',duty:'主中元赦罪、校籍与地府考察，是道教中元斋仪中的奉请尊神。超度、祭祖等实践各有仪式传统，不能全部归为地官单一职掌。',story:['中元校籍','中元斋醮中，道士为亡者设位、诵经、上章，请地官赦罪拔度。民间中元节祭祖与施食习俗也在同一时节发展，但各自有不同经典和仪式来源。']},
shuiguan:{origin:'水官大帝是三官之一，尊号常作下元三品解厄水官洞阴大帝。其信仰与水域祭祀、三元日期和道教禳灾仪式相连。',history:'道教三官经教把水官列为考校水府、解除灾厄的尊神。农历十月十五下元日奉祀水官，祈求消灾解厄；水神、河伯和龙王则是各自不同的神格类别。',duty:'主下元解厄，并在三官科仪中考校水域相关罪福。具体斋醮功能依经本，不把所有水神信仰都并入水官名下。',story:['下元解厄','十月十五下元日，道教设斋奉请水官解厄。三官按上元、中元、下元形成岁时仪式周期，使祈福、赦罪、解厄分别对应一年中的三个节点。']},
wanglingguan:{origin:'王灵官是道教护法神将，常称先天首将、豁落灵官。其形象与宋元以来萨守坚传说中的王善有关，明代道教宫观普遍塑其像于山门或殿前。',history:'传说王善原为地方雷神，经萨守坚收伏后改过护道，后受封为灵官。这个故事见于后世道教传说与劝善叙事；明代以后王灵官成为宫观重要护法，画像常见红脸、三目、金鞭。',duty:'守卫宫观、护持道场、纠察邪祟；仪式中常在启坛时奉请。护法职司来自道教宫观与科仪传统，不宜当作天庭通用武将官衔。',story:['改过护道','王灵官传说讲他起初性情暴烈，受萨守坚制伏后立誓护持道法。故事把灵官从雷神转为护法的神格变化，解释了他为何常守在宫观入口。']},
leizun:{origin:'九天应元雷声普化天尊是雷部主尊，尊号和神格在宋元雷法经典中定型。雷法经书将其写作统御雷霆、奉天行令的天尊。',history:'宋代以后雷法文献大量发展，普化天尊逐渐成为雷部的最高统摄者。《九天应元雷声普化天尊玉枢宝经》借雷师皓翁问答说明雷府机构、天尊誓愿与雷霆运行。民间雷公形象与这位雷部主尊不是同一神格。',duty:'统摄雷部诸司，以雷霆行令、赏善罚恶、驱邪禳灾并调节风雨。具体雷将名目和行法次序随道派法本而异。',story:['雷师问法','《玉枢宝经》写雷师皓翁向天尊询问雷府诸司，天尊说明雷部奉行天令、应物布化。经中以雷霆既能惩恶又能生养万物，解释雷法的宗教意义。']},
beidou:{origin:'北斗星君是北斗七星在道教中的人格化神群，常以北斗七元君、七星君名义出现。经文为各星配置星君尊号，并发展出本命、延生和消灾信仰。',history:'北斗七星自古用于辨方授时和占候。汉魏以来，北斗逐步被视为主生死、定禄命的星辰神；道教北斗经法把七星与人的本命、寿算联系，形成拜斗、延生科仪。',duty:'七元星君依星位统摄北斗星官，信仰中关联本命、禄命、延生和消灾。七星各自的具体尊号、次序按所据经本列示。',story:['北斗本命','北斗信仰把出生年与星辰守护联系起来。拜斗仪式中设七星灯位、诵北斗经，祈求延寿消灾；这是仪式传统，不是七位星君各有独立人生故事。']},
nandou:{origin:'南斗星君是南斗六星的道教神格化总称。道教经文为六星各配司命、司禄、延寿、益算、度厄、上生等职司，形成与北斗相对的斗府信仰。',history:'南斗本为二十八宿中的斗宿及其附近星区。道教将六星发展为六司星君，突出注生、延寿和禄籍功能；“南斗注生、北斗注死”是后世概括，须按具体经典理解。',duty:'六司分别关联命籍、禄籍、寿算、福算、厄难和生籍。科仪中奉请南斗以祈延生消灾，六星内部职司依所采版本记录。',story:['南斗注生','民间以“南斗注生、北斗注死”概括两组星神的职司。南斗六司经文实际各有分工，延寿仪式常同时礼斗，表达对寿命和命运的祈愿。']},
sun_god:{origin:'日宫帝君是太阳的道教星神尊号，亦称太阳帝君或日宫太阳星君。其信仰来自古代祭日传统，经道教吸收后进入日月星辰科仪。',history:'先秦国家礼制已有祭日，后世道教为太阳配尊号、宫府和诞辰，形成日宫帝君信仰。太阳同时是历法、节气和光明秩序的来源，民间祈日仪式随地区而异。',duty:'象征太阳运行、光明、生发与阳气；道教日月科仪中作为日曜尊神奉请。职掌是星辰神格表达，不是可与历代天官职位对照的行政条目。',story:['日曜入神谱','日出、日落和四时变化使太阳成为早期祭祀对象。道教星神体系为太阳安置帝君尊号，日神由自然崇拜对象转为宫观科仪中的星曜神。']},
moon_god:{origin:'月宫皇君是月亮的道教星神尊号，常称太阴星君、月府太阴皇君。其信仰由古代祭月与道教日月星辰科仪共同发展。',history:'古代秋夕祭月、月相历法和阴阳观念为月神信仰提供基础。道教将月曜人格化为太阴皇君，后世中秋祭月、月宫传说及嫦娥故事又与月神形象交织，但并非同一人物。',duty:'象征月相运行、阴性秩序与夜间照临；在日月科仪中作为太阴星神奉请。月宫皇君、嫦娥和月兔应按各自故事和仪式身份区分。',story:['月相与太阴','月亮盈亏用于纪月，也进入阴阳、节令和祭祀体系。道教把月曜尊为太阴皇君；民间则以嫦娥、月宫和玉兔讲述月亮故事，两类传统相互影响但不完全重合。']},
wenchang:{origin:'文昌帝君由梓潼地方神张亚子与天上文昌星神信仰合流而成。元代加封“文昌帝君”后，掌文运、科名和禄籍的信仰广泛传播。',history:'梓潼神张亚子的地方庙祀逐渐与文昌六星相结合。宋元以来道教传说发展出帝君化身和劝善经书；元代封号、明清学校祀典及科举社会共同推动文昌崇奉。',duty:'关联文章、功名、禄籍和士人教化。文昌帝君不等同文曲星，也不等同北斗魁星；在五文昌组合中各自名目依地区与文本而异。',story:['梓潼神与文昌星','张亚子原是蜀地梓潼神，后与天上文昌星官合流。读书人祭文昌既求科名，也诵《阴骘文》等劝善文本，信仰因此兼有功名祈愿和伦理教化。']},
kuixing:{origin:'魁星信仰把北斗魁部星官与科举文运联系起来，后形成魁星点斗、独占鳌头的图像。魁星与文昌帝君是相关但不同的星神。',history:'古代天文学中的“魁”指北斗前四星。宋元以来科举社会兴盛，读书人把魁星解释为掌考试与文运的神，明清魁星阁、魁星楼及庙会推动其传播。麻脸跛足、脚踏鳌头等形象属于后起传说。',duty:'护佑应试、文章和功名，是士人社会形成的星神职能。传说魁星踢斗、独占鳌头是图像和科举吉语的解释，不是早期星官史实。',story:['魁星点斗','魁星像常作一足后翘、手执朱笔，脚踏鳌鱼。民间借“魁星点斗”表达文章高中、独占鳌头；这套人物故事是科举时代的民间演绎。']},
fuxing:{origin:'福星原是岁星木星吉祥占候的星神化称谓，后来与禄星、寿星合为福禄寿三星。福星的具体姓名和传记随地方版本变化。',history:'古人以岁星运行占年景，后世逐渐人格化为福星。明清民间年画和祝寿图把三星并列，福星多抱婴或持如意，表示家门平安、子嗣和福分。',duty:'象征福气、家庭安泰与人生顺遂。福星是祝愿性星神，具体掌福事项依民间图像和地方奉祀理解，没有统一教典传记。',story:['三星报喜','福禄寿三星常在节庆年画中并列。福星所抱孩童、禄星所执如意、寿星的仙桃构成一组祝愿图像，传递家族延续、富足和长寿的祈愿。']},
luxing:{origin:'禄星源于古代禄籍、官禄与星官信仰，后成为福禄寿三星之一。张仙、文昌司禄等不同传统有时与禄星相连，但不可全部视为同一人物。',history:'“禄”本指官俸和爵禄，星占传统逐渐把禄籍交由星神掌管。明清三星图像中，禄星常着官服、抱婴或持如意，反映仕途、俸禄和家族延续等愿望。',duty:'象征官禄、功名、俸给和家业兴旺。特定道经中的司禄星官另有职司，民间三星禄星不应直接等同某一经本的单个星官。',story:['禄星抱子','禄星图像常见官帽、朝服，有时抱着孩子。官服表达功名和俸禄，抱子表达家族延续，二者把仕途愿望和家庭愿望合在同一尊祝福神像上。']},
shouxing:{origin:'寿星原指天文中的南极老人星，后与南极仙翁、南极长生大帝及民间寿星形象交织。不同语境中的星官、道教帝君和祝寿老人有关联而不宜一概等同。',history:'《史记·天官书》记老人星占候天下安宁，历代有祭老人星礼。道教将南极星神尊为长生大帝，民间寿星图则发展为额长、持杖、捧桃的老人形象，成为祝寿符号。',duty:'象征长寿和延年，传统祭祀中对应老人星。寿星像用于寿宴和祝寿，不代表所有相关文献都把他写成一位固定传记人物。',story:['老人星受祭','老人星在南方地平附近出现，被视作天下安宁的征兆，曾进入国家祀典。后来这一星象神转为寿星老人形象，寿杖、仙桃和白鹤成为祝寿图像。']},
taisui:{origin:'太岁信仰把岁星纪年、干支值年和岁神祭祀结合起来。六十甲子太岁名录为每个干支配置一位值年神，姓名来自后世宫观流传版本，并无统一古代人物传记。',history:'岁星纪年和太岁方位禁忌在古代历法、择日传统中逐步发展；道教将其纳入值年神将系统。六十位太岁按甲子轮值，具体姓名、画像和封号在宫观版本之间存在差异。',duty:'按干支年份轮值，信仰中负责岁运值守、禳灾和护佑。犯太岁是民俗概括；不能据名录姓名编造每位太岁的历史人生。',story:['六十甲子轮值','以甲子为首、癸亥为末，干支六十组合循环纪年。太岁名录为各组合安排值年尊神，信众按出生年与当年干支礼斗祈安；姓名是神谱配置，不等于六十位史实人物。']},
twenty_eight:{origin:'二十八宿是古代天文学划分月亮运行路径的星区系统，分属东方苍龙、北方玄武、西方白虎、南方朱雀四象。道教后来将宿区人格化为二十八位星君。',history:'二十八宿在战国秦汉天文历法中已形成，用于观象、授时和占候。道教经书为各宿配置神名、字和职司，宫观壁画及醮仪进一步发展星君人格形象。',duty:'各星君对应一宿及其星区，合组构成周天星宿系统，参与星辰科仪与禳星仪式。具体尊号以经本所载为准，不能仅凭星名推定个人故事。',story:['四象与二十八宿','每方七宿依次组成苍龙、玄武、白虎、朱雀四象。这个分区先是观测星空的天文框架，后经道教神格化成为星君名录；宿名、星官和神像是三个不同层次。']},
lixian:{origin:'铁拐李是八仙之一，常以跛足、铁拐和葫芦为标识。其名号和故事见于宋元以来神仙传记、戏曲，明代八仙组合定型后广泛流传。',history:'铁拐李传说版本众多，常讲其魂离形体后借用跛者身体复生，也有老君授道、行医济世等叙事。故事在元明杂剧和明代八仙文学中逐步汇合；不能据传说构造确切生年。',duty:'在民间传说中以仙药济人、治病救困著称，八仙中代表贫病者得道。铁拐、葫芦是主要识别物，葫芦常被解释为收纳仙药。',story:['魂归跛者身','常见故事说李玄离身访道，归来时原身已毁，只得借一名跛者躯体复生，于是拄铁拐行走。该故事解释其外形，也表达不以肉身残缺否定修道成仙。']},
zhongli:{origin:'钟离权又称汉钟离、正阳祖师，是八仙之一及全真道北五祖之一。其仙传以唐末五代道士形象发展，宋代以后与吕洞宾师徒传说相连。',history:'宋代传记和道书逐渐把钟离权塑造成遇仙得道、传授内丹的祖师。全真道奉其为北五祖之一；明代八仙文学固定其大腹、羽扇、袒胸的视觉形象。汉代出生、汉将军等身世说法属于仙传，不可当作同时代史料。',duty:'作为全真道祖师和内丹传授者受尊奉；八仙故事中常担任度化者，以点化吕洞宾为代表。',story:['黄粱点化','钟离权传说以黄粱梦试炼吕洞宾：一梦经历荣辱与生死后，吕洞宾看破功名，拜师修道。它说明祖师传承故事如何把人生无常转为修炼主题。']},
zhangguo:{origin:'张果老是八仙之一，传说人物与唐代方士张果相关。旧唐书、新唐书记载唐玄宗曾征召自称长生术士的张果，后世仙传把他尊为张果老。',history:'唐代史书记录张果以方术闻名，曾受玄宗征召并自称年寿极高；这些记载反映当时社会对方士的认识，不能证实其长生神迹。元明以来他进入八仙组合，倒骑白驴、鼓和鱼鼓成为稳定图像。',duty:'民间多视为长寿、避世和仙术的代表，八仙传说中常以倒骑驴、预知行旅表现其异能。其道教神职不如具体星官有统一科仪职掌。',story:['倒骑白驴','张果老传说骑一匹可折叠、行千里的白驴，平时倒骑以示不循常理。唐玄宗召见、张果显术等故事在史书和仙传中层次不同，须把方士记载与神异传说分开。']},
hexiang:{origin:'何仙姑是八仙中唯一女性成员之一，传说多将她联系到唐宋时期岭南或湖南地方女子。其籍贯、得道经过和姓名各本不同，明代八仙组合定型后形象固定。',history:'何仙姑的故事在宋代地方传说和后世仙传中逐渐扩展，有食云母、服仙果、受吕洞宾点化等不同版本。地方祠庙、宝卷和戏曲保存了不同身世，现有材料不能确认单一历史原型。',duty:'八仙故事中代表女仙和修行者；荷花、莲蓬或笊篱等持物随版本变化。没有跨文本固定的专属行政职掌。',story:['地方女子成仙','传说中的何仙姑从地方女子成为女仙，成仙方式随故事版本而异。她后来与其他七仙共同过海，八仙组合以男女老少、贫富贵贱并列，呈现不同身份皆可修行的民间想象。']},
lancaihe:{origin:'蓝采和是八仙之一，早期形象常被写成身着破衣、手持花篮或拍板的游方歌者。宋元仙传与戏曲累积其故事，性别和身世在不同文本中并不稳定。',history:'《续仙传》系统保存蓝采和故事：其常醉酒、唱踏歌、以所得钱财周济贫者，后在酒楼乘云而去。宋元以来八仙名录逐渐将其固定为成员，明代以后蓝采和常作少年或中性形象。',duty:'在传说中以歌唱、布施和不恋财物表现逍遥济世；花篮或拍板是图像标志。其身份首先是八仙成员，不是固定官职神。',story:['踏歌度世','蓝采和传说在街市唱踏歌，衣着随季节不变，把所得钱散给贫者；最后踏云升天。故事以游方歌者形象表现不拘礼法、布施度人的仙真观。']},
hanxiang:{origin:'韩湘子是八仙之一，后世常附会为唐代韩愈的侄孙韩湘。唐代史料可确认韩湘其人，但没有成仙记载；仙传把其与韩愈劝道故事结合。',history:'韩愈《左迁至蓝关示侄孙湘》使韩湘与蓝关故事发生联系。后世仙传、戏曲又加入盆中开花、预言风雪和劝叔修道情节，把历史上的韩湘改写为道教仙真。',duty:'作为八仙成员，故事职能是以异术劝化韩愈、展示道法。笛子成为其常见持物，象征吹奏仙曲；不应将劝道情节当作唐代史实。',story:['蓝关劝叔','韩愈贬潮州途中经过蓝关，韩湘子以雪封山、开花预言等异术相劝的故事，后来成为戏曲名段。历史诗作只证明韩湘是韩愈侄孙，不证明他有神通。']},
caoguo:{origin:'曹国舅是八仙中较晚定型的一位，传说把他设定为宋代皇亲曹彬之后。其悔弃富贵、修道成仙的故事主要见于宋元以后仙传和明代八仙文学。',history:'曹国舅的传说以官宦家庭背景为核心，常写其弟违法、本人羞愧弃官学道，钟离权和吕洞宾考验后引入仙班。曹氏身世与历史曹彬家族的关系没有足够史料证明。',duty:'八仙中代表贵族弃富修道者。玉板或阴阳板为常见持物，表达清静修身；故事重在劝诫，不是宫廷史实。',story:['弃贵求道','曹国舅传说写他见弟弟仗势害人，遂散财弃官入山。钟离权、吕洞宾以修行考验他，确认其不恋权势后引入仙班，故事借皇亲身份强调修道须先去私欲。']},
zhang_daoling:{origin:'张道陵是东汉道教传统中的重要祖师，天师道尊为张天师。早期正一道经籍称其在蜀地创立盟威道、授箓治病；“降服六天鬼王”等记载属于道教教内传承叙事。',history:'张道陵活动年代和生平主要见于后世道教史书、碑传与天师世系材料。东汉末年蜀地宗教运动的史实可与教内祖师传说区分；天师道以其为创教祖师，后世张氏世袭天师扩展其宗教影响。',duty:'正一道祖师和授箓传承源头，教内叙事中负责传道、治病、驱邪、立盟威。具体教团制度随时代发展，不将后世成熟制度全部投射到东汉。',story:['龙虎山与天师传承','传统称张道陵在蜀中修道传教，晚年与弟子升真；后世天师道以其为初代天师。龙虎山正一传统据此建立祖师谱系，历史活动与神异升仙故事分层记录。']},
ge_xuan:{origin:'葛玄是三国吴地道士，后世尊为葛仙公、葛仙翁。道教灵宝经传说其受经、传经于郑思远，形成灵宝派祖师谱系；须与东晋炼丹家葛洪区别。',history:'葛玄的史实资料有限，教内传承把他置于灵宝经法授受的重要位置。葛洪是其族侄辈的另一位历史人物，后世常因葛姓和仙道传统混淆。灵宝派祖师叙事主要用于说明经法来源和师承。',duty:'灵宝道派尊为祖师，承担经法传承的祖师身份；后世又发展出炼丹、祈禳等仙真传说。不得把葛洪《抱朴子》事迹并入葛玄个人生平。',story:['灵宝经法传承','道教传承称葛玄受灵宝经法并传授郑思远，构成灵宝经教祖师谱系。这个故事解释经书如何进入师徒传授系统，不等于有同时代文书证明每次授经细节。']},
xu_xun:{origin:'许逊是东晋人物，江西地方传统尊为许真君、旌阳祖师。传说他在豫章治水、斩蛟并举家拔宅升天；道教净明道尊其为祖师。',history:'许逊的地方信仰以南昌西山和赣江流域为中心，宋代封号、庙祀和净明道发展推动其影响扩张。斩蛟治水与举家飞升属于教内和地方传说，历史官职和年代需与神迹故事分开。',duty:'净明道祖师，信仰中兼具治水、斩蛟、护民和忠孝教化职能。净明传统特别强调忠孝与修身，后世宫观据此奉祀许真君。',story:['西山斩蛟','传说许逊任旌阳令时为民除害，斩杀水蛟、治理水患，后来在西山举家升天。故事把地方治水记忆、官员清廉形象和道教成仙叙事结合起来。']},
sa_shoujian:{origin:'萨守坚是宋元以来道教雷法传统的重要祖师，号汾阳萨真人。神霄派传承称其受王文卿、林灵素等法脉影响，后与王灵官故事相连。',history:'萨守坚生平主要由道教传记和雷法文献保存，具体年代、师承次第存在差异。元明以来萨祖信仰在正一、神霄传统中传播，王灵官被写作他所收伏、改过后护法的灵官。',duty:'雷法祖师，传说以符箓、雷法、济世治病和驱邪著称；宫观科仪奉其为萨祖。各派雷法传承并非完全相同。',story:['三试与王灵官','萨真人传说以施药治病、拒绝贿赂和行法救人塑造祖师形象。王灵官故事又写萨守坚以法制伏王善，使其改过护道，形成师徒与护法关系。']},
sanmao:{origin:'三茅真君是茅山宗教传统中的茅盈、茅固、茅衷三兄弟，尊号“三茅君”。茅山记载称其先后修道于句曲山，后世上清道派以此说明茅山圣迹。',history:'三茅君传说主要见于茅山道教史和仙传材料。茅盈故事通常被置于秦汉之际，茅固、茅衷随兄修道；年代与升仙情节属于道教祖师传说，不能当作同时代史书已证事实。',duty:'作为茅山祖师群体受奉祀，护持茅山洞天与上清道法。三人通常并列，不是三位在全国神谱中各有固定行政职掌的官员。',story:['句曲山修道','传说茅盈入句曲山修炼，二弟茅固、茅衷随后寻兄学道，三人同登仙籍。茅山宫观以三茅君解释山名、洞天和道派祖庭的来历。']},
zhang_sanfeng:{origin:'张三丰是元明之际道士，后世武当传统奉为祖师。史料所见生平、籍贯与活动年代互有出入；太极拳创始、飞升等说法主要属于后世传记和民间传说。',history:'元明文献、地方志和道教碑记保存了张三丰的不同记载。明廷曾遣使寻访，说明其声望已广；武当山奉祀与内丹传承继续塑造其祖师形象。不能把后世附会的武术发明直接当作可证生平。',duty:'武当道教尊奉的祖师与内丹仙真，传说中劝人修身养性、清静炼养。不同道派和地方对其师承、法脉定位有异。',story:['武当寻访','明代多次遣使寻访张三丰，未能确认其行踪。寻访记录、地方志中的人物记载与后世显圣故事共同形成张三丰形象，也显示祖师信仰如何扩展。']},
magu:{origin:'麻姑是早期神仙传说中的女仙，葛洪《神仙传》记其降临蔡经家，自称见过东海三次变为桑田。后世称麻姑长寿女仙，寿宴图中常见麻姑献寿。',history:'麻姑故事的早期文本保存于晋代葛洪《神仙传》系统，核心是她见证沧海桑田、为王方平献酒。明清民间把麻姑与祝寿、灵芝和仙桃结合，形成“麻姑献寿”图像。',duty:'民间奉为长寿女仙，主祝寿、延年意象；道教神谱中的具体职司不如传说中的长生属性明确。',story:['三见沧海桑田','麻姑向王方平说自己曾三次看见东海变成桑田，表达时间漫长、世事变化。后世寿宴以麻姑献寿图象征祝寿，这一功能来自传说传播后的民俗转化。']},
huangshigong:{origin:'黄石公是秦汉之际传说人物，因授《太公兵法》给张良而见于《史记·留侯世家》。后世道教和兵家传统将他尊为仙人、兵法祖师。',history:'《史记》记张良圯桥遇老人，老人以拾履、约期试其心志，后授兵书，自称谷城山下黄石；张良死后以黄石祭祀。仙人身份是后世解释，早期文本主要讲授书与识人。',duty:'道教仙传和兵家传统中象征授道、授兵法与隐逸高士；没有统一道教科仪职位。',story:['圯桥授书','张良在圯桥遇见黄石公，依约三次赴约并为老人拾履，最终得到《太公兵法》。故事用耐心和守信解释张良何以成为谋臣，黄石公由此成为授业仙师形象。']},
pengzu:{origin:'彭祖是先秦传说中的长寿人物，古书称其名铿，传为颛顼后裔、殷代大夫。后世道教养生文献把彭祖与导引、房中和服食术联系起来。',history:'《庄子》《楚辞》《列仙传》等文本各以不同方式提及彭祖，长寿年数有八百岁等说法。古代彭国、彭祖氏族与传说人物关系仍需区分；不能把养生术传说视为已证的个人寿命。',duty:'象征养生长寿和修身之术，后世被尊为寿仙或养生祖师。道教养生文本借其名表达延年传统，但不同术法文本不能都归为彭祖亲授。',story:['八百岁传说','古书用彭祖八百岁说明长寿，后世又把导引、调息等养生方法托名于他。故事中的年寿是传说数字，文化影响在于把长生愿望转成身体修养的讨论。']},
jiutianxuannv:{origin:'九天玄女是古代神话与兵法传说中的女神，早期文献有玄女授黄帝兵法、助其战胜蚩尤的叙述。道教后来将其纳入女仙、斗法与兵法神谱。',history:'先秦两汉材料中已有玄女、玄鸟和黄帝战争神话的不同线索，宋元以后九天玄女尊号及传说逐渐丰富。明代小说把她塑造成传授兵书、术数的神女，须与早期黄帝神话分开阅读。',duty:'在传说中授兵法、传术数并助正伐邪；后世也成为女性护法尊神。具体职掌按兵书传说、道教科仪和地方奉祀分别说明。',story:['黄帝受符','传说黄帝与蚩尤交战时，九天玄女授予兵符、阵法或兵书，助其获胜。不同文本所授内容不同，故事反映古人把战争知识归于神授的观念。']},
dongyue:{origin:'东岳大帝是泰山神格，根源在泰山祭祀与古代封禅、山川祀典。道教冥府信仰兴起后，东岳又被赋予统摄幽冥、考校生死的职能。',history:'泰山自先秦以来进入国家山川祭祀，汉代封禅强化其神圣地位。中古以后东岳信仰与冥府审判、寿夭簿籍结合，宋代封号和地方庙祀推动其成为东岳大帝。泰山神职变化并非一开始就包括完整冥府系统。',duty:'作为泰山主神，兼有山岳守护与部分道教、民间传统中的幽冥考校职能。冥府辖属随道经、庙志和地方图像而变化。',story:['泰山治鬼','古代泰山祭祀先强调山岳和国家礼制；后世信仰把亡魂归宿、寿夭簿籍与泰山相连，形成“东岳治鬼”叙事。庙中不同职司神像反映了这一层层扩展。']},
wuyue:{origin:'五岳是东岳泰山、南岳衡山、西岳华山、北岳恒山、中岳嵩山的合称，源于古代山川祭祀和国家祀典。后世各岳分别人格化为大帝或山神。',history:'周秦至汉代逐步确立五岳祭祀体系，历代因疆域变化调整北岳等祭祀地点。道教吸收五岳名山与洞天观念，各岳形成宫观、封号和地方仪式；五岳大帝是群体入口，不是一位统一神。',duty:'各自守护一岳及其山川区域，关联镇山、祈雨、安境等地方祭祀。五岳之间通常并列；某些礼制文本尊东岳为长，不代表所有神谱采用同一排序。',story:['五岳名山','五岳以方位组织国家山川祭祀，每一岳都有自己的地方神祠、封号和山中道教传统。读五岳信仰要分别看山名沿革、国家祀典与当地庙会。']},
mountain:{origin:'“山神”是山岳祭祀中的职能称呼，不是全国唯一的一位神。古代礼制祭名山大川，地方社会又祭境内山峰；道教把部分山神纳入洞天、山岳和护境神谱。',history:'先秦礼书、史籍已有山川祭祀。后世名山各有主神、洞天仙官和地方传说，东岳大帝、五岳大帝只代表特定体系，不能覆盖所有山神。具体山神身份须落到山名、庙名和碑志。',duty:'守护特定山体、林地、水源及其周边社区，也可能承担镇山、护猎或祈雨职能。没有山名和地方材料时，只能说明类别，不能给“山神”编统一传记。',story:['一山一神的地方传统','许多山村把本地山峰视作水源、林木和村界的守护者，祭祀地点常在山口、古树或山庙。每一处信仰都依赖当地地名、碑刻和口述史，不能合成一位全国山神。']},
hebo:{origin:'河伯在先秦文献中主要指黄河水神，也称河宗。古籍记载河伯祭祀和“河伯娶妇”传说；后世四渎祀典、道教水神名录及地方黄河信仰继续发展其神格。',history:'《庄子》《楚辞》《史记》等文本分别写河伯出游、观海或受祭，文学叙事不等于单一教义。汉代河神祭祀与治水政治相关，后世又将河伯与冯夷等人物传说相连。',duty:'掌黄河水域和河患祈禳的神格，地方祭祀中祈求安澜、免除水灾。四渎源王名录的河神尊号与先秦河伯传统有关，但名称和辖域按文本区分。',story:['河伯观海','《庄子·秋水》写河伯因秋水暴涨而自满，见到北海后才认识自身有限。这个寓言借河神对话说明见识有边界；它是哲理寓言，不是河伯生平。']},
watergod:{origin:'“水神”是江、河、湖、海、泉、井等水域神格的总称，不是某一位统一尊神。古代水祭、道教水府、河伯、龙王和地方水神各有不同传承。',history:'先秦国家祀典祭四渎及重要河川；道教科仪发展水府神将与水官体系；民间则以龙王、河神、井神等守护具体水域。不同名称有时交叠，但不能视作同一人物。',duty:'按具体水体承担祈雨、护航、镇水、治水或护井等职能。此卡作为主题索引，个体神职必须结合河名、庙址和地方仪式判断。',story:['从河川到水府','水神信仰随水域而生：沿河社区祭河神，海上航行者奉海神，农耕地区祈雨，村落供井神。道教水府神谱吸纳这些传统，但地方名号和仪式仍各有来源。']},
fengbo:{origin:'风伯是古代祭祀和文献中的风神职称，亦有飞廉等形象与之关联。道教吸收风神进入风雨雷电科仪，民间传说则保存风伯与雨师、雷公的不同组合。',history:'先秦国家祭祀已有风师、风伯名目，秦汉祀典将风神列入山川气象祭祀。后世文献有风伯飞廉、风姨等异称，人物造型和谱系并不一致。',duty:'传统祭祀中主管风候，祈求顺风、止风或调和风雨；农业、航海和出行信俗都可能奉祀风神。具体神像身份需看当地供奉和仪式。',story:['风神飞廉','部分古书以飞廉为风神，后世图像有鹿身、雀首等异兽形态；民间又把风伯画成持袋放风的神。不同形象是风神传统的分支，不能据图认定为同一固定人物。']},
yushi:{origin:'雨师是古代祈雨祭祀中的雨神职称，早期文献将其与屏翳、玄冥等名称相联系。道教雷法和地方祈雨传统后来发展出多种雨师形象。',history:'先秦国家祀典已有雨师祭祀，秦汉礼制把雨师列入气象神。后世道教科仪常与雷部、风伯、电母合祀，地方求雨仪式则按旱情和本地庙神执行。',duty:'主管降雨、止雨和雨候，是农业社会祈禳对象。雨师为职能尊称，古书中的屏翳、玄冥等是否同一神格须逐本考证。',story:['求雨仪式','旱灾时地方官或社区设坛祈雨，迎请雨师、龙王或本地水神。仪式对象因区域与时代而异，雨师故事记录了社会如何把降雨理解为可向神灵请求的秩序。']},
donghailong:{origin:'东海龙王是四海龙王体系中的东方海域神格，结合中国龙崇拜、海神祭祀、佛教龙众和道教龙王祈雨传统发展。敖广姓名及龙宫宫廷细节主要经明清小说普及。',history:'龙王信仰在中古以后与佛教龙众、道教水府及地方祈雨合流。四海龙王方位名号逐渐固定；《西游记》以敖广、东海龙宫和龙子敖丙建构文学故事，不代表所有沿海庙祀版本。',duty:'守护东方海域并参与祈雨、护航和水族信仰。具体海域辖境、龙族谱系依地方庙志和道经记录，不以小说设定作统一标准。',story:['龙宫借宝','《西游记》中孙悟空到东海龙宫索取兵器，龙王敖广因金箍棒而进入大众记忆。这是小说对海龙王的宫廷化塑造；沿海信众还会按本地海神传统祭龙王。']},
nanhailong:{origin:'南海龙王是四海龙王体系中的南方海域尊神。其形象来自海域龙神、佛教龙王和道教水府祈雨传统的交汇，尊号、颜色和眷属在不同名录中有异。',history:'道教和民间传统把龙王按四海方位分治水域，沿海龙王庙又将海神信仰落到具体港湾、岛屿和航路。文学作品中的敖钦等姓名只是某一版本，不可覆盖地方谱系。',duty:'关联南方海域风雨、航行和水族护佑；各地祈风、祈雨、谢海仪式对象并不完全相同。',story:['四海方位','四海龙王以东南西北标识水域，但古代地理观念中的“四海”范围随时代变化。南海龙王既是方位神名，也可能落地为具体港口、海岛所祭的龙神。']},
xihailong:{origin:'西海龙王是四海龙王体系中的西方水域神格，后与龙王祈雨、海域祭祀和文学神话结合。部分名录称敖闰，姓名和龙族关系主要见于后世通俗叙事。',history:'佛道经典与地方祈雨传统促成龙王按水域分治的神谱。西海在古代地理、神话中的所指并不固定；明清小说以龙宫、龙子和天庭奏报构造完整官僚故事。',duty:'守护所指西方水域，并在相关信仰中负责水族、风雨或航行平安。具体水域、职掌要依地方庙祀和经本确认。',story:['西海龙宫','小说把西海龙王安排为四海龙王之一，并赋予龙宫和水族眷属。现实信仰中的西海可能指不同地理水域，不能用小说地图代替地方沿革。']},
beihailong:{origin:'北海龙王是四海龙王体系中的北方水域神格。四海分方传统吸收古代海神、道教水府和龙王祈雨信仰，具体称号与辖域随名录版本变化。',history:'古代“北海”可指不同北方水域或神话海域。后世四海龙王名录把北海纳入方位秩序，小说又为其配置姓名和龙宫家族；这些层次不应混为一张历史地图。',duty:'守护传统所指北海水域，信众祈求风浪平息、航运平安及雨水调和。地方奉祀范围需查当地庙志和碑刻。',story:['北海的多种所指','中国古籍中的北海有时是现实海域，有时是边远神话空间。北海龙王因此既可在四海名录中占一位，也会在地方传说中指具体水神，不能直接认作唯一地域神。']},
yanluo:{origin:'阎罗王源自印度佛教的阎摩（Yama）观念，随佛教传入中国后与本土冥界审判、祖先祭祀及道教地府体系交融，成为汉地冥王形象。',history:'佛教经典中的阎摩王与汉地十王信仰并非一开始就是同一套体系。唐宋以后十王经、荐亡仪式和地狱图像推动冥府审判结构发展；道教北阴系统及地方城隍信仰又与之交叠。',duty:'在汉地常见叙事中审理亡魂、考核生前善恶；十殿系统中通常列为第五殿阎罗王。佛教阎摩、道教冥王与民间阎罗故事须按文本分别说明。',story:['从阎摩到阎罗','印度阎摩是死者世界的王，佛教传入后汉译为阎罗等名号。中国十王信仰把审判分为多殿，阎罗成为其中一王，文学与戏曲又强化包公化身等故事。']},
shidian:{origin:'十殿阎王是汉地冥府信仰的十王群体，不是一位神。佛教十王信仰、道教地府官僚观和民间善恶报应叙事相互融合，形成十殿分审的图像与仪式系统。',history:'唐宋以后十王经、亡者追荐法会和地狱变相传播十王观念。不同经本、寺院图像及地方庙祀对王名、殿次、刑罚安排有异；本站所列序列是一个版本，不代表佛道共同的唯一神谱。',duty:'在追荐、度亡和因果劝善叙事中逐殿审理亡者。每一殿配有特定审理阶段和亡者期限，民间版本常以七七、百日、周年等祭日对应审判。',story:['十殿审理','亡者去世后经历不同审判殿次的故事，把追荐法会、祭日和善恶报应连接起来。寺庙十王像各殿配置不同，所见图像可用来辨认某地采用的版本。']},
pan_guan:{origin:'判官原是冥府文书、审案职官的类别称谓，并非只有一位神。崔判官等具体人物由唐宋笔记、戏曲和城隍信仰逐渐塑造。',history:'汉地冥府被想象成与阳间相似的官僚机构，文书、簿册和审案职务随之进入民间宗教叙事。崔珏（崔判官）常被附会为唐代官员，相关生死簿故事见于后世传奇。',duty:'按故事版本负责核对生死簿、记录善恶、提出判词或引导亡者。不同地方庙中的判官可能有姓名和分工，未指明姓名时应视作职官类别。',story:['生死簿判案','民间故事常写判官在生死簿上增减寿数或为冤魂伸冤，借阴司审判表达对公正司法的期待。崔判官等故事是具体地方和文学塑造，不是统一经文规定。']},
heiwuchang:{origin:'黑无常是黑白无常差役组合中的一员，常见称号为范无救（七爷）。其形象来自汉地城隍出巡、拘魂引路和冥府差役传统，各地名字和配对不一。',history:'无常原与佛教“诸行无常”的观念有关，后来民间把死神差役人格化。黑白二神在城隍庙、戏曲和丧葬信俗中逐渐定型；黑衣、高帽、锁链等图像随地方传统变化。',duty:'常见叙事中与白无常共同巡行、拘魂、押送亡者；七爷八爷分工并非全国统一标准。黑无常是冥府差役，不是阎王或独立主神。',story:['七爷八爷巡行','地方城隍信仰常让黑白无常随城隍出巡，象征阴阳交界的差役。部分地区称黑者范无救、白者谢必安，其他地方另有名字和故事。']},
baiwuchang:{origin:'白无常是黑白无常组合中的一员，常见称号为谢必安（八爷）。无常神形象由佛教无常观、汉地冥府差役和地方城隍出巡传统交融发展。',history:'宋元以后冥府官僚形象丰富，民间把引魂差役画为一黑一白两神。白衣、高帽和“天下太平”等牌额成为部分地区图像特征；姓名与传说因庙宇而异。',duty:'民间故事中负责巡察、引魂或押送亡者，常与黑无常成对出现。此类职责属于地方冥司信俗，不是道教经典统一授予的官职。',story:['白衣引魂使者','白无常在部分地方故事中以高帽、长舌和白衣出现，负责引导亡魂；也有善意接引的解释。其形象与黑无常配对，显示阴司差役如何进入城隍庙巡游。']},
niutou:{origin:'牛头是地狱图像和冥府传说中的牛首差役，常与马面并称牛头马面。其形象与佛教地狱护卒、道教冥府差役和汉地因果故事交错形成。',history:'佛教地狱经变和中古以来的冥界叙事出现牛首、马首等狱卒形象，汉地寺庙、壁画及戏曲将其固定为押解亡魂的差役。各经本不一定以“牛头马面”作为固定一对专名。',duty:'在民间地狱图像中守关、拘魂或押送亡者，职能依十王、城隍或地方戏曲叙事而变。',story:['牛首狱卒','地狱图像常用牛首、马首表现非人的狱卒，提示亡者已进入异界审判空间。后世戏曲把二者编成搭档，塑造出熟悉的牛头马面组合。']},
mamian:{origin:'马面是冥府图像中的马首差役，常与牛头并称牛头马面。该形象在佛教地狱图像进入汉地后，与本土冥司官僚叙事结合。',history:'佛典地狱描述中的狱卒形象并非固定为牛头马面一对；中古寺院壁画、十王图和后世戏曲逐渐把这组兽首差役定型。地域造像可能将马面称马面罗刹或另配姓名。',duty:'通常负责押送亡魂、守护冥府关隘或执行差役任务。具体身份要看图像、题记和当地十王系统，不能单凭兽首判断其教派归属。',story:['牛头马面成对','牛头、马面在民间传说中组成冥府差役搭档，常跟随阎王或城隍拘魂。寺庙壁画和戏台扮相把抽象的“狱卒”变为可辨认的兽首人物。']},
mengpo:{origin:'孟婆是汉地冥界传说中的忘魂人物，孟婆汤让亡者忘却前世后转生。现存佛教早期经典没有一位固定孟婆神，完整形象由后世民间、笔记和文学逐步形成。',history:'“奈何桥—孟婆汤—投胎”组合主要见于后世冥界叙事和通俗文学。道教度亡科仪中有亡魂过关、转生等内容，但孟婆不因此成为所有道经共有的固定职官。',duty:'民间故事中在转生前供亡者饮汤、忘却前世，承担轮回叙事中的过渡功能。其形象和汤方随地方讲述变化。',story:['奈何桥边的汤','民间故事说亡魂过奈何桥前饮孟婆汤，以忘记前世恩怨后再投生。这个情节把死亡、记忆和轮回解释成一个连续过程，是后世冥界想象的一部分。']},
localgod:{origin:'境主、社神是地方保护神的类别名称，可由古代社祭、村落境域信仰或有功于当地的人物神化而来。没有具体地方名时不能认定某一位统一神。',history:'社祭可追溯到古代土地祭祀，后世村社、街区、宫庙和移民社区各自形成境主信仰。有些地方以历史人物为境主，有些以无名社神奉祀；身份须由庙志、碑刻和地方志确定。',duty:'守护本境居民、村界、田土或庙域，节日巡境、安境和祭社是常见实践。具体管辖范围只对相应社区成立。',story:['境域中的守护神','境主庙通常服务于一个村落、街区或行业群体，祭典会沿边界巡行、安定社区。神名和故事来自当地历史记忆，离开具体地点便不能补成一份通用传记。']}
};
for(const [id,profile] of Object.entries(DAOIST_CORE_PROFILES)){const god=GODS.find(g=>g.id===id);if(god)Object.assign(god,profile);}
