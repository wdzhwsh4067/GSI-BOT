# GSI-BOT - Green Stormwater Infrastructure Maintenance Assistant

一个基于 Next.js 的网页应用，使用 AI 来分析绿色雨水基础设施（GSI）的维护需求。

## 功能特性

- 📷 **拍照上传**: 支持直接从手机摄像头拍照或选择图片上传
- 🤖 **智能分析**: 自动调用 AI 接口分析 GSI 设施的维护需求
- 📝 **Markdown 展示**: 以 Markdown 格式展示分析结果
- 🔄 **补充分析**: 如果分析结果需要补充信息，可以重新拍照并使用 "ignore risk" 模式强制分析

## 用户流程

### Flow A: 默认分析（analyst）
1. 用户打开页面
2. 点击 "拍照并分析" 按钮
3. 选择/拍摄照片后自动：
   - 上传图片到服务器，获取 `upload_file_id`
   - 调用分析接口，使用 `query: "analyst"`
   - 在页面上展示返回的 Markdown 格式答案

### Flow B: 补拍 + 忽略信息不完整（ignore risk）
1. 在分析结果显示后，右下角会出现 "重新拍照（ignore risk）" 按钮
2. 点击按钮后再次拍照
3. 自动使用 `query: "ignore risk"` 进行重新分析
4. 展示新的分析结果

## 技术栈

- **Next.js 16**: React 框架
- **TypeScript**: 类型安全
- **Tailwind CSS**: 样式框架
- **React Markdown**: Markdown 渲染

## 安装和运行

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

应用将在 [http://localhost:3000](http://localhost:3000) 运行。

### 生产构建

```bash
npm run build
npm start
```

## API 配置

API 端点配置在以下文件中：
- `app/api/upload/route.ts` - 文件上传 API
- `app/api/chat/route.ts` - 聊天分析 API

当前配置的 API 地址：
- 基础 URL: `http://153.104.47.74`
- 认证 Token: `app-1w1AOVAXClrgitD4nJeltVRb`

如需修改，请编辑相应的路由文件。

## 项目结构

```
GSI-BOT/
├── app/
│   ├── api/
│   │   ├── upload/
│   │   │   └── route.ts      # 上传图片 API
│   │   └── chat/
│   │       └── route.ts      # 聊天分析 API
│   ├── globals.css           # 全局样式
│   ├── layout.tsx            # 根布局
│   └── page.tsx              # 主页面
├── public/                   # 静态资源
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## 状态提示

应用会显示以下状态：
- **Uploading...**: 正在上传图片
- **Analyzing...**: 正在分析图片
- **Error**: 错误信息（如果有）

## 调试功能

页面会显示最近一次的 `upload_file_id`，方便调试和追踪。

## 许可证

ISC
