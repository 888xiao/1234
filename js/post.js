// 点赞和收藏状态
let postState = {
    liked: false,
    favorited: false,
    likeCount: 28
};

// 初始化页面
document.addEventListener('DOMContentLoaded', function() {
    // 加载本地存储状态
    loadPostState();
    
    // 绑定点赞事件
    bindLikeEvent();
    
    // 绑定收藏事件
    bindFavoriteEvent();
    
    // 初始化Gitalk评论系统
    initGitalk();
    
    // 更新语言
    updatePostPageLanguage();
});

// 加载本地存储状态
function loadPostState() {
    const savedState = localStorage.getItem('postState');
    if (savedState) {
        postState = JSON.parse(savedState);
        updateUI();
    }
}

// 保存状态到本地存储
function savePostState() {
    localStorage.setItem('postState', JSON.stringify(postState));
}

// 更新UI
function updateUI() {
    const likeBtn = document.getElementById('like-btn');
    const likeCount = document.getElementById('like-count');
    const favoriteBtn = document.getElementById('favorite-btn');
    
    if (postState.liked) {
        likeBtn.classList.add('active');
    } else {
        likeBtn.classList.remove('active');
    }
    
    if (postState.favorited) {
        favoriteBtn.classList.add('active');
    } else {
        favoriteBtn.classList.remove('active');
    }
    
    likeCount.textContent = postState.likeCount;
}

// 绑定点赞事件
function bindLikeEvent() {
    const likeBtn = document.getElementById('like-btn');
    likeBtn.addEventListener('click', function() {
        if (postState.liked) {
            // 取消点赞
            postState.liked = false;
            postState.likeCount--;
        } else {
            // 点赞
            postState.liked = true;
            postState.likeCount++;
        }
        
        updateUI();
        savePostState();
    });
}

// 绑定收藏事件
function bindFavoriteEvent() {
    const favoriteBtn = document.getElementById('favorite-btn');
    favoriteBtn.addEventListener('click', function() {
        postState.favorited = !postState.favorited;
        updateUI();
        savePostState();
    });
}

// 初始化Gitalk评论系统
function initGitalk() {
    // 请在这里配置Gitalk
    // 注意：需要替换为实际的GitHub OAuth配置
    const gitalk = new Gitalk({
        clientID: 'YOUR_CLIENT_ID',
        clientSecret: 'YOUR_CLIENT_SECRET',
        repo: 'your-repo',
        owner: 'your-github-username',
        admin: ['your-github-username'],
        id: location.pathname,
        distractionFreeMode: false
    });
    
    gitalk.render('gitalk-container');
}

// 更新帖子页面语言
function updatePostPageLanguage() {
    // 扩展语言包
    lang.zh['related-posts'] = '相关帖子推荐';
    lang.zh['comments'] = '评论区';
    lang.zh['like'] = '点赞';
    lang.zh['favorite'] = '收藏';
    lang.zh['back-to-community'] = '返回社区';
    
    lang.ko['related-posts'] = '관련 게시물 추천';
    lang.ko['comments'] = '댓글 섹션';
    lang.ko['like'] = '좋아요';
    lang.ko['favorite'] = '즐겨찾기';
    lang.ko['back-to-community'] = '커뮤니티로 돌아가기';
    
    // 重新应用语言
    const currentLang = document.querySelector('.lang-btn.active').id.split('-')[0];
    changeLanguage(currentLang);
}

// 重写changeLanguage函数以支持帖子页面
const originalChangeLanguage = changeLanguage;
changeLanguage = function(langCode) {
    originalChangeLanguage(langCode);
    updatePostPageLanguage();
};