# 文脉共承 - 部署指南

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
├── images/             # 图片文件夹
├── README.md           # 项目介绍和部署说明
└── DEPLOYMENT_GUIDE.md # 部署指南
```

## 部署到GitHub Pages

### 步骤1：创建GitHub仓库
1. 登录GitHub，创建一个新的仓库
2. 仓库名称建议为 `username.github.io`（如果要部署到根域名）

### 步骤2：克隆仓库
```bash
git clone https://github.com/username/username.github.io.git
cd username.github.io
```

### 步骤3：复制项目文件
- 将本项目的所有文件复制到仓库目录中

### 步骤4：提交和推送
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

### 步骤5：启用GitHub Pages
1. 进入仓库设置
2. 找到 "GitHub Pages" 部分
3. 选择 "main" 分支作为源
4. 点击 "Save"

### 步骤6：访问网站
- 等待几分钟后，网站将可通过 `https://username.github.io` 访问

## 本地开发

### 启动本地服务器
1. **使用 VS Code 的 Live Server 扩展**
   - 安装 Live Server 扩展
   - 右键点击 index.html 文件，选择 "Open with Live Server"

2. **使用 Python 启动简单服务器**
   ```bash
   python -m http.server
   ```
   然后在浏览器中访问 `http://localhost:8000`

## 注意事项

1. **图片资源**
   - 本项目使用了占位图片，实际部署时请替换为真实图片
   - 图片应放在 `images/` 文件夹中

2. **Gitalk 配置**
   - 帖子详情页的 Gitalk 评论系统需要配置 GitHub OAuth
   - 在 `js/post.js` 文件中替换 `YOUR_CLIENT_ID`、`YOUR_CLIENT_SECRET`、`your-repo` 和 `your-github-username`

3. **响应式设计**
   - 网站已优化为响应式设计，适配桌面端、平板端和手机端
   - 在不同设备上测试网站显示效果

4. **多语言支持**
   - 网站支持中文和朝鲜语双语切换
   - 语言设置会保存到本地存储，确保用户下次访问时保持之前的语言选择

5. **数据持久化**
   - 网站使用 LocalStorage 存储用户数据（如收藏、学习历史等）
   - 这些数据仅存储在用户本地浏览器中，不会上传到服务器

## 技术栈

- HTML5
- CSS3
- 原生JavaScript
- LocalStorage（数据持久化）
- Gitalk（评论系统）

## 项目特色

1. **国风设计**：使用中国红和鎏金作为主色调，展现传统文化的魅力
2. **多语言支持**：支持中文和朝鲜语双语切换
3. **响应式设计**：适配不同屏幕尺寸的设备
4. **丰富的功能**：包含视频课堂、文化社区、个人中心、匠心商城和文化地图
5. **文化交融**：特别强调中华民族共同体意识，展示各民族文化的交融与传承

## 后续优化建议

1. **添加更多内容**：丰富视频课程、社区帖子和商品信息
2. **优化性能**：进一步压缩代码，提高网站加载速度
3. **添加后台管理**：实现内容的动态管理
4. **增强交互性**：添加更多动画效果和交互功能
5. **优化SEO**：添加合适的元标签和sitemap

希望这个部署指南能帮助您成功将网站部署到GitHub Pages！