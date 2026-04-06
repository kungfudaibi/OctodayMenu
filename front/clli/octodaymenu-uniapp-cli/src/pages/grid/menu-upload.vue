<template>
  <view class="page">
    <view class="title-row">
      <image class="title-icon" src="/static/tabbar/grid.png" mode="aspectFit" />
      <text class="page-title">图像识别</text>
    </view>

    <view class="card">
      <text class="section-title">图片</text>
      <view class="btn-row">
        <button size="mini" type="primary" @click="chooseImage">选择图片</button>
        <button size="mini" @click="doUpload" :disabled="!imagePath || loading">开始识别</button>
        <button size="mini" @click="fetchResult" :disabled="!uploadId || loading">查询结果</button>
      </view>

      <text v-if="!token" class="muted">需要先在“我的”登录后才能上传识别</text>

      <view v-if="imagePath" class="preview">
        <image class="preview-img" :src="imagePath" mode="widthFix" />
        <text class="muted">路径：{{ imagePath }}</text>
        <text class="muted" v-if="imageSize">大小：{{ imageSize }} KB</text>
      </view>

      <text v-if="statusText" class="muted">状态：{{ statusText }}</text>
      <text v-if="uploadId" class="muted">upload_id：{{ uploadId }}</text>
    </view>

    <view v-if="result" class="card">
      <text class="section-title">识别结果</text>
      <text class="muted" v-if="result.status">任务：{{ result.status }}</text>

      <view v-if="result.restaurant" class="block">
        <text class="sub-title">餐厅</text>
        <text class="muted">{{ restaurantText(result.restaurant) }}</text>
      </view>

      <view v-if="Array.isArray(result.dishes)" class="block">
        <text class="sub-title">菜品</text>
        <text v-if="result.dishes.length === 0" class="muted">暂无菜品</text>
        <view v-else class="list">
          <view v-for="(d, idx) in result.dishes" :key="idx" class="list-item">
            <view class="left">
              <text class="name">{{ d.name || '未知菜品' }}</text>
              <text class="meta" v-if="d.confidence !== undefined && d.confidence !== null">置信度：{{ formatConfidence(d.confidence) }}</text>
            </view>
            <text class="price" v-if="d.price !== undefined && d.price !== null">¥{{ d.price }}</text>
          </view>
        </view>
      </view>

      <text v-if="result.error" class="muted">错误：{{ result.error }}</text>
    </view>
  </view>
</template>

<script>
import { ref } from 'vue';
import { onShow } from '@dcloudio/uni-app';
import { getToken } from '@/common/userStore';
import { uploadMenuImage, getMenuResult } from '@/common/api/upload';

export default {
  setup() {
    const token = ref('');
    const imagePath = ref('');
    const imageSize = ref('');

    const uploadId = ref('');
    const statusText = ref('');
    const loading = ref(false);
    const result = ref(null);

    const syncToken = () => {
      token.value = getToken();
    };

    const chooseImage = async () => {
      try {
        const res = await uni.chooseImage({ count: 1 });
        const path = res.tempFilePaths && res.tempFilePaths[0];
        imagePath.value = path || '';

        const fileInfo = res.tempFiles && res.tempFiles[0];
        if (fileInfo && fileInfo.size) {
          imageSize.value = Math.round(fileInfo.size / 1024);
        } else {
          imageSize.value = '';
        }

        uploadId.value = '';
        statusText.value = '';
        result.value = null;
      } catch (e) {
        // user cancelled
      }
    };

    const doUpload = async () => {
      if (!token.value) {
        uni.showToast({ title: '请先登录', icon: 'none' });
        return;
      }
      if (!imagePath.value) {
        uni.showToast({ title: '请先选择图片', icon: 'none' });
        return;
      }
      try {
        loading.value = true;
        statusText.value = '上传中...';
        const res = await uploadMenuImage({ filePath: imagePath.value, token: token.value });
        if (res.statusCode !== 200 || !res.data?.success) {
          const msg = res.data?.error?.message || '上传失败';
          statusText.value = msg;
          uni.showToast({ title: msg, icon: 'none' });
          return;
        }
        uploadId.value = res.data?.data?.upload_id || '';
        statusText.value = res.data?.data?.status || 'processing';
        uni.showToast({ title: '已提交识别', icon: 'success' });
      } catch (e) {
        statusText.value = '上传失败';
        uni.showToast({ title: '上传失败', icon: 'none' });
      } finally {
        loading.value = false;
      }
    };

    const fetchResult = async () => {
      if (!token.value) {
        uni.showToast({ title: '请先登录', icon: 'none' });
        return;
      }
      if (!uploadId.value) {
        uni.showToast({ title: '请先提交识别', icon: 'none' });
        return;
      }
      try {
        loading.value = true;
        const res = await getMenuResult(uploadId.value);
        const data = res.data?.data;
        result.value = data || null;
        statusText.value = data?.status || '';
        if (data?.status === 'processing') {
          uni.showToast({ title: '识别中...', icon: 'none' });
        } else if (data?.status === 'completed') {
          uni.showToast({ title: '识别完成', icon: 'success' });
        }
      } catch (e) {
        const status = e?.response?.status;
        if (status === 401) {
          uni.showToast({ title: '登录已过期', icon: 'none' });
        } else {
          uni.showToast({ title: '查询失败', icon: 'none' });
        }
      } finally {
        loading.value = false;
      }
    };

    const restaurantText = (r) => {
      if (!r) return '-';
      const parts = [];
      if (r.name) parts.push(r.name);
      if (r.window_number) parts.push(`${r.window_number}号窗口`);
      if (r.floor) parts.push(`${r.floor}楼`);
      if (r.window) parts.push(`${r.window}号窗口`);
      if (r.location) parts.push(r.location);
      return parts.join(' · ');
    };

    const formatConfidence = (v) => {
      const num = Number(v);
      if (Number.isNaN(num)) return String(v);
      return num.toFixed(2);
    };

    onShow(() => {
      syncToken();
    });

    return {
      token,
      imagePath,
      imageSize,
      uploadId,
      statusText,
      loading,
      result,
      chooseImage,
      doUpload,
      fetchResult,
      restaurantText,
      formatConfidence,
    };
  },
};
</script>

<style scoped>
.preview {
	margin-top: 16rpx;
}

.preview-img {
	width: 100%;
	border-radius: 12rpx;
	border: 1px solid #eee;
}

.block {
	margin-top: 16rpx;
}

.sub-title {
	display: block;
	font-weight: 600;
	margin-bottom: 10rpx;
}

.left {
	flex: 1;
}

.name {
	display: block;
	font-weight: 500;
}

.meta {
	display: block;
	color: #666;
	font-size: 24rpx;
}

.price {
	color: #333;
	font-size: 24rpx;
}
</style>