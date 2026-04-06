<template>
  <div class="wx-login">
    <h1>微信登录</h1>
    <button @click="login">登录</button>
  </div>
</template>

<script>
export default {
  name: 'WxLogin',
  methods: {
    login() {
      // 这里添加微信登录的逻辑
      console.log('微信登录逻辑待实现');
    }
  }
}
</script>

<style scoped>
.wx-login {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
}
</style>