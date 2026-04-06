<template>
  <view class="grid-container">
    <text class="title">Grid Page</text>
    <view class="grid">
      <view class="grid-item" v-for="item in items" :key="item.id">
        <text>{{ item.name }}</text>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      items: [
        { id: 1, name: 'Item 1' },
        { id: 2, name: 'Item 2' },
        { id: 3, name: 'Item 3' },
        { id: 4, name: 'Item 4' },
      ],
    };
  },
};
</script>

<style scoped>
.grid-container {
  padding: 20px;
}

.title {
  font-size: 24px;
  margin-bottom: 20px;
}

.grid {
  display: flex;
  flex-wrap: wrap;
}

.grid-item {
  width: 48%;
  margin: 1%;
  padding: 10px;
  background-color: #f0f0f0;
  border-radius: 5px;
  text-align: center;
}
</style>