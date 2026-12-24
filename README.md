# 尹晨 · Personal Portfolio

> 大模型 Agent、后训练与评测方向的研究与工程实践。

个人主页源码，基于开源项目 [TermHub](https://github.com/H-Freax/TermHub)（GPL-3.0）构建：终端风格界面，支持中英文与明暗主题。

**在线访问**：<https://ouycc.github.io/>

## 目录结构

- `content/`：站点全部内容（英文在根目录，中文在 `content/zh/`）
  - `about.md`：关于我、我的旅程
  - `experience.json`：教育与实习经历
  - `publications/`：论文（摘要、作者、关键词、链接）
  - `projects/`：项目展示
  - `awards.json` / `news.json` / `research.json` / `logos.json`
  - `images/`：头像、机构标志、论文与项目插图
- `src/`：页面与组件
- `public/`：站点图标等静态资源

## 本地开发

```bash
npm install
npm run dev       # http://localhost:5173
npm run validate  # 内容与配置校验
npm run build     # 生产构建，输出到 dist/
```

浏览器标签标题取自 `.env` 中的 `VITE_SITE_TITLE`。

## 部署到 GitHub Pages

推送到 `main` 分支后，GitHub Actions（`.github/workflows/pages.yml`）会自动构建并发布。首次使用需在仓库 **Settings → Pages → Build and deployment** 中把 **Source** 设为 **GitHub Actions**。

- 仓库名为 `ouycc.github.io` 时，站点位于 <https://ouycc.github.io/>
- 其他仓库名（如 `portfolio`）时，站点位于 `https://ouycc.github.io/<仓库名>/`

工作流会根据仓库名自动设置 Vite 的 `BASE_URL`；如需自定义域名，可在 Pages 设置中配置 Custom domain。

## 致谢

- 模板：[TermHub](https://github.com/H-Freax/TermHub)，遵循 GPL-3.0 许可证（见 `LICENSE`）。
