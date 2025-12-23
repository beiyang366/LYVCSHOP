<!-- 临沂商城商品列表 -->
<template>
	<view>
		<view class="goods-list">
			<view class="goods-item" v-for="item in goods" :key="item.goods_id" @click="goodslistclick(item.goods_id)">
				<image :src='item.goods_small_logo'></image>
				<view class="price">
					<text>￥{{item.goods_price}}</text>
				</view>
				<view class="name">
					{{item.goods_name}}
				</view>
			</view>
			<view class="isOver" v-if='flag'>-------我是有底线的-------</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				goods: [{}],
				flag: true
			}
		},
		onLoad() {
			this.getGoodsList()
		},
		methods: {
			getGoodsList() {
				console.log("正在请求数据")
				uni.request({
					url: "https://api-hmugo-web.itheima.net/api/public/v1/goods/search",
					method: 'GET',
					success: res => {
						this.goods = res.data.message.goods
						console.log(res.data)
					}
				})
			},
			navigator() {
				this.$emit('goodsItemClick')
			},
			// // 导航到商品详情页
			goodslistclick(goods_id) {
				uni.navigateTo({
					url: '/pages/goods-detail/goods-detail?goods_id=' + goods_id,
				})
			},

			onReachBottom() {
				console.log(this.goods.length)
				if (this.goods.length < this.pageindex * 200) return this.flag = true
				console.log("触底了")
				this.pageindex++
				this.getGoodsList()
			},
			onPullDownRefresh() {
				console.log('下拉刷新了')
				this.pageindex = 1
				this.goods = []
				this.flag = false
				setTimeout(() => {
					this.getGoodsList(() => {
						uni.stopPullDownRefresh()
					})
				}, 1000)
			}
		},
	}
</script>

<style lang="scss">
	.isOver {
		color: #000;
		margin: auto;
		width: 100%;
		height: 50rpx;
		line-height: 50px;
		text-align: center;
	}

	.goods-list {
		padding: 0 15rpx;
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		background-color: #eee;

		.goods-item {
			background: #fff;
			width: 222rpx;
			margin: 20rpx 0;
			padding: 15rpx;
			box-sizing: border-box;

			image {
				width: 80%;
				height: 150px;
				display: block;
				margin: auto;
			}

			.price {
				color: $shop-color;
				font-size: 36rpx;
				margin: 15rpx 0;

				text:nth-child(2) {
					color: #ccc;
					font-size: 28rpx;
					margin-left: 7rpx;
					text-decoration: line-through;
				}
			}

			.name {
				font-size: 28rpx;
				line-height: 50rpx;
				padding-bottom: 15rpx;
				padding-top: 15rpx;
			}
		}
	}
</style>