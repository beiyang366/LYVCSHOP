"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      user: [{}],
      radio1: 0,
      sex: [{
        text: "微信支付",
        value: 0
      }, {
        text: "QQ钱包",
        value: 1
      }, {
        text: "POS收款机",
        value: 2
      }],
      options: [
        {
          icon: "chat",
          text: "客服"
        },
        {
          icon: "weixin",
          text: "分享到微信"
        },
        {
          icon: "cart",
          text: "购物车",
          info: "..."
        }
        // info 可以用来显示购物车中的商品数量
      ],
      swipers: [],
      goods: [{}],
      navs: [
        {
          icon: "iconfont icon-ziyuan",
          title: "临沂商城",
          path: "/pages/goods/goods"
        },
        {
          icon: "iconfont icon-guanyuwomen",
          title: "联系我们",
          path: "/pages/contact/contact"
        },
        {
          icon: "iconfont icon-tupian",
          title: "商品详图",
          path: "/pages/pics/pics"
        },
        {
          icon: "iconfont icon-shipin",
          title: "使用视频",
          path: "/pages/videos/videos"
        }
      ]
    };
  },
  onLoad() {
    this.getSwipers();
    this.gethotgoods();
    this.make();
  },
  // 获取轮播图的数据
  methods: {
    // 关闭弹出层
    closePopup() {
      this.$refs.popup.close();
      common_vendor.index.showToast({
        title: "支付成功！！！",
        // 提示内容
        icon: "uccess",
        // 图标类型
        duration: 2500
        // 显示持续时间，单位为毫秒
      });
    },
    buttonClick(e) {
      if (e.index === 1) {
        console.log("恭喜聪明蛋点对了购买");
        this.$refs.popup.open();
      } else if (e.index === 0) {
        common_vendor.index.showToast({
          title: "添加购物车成功 正在跳转...",
          // 提示内容
          icon: "uccess",
          // 图标类型
          duration: 2e3
          // 显示持续时间，单位为毫秒
        });
        common_vendor.index.switchTab({
          url: "/pages/cart/cart"
          // 跳转到购物车页面
        });
      }
    },
    onClick(e) {
      if (e.content.text === "购物车") {
        console.log("点击事件触发");
        common_vendor.index.switchTab({
          url: "/pages/cart/cart"
          // 跳转到购物车页面
        });
      } else if (e.content.text === "分享到微信") {
        console.log("聪明蛋");
        window.location.href = "https://weixin.qq.com/";
      } else if (e.content.text === "客服") {
        console.log("聪明蛋");
        window.location.href = "https://passport.jd.com/new/login.aspx?ReturnUrl=https%3A%2F%2Fjdcs.jd.com%2Fjdchat%2Fcustom.action%3Fentry%3Djd_fwztc";
      }
    },
    getSwipers() {
      console.log("获取轮播图数据");
      common_vendor.index.request({
        url: "https://api-hmugo-web.itheima.net/api/public/v1/home/swiperdata",
        method: "GET",
        success: (res) => {
          this.swipers = res.data.message;
        }
      });
    },
    // 获取热门商品数据
    gethotgoods() {
      common_vendor.index.request({
        url: "https://api-hmugo-web.itheima.net/api/public/v1/goods/search",
        success: (res) => {
          console.log(res.data);
          this.goods = res.data.message.goods;
          console.log(res.data.message.goods);
        }
      });
    },
    // 请求自制API
    make() {
      common_vendor.index.request({
        // url: "http://localhost:8080/users",
        url: "http://192.168.30.120:18080/pact/chaxun",
        success: (res) => {
          console.log(res);
          this.user = res.data;
          console.log(res.data);
        }
      });
    },
    // 导航点击的处理事件
    navItemClick(url) {
      common_vendor.index.navigateTo({
        url
      });
    },
    // // 导航到商品详情页
    goodslistclick(goods_id) {
      common_vendor.index.navigateTo({
        url: "/pages/goods-detail/goods-detail?goods_id=" + goods_id
      });
    }
  }
};
if (!Array) {
  const _easycom_uni_notice_bar2 = common_vendor.resolveComponent("uni-notice-bar");
  const _easycom_uni_list_chat2 = common_vendor.resolveComponent("uni-list-chat");
  const _easycom_uni_tag2 = common_vendor.resolveComponent("uni-tag");
  const _easycom_uni_rate2 = common_vendor.resolveComponent("uni-rate");
  const _easycom_uni_section2 = common_vendor.resolveComponent("uni-section");
  const _easycom_uni_goods_nav2 = common_vendor.resolveComponent("uni-goods-nav");
  const _easycom_uni_data_checkbox2 = common_vendor.resolveComponent("uni-data-checkbox");
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  const _easycom_uni_popup2 = common_vendor.resolveComponent("uni-popup");
  (_easycom_uni_notice_bar2 + _easycom_uni_list_chat2 + _easycom_uni_tag2 + _easycom_uni_rate2 + _easycom_uni_section2 + _easycom_uni_goods_nav2 + _easycom_uni_data_checkbox2 + _easycom_uni_icons2 + _easycom_uni_popup2)();
}
const _easycom_uni_notice_bar = () => "../../uni_modules/uni-notice-bar/components/uni-notice-bar/uni-notice-bar.js";
const _easycom_uni_list_chat = () => "../../uni_modules/uni-list/components/uni-list-chat/uni-list-chat.js";
const _easycom_uni_tag = () => "../../uni_modules/uni-tag/components/uni-tag/uni-tag.js";
const _easycom_uni_rate = () => "../../uni_modules/uni-rate/components/uni-rate/uni-rate.js";
const _easycom_uni_section = () => "../../uni_modules/uni-section/components/uni-section/uni-section.js";
const _easycom_uni_goods_nav = () => "../../uni_modules/uni-goods-nav/components/uni-goods-nav/uni-goods-nav.js";
const _easycom_uni_data_checkbox = () => "../../uni_modules/uni-data-checkbox/components/uni-data-checkbox/uni-data-checkbox.js";
const _easycom_uni_icons = () => "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
const _easycom_uni_popup = () => "../../uni_modules/uni-popup/components/uni-popup/uni-popup.js";
if (!Math) {
  (_easycom_uni_notice_bar + _easycom_uni_list_chat + _easycom_uni_tag + _easycom_uni_rate + _easycom_uni_section + _easycom_uni_goods_nav + _easycom_uni_data_checkbox + _easycom_uni_icons + _easycom_uni_popup)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.p({
      ["show-icon"]: true,
      scrollable: true,
      text: "年终狂欢，优惠来袭！全场商品低至5折，抢购热潮一触即发，错过今天，再无此价！快来【临职商城】，尽享购物盛宴！"
    }),
    b: common_vendor.f($data.user, (items, k0, i0) => {
      return {
        a: "5c3d7ed6-1-" + i0,
        b: common_vendor.p({
          ["avatar-circle"]: true,
          title: "尊贵的：" + items.username,
          note: "上午好!",
          avatar: "../../static/3.jpg",
          time: "2025-01-07 \r\n		 坐标:山东·临沂"
        })
      };
    }),
    c: common_vendor.f($data.swipers, (item, k0, i0) => {
      return {
        a: item.image_src,
        b: item.goods_id
      };
    }),
    d: common_vendor.f($data.navs, (item, index, i0) => {
      return {
        a: common_vendor.n(item.icon),
        b: common_vendor.t(item.title),
        c: index,
        d: common_vendor.o(($event) => $options.navItemClick(item.path), index)
      };
    }),
    e: common_vendor.f($data.goods, (item, index, i0) => {
      return {
        a: item.goods_small_logo,
        b: common_vendor.t(item.goods_price),
        c: "5c3d7ed6-2-" + i0,
        d: "5c3d7ed6-3-" + i0,
        e: "5c3d7ed6-4-" + i0,
        f: "5c3d7ed6-6-" + i0 + "," + ("5c3d7ed6-5-" + i0),
        g: "5c3d7ed6-5-" + i0,
        h: common_vendor.t(item.goods_name),
        i: common_vendor.o(($event) => $options.goodslistclick(item.goods_id), item.goods_id),
        j: common_vendor.o($options.buttonClick, item.goods_id),
        k: common_vendor.o($options.onClick, item.goods_id),
        l: "5c3d7ed6-7-" + i0,
        m: item.goods_id
      };
    }),
    f: common_vendor.t(9999),
    g: common_vendor.p({
      text: "自营",
      type: "error"
    }),
    h: common_vendor.p({
      text: "包邮",
      type: "success"
    }),
    i: common_vendor.p({
      text: "安心购",
      type: "primary"
    }),
    j: common_vendor.p({
      readonly: true,
      value: 5
    }),
    k: common_vendor.p({
      title: "满星推荐"
    }),
    l: common_vendor.p({
      options: $data.options
    }),
    m: common_vendor.t(9999),
    n: common_vendor.o(($event) => $data.radio1 = $event),
    o: common_vendor.p({
      localdata: $data.sex,
      modelValue: $data.radio1
    }),
    p: common_vendor.p({
      size: "25",
      type: "weixin"
    }),
    q: common_vendor.p({
      size: "25",
      type: "qq"
    }),
    r: common_vendor.o((...args) => $options.closePopup && $options.closePopup(...args)),
    s: common_vendor.sr("popup", "5c3d7ed6-8"),
    t: common_vendor.p({
      type: "bottom"
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
