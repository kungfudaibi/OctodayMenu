module.exports = {
  plugins: {
    autoprefixer: {},
    'postcss-preset-env': {
      stage: 0,
      features: {
        'custom-properties': true,
      },
    },
  },
};