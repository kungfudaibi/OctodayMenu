<template>
  <view class="page">
    <view class="title-row">
      <image class="title-icon" src="/static/tabbar/me.png" mode="aspectFit" />
      <text class="page-title">我的</text>
    </view>

    <view v-if="!token" class="card">
      <text class="section-title">登录 / 注册</text>
      <input class="input" v-model="email" placeholder="邮箱" />
      <input class="input" v-model="password" placeholder="密码" password />
      <input class="input" v-model="nickname" placeholder="昵称（注册用）" />

      <view class="btn-row">
        <button size="mini" type="primary" @click="doLogin" :disabled="loading">登录</button>
        <button size="mini" @click="doRegister" :disabled="loading">注册</button>
      </view>
      <text class="muted">推荐/收藏/历史等接口需要登录</text>
    </view>

    <view v-else class="card">
      <text class="section-title">已登录</text>
      <text class="line muted">昵称：{{ user?.nickname || user?.username || '-' }}</text>
      <text class="line muted">邮箱：{{ user?.email || '-' }}</text>
      <view class="btn-row">
        <button size="mini" @click="refresh" :disabled="loading">刷新</button>
        <button size="mini" type="primary" @click="goRecognition" :disabled="loading">图像识别</button>
        <button size="mini" type="warn" @click="doLogout" :disabled="loading">退出</button>
      </view>
    </view>

    <view v-if="token" class="card">
      <text class="section-title">我的收藏</text>
      <text v-if="favorites.length === 0" class="muted">暂无收藏</text>
      <view v-else class="list">
        <view v-for="item in favorites" :key="item.id" class="list-item">
          <text class="name">{{ item.dish?.name || '未知菜品' }}</text>
          <text class="meta">{{ item.restaurant?.name || '' }}</text>
        </view>
      </view>
    </view>

    <view v-if="token" class="card">
      <text class="section-title">浏览历史</text>
      <text v-if="history.length === 0" class="muted">暂无历史</text>
      <view v-else class="list">
        <view v-for="item in history" :key="item.id" class="list-item">
          <text class="name">{{ item.dish?.name || '未知菜品' }}</text>
          <text class="meta">{{ item.restaurant?.name || '' }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { ref } from 'vue';
import { onShow } from '@dcloudio/uni-app';
import { loginByEmail, registerByEmail } from '@/common/api/auth';
import { getFavorites, getHistory } from '@/common/api/user';
import { getToken, setToken, clearToken, getUser, setUser, clearUser } from '@/common/userStore';

export default {
  setup() {
    const email = ref('');
    const password = ref('');
    const nickname = ref('');

    const token = ref('');
    const user = ref(null);

    const favorites = ref([]);
    const history = ref([]);
    const loading = ref(false);

    const syncFromStorage = () => {
      token.value = getToken();
      user.value = getUser();
    };

    const loadAuthedData = async () => {
      if (!token.value) return;
      try {
        loading.value = true;
        const [favRes, hisRes] = await Promise.all([
          getFavorites({ page: 1, limit: 10 }),
          getHistory({ page: 1, limit: 10 }),
        ]);
        favorites.value = favRes.data?.data?.favorites || [];
        history.value = hisRes.data?.data?.history || [];
      } catch (err) {
        const status = err?.response?.status;
        if (status === 401) {
          clearToken();
          clearUser();
          syncFromStorage();
          favorites.value = [];
          history.value = [];
          uni.showToast({ title: '登录已过期', icon: 'none' });
        } else {
          uni.showToast({ title: '加载失败', icon: 'none' });
        }
      } finally {
        loading.value = false;
      }
    };

    const doLogin = async () => {
      if (!email.value || !password.value) {
        uni.showToast({ title: '请输入邮箱和密码', icon: 'none' });
        return;
      }
      try {
        loading.value = true;
        const res = await loginByEmail({ email: email.value, password: password.value });
        const t = res.data?.data?.token;
        const u = res.data?.data?.user;
        if (!t) {
          uni.showToast({ title: '登录失败', icon: 'none' });
          return;
        }
        setToken(t);
        setUser(u || null);
        syncFromStorage();
        uni.showToast({ title: '登录成功', icon: 'success' });
        await loadAuthedData();
      } catch (err) {
        const msg = err?.response?.data?.error?.message || '登录失败';
        uni.showToast({ title: msg, icon: 'none' });
      } finally {
        loading.value = false;
      }
    };

    const doRegister = async () => {
      if (!email.value || !password.value || !nickname.value) {
        uni.showToast({ title: '请输入邮箱/密码/昵称', icon: 'none' });
        return;
      }
      try {
        loading.value = true;
        const res = await registerByEmail({ email: email.value, password: password.value, nickname: nickname.value });
        const t = res.data?.data?.token;
        const u = res.data?.data?.user;
        if (!t) {
          uni.showToast({ title: '注册失败', icon: 'none' });
          return;
        }
        setToken(t);
        setUser(u || null);
        syncFromStorage();
        uni.showToast({ title: '注册成功', icon: 'success' });
        await loadAuthedData();
      } catch (err) {
        const msg = err?.response?.data?.error?.message || '注册失败';
        uni.showToast({ title: msg, icon: 'none' });
      } finally {
        loading.value = false;
      }
    };

    const doLogout = () => {
      clearToken();
      clearUser();
      syncFromStorage();
      favorites.value = [];
      history.value = [];
      uni.showToast({ title: '已退出', icon: 'none' });
    };

    const refresh = async () => {
      syncFromStorage();
      await loadAuthedData();
    };

    const goRecognition = () => {
      uni.navigateTo({ url: '/pages/grid/menu-upload' });
    };

    onShow(() => {
      syncFromStorage();
      loadAuthedData();
    });

    return {
      email,
      password,
      nickname,
      token,
      user,
      favorites,
      history,
      loading,
      doLogin,
      doRegister,
      doLogout,
      refresh,
      goRecognition,
    };
  },
};
</script>

<style scoped>
.line {
  display: block;
  margin-bottom: 6px;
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
</style>