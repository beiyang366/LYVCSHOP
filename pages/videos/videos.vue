<template>
	<view >
		<uni-card style="background-color: #70181b;" class="card" :is-shadow="false" is-full v-for="item in video">
			<!-- video内置组件 -->
			<video style="width: 500px;" id="myVideo" :src="item.video"
				@error="videoErrorCallback" :danmu-list="danmuList" enable-danmu danmu-btn controls></video>
				<view class="title">
					<view>{{item.title}}</view>
				</view>
		</uni-card>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				video: [{
						video: "https://vod.300hu.com/vod/product/1277290149/21852/1087_5000_1_6c3c4d2e7_f.mp4?source=1&h265=1088_3000_1_0f0a18d78_f.mp4",
						title:"安吉尔玉龙Pro1200G"
					},
					{
						video: "https://vod.300hu.com/vod/product/194c1a8c-0f91-4b23-a6b9-ab50aba91215/1087_964_1_84fa94b4f_f.mp4?source=1&h265=1088_964_1_aeeecbabb_f.mp4",
						title:"佳能EOS-1D X Mark III"
					},
					{
						video: "https://vod.300hu.com/vod/product/1221972840/21852/1087_5000_1_184293f8d_f.mp4?source=1&h265=1088_3000_1_ff58b8f47_f.mp4",
						title:"华为MatePad Pro 13.2英寸2025款"
					},
					{
						video: "https://jvod.300hu.com/vod/product/1620900065/21852/2fca20d366194db380e3a3d94038ba1f.mp4",
						title:"拯救者Y700 2025平板电脑"
					},
					{
						video: "https://vod.300hu.com/24/4c1f7a6atransbjngwcloud1oss/78fc0903903963061672521729/1097_5000_1_149235878_f.mp4?source=1&h265=1088_3000_1_4aefe77c0_f.mp4",
						title:"三星 980·Pro"
					},
					{
						video: "https://jvod.300hu.com/vod/product/1610903230/21852/8fb9d5eb6c4d4e8e8c9083084195146e.mp4",
						title:"鸭鸭情侣羽绒服"
					},
					{
						video: "https://jvod.300hu.com/vod/product/1530426596/21852/39dcf16017b1484a8dd80d23d4d69cb6.mp4",
						title:"路易威登新款包包"
					},
					{
						video: "https://vod.300hu.com/vod/product/7fb8d944-8633-41dd-86a6-7edbc5475b21/1087_5000_1_620099ddc_f.mp4?source=1&h265=1088_3000_1_b3cb23e54_f.mp4",
						title:"耐克 Air Force 1"
					},
					{
						video: "https://vod.300hu.com/vod/product/1381031857/21852/1087_3000_1_8f0418cc9_f.mp4?source=1&h265=1088_2000_1_254067f6c_f.mp4",
						title:"五粮液普五第八代"
					}
				]

			}
		},
		methods: {

		}
	}
</script>

<style lang="scss">
	.card{
		display: flex;
		justify-content: center;
	}
	.title{
		background-color: #70181b;
		color: #ffff00;
		display: flex;
		justify-content: center;
		font-size: 25px;
	}

</style>