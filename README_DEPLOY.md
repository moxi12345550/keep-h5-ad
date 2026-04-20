# Keep H5 公网部署说明

这个项目是纯静态 H5，直接部署即可，不需要后端。

## 目录

- `index.html`：页面入口
- `styles.css`：样式
- `script.js`：题库、随机抽题、结果逻辑
- `vercel.json`：Vercel 部署配置
- `netlify.toml`：Netlify 部署配置

## 推荐方案：Vercel

1. 把整个 `H5` 文件夹上传到 GitHub 仓库
2. 登录 Vercel
3. 点击 `Add New Project`
4. 选择你的 GitHub 仓库并导入
5. Framework 选择 `Other`
6. Build Command 留空
7. Output Directory 留空或填 `.`
8. 点击部署

部署完成后会得到一个公网链接，例如：

`https://your-project.vercel.app`

这个链接就可以直接生成二维码，手机扫码后打开 H5。

## 备选方案：Netlify

1. 登录 Netlify
2. 选择 `Add new site` -> `Import an existing project`
3. 连接 GitHub 仓库
4. Build Command 留空
5. Publish directory 填 `.`
6. 点击部署

## GitHub Pages 也可用

如果你只想要最简单的免费静态托管，也可以用 GitHub Pages：

1. 新建 GitHub 仓库并上传当前文件
2. 仓库进入 `Settings` -> `Pages`
3. Source 选 `Deploy from a branch`
4. Branch 选 `main`，目录选 `/root`
5. 保存后等待生成链接

示例：

`https://你的用户名.github.io/仓库名/`

## 上线后二维码怎么做

拿到公网链接后，用任意二维码生成器把链接转成二维码即可。

推荐把部署后的正式链接填到：

- 课堂 PPT
- 海报
- 结课答辩展示页
- 微信分享卡片

## 上线前建议检查

1. 手机端打开是否正常
2. 官方外链素材能否加载
3. 结果页按钮是否能正常进入最后一屏
4. `立即开启我的方案` 是否能跳转到 Keep 官方介绍页
5. 随机题库是否每次刷新都会变化

## 当前限制

这个版本仍然使用了 Keep 官方在线图片资源。

这意味着：

- 需要联网访问
- 如果外部图片地址未来失效，页面会出现缺图

如果你想要更稳，我建议下一步把外链图片下载到本地 `assets/`，做成完全离线可部署版。
