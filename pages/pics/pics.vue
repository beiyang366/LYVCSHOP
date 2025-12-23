<!-- 商品详情图页面 -->
<template>
	<view class="pics">
		<view>
			<scroll-view class="left" scroll-y="true">
				<view class="cat" @click="leftClickHandle(index,item.cat_id)" :class="active===index ? 'active':' '"
					v-for="(item,index) in cates" :key="item.id">{{item.cat_name}}</view>
			</scroll-view>
		</view>
		<!-- //二级标题 -->
		<view class="cat2" v-for="cat2 in goods">
			<view class="text2">{{cat2.cat_name}}品类</view>
			<scroll-view class="right" scroll-y="true" :show-scrollbar="false">
				<view class="item" v-for="goodDetail in cat2.children">
					<image :src="goodDetail.cat_icon"></image>
					<text class="text">
						{{goodDetail.cat_name}}
					</text>
				</view>
			</scroll-view>
		</view>
	</view>
</template>
<script>
	export default {
		data() {
			return {
				cates: [],
				goods: [],
				active: 0
			}
		},
		onLoad() {
			this.getPicsCate()
		},
		methods: {
			getPicsCate() {
				uni.request({
					url: 'https://api-hmugo-web.itheima.net/api/public/v1/categories',
					success: res => {
						console.log(res.data)
						this.cates = res.data.message
					}
				})
			},
			leftClickHandle(index, cat_id) {
				this.active = index
				this.goods = [];
				// 获取右侧数据
				for (let item in this.cates[index].children) {
					console.log(this.cates[index].children[item])
					this.goods.push(this.cates[index].children[item]);
				}
				console.log(this.goods);
			}
		}
	}
</script>

<style lang="scss">
	.pics {
		height: 100%;
		display: flex;
	}

	.text2 {
		font-size: 16px;
		background-color: #a70000;
		font-weight: 999;
		color: #ffffff;
		display: flex;
		justify-content: center;
	}

	.cat {
		line-height: 290%;
		display: flex;
		justify-content: center;
	}

	.left {
		width: 100px;
		height: 100%;
		border-right: 1px solid #eee;
	}

	.right {
		height: 100%;
		width: 100%;
		margin: 0 auto;

		.item {
			width: 100%;

			image {
				width: 100px;
				height: 100rpx;
				border-radius: 5px;
			}

			text {
				width: 100px;
				font-size: 16px;
				display: flex;
				justify-content: center;
			}
		}
	}

	.active {
		background-color: skyblue;
		color: #ffffff;
	}
</style>