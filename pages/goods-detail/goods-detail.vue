<!-- 商品详情页 -->
<template>
	<view class="content" v-for="item in goods">
		<!-- 滑块 -->
		<swiper indicator-dots>
			<swiper-item>
				<image :src="item.goods_small_logo"></image>
			</swiper-item>
			<swiper-item>
				<image src="https://kkimgs.yisou.com/ims?kt=url&at=ori&key=aHR0cHM6Ly9zbnMtaW1nLXFjLnhoc2Nkbi5jb20vMTAwMGcwMDgyNjQ5dGFvNmZtMDZnNW5zYXE3amc4b3FmYmc0ODc2bw==&sign=yx:41M2hu2aT2M1kFdeW14H95UHWpw=&tv=0_0"></image>
			</swiper-item>
			<swiper-item>
				<image src="https://s1.aigei.com/prevfiles/6eaa102496aa40e68548d134dd0f2c55.gif?e=2051020800&token=P7S2Xpzfz11vAkASLTkfHN7Fw-oOZBecqeJaxypL:yQkYPd0E83uN8zNCCAH61fMR-Cs="></image>
			</swiper-item>
		</swiper>
		
		<uni-tag class="ziying" text="自营" type="error" />
		<uni-tag class="baoyou" text="包邮" type="success" />
		<uni-tag text="买贵必赔" type="warning" />
		
		<view class="box1">
			<view class="price">
				<text>￥{{item.goods_price}}</text>
				<text>￥9999</text>
			</view>
			<view class="goods_name">
				{{item.goods_name}}
			</view>
		</view>
		<view class="line"></view>
		<view class="box2">
			<view>货号:{{item.add_time}}</view>
			<view>库存:{{item.goods_id}}件</view>
		</view>
		<view class="line"></view>
		<view class="pingjia">客 户 评 价</view>
		<!-- 列表组件 -->
		<uni-list-chat :avatar-circle="true" title="月亮满了" avatar="/static/1.jpg" note="评论:[图片],[图片],[图片]创维电视真的惊艳到我！4K画质超清晰，色彩鲜活，看电影就像在影院。智能语音反应快，找节目超方便。外观简约大气，放在客厅瞬间提升档次，买它不亏！" time="2020-02-02 20:20" >
			<uni-rate :readonly="true" allow-half :value="3.5" />
		</uni-list-chat>
		<uni-list-chat :avatar-circle="true" title="R O S E" avatar="/static/2.jpg" note="评论: 创维电视的音效绝了，杜比全景声让我仿佛置身现场。画面细节丰富，暗处亮处都清晰可见。操作流畅，资源丰富，老人小孩都会用，全家人都爱！" time="2024-08-08 08:08" >
			<uni-rate :readonly="true" allow-half :value="4.5" />
		</uni-list-chat>
		<uni-list-chat :avatar-circle="true" title="临沂职业学院采购部" avatar="/static/logo.jpg" note="评论:一共采购了10023台用于教室教学,这款创维电视性价比超高！画质出众，8K 分辨率带来极致视觉享受。外观精致，窄边框超有科技感。用了一段时间，性能稳定，强烈推荐！ " time="2025-01-01 18:28" >
			<uni-rate :readonly="true" allow-half :value="5.0" />
		</uni-list-chat>
		<view class="line"></view>
		<view class="box3">
			<view class="tit">详 情 介 绍</view>
			<view class="content1">
				<text>创维电视机：卓越科技，畅享视听盛宴一、超高清画质
创维电视配备 4K 甚至 8K 分辨率屏幕，像素点密集，画面细腻逼真。如创维 Q 系列，采用 OLED 自发光技术，每个像素可独立控光，黑场深邃纯净，亮部色彩鲜艳，还原真实世界色彩。
二、智能系统
搭载酷开智能系统，界面简洁，操作便捷。支持语音交互，通过语音指令快速搜片、调音量、查天气等。且内置海量影视、教育、娱乐资源，满足全家不同需求。
三、音响效果
配备高品质音响系统，如创维高端机型采用杜比全景声技术，声音全方位萦绕，营造沉浸式音效，无论是大片震撼场面还是音乐细腻旋律，都能完美呈现。
四、外观设计
设计简约时尚，窄边框设计，屏占比高，视觉沉浸感强。金属材质机身，质感十足，可融入各种家居风格。</text>
			</view>
		</view>
		<view class="line"></view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				id:0,
				goods:[]
			}
		},
		methods: {
			getgood(){
				uni.request({
					url:"https://api-hmugo-web.itheima.net/api/public/v1/goods/search",
					method:'GET',
					success :res => {
						console.log(res.data.message)
						this.goods =res.data.message.goods
					}
				})
			}
			
		},
		
		onLoad(options) {
			console.log(options)
			this.id = options.goods_id
			this.getgood()
		}
		
		
		
	}
</script>

<style lang="scss">
	
	.baoyou {
		padding-right: 10px;
		margin-right: 5px;
		margin-left: 5px;
	}
	.ziying{
		padding-left: 10px;
		margin-left: 20px;
	}
	
	.pingjia{
		font-size: 20px;
		display: flex;
		justify-content: center;
		color: #b24b41;
	}
	.content{
		swiper{
			height: 700rpx;
			image{
				width: 100%;
				height: 100%;
			}
		}
	}
	.box1{
		padding: 10px;
		.price{
			font-size: 40rpx;
			line-height: 80rpx;
			color: #ff0000;
			text:nth-child(2){
				color: #ccc;
				font-size: 30rpx;
				text-decoration: line-through;
				margin-left: 20rpx;
			}
		}
		.goods_name{
			font-size: 32rpx;
			line-height: 60rpx;
		}
	}
	.box2{
		padding: 0 10px;
		font-size: 32rpx;
		line-height: 60rpx;
	}
	.box3{
		.tit{
			font-size: 32rpx;
			padding-left:10px;
			border-bottom:1px solid #eee ;
			line-height: 70rpx;
			display: flex;
			justify-content: center;
			color: #ba5d4b;
		}
		.content1{
			padding: 10rpx;
			font-size: 28rpx;
			color:#333;
		}
	}
	.line{
		height: 15rpx;
		width: 750rpx;
		background-color: #eee;
	}

</style>
