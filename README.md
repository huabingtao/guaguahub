# GuaGua's App Hub (guaguahub) - 个人应用聚合中心

这是一个现代、响应式的个人作品集与应用聚合网站，作为瓜瓜（GuaGua）开发的各种小工具和轻量级应用的中央入口。

## 🌟 项目简介

GuaGua's App Hub 旨在为用户提供一个优雅、直观的界面来发现和使用个人开发的各种工具。主页采用配置驱动（Config-Driven）的设计，支持分类筛选、流畅的卡片过渡动画以及原生暗黑模式支持。

## 🛠️ 技术栈

- **框架**: [Next.js 15](https://nextjs.org/) (App Router)
- **语言**: [TypeScript](https://www.typescriptlang.org/)
- **样式**: [Tailwind CSS](https://tailwindcss.com/)
- **动画**: [Framer Motion](https://www.framer.com/motion/)
- **图标**: [Lucide React](https://lucide.dev/)
- **主题**: [next-themes](https://github.com/pacocoursey/next-themes) (支持暗黑模式)

## 📦 项目结构

```text
guaguahub/
├── public/              # 静态资源（图标、图片等）
├── src/
│   ├── app/             # Next.js App Router 路由、页面、全局样式
│   │   ├── fonts/       # 本地字体文件
│   │   ├── globals.css  # 全局样式与自定义 CSS 变量
│   │   ├── layout.tsx   # 根布局（包含主题提供器）
│   │   └── page.tsx     # 聚合中心主页
│   ├── components/      # 可复用 React 组件
│   │   ├── AppCard.tsx       # 应用展示卡片
│   │   ├── CategoryPills.tsx # 分类选择胶囊标签
│   │   ├── Header.tsx        # 顶部导航栏（包含 Logo 与社交链接）
│   │   └── ThemeProvider.tsx # 主题包裹组件
│   ├── config/          # 全局配置目录
│   │   └── site.ts      # 站点配置与应用数据（中心化管理）
│   └── lib/             # 公共工具函数
│       └── utils.ts     # 动态合并 Tailwind 类名的 cn 辅助函数
```

## 🚀 快速开始

### 1. 安装依赖

在项目根目录下运行：

```bash
npm install
```

### 2. 启动开发服务器

启动本地开发服务器：

```bash
npm run dev
```

运行后可在浏览器中打开 [http://localhost:3000](http://localhost:3000) 进行预览和调试。

### 3. 项目打包与部署

构建用于生产环境的静态包：

```bash
npm run build
```

在本地启动生产环境服务：

```bash
npm start
```

### 4. 代码规范检查

运行 ESLint 检查代码质量：

```bash
npm run lint
```

## ✍️ 开发规范与规约

为了保持代码质量和风格一致，请遵循以下约定：

1. **配置驱动设计**：
   - 如果需要**添加、修改或删除**主页展示的应用，请直接编辑 [src/config/site.ts](file:///Users/zaxh/my-project/guaguahub/src/config/site.ts)。修改其中的 `MY_APPS` 数组即可，无需修改页面布局代码。
2. **样式编写**：
   - 优先使用 Tailwind CSS 工具类，避免编写内联样式（inline styles）。
   - 主题变量在 [src/app/globals.css](file:///Users/zaxh/my-project/guaguahub/src/app/globals.css) 中定义。
3. **暗黑模式优先**：
   - 项目在 `RootLayout` 中配置了 `defaultTheme="dark"`。编写组件时应充分考虑暗黑模式下的视觉呈现，确保色彩搭配和高对比度。
4. **组件拆分**：
   - 遵循原子设计原则，将可复用的独立功能逻辑模块抽离到 `src/components` 目录下。
5. **动画与交互**：
   - 推荐使用 `framer-motion` 的 `motion` 组件来为卡片、弹窗等元素提供流畅的入场/退场及悬停动画效果。
6. **类名合并**：
   - 编写动态样式类名时，务必使用 `cn` 函数（导入自 `@/lib/utils`）来自动合并和解决 Tailwind 类名冲突。
