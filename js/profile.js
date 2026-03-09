// 个人中心数据
let userData = {
    favorites: JSON.parse(localStorage.getItem('favorites')) || [],
    learningHistory: JSON.parse(localStorage.getItem('learningHistory')) || [],
    posts: JSON.parse(localStorage.getItem('userPosts')) || [],
    learningHours: parseInt(localStorage.getItem('learningHours')) || 0
};

// 视频数据（用于模拟收藏和学习历史）
const videos = [
    {
        id: 1,
        title: "汉族剪纸艺术传承",
        ethnic: "汉族",
        region: "华北",
        thumbnail: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=traditional%20Chinese%20paper%20cutting%20art%20class&image_size=landscape_4_3"
    },
    {
        id: 2,
        title: "苗族银饰锻造技艺",
        ethnic: "苗族",
        region: "西南",
        thumbnail: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Miao%20ethnic%20silver%20jewelry%20forging%20art&image_size=landscape_4_3"
    },
    {
        id: 3,
        title: "蒙古族长调民歌",
        ethnic: "蒙古族",
        region: "西北",
        thumbnail: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Mongolian%20long%20song%20performance&image_size=landscape_4_3"
    },
    {
        id: 8,
        title: "多民族共享技艺：传统陶瓷制作",
        ethnic: "多民族",
        region: "全国",
        thumbnail: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=traditional%20Chinese%20ceramic%20making%20multi-ethnic&image_size=landscape_4_3"
    }
];

// 帖子数据（用于模拟收藏和我的发帖）
const postsData = [
    {
        id: 1,
        title: "如何更好地传承和保护非遗文化？",
        excerpt: "非遗文化是中华民族的瑰宝，我们应该如何让更多年轻人了解和参与非遗保护...",
        date: "2026-03-01"
    },
    {
        id: 2,
        title: "各民族文化交融的历史与现状",
        excerpt: "从历史中看各民族文化的交流与融合，探讨当代文化交融的新趋势...",
        date: "2026-02-28"
    }
];

// 初始化页面
document.addEventListener('DOMContentLoaded', function() {
    // 初始化标签页切换
    initTabSwitching();
    
    // 加载数据
    loadUserData();
    
    // 渲染数据统计
    renderStats();
    
    // 渲染我的收藏
    renderFavorites();
    
    // 渲染学习足迹
    renderLearningHistory();
    
    // 渲染我的发帖
    renderMyPosts();
    
    // 更新语言
    updateProfilePageLanguage();
});

// 初始化标签页切换
function initTabSwitching() {
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const tab = this.getAttribute('data-tab');
            
            // 更新标签按钮状态
            document.querySelectorAll('.tab-btn').forEach(b => {
                b.classList.remove('active');
            });
            this.classList.add('active');
            
            // 更新标签内容
            document.querySelectorAll('.tab-panel').forEach(panel => {
                panel.classList.remove('active');
            });
            document.getElementById(`${tab}-panel`).classList.add('active');
        });
    });
}

// 加载用户数据
function loadUserData() {
    // 模拟一些默认数据
    if (userData.favorites.length === 0) {
        userData.favorites = [1, 3];
        localStorage.setItem('favorites', JSON.stringify(userData.favorites));
    }
    
    if (userData.learningHistory.length === 0) {
        userData.learningHistory = [
            { videoId: 1, watchedAt: "2026-03-08", duration: 45 },
            { videoId: 2, watchedAt: "2026-03-07", duration: 60 },
            { videoId: 3, watchedAt: "2026-03-05", duration: 30 }
        ];
        localStorage.setItem('learningHistory', JSON.stringify(userData.learningHistory));
        
        // 计算学习时长
        userData.learningHours = userData.learningHistory.reduce((total, item) => total + item.duration, 0) / 60;
        localStorage.setItem('learningHours', Math.round(userData.learningHours));
    }
    
    if (userData.posts.length === 0) {
        userData.posts = [
            {
                id: 1,
                title: "我眼中的家乡非遗文化",
                excerpt: "分享我家乡的非遗文化故事，希望更多人了解和关注这些宝贵的文化遗产...",
                date: "2026-03-01",
                likes: 22,
                comments: 10
            },
            {
                id: 2,
                title: "满族刺绣的传承与创新",
                excerpt: "探讨满族刺绣的历史发展、技艺特点以及现代创新之路...",
                date: "2026-02-18",
                likes: 19,
                comments: 8
            }
        ];
        localStorage.setItem('userPosts', JSON.stringify(userData.posts));
    }
}

// 渲染数据统计
function renderStats() {
    document.getElementById('favorites-count').textContent = userData.favorites.length;
    document.getElementById('learning-hours').textContent = Math.round(userData.learningHours);
    document.getElementById('posts-count').textContent = userData.posts.length;
}

// 渲染我的收藏
function renderFavorites() {
    const favoritesGrid = document.getElementById('favorites-grid');
    const favoriteVideos = videos.filter(video => userData.favorites.includes(video.id));
    
    if (favoriteVideos.length === 0) {
        favoritesGrid.innerHTML = `
            <div class="empty-state">
                <i>★</i>
                <p>还没有收藏内容</p>
            </div>
        `;
        return;
    }
    
    favoritesGrid.innerHTML = '';
    favoriteVideos.forEach(video => {
        const favoriteCard = document.createElement('div');
        favoriteCard.className = 'favorite-card';
        favoriteCard.innerHTML = `
            <img src="${video.thumbnail}" alt="${video.title}">
            <div class="favorite-card-content">
                <h3 class="favorite-card-title">${video.title}</h3>
                <p class="favorite-card-meta">${video.ethnic} · ${video.region}</p>
                <button class="remove-btn" data-id="${video.id}">取消收藏</button>
            </div>
        `;
        favoritesGrid.appendChild(favoriteCard);
    });
    
    // 绑定取消收藏事件
    document.querySelectorAll('.remove-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const videoId = parseInt(this.getAttribute('data-id'));
            userData.favorites = userData.favorites.filter(id => id !== videoId);
            localStorage.setItem('favorites', JSON.stringify(userData.favorites));
            renderFavorites();
            renderStats();
        });
    });
}

// 渲染学习足迹
function renderLearningHistory() {
    const learningGrid = document.getElementById('learning-grid');
    
    if (userData.learningHistory.length === 0) {
        learningGrid.innerHTML = `
            <div class="empty-state">
                <i>📚</i>
                <p>还没有学习记录</p>
            </div>
        `;
        return;
    }
    
    learningGrid.innerHTML = '';
    userData.learningHistory.forEach(item => {
        const video = videos.find(v => v.id === item.videoId);
        if (video) {
            const learningCard = document.createElement('div');
            learningCard.className = 'learning-card';
            learningCard.innerHTML = `
                <div class="learning-card-img">
                    <img src="${video.thumbnail}" alt="${video.title}">
                </div>
                <div class="learning-card-content">
                    <h3 class="learning-card-title">${video.title}</h3>
                    <div class="learning-card-meta">
                        <span>${item.watchedAt}</span>
                        <span>观看时长: ${item.duration}分钟</span>
                    </div>
                </div>
            `;
            learningGrid.appendChild(learningCard);
        }
    });
}

// 渲染我的发帖
function renderMyPosts() {
    const postsGrid = document.getElementById('posts-grid');
    
    if (userData.posts.length === 0) {
        postsGrid.innerHTML = `
            <div class="empty-state">
                <i>📝</i>
                <p>还没有发布帖子</p>
            </div>
        `;
        return;
    }
    
    postsGrid.innerHTML = '';
    userData.posts.forEach(post => {
        const postCard = document.createElement('div');
        postCard.className = 'post-card';
        postCard.innerHTML = `
            <h3 class="post-card-title">${post.title}</h3>
            <p class="post-card-excerpt">${post.excerpt}</p>
            <div class="post-card-meta">
                <span>${post.date}</span>
                <span>♥ ${post.likes} · 💬 ${post.comments}</span>
            </div>
        `;
        postsGrid.appendChild(postCard);
    });
}

// 更新个人中心页面语言
function updateProfilePageLanguage() {
    // 扩展语言包
    lang.zh['user-signature'] = '传承中华文脉，铸牢共同体意识';
    lang.zh['edit-profile'] = '编辑资料';
    lang.zh['favorites-count'] = '收藏总数';
    lang.zh['learning-hours'] = '学习时长(小时)';
    lang.zh['posts-count'] = '发帖数量';
    lang.zh['my-favorites'] = '我的收藏';
    lang.zh['learning-history'] = '学习足迹';
    lang.zh['my-posts'] = '我的发帖';
    
    lang.ko['user-signature'] = '중화 문脈을 전승하고 공동체 의식을 굳건히 하다';
    lang.ko['edit-profile'] = '프로필 편집';
    lang.ko['favorites-count'] = '즐겨찾기 총수';
    lang.ko['learning-hours'] = '학습 시간(시간)';
    lang.ko['posts-count'] = '게시물 수';
    lang.ko['my-favorites'] = '내 즐겨찾기';
    lang.ko['learning-history'] = '학습 이력';
    lang.ko['my-posts'] = '내 게시물';
    
    // 重新应用语言
    const currentLang = localStorage.getItem('language') || 'zh';
    changeLanguage(currentLang);
}

// 重写changeLanguage函数以支持个人中心页面
const originalChangeLanguage = changeLanguage;
changeLanguage = function(langCode) {
    originalChangeLanguage(langCode);
    updateProfilePageLanguage();
};