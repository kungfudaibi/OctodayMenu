module.exports = {
  projectName: 'octodaymenu-uniapp-cli',
  outputDir: 'dist',
  assetsDir: 'static',
  publicPath: '/',
  devServer: {
    port: 3000,
    open: true,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        pathRewrite: { '^/api': '' }
      }
    }
  },
  plugins: [
    // Add any necessary plugins here
  ],
  css: {
    loaderOptions: {
      scss: {
        additionalData: `@import "@/uni.scss";`
      }
    }
  }
};