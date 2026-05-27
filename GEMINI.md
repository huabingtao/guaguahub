# GuaGua's App Hub (guaguahub) - 开发者指南

## 项目概述
GuaGua's App Hub 是一个现代化、响应式的个人作品集与应用聚合站点。它作为中央入口，整合了瓜瓜（GuaGua）开发的各种工具和轻量级应用。

### 技术栈
- **框架**: [Next.js 15](https://nextjs.org/) (App Router)
- **语言**: [TypeScript](https://www.typescriptlang.org/)
- **样式**: [Tailwind CSS](https://tailwindcss.com/)
- **动画**: [Framer Motion](https://www.framer.com/motion/)
- **图标**: [Lucide React](https://lucide.dev/)
- **主题**: [next-themes](https://github.com/pacocoursey/next-themes) 支持暗黑模式

## 构建与运行
本项目使用 `npm` 作为包管理器。

### 核心命令
- **安装依赖**: `npm install`
- **开发服务器**: `npm run dev` (运行于 [http://localhost:3000](http://localhost:3000))
- **生产环境构建**: `npm run build`
- **启动生产服务器**: `npm start`
- **代码检查**: `npm run lint`

## 项目结构
- `src/app/`: Next.js App Router 页面、布局和全局样式。
- `src/components/`: 可复用 React 组件（`Header`、`AppCard`、`CategoryPills` 等）。
- `src/config/`: 配置文件目录，其中 `site.ts` 负责管理展示的应用列表。
- `src/lib/`: 工具函数（如用于合并 Tailwind 类名的 `cn` 函数）。
- `public/`: 静态资源，如 SVG 图标和图片。

## 开发规范
- **组件组织**: 遵循原子设计原则（Atomic Design），或将功能性组件集中存放在 `src/components` 目录中。
- **样式编写**: 使用 Tailwind CSS 工具类，避免编写内联样式（inline styles）。
- **配置驱动**: 若要更新聚合中心的内容，在 `src/config/site.ts` 中添加或修改应用配置即可。
- **暗黑模式优先**: 项目在 `RootLayout` 中配置了 `defaultTheme="dark"`。请确保组件为双色调做好适配，或者优先保证暗黑模式下的视觉美学。
- **动效设计**: 使用 `framer-motion` 的 `motion` 组件以提供平滑且一致的入场/退场过渡效果。
- **工具函数**: 动态合并 Tailwind 类名时，使用 `@/lib/utils` 中的 `cn` 工具函数。
