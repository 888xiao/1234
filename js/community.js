// 从localStorage获取帖子数据
let posts = JSON.parse(localStorage.getItem('posts')) || [
    {
        id: 1,
        title: "如何更好地传承和保护非遗文化？",
        content: "非遗文化是中华民族的瑰宝，我们应该如何让更多年轻人了解和参与非遗保护？\n\n非遗文化不仅仅是历史的见证，更是我们民族精神的象征。在现代社会，我们需要创新传承方式，让非遗文化融入现代生活。",
        excerpt: "非遗文化是中华民族的瑰宝，我们应该如何让更多年轻人了解和参与非遗保护...",
        author: "文化爱好者",
        authorId: "1",
        ethnic: "汉族",
        date: "2026-03-01",
        likes: 28,
        dislikes: 2,
        comments: 15,
        topic: "community",
        tags: ["#中华民族共同体#", "#非遗保护#"],
        images: [],
        level: 1,
        likedBy: []
    },
    {
        id: 2,
        title: "各民族文化交融的历史与现状",
        content: "从历史中看各民族文化的交流与融合，探讨当代文化交融的新趋势。\n\n各民族文化在历史长河中相互学习、相互影响，形成了多元一体的中华文化。",
        excerpt: "从历史中看各民族文化的交流与融合，探讨当代文化交融的新趋势...",
        author: "历史学者",
        authorId: "2",
        ethnic: "蒙古族",
        date: "2026-02-28",
        likes: 45,
        dislikes: 0,
        comments: 22,
        topic: "exchange",
        tags: ["#民族文化交融#", "#历史文化#"],
        images: [],
        level: 3,
        likedBy: []
    },
    {
        id: 3,
        title: "数字化时代的非遗传承新路径",
        content: "利用现代科技手段，为非遗传承开辟新的可能性，让传统文化焕发新生。\n\n数字化技术可以帮助我们更好地记录、保存和传播非遗文化。",
        excerpt: "利用现代科技手段，为非遗传承开辟新的可能性，让传统文化焕发新生...",
        author: "科技工作者",
        authorId: "3",
        ethnic: "汉族",
        date: "2026-02-25",
        likes: 36,
        dislikes: 1,
        comments: 18,
        topic: "community",
        tags: ["#数字化传承#", "#非遗创新#"],
        images: [],
        level: 2,
        likedBy: []
    },
    {
        id: 4,
        title: "我眼中的家乡非遗文化",
        content: "分享我家乡的非遗文化故事，希望更多人了解和关注这些宝贵的文化遗产。\n\n我的家乡有着丰富的非遗资源，这些都是我们民族的瑰宝。",
        excerpt: "分享我家乡的非遗文化故事，希望更多人了解和关注这些宝贵的文化遗产...",
        author: "非遗传承人",
        authorId: "4",
        ethnic: "苗族",
        date: "2026-02-20",
        likes: 22,
        dislikes: 0,
        comments: 10,
        topic: "hometown",
        tags: ["#家乡非遗#", "#苗族文化#"],
        images: [],
        level: 4,
        likedBy: []
    },
    {
        id: 5,
        title: "满族刺绣的传承与创新",
        content: "探讨满族刺绣的历史发展、技艺特点以及现代创新之路。\n\n满族刺绣有着独特的艺术风格和文化内涵。",
        excerpt: "探讨满族刺绣的历史发展、技艺特点以及现代创新之路...",
        author: "刺绣艺术家",
        authorId: "5",
        ethnic: "满族",
        date: "2026-02-18",
        likes: 19,
        dislikes: 0,
        comments: 8,
        topic: "hometown",
        tags: ["#满族刺绣#", "#传统技艺#"],
        images: [],
        level: 5,
        likedBy: []
    },
    {
        id: 6,
        title: "多民族文化交融的生动实践",
        content: "讲述各民族文化在日常生活中的交融故事，展现中华民族共同体的魅力。\n\n在我们的日常生活中，各民族文化相互交融，共同构成了丰富多彩的中华文化。",
        excerpt: "讲述各民族文化在日常生活中的交融故事，展现中华民族共同体的魅力...",
        author: "文化研究员",
        authorId: "6",
        ethnic: "藏族",
        date: "2026-02-15",
        likes: 41,
        dislikes: 0,
        comments: 19,
        topic: "exchange",
        tags: ["#民族文化交融#", "#中华民族共同体#"],
        images: [],
        level: 6,
        likedBy: []
    }
];

// 保存帖子数据到localStorage
function savePosts() {
    localStorage.setItem('posts', JSON.stringify(posts));
}

// 从localStorage获取评论数据
let comments = JSON.parse(localStorage.getItem('comments')) || [];

// 保存评论数据到localStorage
function saveComments() {
    localStorage.setItem('comments', JSON.stringify(comments));
}

// 从localStorage获取私信数据
let messages = JSON.parse(localStorage.getItem('messages')) || [];

// 保存私信数据到localStorage
function saveMessages() {
    localStorage.setItem('messages', JSON.stringify(messages));
}

// 从localStorage获取兴趣小组数据
let groups = JSON.parse(localStorage.getItem('groups')) || [];

// 保存兴趣小组数据到localStorage
function saveGroups() {
    localStorage.setItem('groups', JSON.stringify(groups));
}

// 筛选和排序状态
let filterState = {
    topic: 'all',
    sort: 'hot'
};

// 初始化页面
document.addEventListener('DOMContentLoaded', function() {
    // 渲染帖子列表
    renderPosts(posts);
    
    // 绑定话题标签事件
    bindTopicEvents();
    
    // 绑定排序事件
    bindSortEvents();
    
    // 绑定发帖按钮事件
    bindPostButtonEvents();
    
    // 绑定点赞/点踩事件
    bindLikeEvents();
    
    // 更新语言
    updateCommunityPageLanguage();
    
    // 保存初始数据
    savePosts();
    saveComments();
    saveMessages();
    saveGroups();
});

// 渲染帖子列表
function renderPosts(postList) {
    const postGrid = document.getElementById('post-grid');
    postGrid.innerHTML = '';
    
    if (postList.length === 0) {
        postGrid.innerHTML = '<div class="no-posts">暂无符合条件的帖子</div>';
        return;
    }
    
    postList.forEach(post => {
        const postCard = document.createElement('div');
        postCard.className = 'post-card';
        postCard.setAttribute('data-topic', post.topic);
        postCard.setAttribute('data-id', post.id);
        
        // 生成标签HTML
        const tagsHtml = post.tags ? post.tags.map(tag => `<span class="post-tag">${tag}</span>`).join(' ') : '';
        
        // 生成等级徽章
        const levelTitle = getLevelTitle(post.level);
        
        postCard.innerHTML = `
            <div class="post-card-header">
                <div class="post-card-author">
                    <span class="author">${post.author}</span>
                    <span class="level-badge">${levelTitle}</span>
                    <span class="ethnic-tag">${post.ethnic}</span>
                </div>
                <span class="post-date">${post.date}</span>
            </div>
            <h3 class="post-card-title">
                <a href="post.html?id=${post.id}">${post.title}</a>
            </h3>
            <div class="post-card-tags">
                ${tagsHtml}
            </div>
            <p class="post-card-excerpt">${post.excerpt}</p>
            ${post.images && post.images.length > 0 ? `
                <div class="post-card-images">
                    <div class="post-image-placeholder">
                        <i class="fas fa-image"></i>
                    </div>
                </div>
            ` : ''}
            <div class="post-card-actions">
                <div class="action-item like-btn" data-id="${post.id}">
                    <span class="like-icon">♥</span>
                    <span class="like-count">${post.likes}</span>
                </div>
                <div class="action-item dislike-btn" data-id="${post.id}">
                    <span class="dislike-icon">👎</span>
                    <span class="dislike-count">${post.dislikes || 0}</span>
                </div>
                <div class="action-item comment-btn">
                    <span class="comment-icon">💬</span>
                    <span class="comment-count">${post.comments}</span>
                </div>
            </div>
        `;
        
        postGrid.appendChild(postCard);
    });
}

// 获取等级称号
function getLevelTitle(level) {
    if (level < 5) return '非遗爱好者';
    if (level < 10) return '文化传承人';
    return '文脉守护者';
}

// 绑定话题标签事件
function bindTopicEvents() {
    document.querySelectorAll('.topic-tag').forEach(tag => {
        tag.addEventListener('click', function(e) {
            e.preventDefault();
            const topic = this.getAttribute('data-topic');
            
            // 更新筛选状态
            filterState.topic = topic;
            
            // 更新标签状态
            document.querySelectorAll('.topic-tag').forEach(t => {
                t.classList.remove('active');
            });
            this.classList.add('active');
            
            // 筛选并渲染帖子
            filterAndSortPosts();
        });
    });
}

// 绑定排序事件
function bindSortEvents() {
    document.querySelectorAll('.sort-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const sort = this.getAttribute('data-sort');
            
            // 更新排序状态
            filterState.sort = sort;
            
            // 更新按钮状态
            document.querySelectorAll('.sort-btn').forEach(b => {
                b.classList.remove('active');
            });
            this.classList.add('active');
            
            // 筛选并渲染帖子
            filterAndSortPosts();
        });
    });
}

// 筛选和排序帖子
function filterAndSortPosts() {
    let filteredPosts = posts;
    
    // 按话题筛选
    if (filterState.topic !== 'all') {
        filteredPosts = filteredPosts.filter(post => post.topic === filterState.topic);
    }
    
    // 按排序方式排序
    switch (filterState.sort) {
        case 'hot':
            filteredPosts.sort((a, b) => b.likes - a.likes);
            break;
        case 'latest':
            filteredPosts.sort((a, b) => new Date(b.date) - new Date(a.date));
            break;
        case '精华':
            filteredPosts.sort((a, b) => (b.likes + b.comments * 2) - (a.likes + a.comments * 2));
            break;
    }
    
    // 渲染结果
    renderPosts(filteredPosts);
}

// 更新社区页面语言
function updateCommunityPageLanguage() {
    // 扩展语言包
    lang.zh['community-title'] = '文化共话 · 图文社区';
    lang.zh['community-subtitle'] = '分享非遗文化故事，交流民族文化心得';
    lang.zh['create-post'] = '发布帖子';
    lang.zh['related-posts'] = '相关帖子推荐';
    lang.zh['comments'] = '评论区';
    lang.zh['like'] = '点赞';
    lang.zh['favorite'] = '收藏';
    lang.zh['back-to-community'] = '返回社区';
    
    lang.ko['community-title'] = '문화 공화 · 도문 커뮤니티';
    lang.ko['community-subtitle'] = '비전승 문화 이야기를 공유하고 민족 문화 경험을 교류하다';
    lang.ko['create-post'] = '게시물 발행';
    lang.ko['related-posts'] = '관련 게시물 추천';
    lang.ko['comments'] = '댓글 섹션';
    lang.ko['like'] = '좋아요';
    lang.ko['favorite'] = '즐겨찾기';
    lang.ko['back-to-community'] = '커뮤니티로 돌아가기';
    
    // 重新应用语言
    const currentLang = localStorage.getItem('language') || 'zh';
    changeLanguage(currentLang);
}

// 重写changeLanguage函数以支持社区页面
const originalChangeLanguage = changeLanguage;
changeLanguage = function(langCode) {
    originalChangeLanguage(langCode);
    updateCommunityPageLanguage();
};

// 绑定发帖按钮事件
function bindPostButtonEvents() {
    const postBtn = document.querySelector('.post-btn');
    if (postBtn) {
        postBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // 检查用户是否登录
            if (typeof userSystem !== 'undefined' && !userSystem.isLoggedIn()) {
                alert('请先登录后再发布帖子');
                window.location.href = 'user.html';
                return;
            }
            
            // 显示发帖模态框
            showPostModal();
        });
    }
}

// 显示发帖模态框
function showPostModal() {
    // 创建发帖模态框
    const modal = document.createElement('div');
    modal.className = 'post-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>发布帖子</h3>
                <button class="close-btn">&times;</button>
            </div>
            <div class="modal-body">
                <form id="post-form">
                    <div class="form-group">
                        <label for="post-title">标题</label>
                        <input type="text" id="post-title" placeholder="请输入帖子标题" required>
                    </div>
                    <div class="form-group">
                        <label for="post-content">内容</label>
                        <textarea id="post-content" placeholder="请输入帖子内容" rows="6" required></textarea>
                    </div>
                    <div class="form-group">
                        <label for="post-topic">话题</label>
                        <select id="post-topic">
                            <option value="community">中华民族共同体</option>
                            <option value="hometown">家乡非遗</option>
                            <option value="exchange">民族文化交融</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>标签</label>
                        <div class="tag-selector">
                            <label><input type="checkbox" value="#中华民族共同体#"> #中华民族共同体#</label>
                            <label><input type="checkbox" value="#家乡非遗#"> #家乡非遗#</label>
                            <label><input type="checkbox" value="#民族文化交融#"> #民族文化交融#</label>
                            <label><input type="checkbox" value="#非遗保护#"> #非遗保护#</label>
                            <label><input type="checkbox" value="#传统技艺#"> #传统技艺#</label>
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="post-images">图片上传</label>
                        <input type="file" id="post-images" multiple accept="image/*">
                        <div id="image-previews" class="image-previews"></div>
                    </div>
                    <div class="form-group">
                        <label>
                            <input type="checkbox" id="translate-ko"> 同时发布朝鲜语版本
                        </label>
                    </div>
                    <div class="form-actions">
                        <button type="button" class="cancel-btn">取消</button>
                        <button type="submit" class="submit-btn">发布</button>
                    </div>
                </form>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // 绑定关闭按钮事件
    modal.querySelector('.close-btn').addEventListener('click', function() {
        closePostModal(modal);
    });
    
    // 绑定取消按钮事件
    modal.querySelector('.cancel-btn').addEventListener('click', function() {
        closePostModal(modal);
    });
    
    // 绑定图片上传预览
    const fileInput = modal.querySelector('#post-images');
    const imagePreviews = modal.querySelector('#image-previews');
    
    fileInput.addEventListener('change', function(e) {
        imagePreviews.innerHTML = '';
        const files = e.target.files;
        
        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            const reader = new FileReader();
            
            reader.onload = function(e) {
                const preview = document.createElement('div');
                preview.className = 'image-preview';
                preview.innerHTML = `
                    <img src="${e.target.result}" alt="预览图片">
                    <button class="remove-image">×</button>
                `;
                imagePreviews.appendChild(preview);
                
                // 绑定删除图片事件
                preview.querySelector('.remove-image').addEventListener('click', function() {
                    preview.remove();
                });
            };
            
            reader.readAsDataURL(file);
        }
    });
    
    // 绑定表单提交事件
    const postForm = modal.querySelector('#post-form');
    postForm.addEventListener('submit', function(e) {
        e.preventDefault();
        submitPost(modal);
    });
}

// 关闭发帖模态框
function closePostModal(modal) {
    if (modal) {
        modal.remove();
        document.body.style.overflow = '';
    }
}

// 提交帖子
function submitPost(modal) {
    const title = document.getElementById('post-title').value;
    const content = document.getElementById('post-content').value;
    const topic = document.getElementById('post-topic').value;
    const translateKo = document.getElementById('translate-ko').checked;
    
    // 收集选中的标签
    const tags = [];
    document.querySelectorAll('#post-form input[type="checkbox"]:checked').forEach(checkbox => {
        tags.push(checkbox.value);
    });
    
    // 收集图片
    const images = [];
    document.querySelectorAll('.image-preview img').forEach(img => {
        images.push(img.src);
    });
    
    // 获取当前用户信息
    const user = userSystem.getCurrentUser();
    
    // 创建新帖子
    const newPost = {
        id: Date.now(),
        title: title,
        content: content,
        excerpt: content.substring(0, 100) + '...',
        author: user.nickname,
        authorId: user.id,
        ethnic: user.ethnic,
        date: new Date().toISOString().split('T')[0],
        likes: 0,
        dislikes: 0,
        comments: 0,
        topic: topic,
        tags: tags,
        images: images,
        level: user.level,
        likedBy: []
    };
    
    // 添加到帖子列表
    posts.unshift(newPost);
    savePosts();
    
    // 更新用户经验和积分
    userSystem.addExperienceAndPoints(user.id, 10, 5);
    
    // 关闭模态框
    closePostModal(modal);
    
    // 重新渲染帖子列表
    filterAndSortPosts();
    
    // 显示成功提示
    alert('帖子发布成功！');
}

// 绑定点赞/点踩事件
function bindLikeEvents() {
    document.addEventListener('click', function(e) {
        // 处理点赞
        if (e.target.closest('.like-btn')) {
            const postId = parseInt(e.target.closest('.like-btn').getAttribute('data-id'));
            handleLike(postId);
        }
        
        // 处理点踩
        if (e.target.closest('.dislike-btn')) {
            const postId = parseInt(e.target.closest('.dislike-btn').getAttribute('data-id'));
            handleDislike(postId);
        }
    });
}

// 处理点赞
function handleLike(postId) {
    // 检查用户是否登录
    if (typeof userSystem !== 'undefined' && !userSystem.isLoggedIn()) {
        alert('请先登录后再点赞');
        window.location.href = 'user.html';
        return;
    }
    
    const post = posts.find(p => p.id === postId);
    if (post) {
        const userId = userSystem.getCurrentUser().id;
        
        // 检查是否已点赞
        if (post.likedBy && post.likedBy.includes(userId)) {
            // 取消点赞
            post.likedBy = post.likedBy.filter(id => id !== userId);
            post.likes--;
        } else {
            // 添加点赞
            if (!post.likedBy) post.likedBy = [];
            post.likedBy.push(userId);
            post.likes++;
            
            // 给作者增加积分
            if (post.authorId) {
                userSystem.addExperienceAndPoints(post.authorId, 1, 1);
            }
        }
        
        savePosts();
        filterAndSortPosts();
    }
}

// 处理点踩
function handleDislike(postId) {
    // 检查用户是否登录
    if (typeof userSystem !== 'undefined' && !userSystem.isLoggedIn()) {
        alert('请先登录后再点踩');
        window.location.href = 'user.html';
        return;
    }
    
    const post = posts.find(p => p.id === postId);
    if (post) {
        post.dislikes = (post.dislikes || 0) + 1;
        savePosts();
        filterAndSortPosts();
    }
}

// 帖子详情页面相关功能
function loadPostDetail(postId) {
    const post = posts.find(p => p.id === postId);
    if (post) {
        // 渲染帖子详情
        renderPostDetail(post);
        
        // 加载评论
        loadComments(postId);
    }
}

// 渲染帖子详情
function renderPostDetail(post) {
    const postDetail = document.getElementById('post-detail');
    if (postDetail) {
        // 生成标签HTML
        const tagsHtml = post.tags ? post.tags.map(tag => `<span class="post-tag">${tag}</span>`).join(' ') : '';
        
        // 生成图片HTML
        const imagesHtml = post.images && post.images.length > 0 ? 
            post.images.map(img => `<img src="${img}" alt="帖子图片" class="post-detail-image">`).join('') : '';
        
        // 生成等级徽章
        const levelTitle = getLevelTitle(post.level);
        
        postDetail.innerHTML = `
            <div class="post-detail-header">
                <h1 class="post-detail-title">${post.title}</h1>
                <div class="post-detail-meta">
                    <div class="post-author-info">
                        <span class="author">${post.author}</span>
                        <span class="level-badge">${levelTitle}</span>
                        <span class="ethnic-tag">${post.ethnic}</span>
                    </div>
                    <span class="post-date">${post.date}</span>
                </div>
                <div class="post-tags">
                    ${tagsHtml}
                </div>
            </div>
            <div class="post-detail-content">
                ${post.content.replace(/\n/g, '<br>')}
                ${imagesHtml}
            </div>
            <div class="post-detail-actions">
                <button class="action-btn like-btn" data-id="${post.id}">
                    <span class="icon">♥</span>
                    <span class="count">${post.likes}</span>
                </button>
                <button class="action-btn dislike-btn" data-id="${post.id}">
                    <span class="icon">👎</span>
                    <span class="count">${post.dislikes || 0}</span>
                </button>
                <button class="action-btn comment-btn">
                    <span class="icon">💬</span>
                    <span class="count">${post.comments}</span>
                </button>
                <button class="action-btn share-btn">
                    <span class="icon">🔗</span>
                    <span>分享</span>
                </button>
            </div>
        `;
    }
}

// 加载评论
function loadComments(postId) {
    const commentsContainer = document.getElementById('comments-container');
    if (commentsContainer) {
        const postComments = comments.filter(c => c.postId === postId).sort((a, b) => b.likes - a.likes);
        
        if (postComments.length === 0) {
            commentsContainer.innerHTML = '<div class="no-comments">暂无评论，快来发表你的观点吧！</div>';
        } else {
            commentsContainer.innerHTML = postComments.map(comment => `
                <div class="comment-item" data-id="${comment.id}">
                    <div class="comment-header">
                        <div class="comment-author">
                            <span class="author-name">${comment.author}</span>
                            <span class="level-badge">${getLevelTitle(comment.level)}</span>
                        </div>
                        <span class="comment-date">${comment.date}</span>
                    </div>
                    <div class="comment-content">${comment.content}</div>
                    <div class="comment-actions">
                        <button class="comment-like-btn" data-id="${comment.id}">
                            <span>♥</span>
                            <span>${comment.likes}</span>
                        </button>
                        <button class="comment-reply-btn" data-id="${comment.id}">回复</button>
                    </div>
                    <div class="comment-replies">
                        ${comment.replies ? comment.replies.map(reply => `
                            <div class="reply-item">
                                <div class="reply-header">
                                    <span class="reply-author">${reply.author}</span>
                                    <span class="reply-date">${reply.date}</span>
                                </div>
                                <div class="reply-content">${reply.content}</div>
                            </div>
                        `).join('') : ''}
                    </div>
                </div>
            `).join('');
        }
    }
}

// 提交评论
function submitComment(postId, content, parentId = null) {
    // 检查用户是否登录
    if (typeof userSystem !== 'undefined' && !userSystem.isLoggedIn()) {
        alert('请先登录后再评论');
        window.location.href = 'user.html';
        return;
    }
    
    const user = userSystem.getCurrentUser();
    
    if (parentId) {
        // 回复评论
        const comment = comments.find(c => c.id === parentId);
        if (comment) {
            if (!comment.replies) comment.replies = [];
            comment.replies.push({
                id: Date.now(),
                author: user.nickname,
                authorId: user.id,
                content: content,
                date: new Date().toISOString().split('T')[0],
                level: user.level
            });
        }
    } else {
        // 发表新评论
        const newComment = {
            id: Date.now(),
            postId: postId,
            author: user.nickname,
            authorId: user.id,
            content: content,
            date: new Date().toISOString().split('T')[0],
            likes: 0,
            level: user.level,
            replies: []
        };
        comments.push(newComment);
        
        // 更新帖子评论数
        const post = posts.find(p => p.id === postId);
        if (post) {
            post.comments++;
        }
    }
    
    saveComments();
    savePosts();
    
    // 更新用户经验和积分
    userSystem.addExperienceAndPoints(user.id, 2, 2);
    
    // 重新加载评论
    loadComments(postId);
}

// 私信系统
function sendMessage(senderId, receiverId, content) {
    const newMessage = {
        id: Date.now(),
        senderId: senderId,
        receiverId: receiverId,
        content: content,
        date: new Date().toISOString(),
        read: false
    };
    
    messages.push(newMessage);
    saveMessages();
    
    return { success: true, message: '消息发送成功' };
}

// 获取用户消息
function getUserMessages(userId) {
    return messages.filter(m => m.receiverId === userId).sort((a, b) => new Date(b.date) - new Date(a.date));
}

// 兴趣小组功能
function createGroup(name, description, creatorId) {
    const newGroup = {
        id: Date.now(),
        name: name,
        description: description,
        creatorId: creatorId,
        members: [creatorId],
        createdAt: new Date().toISOString(),
        posts: []
    };
    
    groups.push(newGroup);
    saveGroups();
    
    return { success: true, group: newGroup };
}

// 加入小组
function joinGroup(groupId, userId) {
    const group = groups.find(g => g.id === groupId);
    if (group && !group.members.includes(userId)) {
        group.members.push(userId);
        saveGroups();
        return { success: true };
    }
    return { success: false, message: '加入失败' };
}

// 每日签到功能
function handleDailyCheckin() {
    if (typeof userSystem !== 'undefined' && userSystem.isLoggedIn()) {
        const user = userSystem.getCurrentUser();
        const result = userSystem.dailyCheckin(user.id);
        alert(result.message);
    } else {
        alert('请先登录后再签到');
        window.location.href = 'user.html';
    }
}