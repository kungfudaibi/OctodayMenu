<template>
  <view class="page">
    <view class="title-row">
      <image class="title-icon" src="/static/tabbar/list.png" mode="aspectFit" />
      <text class="page-title">菜品</text>
    </view>

    <view class="card">
      <text class="title">{{ dish.name || '菜品详情' }}</text>
      <text class="muted" v-if="dish.restaurant?.name">餐厅：{{ dish.restaurant.name }}</text>
      <text class="muted" v-if="dish.price !== null && dish.price !== undefined">价格：¥{{ dish.price }}</text>
      <text class="muted" v-if="dish.original_price_text">备注：{{ dish.original_price_text }}</text>
    </view>
  </view>
</template>

<script>
import { ref } from 'vue';
import { onLoad } from '@dcloudio/uni-app';
import { fetchDishById } from '@/common/api/dishes';

export default {
  setup() {
    const dish = ref({});

    const fetchDish = async (id) => {
      try {
        const res = await fetchDishById(id);
        dish.value = res.data?.data || {};
      } catch (err) {
        uni.showToast({ title: '加载失败', icon: 'none' });
      }
    };

    onLoad((query) => {
      const id = query?.id;
      if (!id) {
        uni.showToast({ title: '缺少参数', icon: 'none' });
        return;
      }
      fetchDish(id);
    });

    return {
      dish,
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
</style>