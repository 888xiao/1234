# 文脉共承 - 中华民族非遗文化网站

## 项目介绍

"文脉共承"是一个专注于中华民族非物质文化遗产的网站，旨在展示传统非遗和地域文化，铸牢中华民族共同体意识。网站采用国风设计风格，使用中国红和鎏金作为主色调，展现传统文化的魅力。

### 核心功能

- **首页**：轮播Banner、功能快捷入口、热门非遗课程推荐、文化讨论区、文化交融专题
- **视频课堂**：按民族、地域、非遗类型筛选视频课程，支持收藏功能
- **文化社区**：话题标签、帖子列表、排序功能、Gitalk评论系统
- **个人中心**：用户资料、收藏管理、学习历史、发帖管理
- **匠心商城**：民族手作、地域文创、传承人手作、共同体联名款
- **文化地图**：中国地图交互、地区非遗分布、文化交融节点标注

### 技术栈

- HTML5
- CSS3
- 原生JavaScript
- LocalStorage（数据持久化）
- Gitalk（评论系统）

## 项目结构

```
├── index.html          # 首页
├── video.html          # 视频课堂
├── community.html      # 文化社区
├── post.html           # 帖子详情页
├── profile.html        # 个人中心
├── shop.html           # 匠心商城
├── map.html            # 文化地图
├── css/                # 样式文件夹
│   ├── style.css       # 全局样式
│   ├── video.css       # 视频页面样式
│   ├── community.css   # 社区页面样式
│   ├── profile.css     # 个人中心样式
│   ├── shop.css        # 商城页面样式
│   └── map.css         # 地图页面样式
├── js/                 # 脚本文件夹
│   ├── script.js       # 主脚本（语言切换等）
│   ├── video.js        # 视频页面脚本
│   ├── community.js    # 社区页面脚本
│   ├── post.js         # 帖子详情页脚本
│   ├── profile.js      # 个人中心脚本
│   ├── shop.js         # 商城页面脚本
│   └── map.js          # 地图页面脚本
└── images/             # 图片文件夹
```

## 部署指南

### 部署到GitHub Pages

1. **创建GitHub仓库**
   - 登录GitHub，创建一个新的仓库
   - 仓库名称建议为 `username.github.io`（如果要部署到根域名）

2. **克隆仓库**
   ```bash
   git clone https://github.com/username/username.github.io.git
   cd username.github.io
   ```

3. **复制项目文件**
   - 将本项目的所有文件复制到仓库目录中

4. **提交和推送**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

5. **启用GitHub Pages**
   - 进入仓库设置
   - 找到 "GitHub Pages" 部分
   - 选择 "main" 分支作为源
   - 点击 "Save"

6. **访问网站**
   - 等待几分钟后，网站将可通过 `https://username.github.io` 访问

### 本地开发

1. **克隆项目**
   ```bash
   git clone https://github.com/username/username.github.io.git
   cd username.github.io
   ```

2. **启动本地服务器**
   - 可以使用 VS Code 的 Live Server 扩展
   - 或使用 Python 启动简单服务器：
     ```bash
     python -m http.server
     ```

3. **访问本地网站**
   - 打开浏览器，访问 `http://localhost:8000`

## 响应式设计

网站采用响应式设计，适配以下屏幕尺寸：
- 桌面端（1200px+）
- 平板端（768px-1199px）
- 手机端（360px-767px）

## 多语言支持

网站支持中文和朝鲜语双语切换，语言设置会保存到本地存储，确保用户下次访问时保持之前的语言选择。

## 注意事项

- 本项目使用了占位图片，实际部署时请替换为真实图片
- Gitalk 评论系统需要配置 GitHub OAuth，具体配置请参考 Gitalk 文档
- 本项目为静态网站，所有数据使用 LocalStorage 存储，刷新页面后数据会保留

## 贡献

欢迎提交 Issue 和 Pull Request 来改进这个项目！

## 许可证

MIT License