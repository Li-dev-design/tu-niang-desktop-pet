# 兔娘桌宠（Windows）

一个基于 Electron 的轻量桌面宠物原型，目标平台为 Windows 10/11。

## 功能
- 无边框透明桌面窗口，置顶显示，可拖动
- CSS 待机、眨眼、呼吸与点击互动动画
- 点击角色或聊天按钮可进行本地互动对话（无需 API 密钥）
- 托盘菜单、开机启动开关、退出
- GitHub Actions 自动构建 Windows NSIS 安装程序

## 本地开发
需要 Node.js 20 或更高版本。

```bash
npm install
npm start
```

## 构建 Windows 安装程序

```bash
npm run dist
```

安装包输出到 `dist/`。GitHub Actions 在 push 到 main 或手动触发时构建，并上传 `兔娘-Setup.exe`（实际文件名以构建产物为准）。

## 说明
当前聊天为内置本地互动台词，不会连接在线大语言模型，也不会上传聊天内容。开机启动由 Electron 的 Windows 登录启动项管理。