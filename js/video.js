// 视频数据
const videos = [
    {
        id: 1,
        title: "汉族剪纸艺术传承",
        ethnic: "汉族",
        region: "华北",
        type: "美术",
        thumbnail: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=traditional%20Chinese%20paper%20cutting%20art%20class&image_size=landscape_4_3",
        views: 1250,
        isCommunity: false,
        bv: "BV1xx411c7mW"
    },
    {
        id: 2,
        title: "苗族银饰锻造技艺",
        ethnic: "苗族",
        region: "西南",
        type: "传统技艺",
        thumbnail: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Miao%20ethnic%20silver%20jewelry%20forging%20art&image_size=landscape_4_3",
        views: 890,
        isCommunity: false,
        bv: "BV1W7411G7Cv"
    },
    {
        id: 3,
        title: "蒙古族长调民歌",
        ethnic: "蒙古族",
        region: "西北",
        type: "音乐",
        thumbnail: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Mongolian%20long%20song%20performance&image_size=landscape_4_3",
        views: 1560,
        isCommunity: false,
        bv: "BV1eRrfYvETi"
    },
    {
        id: 4,
        title: "藏族唐卡绘画",
        ethnic: "藏族",
        region: "西南",
        type: "美术",
        thumbnail: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Tibetan%20Thangka%20painting%20art&image_size=landscape_4_3",
        views: 980,
        isCommunity: false,
        bv: "BV1q7411n7bX"
    },
    {
        id: 5,
        title: "维吾尔族木卡姆艺术",
        ethnic: "维吾尔族",
        region: "西北",
        type: "音乐",
        thumbnail: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Uygur%20Mukam%20music%20performance&image_size=landscape_4_3",
        views: 1120,
        isCommunity: false,
        bv: "BV1Mq4y1e78J"
    },
    {
        id: 6,
        title: "壮族织锦技艺",
        ethnic: "壮族",
        region: "岭南",
        type: "传统技艺",
        thumbnail: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Zhuang%20ethnic%20brocade%20weaving%20art&image_size=landscape_4_3",
        views: 750,
        isCommunity: false,
        bv: "BV1LZ4y1M7nC"
    },
    {
        id: 7,
        title: "江南昆曲表演",
        ethnic: "汉族",
        region: "江南",
        type: "戏曲",
        thumbnail: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Jiangnan%20Kunqu%20opera%20performance&image_size=landscape_4_3",
        views: 1320,
        isCommunity: false,
        bv: "BV1Q7411S7n7"
    },
    {
        id: 8,
        title: "多民族共享技艺：传统陶瓷制作",
        ethnic: "多民族",
        region: "全国",
        type: "传统技艺",
        thumbnail: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=traditional%20Chinese%20ceramic%20making%20multi-ethnic&image_size=landscape_4_3",
        views: 1890,
        isCommunity: true,
        bv: "BV1Z7411L7J6"
    },
    {
        id: 9,
        title: "多民族共享技艺：传统纺织",
        ethnic: "多民族",
        region: "全国",
        type: "传统技艺",
        thumbnail: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=traditional%20Chinese%20textile%20multi-ethnic&image_size=landscape_4_3",
        views: 1450,
        isCommunity: true,
        bv: "BV1p7411B7nQ"
    }
];

// 筛选状态
let filterState = {
    ethnic: 'all',
    region: 'all',
    type: 'all',
    search: ''
};

// 收藏状态
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

// 初始化页面
document.addEventListener('DOMContentLoaded', function() {
    // 渲染视频列表
    renderVideos(videos);
    
    // 绑定筛选事件
    bindFilterEvents();
    
    // 绑定搜索事件
    bindSearchEvent();
    
    // 绑定收藏事件
    bindFavoriteEvents();
    
    // 更新语言
    updateVideoPageLanguage();
});

// 渲染视频列表
function renderVideos(videoList) {
    const videoGrid = document.getElementById('video-grid');
    videoGrid.innerHTML = '';
    
    if (videoList.length === 0) {
        videoGrid.innerHTML = '<div class="no-videos">暂无符合条件的视频</div>';
        return;
    }
    
    videoList.forEach(video => {
        const videoCard = document.createElement('div');
        videoCard.className = 'video-card';
        videoCard.setAttribute('data-ethnic', video.ethnic);
        videoCard.setAttribute('data-region', video.region);
        videoCard.setAttribute('data-type', video.type);
        
        const isFavorite = favorites.includes(video.id);
        
        videoCard.innerHTML = `
            <div class="video-thumbnail">
                <img src="${video.thumbnail}" alt="${video.title}">
                <div class="video-play-btn" data-bv="${video.bv}"></div>
                <div class="video-player" style="display: none;"></div>
            </div>
            <div class="video-info">
                <div class="video-tags">
                    <span class="video-tag">${video.ethnic}</span>
                    <span class="video-tag">${video.region}</span>
                    ${video.isCommunity ? '<span class="video-tag community">多民族共享技艺</span>' : ''}
                </div>
                <h3 class="video-title">${video.title}</h3>
                <div class="video-actions">
                    <button class="favorite-btn ${isFavorite ? 'active' : ''}" data-id="${video.id}">
                        <span>${isFavorite ? '已收藏' : '收藏'}</span>
                    </button>
                    <div class="view-count">
                        <span>${video.views} 次观看</span>
                    </div>
                </div>
            </div>
        `;
        
        videoGrid.appendChild(videoCard);
    });
    
    // 重新绑定收藏事件
    bindFavoriteEvents();
    
    // 绑定播放按钮事件
    bindPlayEvents();
}

// 绑定播放按钮事件
function bindPlayEvents() {
    document.querySelectorAll('.video-play-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const bv = this.getAttribute('data-bv');
            const playerContainer = this.nextElementSibling;
            const thumbnail = this.previousElementSibling;
            
            // 隐藏缩略图，显示播放器
            thumbnail.style.display = 'none';
            this.style.display = 'none';
            playerContainer.style.display = 'block';
            
            // 嵌入B站视频
            playerContainer.innerHTML = `
                <iframe src="https://player.bilibili.com/player.html?bvid=${bv}&page=1" 
                        scrolling="no" 
                        border="0" 
                        frameborder="no" 
                        framespacing="0" 
                        allowfullscreen="true" 
                        width="100%" 
                        height="180px">
                </iframe>
            `;
        });
    });
}

// 绑定筛选事件
function bindFilterEvents() {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const filterType = this.getAttribute('data-filter');
            const filterValue = this.getAttribute('data-value');
            
            // 更新筛选状态
            filterState[filterType] = filterValue;
            
            // 更新按钮状态
            document.querySelectorAll(`[data-filter="${filterType}"]`).forEach(b => {
                b.classList.remove('active');
            });
            this.classList.add('active');
            
            // 筛选并渲染视频
            filterVideos();
        });
    });
}

// 绑定搜索事件
function bindSearchEvent() {
    const searchInput = document.getElementById('video-search');
    searchInput.addEventListener('input', function() {
        filterState.search = this.value.toLowerCase();
        filterVideos();
    });
}

// 绑定收藏事件
function bindFavoriteEvents() {
    document.querySelectorAll('.favorite-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const videoId = parseInt(this.getAttribute('data-id'));
            const isFavorite = favorites.includes(videoId);
            
            if (isFavorite) {
                // 取消收藏
                favorites = favorites.filter(id => id !== videoId);
                this.classList.remove('active');
                this.querySelector('span').textContent = '收藏';
            } else {
                // 添加收藏
                favorites.push(videoId);
                this.classList.add('active');
                this.querySelector('span').textContent = '已收藏';
            }
            
            // 保存到localStorage
            localStorage.setItem('favorites', JSON.stringify(favorites));
        });
    });
}

// 筛选视频
function filterVideos() {
    let filteredVideos = videos;
    
    // 按民族筛选
    if (filterState.ethnic !== 'all') {
        filteredVideos = filteredVideos.filter(video => video.ethnic === filterState.ethnic);
    }
    
    // 按地域筛选
    if (filterState.region !== 'all') {
        filteredVideos = filteredVideos.filter(video => video.region === filterState.region);
    }
    
    // 按类型筛选
    if (filterState.type !== 'all') {
        filteredVideos = filteredVideos.filter(video => video.type === filterState.type);
    }
    
    // 按搜索词筛选
    if (filterState.search) {
        filteredVideos = filteredVideos.filter(video => 
            video.title.toLowerCase().includes(filterState.search)
        );
    }
    
    // 渲染筛选结果
    renderVideos(filteredVideos);
}

// 更新视频页面语言
function updateVideoPageLanguage() {
    // 扩展语言包
    lang.zh['video-class-title'] = '非遗传习 · 视频课堂';
    lang.zh['video-class-subtitle'] = '通过视频学习传统非遗技艺，感受中华民族文化的魅力';
    lang.zh['video-search-placeholder'] = '搜索视频课程...';
    lang.zh['filter-ethnic'] = '按民族筛选';
    lang.zh['filter-region'] = '按地域筛选';
    lang.zh['filter-type'] = '按非遗类型筛选';
    lang.zh['video-list-title'] = '视频课程列表';
    
    lang.ko['video-class-title'] = '비전승 전习 · 비디오 강의실';
    lang.ko['video-class-subtitle'] = '비디오를 통해 전통 비전승 기술을 배우고 중화민족 문화의 매력을 느끼다';
    lang.ko['video-search-placeholder'] = '비디오 강의 검색...';
    lang.ko['filter-ethnic'] = '민족별 필터링';
    lang.ko['filter-region'] = '지역별 필터링';
    lang.ko['filter-type'] = '비전승 유형별 필터링';
    lang.ko['video-list-title'] = '비디오 강의 목록';
    
    // 重新应用语言
    const currentLang = localStorage.getItem('language') || 'zh';
    changeLanguage(currentLang);
}

// 重写changeLanguage函数以支持视频页面
const originalChangeLanguage = changeLanguage;
changeLanguage = function(langCode) {
    originalChangeLanguage(langCode);
    updateVideoPageLanguage();
};