"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {};
  },
  methods: {
    login() {
      common_vendor.index.showModal({
        title: "提示",
        content: "您确定要退出并注销当前用户吗？",
        success: function(res) {
          if (res.confirm) {
            console.log("用户点击确定");
            common_vendor.index.navigateTo({
              url: "/pages/login/login"
            });
          } else if (res.cancel) {
            console.log("用户点击取消");
          }
        }
      });
    }
  }
};
if (!Array) {
  const _easycom_uni_tag2 = common_vendor.resolveComponent("uni-tag");
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  const _easycom_uni_fab2 = common_vendor.resolveComponent("uni-fab");
  (_easycom_uni_tag2 + _easycom_uni_icons2 + _easycom_uni_fab2)();
}
const _easycom_uni_tag = () => "../../uni_modules/uni-tag/components/uni-tag/uni-tag.js";
const _easycom_uni_icons = () => "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
const _easycom_uni_fab = () => "../../uni_modules/uni-fab/components/uni-fab/uni-fab.js";
if (!Math) {
  (_easycom_uni_tag + _easycom_uni_icons + _easycom_uni_fab)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_assets._imports_0$1,
    b: common_vendor.p({
      text: "SVIP",
      type: "warning"
    }),
    c: common_vendor.p({
      text: "88VIP",
      ["custom-style"]: "background-color: #020107;  color: #ff8800;"
    }),
    d: common_vendor.p({
      text: "实力买家",
      ["custom-style"]: "background-color: #040200;  color: #e5ff38;"
    }),
    e: common_vendor.t("23456789.12 "),
    f: common_vendor.p({
      type: "wallet-filled",
      size: "77px"
    }),
    g: common_vendor.p({
      type: "vip-filled",
      size: "30px"
    }),
    h: common_vendor.p({
      type: "staff-filled",
      size: "30px"
    }),
    i: common_vendor.o(($event) => $options.login()),
    j: common_vendor.sr("fab", "0a2d7022-6"),
    k: common_vendor.o(_ctx.trigger),
    l: common_vendor.o(_ctx.fabClick),
    m: common_vendor.p({
      pattern: _ctx.pattern,
      content: _ctx.content,
      horizontal: _ctx.horizontal,
      vertical: _ctx.vertical,
      direction: _ctx.direction
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
