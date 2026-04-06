<template>
  <div class="uni-load-state">
    <div v-if="loading" class="loading">
      <span class="spinner"></span>
      <p>{{ loadingText }}</p>
    </div>
    <div v-else-if="error" class="error">
      <p>{{ errorText }}</p>
    </div>
    <slot v-else></slot>
  </div>
</template>

<script>
export default {
  name: 'UniLoadState',
  props: {
    loading: {
      type: Boolean,
      default: false
    },
    error: {
      type: Boolean,
      default: false
    },
    loadingText: {
      type: String,
      default: 'Loading...'
    },
    errorText: {
      type: String,
      default: 'An error occurred.'
    }
  }
}
</script>

<style scoped>
.uni-load-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
}

.loading {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.spinner {
  border: 4px solid rgba(0, 0, 0, 0.1);
  border-left-color: #3e8e41;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.error {
  color: red;
}
</style>