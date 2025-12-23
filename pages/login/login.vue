<!-- 作者：北洋北北 -->
<template>
	<view class="content">
		<view class="logo">
			<image src="../../static/logo.jpg"></image>
		</view>
		<view class="type">账号密码登录</view>
		<view class="tips">欢迎使用临沂职业学院网上商城</view>
		<view class="login-page">
			<form>
				<!-- 标题栏组件 -->
				<uni-section title="手机号码" type="line" padding>
					<!-- 增强输入框组件 -->
					<uni-easyinput class="uni-mt-5" trim="all" v-model="username" placeholder="请输入手机号码"></uni-easyinput>
				</uni-section>
				<uni-section title="输入密码" type="line" padding>
					<uni-easyinput type="password" v-model="password" placeholder="请输入密码"></uni-easyinput>
				</uni-section>
				<view class="button">
					<button :disabled='disabled' type="primary" @click="login">登录</button>
				</view>
			</form>
		</view>
		<view>
			<view class="chenk">
				<!-- 内置组件 -->
				<checkbox-group @change="checkboxChange">
					<checkbox value="option1"></checkbox>
					<text class="tips">我已阅读并同意<text class="link" @click="toProtocal">《用户隐私政策》</text></text>
				</checkbox-group>

			</view>
		</view>
		<uni-section title="距离小程序下一次更新还有" type="circle" title-font-size="25" padding title-color="#0055ff">
			<!-- 倒计时扩展组件 -->
			<uni-countdown :font-size="30" :day="88" :hour="8" :minute="30" :second="0" color="#ffffff"
				background-color="#00aaff" />
		</uni-section>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				disabled: true,
				form:{
					username: '960321441',
					password: 'xinxi123'
				}

			}
		},
		onReady() {

		},
		onLoad() {

		},
		methods: {
			login() {
				console.log(this.username)
				console.log(this.password)
				if(this.username==this.form.username & this.password==this.form.password){
					uni.showModal({
					      title: '验证通过,点击确认进入商城首页（数据已预加载...）',
					      content: '温馨提示：进入商城后请合理购物理性消费，擦亮双眼谨防上当受骗，切勿与商家进行线下交易',
					      success: function (res) {
					        if (res.confirm) {
					          console.log('用户点击确定');
							  uni.switchTab({
							  	url:'/pages/index/index'
							  })
					        } else if (res.cancel) {
					          console.log('用户点击取消');
					        }
					      }
					    });
				}else{
					uni.showModal({
					      title: '提示',
					      content: '用户名或密码错误，请重新输入或退出',
					      success: function (res) {
					        if (res.confirm) {
					          console.log('用户点击确定');
					        } else if (res.cancel) {
					          console.log('用户点击取消');
					        }
					      }
					    });
					console.log("错误")
				}
			},

			toProtocal(url) {
				uni.navigateTo({
					url: '/pages/protocal'
				})
			},
			// 勾选版权协议
			checkboxChange(e) {
				if (this.disabled) {
					this.disabled = false
				}else{
					this.disabled = true
				}
			},
		}
	}
</script>

<style lang="scss" scoped>
	.content {
		padding: 60rpx // height: 100vh;
	}

	page {
		background-color: #ffffff;
	}

	.logo {
		display: flex;
		align-items: center;
		justify-content: center;
		height: 100%;
		width: 100%;
		image{
			width: 233px;
			height: 233px;
		}
	}


	.type {
		font-size: 46rpx;
		margin-top: 80rpx;
		margin-bottom: 20rpx;
		color: #000;
	}

	.tips {
		color: #616f6b;
	}

	.chenk {
		line-height: 100px;
	}

	.button {
		line-height: 44px;
	}
</style>