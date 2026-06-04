## 项目简介

这是一个基于 React 和 Vite 构建的前端应用。本项目使用 Tailwind CSS 和 Radix UI 组件库，实现移动端风格的界面结构，包含登录、注册、首页、查看行程、预订和消息等页面。

## 技术栈

- React 18
- TypeScript
- Vite
- Tailwind CSS 4
- React Router DOM
- Radix UI 组件
- lucide-react 图标
- Recharts 图表
- Sonner 通知
- tw-animate-css 动效

## 项目结构

- `src/app/App.tsx`：应用路由入口
- `src/main.tsx`：React 渲染入口
- `src/app/components/`：页面组件和 UI 组件
- `src/styles/`：样式、Tailwind 配置和主题文件

## 运行方式

```bash
cd /workspaces/wu
npm install
npm run dev
```

开发服务器启动后，浏览器会自动打开本地访问地址，通常为 `http://localhost:5173`。

## 打包构建

```bash
npm run build
```

构建输出目录为 `dist/`。

## 依赖安装

如果你已经安装过依赖，可以直接运行：

```bash
npm run dev
```

如果出现类型错误，先确保 `@types/node` 已安装，并且 `tsconfig.node.json` 中 `types` 配置为 `['node']`。

## 注意事项

- 项目使用了 `react-router-dom`，路由定义在 `src/app/App.tsx`。
- 样式通过 `src/styles/index.css` 引入 Tailwind 和主题样式。
- 若新增组件或页面，请在 `src/app/App.tsx` 中添加对应路由。
