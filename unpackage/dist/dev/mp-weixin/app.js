"use strict";
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const common_vendor = require("./common/vendor.js");
if (!Math) {
  "./pages/login/login.js";
  "./pages/index/index.js";
  "./pages/cart/cart.js";
  "./pages/member/member.js";
  "./pages/news/news.js";
  "./pages/goods/goods.js";
  "./pages/contact/contact.js";
  "./pages/pics/pics.js";
  "./pages/videos/videos.js";
  "./pages/goods-detail/goods-detail.js";
  "./pages/protocal.js";
}
const _sfc_main = {
  onLaunch: function() {
    console.log("App Launch");
  },
  onShow: function() {
    console.log("App Show");
  },
  onHide: function() {
    console.log("App Hide");
  }
};
function createApp() {
  const app = common_vendor.createSSRApp(_sfc_main);
  return {
    app
  };
}
createApp().app.mount("#app");
exports.createApp = createApp;
