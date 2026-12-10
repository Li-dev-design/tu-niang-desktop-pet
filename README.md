# SAS 反恐精英桌宠（Windows）

基于 Electron 的轻量桌面宠物，面向 Windows 10/11。角色为原创卡通化 SAS 风格反恐精英形象，不包含 CS2 游戏内模型或素材。

## 功能
- 无边框透明窗口、桌面置顶、拖动移动
- 原创 SAS 风格 CT 角色，带待机与互动动作
- 简单本地通讯面板与互动回复
- 独立调节角色、聊天框、设置面板、窗口底色透明度
- 透明度设置自动保存在本机
- 系统托盘、隐藏/显示、开机启动开关
- Windows x64 NSIS 安装包

## 本地运行
需要 Node.js 20 或更高版本。

```bash
npm install
npm start
```

## 构建 Windows 安装包
```bash
npm run dist
```

安装程序输出到 `dist/` 目录。
