"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      disabled: true,
      form: {
        username: "960321441",
        password: "xinxi123"
      }
    };
  },
  onReady() {
  },
  onLoad() {
  },
  methods: {
    login() {
      console.log(this.username);
      console.log(this.password);
      if (this.username == this.form.username & this.password == this.form.password) {
        common_vendor.index.showModal({
          title: "验证通过,点击确认进入商城首页（数据已预加载...）",
          content: "温馨提示：进入商城后请合理购物理性消费，擦亮双眼谨防上当受骗，切勿与商家进行线下交易",
          success: function(res) {
            if (res.confirm) {
              console.log("用户点击确定");
              common_vendor.index.switchTab({
                url: "/pages/index/index"
              });
            } else if (res.cancel) {
              console.log("用户点击取消");
            }
          }
        });
      } else {
        common_vendor.index.showModal({
          title: "提示",
          content: "用户名或密码错误，请重新输入或退出",
          success: function(res) {
            if (res.confirm) {
              console.log("用户点击确定");
            } else if (res.cancel) {
              console.log("用户点击取消");
            }
          }
        });
        console.log("错误");
      }
    },
    toProtocal(url) {
      common_vendor.index.navigateTo({
        url: "/pages/protocal"
      });
    },
    // 勾选版权协议
    checkboxChange(e) {
      if (this.disabled) {
        this.disabled = false;
      } else {
        this.disabled = true;
      }
    }
  }
};
if (!Array) {
  const _easycom_uni_easyinput2 = common_vendor.resolveComponent("uni-easyinput");
  const _easycom_uni_section2 = common_vendor.resolveComponent("uni-section");
  const _easycom_uni_countdown2 = common_vendor.resolveComponent("uni-countdown");
  (_easycom_uni_easyinput2 + _easycom_uni_section2 + _easycom_uni_countdown2)();
}
const _easycom_uni_easyinput = () => "../../uni_modules/uni-easyinput/components/uni-easyinput/uni-easyinput.js";
const _easycom_uni_section = () => "../../uni_modules/uni-section/components/uni-section/uni-section.js";
const _easycom_uni_countdown = () => "../../uni_modules/uni-countdown/components/uni-countdown/uni-countdown.js";
if (!Math) {
  (_easycom_uni_easyinput + _easycom_uni_section + _easycom_uni_countdown)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_assets._imports_0,
    b: common_vendor.o(($event) => _ctx.username = $event),
    c: common_vendor.p({
      trim: "all",
      placeholder: "请输入手机号码",
      modelValue: _ctx.username
    }),
    d: common_vendor.p({
      title: "手机号码",
      type: "line",
      padding: true
    }),
    e: common_vendor.o(($event) => _ctx.password = $event),
    f: common_vendor.p({
      type: "password",
      placeholder: "请输入密码",
      modelValue: _ctx.password
    }),
    g: common_vendor.p({
      title: "输入密码",
      type: "line",
      padding: true
    }),
    h: $data.disabled,
    i: common_vendor.o((...args) => $options.login && $options.login(...args)),
    j: common_vendor.o((...args) => $options.toProtocal && $options.toProtocal(...args)),
    k: common_vendor.o((...args) => $options.checkboxChange && $options.checkboxChange(...args)),
    l: common_vendor.p({
      ["font-size"]: 30,
      day: 88,
      hour: 8,
      minute: 30,
      second: 0,
      color: "#ffffff",
      ["background-color"]: "#00aaff"
    }),
    m: common_vendor.p({
      title: "距离小程序下一次更新还有",
      type: "circle",
      ["title-font-size"]: "25",
      padding: true,
      ["title-color"]: "#0055ff"
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-e4e4508d"]]);
wx.createPage(MiniProgramPage);
