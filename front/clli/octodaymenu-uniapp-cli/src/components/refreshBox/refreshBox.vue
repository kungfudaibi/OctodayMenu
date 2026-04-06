<template>
  <div class="refresh-box">
    <button @click="refresh">Refresh</button>
  </div>
</template>

<script>
export default {
  name: 'RefreshBox',
  methods: {
    refresh() {
      this.$emit('refresh');
    }
  }
}
</script>

<style scoped>
.refresh-box {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 10px;
}
</style>