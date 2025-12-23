"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      scale: 10,
      longitude: 118.423533,
      latitude: 34.988524,
      markers: [{
        longitude: 118.423533,
        latitude: 34.988524,
        iconPath: "../../static/logo.jpg",
        width: 50,
        height: 50
      }]
    };
  },
  methods: {
    phone() {
      common_vendor.index.makePhoneCall({
        phoneNumber: "400=888-8888"
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.o((...args) => $options.phone && $options.phone(...args)),
    b: $data.scale,
    c: $data.longitude,
    d: $data.latitude,
    e: $data.markers
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
