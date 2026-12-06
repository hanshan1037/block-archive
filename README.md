# 方块档案 · BLOCK

Minecraft 创作者卡牌收藏游戏。

- [在线游玩](https://block-creator-archive.han-shan.chatgpt.site/)
- `dist/` 包含完整静态网站。部署到静态托管平台时，发布目录填 `dist`，无需构建命令。
- 本地预览可运行 `python -m http.server 8000 --directory dist`，然后打开 `http://localhost:8000`。

每次发布网站更新时，同步对应的源码到本仓库 `main`。收藏进度保存在玩家当前浏览器的站点存储中。
