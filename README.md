# 山间小院 v0.6

完整解压后打开 index.html，保留相邻文件夹。桌面浏览器无需安装依赖。WASD 或方向键移动，M 查看岛屿。选择工具后点击身边六格内的地面，播种浇水后 30 秒成熟。点击清晨、白天、黄昏或夜晚平滑切换时段。自动模式在前台约 12 分钟一天，可随时暂停。

浏览器本地存档沿用 lalagu-v1。浏览器可能按文件路径隔离存档，换文件名或移动目录后可能看不到原进度。

## 维护

- index.html 和 style.css 管理页面与样式。
- assets/atlas.webp 包含房屋、角色、橘猫和灯柱等。assets/trees.webp 包含六款树。替换图集时核对 js/sprites.js 的裁切坐标与树根锚点。
- js/state.js 管理数据与保存，js/world.js 管理地形、碰撞和建造，js/controls.js 处理输入。
- js/terrain.js 缓存草地、河流与小路，js/scene.js 绘制场景并记录光源，js/lighting.js 使用正片叠底光照贴图，js/main.js 负责更新与地图。脚本按页面顺序加载，共享全局作用域。
- 修改后可直接打开项目检查。执行 python build.py 生成单文件 preview.html 分享试玩。请修改源文件，重新打包会覆盖预览。
