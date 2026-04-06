<template>
  <view class="page">
    <view class="title-row">
      <image class="title-icon" src="/static/tabbar/list.png" mode="aspectFit" />
      <text class="page-title">餐厅</text>
    </view>

    <view class="card">
      <text class="section-title">筛选</text>

      <view class="filters">
        <text class="filter-label muted">校区</text>
        <view class="chip-row">
          <view class="chip" :class="{ active: campus === '' }" @click="setCampus('')">全部</view>
          <view v-for="c in campuses" :key="c" class="chip" :class="{ active: campus === c }" @click="setCampus(c)">{{ c }}</view>
        </view>

        <text class="filter-label muted">楼层</text>
        <view class="chip-row">
          <view class="chip" :class="{ active: floor === '' }" @click="setFloor('')">全部</view>
          <view v-for="f in floors" :key="f" class="chip" :class="{ active: floor === f }" @click="setFloor(f)">{{ f }}楼</view>
        </view>
      </view>
    </view>

    <view class="card">
      <text v-if="loading" class="muted">加载中...</text>
      <text v-else-if="filteredRestaurants.length === 0" class="muted">暂无数据</text>
      <view v-else class="list">
        <view v-for="item in filteredRestaurants" :key="item.id" class="list-item tappable" @click="goDetail(item.id)">
          <view class="left">
            <text class="name">{{ item.name }}</text>
            <text class="meta">{{ metaText(item) }}</text>
          </view>
          <text class="arrow">›</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { computed, ref } from 'vue';
import { onShow } from '@dcloudio/uni-app';
import { getRestaurants } from '@/common/api/restaurants';

export default {
  setup() {
    const restaurants = ref([]);
    const loading = ref(false);

    const campus = ref('');
    const floor = ref('');

    const campuses = computed(() => {
      const set = new Set();
      for (const r of restaurants.value) {
        if (r?.campus) set.add(r.campus);
      }
      return Array.from(set);
    });

    const floors = computed(() => {
      const set = new Set();
      for (const r of restaurants.value) {
        if (r?.floor !== null && r?.floor !== undefined && r.floor !== '') set.add(String(r.floor));
      }
      return Array.from(set).sort();
    });

    const filteredRestaurants = computed(() => {
      return restaurants.value.filter((r) => {
        const okCampus = !campus.value || r?.campus === campus.value;
        const okFloor = !floor.value || String(r?.floor) === floor.value;
        return okCampus && okFloor;
      });
    });

    const fetchRestaurants = async () => {
      try {
        loading.value = true;
        const response = await getRestaurants({ page: 1, limit: 100 });
        restaurants.value = response.data?.data?.restaurants || [];
      } catch (error) {
        console.error('Failed to fetch restaurants:', error);
        uni.showToast({ title: '加载失败', icon: 'none' });
      } finally {
        loading.value = false;
      }
    };

    const goDetail = (id) => {
      uni.navigateTo({ url: `/pages/list/detail?id=${id}` });
    };

    const metaText = (item) => {
      const parts = [];
      if (item?.campus) parts.push(item.campus);
      if (item?.floor !== null && item?.floor !== undefined && item.floor !== '') parts.push(`${item.floor}楼`);
      if (item?.window_number) parts.push(`${item.window_number}号窗口`);
      return parts.join(' · ') || '—';
    };

    const setCampus = (v) => {
      campus.value = v;
    };
    const setFloor = (v) => {
      floor.value = v;
    };

    onShow(() => {
      fetchRestaurants();
    });

    return {
      restaurants,
      loading,
      goDetail,
      campus,
      floor,
      campuses,
      floors,
      filteredRestaurants,
      metaText,
      setCampus,
      setFloor,
    };
  },
};
</script>

<style scoped>
.name {
  font-weight: 600;
}

.meta {
  color: #666;
  font-size: 24rpx;
}

.filters {
  margin-top: 8rpx;
}

.filter-label {
  display: block;
  margin: 10rpx 0;
}

.chip-row {
  display: flex;
  flex-wrap: wrap;
}

.chip {
  padding: 10rpx 18rpx;
  border: 1px solid #ddd;
  border-radius: 999rpx;
  margin-right: 12rpx;
  margin-bottom: 12rpx;
  font-size: 24rpx;
  color: #333;
  background: #fff;
}

.chip.active {
  border-color: #007AFF;
  color: #007AFF;
}

.left {
  flex: 1;
}

.arrow {
  color: #bbb;
  font-size: 36rpx;
  line-height: 1;
}
</style>