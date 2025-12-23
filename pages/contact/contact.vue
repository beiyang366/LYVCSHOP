<!-- 联系我们 -->
<template>
	<view class="contact">
		<image class="img" src="https://cdn.pixabay.com/photo/2024/03/28/16/44/woman-8661313_1280.jpg"></image>
		<view class="info">
			<view @click="phone">联系电话：400-888-8888（点击拨打）</view>
			<view>校区地址：山东省临沂市香港路与李公河路交汇处(临沂职业学院经开校区)</view>
		</view>
		<!-- 请求腾讯地图API -->
		<map class="map" :scale="scale" :longitude='longitude' :latitude='latitude' :markers="markers"></map>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				scale: 10,
				longitude: 118.423533,
				latitude: 34.988524,
				markers: [{
					longitude: 118.423533,
					latitude: 34.988524,
					iconPath: '../../static/logo.jpg',
					width:50,
					height:50
				}]

			}
		},
		methods: {
			phone(){
				uni.makePhoneCall({
					phoneNumber:'400=888-8888'
				})
			}

		}
	}
</script>

<style lang="scss">
	.img {
		width: 100%;
		height: 266px;
	}

	.info {
		padding: 10rpx 20rpx;
		font-size: 30rpx;

		view {
			line-height: 60rpx;
			border-bottom: 1px solid #eee;
		}
	}

	.map {
		width: 750px;
		height: 750px;
	}
</style>