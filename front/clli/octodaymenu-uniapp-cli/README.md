# Octoday Menu UniApp CLI

## 项目简介
Octoday Menu UniApp CLI 是一个基于 UniApp 框架的项目，旨在提供一个高效的开发环境和良好的用户体验。该项目使用 Vite 作为构建工具，支持快速开发和构建。

## 项目结构
```
octodaymenu-uniapp-cli
├── .gitignore
├── androidPrivacy.json
├── changelog.md
├── index.html
├── LICENSE
├── package.json
├── postcss.config.js
├── README.md
├── run_api_tests.sh
├── uni-starter.config.js
├── vite.config.js
├── src
│   ├── App.vue
│   ├── main.js
│   ├── manifest.json
│   ├── pages.json
│   ├── uni.scss
│   ├── common
│   │   ├── api
│   │   │   ├── auth.js
│   │   │   ├── dishes.js
│   │   │   ├── index.js
│   │   │   ├── recommendations.js
│   │   │   ├── restaurants.js
│   │   │   ├── reviews.js
│   │   │   ├── search.js
│   │   │   ├── upload.js
│   │   │   └── user.js
│   │   ├── appInit.js
│   │   ├── config.js
│   │   ├── openApp.js
│   │   ├── request.js
│   │   ├── userStore.js
│   │   └── wxLogin.js
│   ├── components
│   │   ├── login
│   │   │   └── wxLogin.vue
│   │   ├── refreshBox
│   │   │   └── refreshBox.vue
│   │   └── uni-load-state
│   │       ├── readme.md
│   │       ├── uni-load-state.vue
│   │       └── i18n
│   ├── lang
│   │   ├── en.js
│   │   ├── i18n.js
│   │   └── zh-Hans.js
│   ├── pages
│   │   ├── grid
│   │   │   ├── grid.vue
│   │   │   └── menu-upload.vue
│   │   ├── list
│   │   │   ├── detail.vue
│   │   │   ├── dish-detail.vue
│   │   │   ├── list.nvue
│   │   │   └── list.vue
│   │   ├── recommend
│   │   │   └── recommend.vue
│   │   ├── ucenter
│   │   │   └── ucenter.vue
│   │   └── uni-agree
│   │       └── uni-agree.nvue
│   ├── static
│   │   ├── app
│   │   ├── h5
│   │   └── tabbar
│   └── uni_modules
│       ├── json-gps
│       ├── json-interceptor-chooseImage
│       ├── Sansnn-uQRCode
│       └── uni-ui
└── uniCloud-aliyun
    ├── cloudfunctions
    └── database
```

## 快速开始

### 安装依赖
在项目根目录下运行以下命令以安装所需的依赖：
```bash
npm install
```

### 启动开发服务器
使用以下命令启动开发服务器：
```bash
npm run dev
```

### 构建项目
要构建项目，请运行：
```bash
npm run build
```

### 预览构建结果
要预览构建后的项目，请运行：
```bash
npm run serve
```

## 目录说明
- `src/`：包含应用的源代码。
- `common/`：包含公共的 API 和工具函数。
- `components/`：包含可复用的 Vue 组件。
- `pages/`：包含应用的页面组件。
- `static/`：包含静态资源。
- `uni_modules/`：包含 UniApp 模块。

## 许可证
该项目遵循 MIT 许可证，详细信息请查看 LICENSE 文件。

## 更新日志
有关项目更新的详细信息，请查看 changelog.md 文件。