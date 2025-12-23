<!-- 会员页面 -->
<template>
	<view class="content">
		<view>
			<view class="head">
				<view class="head1">
					<image src="../../static/3.jpg" style="width:100px;height: 100px;border-radius: 50px;"></image>
				</view>
				<view class="head-title">
					<view class="name" style="font-size: 25px;">大聪明呀！</view>
					<view class="sex" style="font-size: 20px;">账号：960321441</view>
					<view><uni-tag class="tag" text="SVIP" type="warning" /> <uni-tag class="tag" text="88VIP"
							custom-style="background-color: #020107;  color: #ff8800;" /> <uni-tag class="tag"
							text="实力买家" custom-style="background-color: #040200;  color: #e5ff38;" /></view>
				</view>
			</view>
			<view class="my-up">
				<view>
					<view class="my-size">我的余额（￥）</view>
					<view class="my-title">{{'23456789.12 '}}</view>
				</view>
				<view class="money">
					<uni-icons type="wallet-filled" size="77px"></uni-icons>
				</view>
			</view>

			<view>
				<view class="version">
					<view class="title">当前版本:</view>
					<view class="versions">8.08.08(已是最新版本)</view>
					<uni-icons type="vip-filled" size="30px"></uni-icons>
				</view>
				<view class="version2" @click="login()">
					<view>注销或切换用户</view>
					<uni-icons type="staff-filled" size="30px"></uni-icons>
				</view>
			</view>
		</view>
		<!-- 悬浮窗按钮扩展组件 -->
		<uni-fab ref="fab" :pattern="pattern" :content="content" :horizontal="horizontal" :vertical="vertical"
			:direction="direction" @trigger="trigger" @fabClick="fabClick" />
	</view>
</template>

<script>
	export default {
		data() {
			return {



			}
		},
		methods: {
			login() {
				uni.showModal({
					title: '提示',
					content: '您确定要退出并注销当前用户吗？',
					success: function(res) {
						if (res.confirm) {
							console.log('用户点击确定');
							uni.navigateTo({
								url: "/pages/login/login"
							})
						} else if (res.cancel) {
							console.log('用户点击取消');
						}
					}
				});
			}
		}
	}
</script>

<style lang="scss">
	.title {
		width: 100%;
		height: 100%;
	}

	.version {
		background-color: #FFF;
		padding: 15px;
		display: flex;
		justify-content: space-between;
		margin: 30px 0px 20px 0px;
	}

	.version2 {
		background-color: #ffffff;
		padding: 15px;
		display: flex;
		justify-content: space-between;
	}

	.versions {
		padding-left: 150px;
		width: 100%;
		height: 100%;
		color: #9c9c9c;
		display: flex;
		justify-content: center;
	}

	.head {
		display: flex;
		padding: 20px;
		padding-top: 20px;

		.head-title {
			padding: 7px;
			padding-left: 44px;
		}
	}

	.content {
		background-color: #e48888;
		height: 100vh;

		image {
			width: 60rpx;
			height: 60rpx;
		}
	}

	.image {
		padding: 20rpx;
	}

	.my-up {
		background-color: #FFF;
		padding: 40rpx;
		border-radius: 50rpx;
		display: flex;
		justify-content: space-between;
		padding-top: 20px;
		margin: 30px 10px 100px 10px;

		.my-size {
			font-size: 45rpx;
			color: #666;
		}

		.my-title {
			font-size: 25px;
			color: #000;
			line-height: 80rpx;
			font-weight: 180rpx;
			width: 180rpx;
			white-space: nowrap;
			overflow: hidden;
			text-overflow: ellipsis;
		}
	}

	.sex {
		color: #333;
		font-size: 40rpx;
	}
</style>