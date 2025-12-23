"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      goods: [{}],
      flag: true
    };
  },
  onLoad() {
    this.getGoodsList();
  },
  methods: {
    getGoodsList() {
      console.log("正在请求数据");
      common_vendor.index.request({
        url: "https://api-hmugo-web.itheima.net/api/public/v1/goods/search",
        method: "GET",
        success: (res) => {
          this.goods = res.data.message.goods;
          console.log(res.data);
        }
      });
    },
    navigator() {
      this.$emit("goodsItemClick");
    },
    // // 导航到商品详情页
    goodslistclick(goods_id) {
      common_vendor.index.navigateTo({
        url: "/pages/goods-detail/goods-detail?goods_id=" + goods_id
      });
    },
    onReachBottom() {
      console.log(this.goods.length);
      if (this.goods.length < this.pageindex * 200)
        return this.flag = true;
      console.log("触底了");
      this.pageindex++;
      this.getGoodsList();
    },
    onPullDownRefresh() {
      console.log("下拉刷新了");
      this.pageindex = 1;
      this.goods = [];
      this.flag = false;
      setTimeout(() => {
        this.getGoodsList(() => {
          common_vendor.index.stopPullDownRefresh();
        });
      }, 1e3);
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.f($data.goods, (item, k0, i0) => {
      return {
        a: item.goods_small_logo,
        b: common_vendor.t(item.goods_price),
        c: common_vendor.t(item.goods_name),
        d: item.goods_id,
        e: common_vendor.o(($event) => $options.goodslistclick(item.goods_id), item.goods_id)
      };
    }),
    b: $data.flag
  }, $data.flag ? {} : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
