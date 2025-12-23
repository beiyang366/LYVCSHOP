"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      id: 0,
      goods: []
    };
  },
  methods: {
    getgood() {
      common_vendor.index.request({
        url: "https://api-hmugo-web.itheima.net/api/public/v1/goods/search",
        method: "GET",
        success: (res) => {
          console.log(res.data.message);
          this.goods = res.data.message.goods;
        }
      });
    }
  },
  onLoad(options) {
    console.log(options);
    this.id = options.goods_id;
    this.getgood();
  }
};
if (!Array) {
  const _easycom_uni_tag2 = common_vendor.resolveComponent("uni-tag");
  const _easycom_uni_rate2 = common_vendor.resolveComponent("uni-rate");
  const _easycom_uni_list_chat2 = common_vendor.resolveComponent("uni-list-chat");
  (_easycom_uni_tag2 + _easycom_uni_rate2 + _easycom_uni_list_chat2)();
}
const _easycom_uni_tag = () => "../../uni_modules/uni-tag/components/uni-tag/uni-tag.js";
const _easycom_uni_rate = () => "../../uni_modules/uni-rate/components/uni-rate/uni-rate.js";
const _easycom_uni_list_chat = () => "../../uni_modules/uni-list/components/uni-list-chat/uni-list-chat.js";
if (!Math) {
  (_easycom_uni_tag + _easycom_uni_rate + _easycom_uni_list_chat)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.f($data.goods, (item, k0, i0) => {
      return {
        a: item.goods_small_logo,
        b: "100c2222-0-" + i0,
        c: "100c2222-1-" + i0,
        d: "100c2222-2-" + i0,
        e: common_vendor.t(item.goods_price),
        f: common_vendor.t(item.goods_name),
        g: common_vendor.t(item.add_time),
        h: common_vendor.t(item.goods_id),
        i: "100c2222-4-" + i0 + "," + ("100c2222-3-" + i0),
        j: "100c2222-3-" + i0,
        k: "100c2222-6-" + i0 + "," + ("100c2222-5-" + i0),
        l: "100c2222-5-" + i0,
        m: "100c2222-8-" + i0 + "," + ("100c2222-7-" + i0),
        n: "100c2222-7-" + i0
      };
    }),
    b: common_vendor.p({
      text: "自营",
      type: "error"
    }),
    c: common_vendor.p({
      text: "包邮",
      type: "success"
    }),
    d: common_vendor.p({
      text: "买贵必赔",
      type: "warning"
    }),
    e: common_vendor.p({
      readonly: true,
      ["allow-half"]: true,
      value: 3.5
    }),
    f: common_vendor.p({
      ["avatar-circle"]: true,
      title: "月亮满了",
      avatar: "/static/1.jpg",
      note: "评论:[图片],[图片],[图片]创维电视真的惊艳到我！4K画质超清晰，色彩鲜活，看电影就像在影院。智能语音反应快，找节目超方便。外观简约大气，放在客厅瞬间提升档次，买它不亏！",
      time: "2020-02-02 20:20"
    }),
    g: common_vendor.p({
      readonly: true,
      ["allow-half"]: true,
      value: 4.5
    }),
    h: common_vendor.p({
      ["avatar-circle"]: true,
      title: "R O S E",
      avatar: "/static/2.jpg",
      note: "评论: 创维电视的音效绝了，杜比全景声让我仿佛置身现场。画面细节丰富，暗处亮处都清晰可见。操作流畅，资源丰富，老人小孩都会用，全家人都爱！",
      time: "2024-08-08 08:08"
    }),
    i: common_vendor.p({
      readonly: true,
      ["allow-half"]: true,
      value: 5
    }),
    j: common_vendor.p({
      ["avatar-circle"]: true,
      title: "临沂职业学院采购部",
      avatar: "/static/logo.jpg",
      note: "评论:一共采购了10023台用于教室教学,这款创维电视性价比超高！画质出众，8K 分辨率带来极致视觉享受。外观精致，窄边框超有科技感。用了一段时间，性能稳定，强烈推荐！ ",
      time: "2025-01-01 18:28"
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
