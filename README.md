# shu-ce-zhi-xing

把 `/home/expec/qwq.jsx` 改造成了一个可直接部署到 GitHub Pages 的独立前端项目。

## 本地目录

- 页面入口: `src/App.jsx`
- Pages 工作流: `.github/workflows/deploy.yml`
- Vite 基础路径配置: `vite.config.js`

## 本地运行

如果你的环境里 `node` 不在 PATH，可以直接这样运行:

```bash
cd /home/expec/workwork/shu-ce-zhi-xing
PATH=/mnt/d/Nodejs:$PATH /mnt/d/Nodejs/npm install
PATH=/mnt/d/Nodejs:$PATH /mnt/d/Nodejs/npm run dev
```

## 发布到 GitHub Pages

1. 在 GitHub 新建一个仓库，比如 `shu-ce-zhi-xing`
2. 把这个目录内容推到该仓库的 `main` 分支
3. 进入仓库 `Settings -> Pages`
4. `Source` 选择 `GitHub Actions`
5. 推送一次 `main`，等待 Actions 完成部署

部署完成后，页面链接通常是:

```text
https://你的GitHub用户名.github.io/shu-ce-zhi-xing/
```

如果仓库名改了，链接里的最后一段也会跟着变。
