"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      checkList: [false, false, false, false, false, false],
      isshow: false,
      news: [
        {
          cover: "https://www.news.cn/politics/leaders/20241231/223dba0aa84840bc8ebf2fdead34df9d/DGFtpaIBNCdzJjPb.jpg",
          title: "新年前夕，国家主席习近平通过中央广播电视总台和互联网，发表二〇二五年新年贺词。走过春夏秋冬，经历风雨彩虹。辞旧迎新之际，国家主席习近平发表二〇二五年新年贺词，讲述不平凡的一年，温暖奋斗者，鼓舞追梦人。坚定有力的中国声音，传向海内外，凝聚同胞情，启迪同路人。世界聆听、感受，更期待，胸怀天下的中国为动荡变革的世界不断注入稳定力量，与时偕行的中国为人类命运与共的未来增添更多希望。新华社记者 鞠鹏 摄",
          local: "新华社"
        },
        {
          cover: "https://p5.img.cctvpic.com/photoworkspace/contentimg/2024/12/30/2024123010081136400.jpg",
          title: "新华社北京12月30日电　国家主席习近平将于31日晚7时通过中央广播电视总台和互联网，发表二〇二五年新年贺词。中央广播电视总台所属中央电视台综合频道、新闻频道、中文国际频道、4K频道，中国国际电视台各外语频道，中央人民广播电台，中国国际广播电台，以及人民网、新华网、央视新闻客户端等中央主要新闻媒体所属网站、新媒体平台将准时播出。",
          local: "新华网"
        },
        {
          cover: "https://p1.img.cctvpic.com/photoAlbum/photo/2024/12/30/PHOTbBvZOqB24Dxf1HD5oWTL241230_1000x2000.png",
          title: "12月29日，市民在江苏省南京市玉桥市场选购新年饰品。2025新年将至，各地布置一新，举行多彩活动，在红红火火中迎接新年。",
          local: "新华网"
        },
        {
          cover: "https://p1.img.cctvpic.com/photoAlbum/photo/2024/12/30/PHOTlXTRc7YEbrz87LR7EL9h241230_1000x2000.jpg",
          title: "新疆伊犁州骑手扬鞭踏雪上演“羊羔争夺战：　2024年12月29日，新疆伊犁州特克斯县，齐勒乌泽克镇举办“天山骑士”杯刁羊大赛，来自不同地州的运动员们赛场驰骋，浑汗如雨，上演速度与激情，给寒冬带来一丝暖意。刁羊是一项民族传统体育项目，主要流行于哈萨克族、柯尔克孜族、塔吉克族等民族中，通常在节日或庆典时举行。‌‌骑手们需要在马上争夺羊只，最终将羊送到指定地点的一方获胜。刁羊不仅考验个人的骑术和力量，还需要团队的密切配合和战略战术。",
          local: "央视网"
        },
        {
          cover: "https://p4.img.cctvpic.com/photoAlbum/photo/2024/12/30/PHOTtHmm1NIFzFniqQnyh7HZ241230_1000x2000.jpg",
          title: "　2024年12月29日，旅客和乘务员在北京北站拍照，庆祝京张高铁开通运营五周年。京张高铁于2019年12月30日开通运营，截至2024年11月30日，全线累计发送旅客5413万人次，五年增幅近10倍。京张高铁的开通带动了沿线冰雪经济的发展。列车冬季运输的平均上座率达98%，客流以去往太子城站和崇礼站滑雪的旅客为主。",
          local: "央视网"
        },
        {
          cover: "https://p2.img.cctvpic.com/photoworkspace/contentimg/2024/12/30/2024123008561728165.jpg",
          title: "人无精神则不立，国无精神则不强。“我们要建设的社会主义现代化强国，不仅要在物质上强，更要在精神上强。精神上强，才是更持久、更深沉、更有力量的。”习近平总书记坚定的话语，历久弥新。　　回望2024年，党的二十届三中全会标记下改革开放进程又一重要历史性时刻；我们热烈庆祝中华人民共和国成立75周年 、澳门回归祖国25周年，汇聚砥砺前行的强大力量；中国体育代表团取得夏季奥运会境外参赛最好成绩，生动诠释了新时代中国精神；太空遨游、智能迭代、长桥飞渡、巨轮启航，中国的创新动力、发展活力勃发奔涌……中国人民更加自信自强，奋斗精神更加昂扬......",
          local: "央视新闻"
        },
        {
          cover: "https://p4.img.cctvpic.com/photoworkspace/contentimg/2024/12/30/2024123008561749873.jpg",
          title: "　9月23日，习近平总书记在人民大会堂接见探月工程嫦娥六号任务参研参试人员代表时强调：“探月工程成果凝结着我国几代航天人的智慧和心血，从一个侧面展示了我们这些年在科技自立自强上取得的显著成就，充分展现了中国人的志气、骨气和底气。”爬坡过坎，激扬雄心壮志；勇攀高峰，更显奋斗豪情。",
          local: "光明网"
        },
        {
          cover: "https://p3.img.cctvpic.com/photoworkspace/contentimg/2024/12/30/2024123006142467443.jpg",
          title: "当地时间12月29日，美国国家运输安全委员会（NTSB）在社交媒体平台上发表声明表示，NTSB正在带领一个团队协助韩国调查29日发生在韩国务安机场的济州航空客机碰撞起火事故。该团队由NTSB、美国波音公司和美国联邦航空管理局（FAA）的调查人员组成。当天早些时候，据韩国航空铁路事故调查委员会通报，济州航空7C2216航班的2个“黑匣子”当中的飞行资料记录仪外形部分受损。据了解，通常“黑匣子”解读工作需要一周左右，但解读受损的飞行资料记录仪可能需要一个月左右。如果飞行资料记录仪受损程度严重，可能需要交给美国国家运输安全委员会进行解读......（央视记者 刘旭）",
          local: "央视网"
        },
        {
          cover: "https://p4.img.cctvpic.com/photoworkspace/2024/12/29/2024122918120010403.jpg",
          title: "　国务院第五次全国经济普查领导小组副组长、国家统计局局长康义表示，从普查的结果来看，五年来，我国经济经受住了多重的内外风险考验，总体保持稳中有进的发展态势。与第四次全国经济普查结果相比，我国经济发展在规模总量、结构优化、创新驱动、安全保障、绿色转型等方面都呈现出诸多的积极变化，展现出稳固的基础、强大的韧性和巨大的潜能。",
          local: "光明网"
        },
        {
          cover: "https://p1.img.cctvpic.com/photoworkspace/contentimg/2024/12/29/2024122917452552298.jpg",
          title: "近日，一场跨越东西、纵横南北的视觉盛宴在华夏大地热烈铺展，让世界再次为中国之美所震撼。从白山黑水的东北边疆启程，初雪给大兴安岭披上晶莹素袍，雾凇奇观在松花江畔如梦绽放。银白的枝丫仿若珊瑚玉树，晨光洒落，折射出梦幻般的虹彩，当地民众与游客穿梭其间，欢声笑语给这清冷仙境添了几分烟火温情，定格下人与自然和谐共生的北国风光图。目光南移，华东大地正值秋意浓墨重彩。江西婺源的古村落被层层叠叠的金黄稻田簇拥，徽派建筑的粉墙黛瓦在斑斓秋色里愈发古朴典雅，袅袅炊烟升起，似在诉说千年耕读传家的故事；而不远处，上海外滩霓虹璀璨、车水马龙，陆家嘴的摩天高楼直插云霄，现代都市的活力与古韵乡村的静谧，仅咫尺之遥，碰撞出独属于时代的澎湃旋律。Midwest，中原腹地河南，麦浪翻金后，秋收的喜悦还未散尽。洛阳城中，国色牡丹虽已过花期，但龙门石窟千年佛像依旧庄严肃穆，伊河悠悠流淌，倒映着历史的沧桑与厚重，匠人们精心修复石窟残损处，传承的火种熠熠生辉，古老文明于新时代重焕生机。东方，持续绘就令全球瞩目的大美篇章......",
          local: "豆包"
        },
        {
          cover: "https://p3.img.cctvpic.com/photoworkspace/2024/12/29/2024122917435712348.jpg",
          title: "嫦娥六号月球背面“挖宝”归来、中国空间站上演两次在轨“换班”、长三乙火箭跨入“百次发射俱乐部”......火箭型谱丰富壮大、运载能力不断增强，中国航天综合实力不断提升，太空探索范围更深更广。《绘说现代化》第52期，一起感受中国式现代化的磅礴力量！",
          local: "人民网+”客户端 "
        },
        {
          cover: "https://p3.img.cctvpic.com/photoworkspace/2024/12/29/2024122917032267564.jpg",
          title: "中央广播电视总台发布2024国内、国际十大新闻: CR450 动车组样车发布·首艘 076 型两栖攻击舰出坞·华能硬梁包水电站首台机组投产发电·惠州鹅城大桥通车·探索三号” 入列·文昌清澜新港开港`龙门大桥通车`我国首个海上风电机组全尺寸地面试验平台建成投运`济宁运河大道暨龙拱港特大桥通车·我国竞技体育成绩优异·金砖国家扩员与峰会召开`地区冲突外溢`超级选举年·历史最热年份·欧洲政局 “右转·贸易保护加剧·全球经济放缓·人工智能出新·巴黎奥运会举办·全球气候变化与环境问题凸显......",
          local: "中央广播电视总台"
        },
        {
          cover: "https://p1.img.cctvpic.com/photoworkspace/contentimg/2024/11/06/2024110615412094622.jpg",
          title: "当地时间6日凌晨，美国共和党总统候选人、前总统特朗普在佛罗里达州棕榈滩会议中心发表讲话，宣布在2024年总统选举中获胜。根据《国会山报》、美国福克斯新闻网等多家美国媒体最新公布的测......",
          local: "央视网"
        }
      ]
    };
  },
  methods: {
    favClick(index) {
      this.checkList[index] = !this.checkList[index];
      console.log(this.checkList[index]);
      this.$forceUpdate();
    },
    onClick(e) {
      console.log(e);
    },
    actionsClick(text) {
      common_vendor.index.showToast({
        title: text,
        icon: "none"
      });
    }
  }
};
if (!Array) {
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  const _easycom_uni_fav2 = common_vendor.resolveComponent("uni-fav");
  const _easycom_uni_card2 = common_vendor.resolveComponent("uni-card");
  const _easycom_uni_load_more2 = common_vendor.resolveComponent("uni-load-more");
  (_easycom_uni_icons2 + _easycom_uni_fav2 + _easycom_uni_card2 + _easycom_uni_load_more2)();
}
const _easycom_uni_icons = () => "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
const _easycom_uni_fav = () => "../../uni_modules/uni-fav/components/uni-fav/uni-fav.js";
const _easycom_uni_card = () => "../../uni_modules/uni-card/components/uni-card/uni-card.js";
const _easycom_uni_load_more = () => "../../uni_modules/uni-load-more/components/uni-load-more/uni-load-more.js";
if (!Math) {
  (_easycom_uni_icons + _easycom_uni_fav + _easycom_uni_card + _easycom_uni_load_more)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.f($data.news, (item, k0, i0) => {
      return {
        a: item.cover,
        b: common_vendor.t(item.title),
        c: "2bd128cf-1-" + i0 + "," + ("2bd128cf-0-" + i0),
        d: "2bd128cf-2-" + i0 + "," + ("2bd128cf-0-" + i0),
        e: "2bd128cf-3-" + i0 + "," + ("2bd128cf-0-" + i0),
        f: common_vendor.t(item.local),
        g: "2bd128cf-0-" + i0
      };
    }),
    b: common_vendor.p({
      type: "pyq",
      size: "18",
      color: "#999"
    }),
    c: common_vendor.o(($event) => $options.actionsClick("分享成功")),
    d: common_vendor.o(($event) => $options.favClick(2)),
    e: common_vendor.p({
      checked: $data.checkList[2],
      circle: true,
      ["bg-color"]: "#dd524d",
      ["bg-color-checked"]: "#007aff",
      ["fg-color"]: "#ffffff",
      ["fg-color-checked"]: "#ffffff"
    }),
    f: common_vendor.o(($event) => $options.actionsClick("已收藏")),
    g: common_vendor.p({
      type: "map-pin-ellipse",
      size: "18",
      color: "#999"
    }),
    h: common_vendor.o($options.onClick),
    i: common_vendor.p({
      cover: _ctx.cover
    }),
    j: common_vendor.p({
      color: "#007AFF",
      status: _ctx.status
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
