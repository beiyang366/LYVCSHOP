<!-- 跨平台多端应用开发框架 -->
<!-- 作者：北洋北北 -->
<!-- 首页 -->
<template>
	<uni-notice-bar show-icon scrollable text="年终狂欢，优惠来袭！全场商品低至5折，抢购热潮一触即发，错过今天，再无此价！快来【临职商城】，尽享购物盛宴！" />
	<uni-list-chat v-for="items in user" :avatar-circle="true" :title="'尊贵的：'+items.username" note="上午好!"
		avatar="../../static/3.jpg" time="2025-01-07 
		 坐标:山东·临沂"></uni-list-chat>
	<view class="home">
		<swiper :indicator-dots="true" :autoplay="true" :interval="3000" :duration="1000" circular>
			<swiper-item v-for="item in swipers" :key="item.goods_id">
				<image :src="item.image_src"></image>
			</swiper-item>
		</swiper>
		<!-- 导航区域 -->
		<view class="nav">
			<view class="nav-item" v-for='(item,index) in navs' :key="index" @click="navItemClick(item.path)">
				<view :class='item.icon'></view>
				<text>{{item.title}}</text>
			</view>
		</view>


		<!-- 推荐商品区 -->
		<view class="hot-goods">
			<view class="tit">推荐商品</view>
			<view class="goods-list" v-for="(item,index) in goods" :key="item.goods_id">
				<view class="goods-item" @click="goodslistclick(item.goods_id)">
					<image :src='item.goods_small_logo'></image>
					<view class="price">
						<text>￥{{item.goods_price}}</text>
						<text>￥{{9999}}</text>
						<text>已售 88 台</text>
					</view>
					<!-- 标签组件 -->
					<uni-tag text="自营" type="error" />
					<uni-tag class="baoyou" text="包邮" type="success" />
					<uni-tag text="安心购" type="primary" />
					<uni-section title="满星推荐">
						<!-- 评分组件 -->
						<uni-rate :readonly="true" :value="5" />
					</uni-section>
					<view class="name">
						{{item.goods_name}}
					</view>
				</view>
				<view>

				</view>
				<uni-goods-nav :options="options" @buttonClick="buttonClick" @click="onClick" />
			</view>
		</view>
		<!-- 弹出层组件 -->
		<uni-popup ref="popup" type="bottom">
			<view class="popup-content">
				<view class="pop-head">
					付款详情
				</view>
				<view class="pop-money">
					<view class="pop-money-one">
						支付金额
					</view>
					<view>
						￥{{9999}}
					</view>
				</view>
				<view class="pop-manner">
					<view class="">
						交易方式
					</view>
					<view class="pos" style="color: gold;">
						<!-- 数据选择器组件 -->
						<uni-data-checkbox v-model="radio1" :localdata="sex"></uni-data-checkbox>
						<view class="icon">
							<view class="icon1"><uni-icons size="25" type="weixin"></uni-icons></view>
							<view class="icon2"><uni-icons size="25" type="qq"></uni-icons></view>
						</view>
					</view>
				</view>
				<view class="foot">
					<button type="primary" @click="closePopup">确认支付</button>
				</view>

			</view>
		</uni-popup>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				user: [{}],

				radio1: 0,
				sex: [{
					text: '微信支付',
					value: 0
				}, {
					text: 'QQ钱包',
					value: 1
				}, {
					text: 'POS收款机',
					value: 2
				}],
				options: [{
						icon: 'chat',
						text: '客服'
					},
					{
						icon: 'weixin',
						text: '分享到微信'
					},
					{
						icon: 'cart',
						text: '购物车',
						info: "..."
					} // info 可以用来显示购物车中的商品数量
				],

				swipers: [],
				goods: [{}],
				navs: [{
						icon: 'iconfont icon-ziyuan',
						title: '临沂商城',
						path: '/pages/goods/goods'
					},
					{
						icon: 'iconfont icon-guanyuwomen',
						title: '联系我们',
						path: '/pages/contact/contact'
					},
					{
						icon: 'iconfont icon-tupian',
						title: '商品详图',
						path: '/pages/pics/pics'
					},
					{
						icon: 'iconfont icon-shipin',
						title: '使用视频',
						path: '/pages/videos/videos'
					}
				]
			}
		},
		onLoad() {
			this.getSwipers()
			this.gethotgoods()
			this.make()

		},
		// 获取轮播图的数据
		methods: {
			// 关闭弹出层
			closePopup() {
				this.$refs.popup.close();
				uni.showToast({
					title: '支付成功！！！', // 提示内容
					icon: 'uccess', // 图标类型
					duration: 2500 // 显示持续时间，单位为毫秒
				});

			},
			buttonClick(e) {
				if (e.index === 1) {
					console.log("恭喜聪明蛋点对了购买")
					this.$refs.popup.open(); //打开弹出层
				} else if (e.index === 0) {
					uni.showToast({
						title: '添加购物车成功 正在跳转...', // 提示内容
						icon: 'uccess', // 图标类型
						duration: 2000 // 显示持续时间，单位为毫秒
					});
					uni.switchTab({
						url: '/pages/cart/cart' // 跳转到购物车页面
					});
				}
			},



			onClick(e) {
				if (e.content.text === '购物车') {
					console.log("点击事件触发")
					// 判断如果点击的是购物车按钮
					uni.switchTab({
						url: '/pages/cart/cart' // 跳转到购物车页面
					});
				} else if (e.content.text === '分享到微信') {
					console.log("聪明蛋")
					window.location.href = 'https://weixin.qq.com/'; //跳转到微信
				} else if (e.content.text === '客服') {
					console.log("聪明蛋")
					window.location.href = 'https://passport.jd.com/new/login.aspx?ReturnUrl=https%3A%2F%2Fjdcs.jd.com%2Fjdchat%2Fcustom.action%3Fentry%3Djd_fwztc'; //跳转到京东客服
				}
			},
			getSwipers() {
				console.log("获取轮播图数据")
				// 发送网络请求
				uni.request({
					url: "https://api-hmugo-web.itheima.net/api/public/v1/home/swiperdata",
					method: "GET",
					success: res => {
						this.swipers = res.data.message
					}
				})
			},
			// 获取热门商品数据
			gethotgoods() {
				uni.request({
					url: "https://api-hmugo-web.itheima.net/api/public/v1/goods/search",
					success: res => {
						console.log(res.data)
						this.goods = res.data.message.goods
						console.log(res.data.message.goods)
					}
				})
			},

			// 请求自制API
			make() {
				uni.request({
					// url: "http://localhost:8080/users",
					url:'http://192.168.30.120:18080/pact/chaxun',
					success: res => {
						console.log(res)
						this.user = res.data
						console.log(res.data)
					}
				})
			},



			// 导航点击的处理事件
			navItemClick(url) {
				uni.navigateTo({
					url
				})
			},
			// // 导航到商品详情页
			goodslistclick(goods_id) {
				uni.navigateTo({
					url: '/pages/goods-detail/goods-detail?goods_id=' + goods_id,
				})
			},
		}
	}
</script>

<style lang="scss">
	.foot {
		width: 100%;
	}

	.icon {
		display: flex;
		justify-content: center;

		.icon1 {
			padding-right: 29%;
			padding-left: 21%;
		}

		.icon2 {
			padding-right: 60%;
		}
	}


	.popup-content {
		background-color: #fff;
		padding: 35rpx;

		.pop-head {
			text-align: center;
			color: #666;
			font-size: 20px;
		}

		.pop-money {
			font-size: 50rpx;
			font-weight: 888;
			text-align: center;
			margin: 80rpx 0 80rpx 0;

			.pop-money-one {
				color: #666;
				font-size: 40rpx;
				font-weight: normal;
				line-height: 70rpx;
			}
		}

		.pop-manner {
			display: flex;
			justify-content: space-between;
			padding: 20rpx 0 100rpx 0;
		}
	}




	.home {
		swiper {
			width: 750rpx;
			height: 380rpx;

			image {
				width: 100%;
				height: 100%;
			}
		}

		.nav {
			display: flex;

			.nav-item {
				width: 25%;
				text-align: center;

				view {
					width: 120rpx;
					height: 120rpx;
					background: #c80c06;
					border-radius: 60rpx;
					margin: 10rpx auto;
					line-height: 120rpx;
					color: #fff;
					font-size: 60rpx;
				}

				.icon-tupian {
					font-size: 45rpx;
				}

				text {
					font-size: 30rpx;
				}
			}
		}

		.baoyou {
			padding-right: 10px;
			margin-right: 5px;
			margin-left: 5px;
		}

		.hot-goods {
			background-color: #eee;
			overflow: hidden;
			margin: 10rpx;

			.tit {
				font-size: 40rpx;
				height: 50px;
				line-height: 50px;
				color: #c80c06;
				text-align: center;
				letter-spacing: 20px;
				background-color: #fff;
				margin: 6rpx 0;
			}

			.goods-list {
				padding: 0 15rpx;
				display: flex;
				flex-wrap: wrap;
				justify-content: space-between;

				.goods-item {
					background: #ffffff;
					width: 100%;
					height: 100%;
					margin: 20rpx 0;
					margin-bottom: 0rpx;
					padding: 15rpx;
					box-sizing: border-box;

					image {
						width: 300px;
						height: 400px;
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

						text:nth-child(3) {
							color: #9b9b9b;
							padding-left: 200px;
							font-size: 20rpx;
							margin-left: 9px;
							text-decoration: linen;
							justify-content: space-between;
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
		}
	}
</style>