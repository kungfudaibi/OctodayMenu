<template>
  <view class="page">
    <view class="title-row">
      <image class="title-icon" src="/static/tabbar/list.png" mode="aspectFit" />
      <text class="page-title">详情</text>
    </view>

    <view class="card">
      <text class="title">{{ restaurant?.name || '餐厅详情' }}</text>
      <text class="muted" v-if="restaurant?.window_number">窗口：{{ restaurant.window_number }}</text>
      <text class="muted" v-if="restaurant?.location">位置：{{ restaurant.location }}</text>
    </view>

    <view class="card">
      <text class="section-title">菜品</text>
      <text v-if="dishes.length === 0" class="muted">暂无菜品</text>
      <view v-else class="list">
        <view v-for="dish in dishes" :key="dish.id" class="list-item tappable" @click="goDish(dish.id)">
          <text class="dish-name">{{ dish.name }}</text>
          <text class="dish-price" v-if="dish.price !== null && dish.price !== undefined">¥{{ dish.price }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { ref } from 'vue';
import { onLoad } from '@dcloudio/uni-app';
import { getRestaurantById } from '@/common/api/restaurants';

export default {
  setup() {
    const restaurant = ref(null);
    const dishes = ref([]);

    const fetchRestaurant = async (id) => {
      try {
        const res = await getRestaurantById(id);
        restaurant.value = res.data?.data || null;
        dishes.value = restaurant.value?.dishes || [];
      } catch (err) {
        uni.showToast({ title: '加载失败', icon: 'none' });
      }
    };

    const goDish = (id) => {
      uni.navigateTo({ url: `/pages/list/dish-detail?id=${id}` });
    };

    onLoad((query) => {
      const id = query?.id;
      if (!id) {
        uni.showToast({ title: '缺少参数', icon: 'none' });
        return;
      }
      fetchRestaurant(id);
    });

    return {
      restaurant,
      dishes,
      goDish,
    };
  },
};
</script>

<style scoped>
.title {
  display: block;
  font-size: 36rpx;
  font-weight: 700;
  margin-bottom: 10rpx;
}
.dish-name {
  font-weight: 500;
}

.dish-price {
  color: #666;
  font-size: 24rpx;
}
</style>