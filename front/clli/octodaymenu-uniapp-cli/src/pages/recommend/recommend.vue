<template>
  <view class="page">
    <view class="title-row">
      <image class="title-icon" src="/static/tabbar/grid.png" mode="aspectFit" />
      <text class="page-title">吃什么</text>
    </view>

    <view class="card">
      <view class="btn-row">
        <button size="mini" type="primary" @click="fetchRecommendations" :disabled="loading">刷新</button>
      </view>
      <text v-if="hint" class="muted">{{ hint }}</text>

      <view class="list">
        <view
          v-for="(item, index) in recommendations"
          :key="index"
          class="list-item tappable"
          @click="goRestaurant(item.restaurant?.id)"
        >
          <view class="left">
            <text class="dish">{{ item.dish?.name || '未知菜品' }}</text>
            <text class="meta">{{ item.restaurant?.location || item.restaurant?.name || '未知餐厅' }}</text>
            <text class="reason" v-if="item.reason">{{ item.reason }}</text>
          </view>
          <text class="score" v-if="item.match_score">{{ item.match_score }}</text>
          <text class="arrow">›</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { ref } from 'vue';
import { onShow } from '@dcloudio/uni-app';
import { getRecommendations } from '@/common/api/recommendations';

export default {
  setup() {
    const recommendations = ref([]);
    const loading = ref(false);
    const hint = ref('');

    const fetchRecommendations = async () => {
      try {
        loading.value = true;
        hint.value = '';
        const response = await getRecommendations({ limit: 10, exclude_tried: true });
        recommendations.value = response.data?.data?.recommendations || [];
        if (recommendations.value.length === 0) {
          hint.value = '暂无推荐（可能还没有偏好/历史数据）';
        }
      } catch (error) {
        const status = error?.response?.status;
        if (status === 401) {
          hint.value = '需要登录后才能获取推荐';
          uni.showToast({ title: '请先登录', icon: 'none' });
        } else {
          hint.value = '获取推荐失败';
          uni.showToast({ title: '获取失败', icon: 'none' });
        }
      } finally {
        loading.value = false;
      }
    };

    const goRestaurant = (restaurantId) => {
      if (!restaurantId) {
        uni.showToast({ title: '缺少餐厅信息', icon: 'none' });
        return;
      }
      uni.navigateTo({ url: `/pages/list/detail?id=${restaurantId}` });
    };

    onShow(() => {
      fetchRecommendations();
    });

    return {
      recommendations,
      loading,
      hint,
      fetchRecommendations,
      goRestaurant,
    };
  },
};
</script>

<style scoped>
.left {
	flex: 1;
}

.dish {
  display: block;
  font-weight: 600;
  margin-bottom: 6rpx;
}

.meta {
  display: block;
  color: #666;
  font-size: 24rpx;
  margin-bottom: 6rpx;
}

.reason {
  display: block;
  font-size: 24rpx;
  color: #666;
}

.score {
	color: #666;
	font-size: 24rpx;
}

.arrow {
  color: #bbb;
  font-size: 36rpx;
  line-height: 1;
  margin-left: 12rpx;
}
</style>