<template>
	<view class="goods-list">
		<view class="goods-item" v-for="item in goods" :key="item.goods_id">
			<image :src='item.goods_big_logo'></image>
			<view class="price">
				<text>￥{{item.goods_price}}</text>
			</view>
			<view class="name">
				{{item.goods_name}}
			</view>
		</view>
	</view>
</template>

<script>
	export default{
		props:['goods']
	}
</script>

<style lang="scss">
	.goods-list {
		padding: 0 15rpx;
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
	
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
			.name{
				font-size: 28rpx;
				line-height: 50rpx;
				padding-bottom: 15rpx;
				padding-top: 10rpx;
			}
		}
	}
</style>