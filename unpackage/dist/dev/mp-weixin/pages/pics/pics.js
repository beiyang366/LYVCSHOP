"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      cates: [],
      goods: [],
      active: 0
    };
  },
  onLoad() {
    this.getPicsCate();
  },
  methods: {
    getPicsCate() {
      common_vendor.index.request({
        url: "https://api-hmugo-web.itheima.net/api/public/v1/categories",
        success: (res) => {
          console.log(res.data);
          this.cates = res.data.message;
        }
      });
    },
    leftClickHandle(index, cat_id) {
      this.active = index;
      this.goods = [];
      for (let item in this.cates[index].children) {
        console.log(this.cates[index].children[item]);
        this.goods.push(this.cates[index].children[item]);
      }
      console.log(this.goods);
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.f($data.cates, (item, index, i0) => {
      return {
        a: common_vendor.t(item.cat_name),
        b: common_vendor.o(($event) => $options.leftClickHandle(index, item.cat_id), item.id),
        c: common_vendor.n($data.active === index ? "active" : " "),
        d: item.id
      };
    }),
    b: common_vendor.f($data.goods, (cat2, k0, i0) => {
      return {
        a: common_vendor.t(cat2.cat_name),
        b: common_vendor.f(cat2.children, (goodDetail, k1, i1) => {
          return {
            a: goodDetail.cat_icon,
            b: common_vendor.t(goodDetail.cat_name)
          };
        })
      };
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
