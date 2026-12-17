# 华夏神祇图志

面向中文读者的中国神祇人物图鉴，整理道教、汉地佛教与民间/本土源流，提供人物档案、关系图谱和出处链接。网站为纯静态 HTML、CSS 与 JavaScript，无构建步骤。

## 首版

- 版本：`v1.0.0`
- 线上地址：https://shenpu-atlas-k8m2.ornatedisco5.chatgpt.site/
- 首个代码快照已提交至 GitHub `main`，版本号为 `v1.0.0`；后续更新保留 Git 提交历史。

## 功能

- 按传统、神职、姓名和别名浏览人物档案。
- 查看来源、历史、神职、故事、关系和参考资料。
- 按道教、汉地佛教、民间与本土源流分开阅读；跨传统传播的情况单独说明。
- 分系图谱展示主题和文本关系，不把不同传统排成一张统一等级表。
- 收藏保存在当前浏览器本地，不需要账户。

## 本地查看

可直接打开 `dist/index.html`。如果浏览器限制本地文件读取，可在项目根目录运行：

```bash
python3 -m http.server 8000
```

然后访问 `http://localhost:8000/dist/`。

## 目录

- `dist/index.html`：页面结构与导航
- `dist/style.css`：页面样式
- `dist/app.js`：交互、筛选、图谱与档案展示
- `dist/data.js`、`dist/supplement.js`：人物资料、来源和关系数据
- `dist/assets/`：本地插画与界面素材
- `.openai/hosting.json`：ChatGPT Sites 托管项目配置

人物条目中的古籍、机构与图像来源以卡片链接为准。部分新录条目目前标注为画像待补；当代想象插画不代表历史文物或某一尊造像的复原。

## GitHub Pages

网站文件目前保存在 `dist/`。仓库已提供 `.github/workflows/deploy-pages.yml`：在 GitHub 仓库 Settings → Pages 将 Source 设为 `GitHub Actions`，再到 Actions 手动运行 `Deploy GitHub Pages` 工作流，即可将 `dist/` 发布到 `https://rabbit2088.github.io/huaxia-deity-atlas/`。该工作流当前为手动触发；原 ChatGPT Sites 仍是独立的线上站点。
