# 陈冠华 · Hgchen

基于 Vue 3、TypeScript 和 Vite 的个人作品集，展示全栈开发、语音输入和 AI 应用实践。

## 本地运行

使用 Node.js 22.13 或更高版本，在项目根目录执行以下命令。

```sh
npm ci
npm run dev
```

访问 http://localhost:3000/my-portfolio/ 。所有内容从本地数据渲染，项目演示使用模拟数据，无需 API 密钥。

## 更新内容

- `src/data/skills.ts` 管理个人简介、导航、教育背景和技能。
- `src/data/works.ts` 管理实习故事、技术细节和项目内容。
- `src/components/ui/VirtualListDemo.vue` 演示固定行高的虚拟列表。
- `index.html` 包含页面标题、摘要和首屏图片预加载配置。更换图片时，同步更新 `HeroSection.vue` 中的图片路径与断点。

## 验证与发布

```sh
npm run lint
npm run build
npm run preview
```

`lint` 使用 TypeScript 检查 TS 文件，`build` 编译 Vue 组件并生成 `dist`。推送到 `main` 分支会触发 GitHub Actions 自动部署。若仓库名称变化，请更新 `vite.config.ts` 的 `base`，路由会使用同一前缀。
