// 商品数据
const products = [
    {
        id: 1,
        title: "汉族剪纸艺术作品",
        price: 88,
        ethnic: "汉族",
        category: "ethnic",
        thumbnail: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=traditional%20Chinese%20paper%20cutting%20art%20work&image_size=landscape_4_3",
        description: "纯手工剪纸艺术作品，展现汉族传统剪纸的精美技艺，适合装饰家居或作为礼品赠送。"
    },
    {
        id: 2,
        title: "苗族银饰项链",
        price: 298,
        ethnic: "苗族",
        category: "ethnic",
        thumbnail: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Miao%20ethnic%20silver%20jewelry%20necklace&image_size=landscape_4_3",
        description: "苗族传统银饰工艺制作的项链，做工精细，图案精美，展现苗族文化的独特魅力。"
    },
    {
        id: 3,
        title: "蒙古族羊绒围巾",
        price: 198,
        ethnic: "蒙古族",
        category: "ethnic",
        thumbnail: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Mongolian%20cashmere%20scarf&image_size=landscape_4_3",
        description: "蒙古族传统工艺制作的羊绒围巾，保暖舒适，图案具有蒙古族特色，是冬季必备的时尚单品。"
    },
    {
        id: 4,
        title: "藏族唐卡挂画",
        price: 398,
        ethnic: "藏族",
        category: "ethnic",
        thumbnail: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Tibetan%20Thangka%20painting%20wall%20art&image_size=landscape_4_3",
        description: "藏族传统唐卡艺术作品，手工绘制，色彩鲜艳，展现藏族文化的深厚底蕴。"
    },
    {
        id: 5,
        title: "江南丝绸手帕",
        price: 68,
        ethnic: "汉族",
        category: "regional",
        thumbnail: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Jiangnan%20silk%20handkerchief&image_size=landscape_4_3",
        description: "江南传统丝绸手帕，质地柔软，图案精美，展现江南水乡的典雅韵味。"
    },
    {
        id: 6,
        title: "西北羊毛挂毯",
        price: 268,
        ethnic: "维吾尔族",
        category: "regional",
        thumbnail: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Northwest%20wool%20tapestry&image_size=landscape_4_3",
        description: "西北传统羊毛挂毯，手工编织，图案富有民族特色，是家居装饰的理想选择。"
    },
    {
        id: 7,
        title: "传承人手工陶瓷茶具",
        price: 498,
        ethnic: "汉族",
        category: "master",
        thumbnail: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=master%20craftsman%20handmade%20ceramic%20tea%20set&image_size=landscape_4_3",
        description: "非遗传承人手工制作的陶瓷茶具，工艺精湛，造型美观，是品茶爱好者的必备之选。"
    },
    {
        id: 8,
        title: "共同体联名文创套装",
        price: 598,
        ethnic: "多民族",
        category: "community",
        thumbnail: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=multi-ethnic%20joint%20cultural%20creative%20set&image_size=landscape_4_3",
        description: "融合各民族文化元素的文创套装，包含多种非遗手作，展现中华民族文化的多样性和统一性。"
    }
];

// 收藏状态
let favorites = JSON.parse(localStorage.getItem('shopFavorites')) || [];

// 初始化页面
document.addEventListener('DOMContentLoaded', function() {
    // 渲染商品列表
    renderProducts(products);
    
    // 绑定分类筛选事件
    bindCategoryEvents();
    
    // 绑定弹窗事件
    bindModalEvents();
    
    // 更新语言
    updateShopPageLanguage();
});

// 渲染商品列表
function renderProducts(productList) {
    const productGrid = document.getElementById('product-grid');
    
    if (productList.length === 0) {
        productGrid.innerHTML = `
            <div class="empty-state">
                <i>🛍️</i>
                <p>暂无商品</p>
            </div>
        `;
        return;
    }
    
    productGrid.innerHTML = '';
    productList.forEach(product => {
        const isFavorite = favorites.includes(product.id);
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.setAttribute('data-category', product.category);
        
        productCard.innerHTML = `
            <div class="product-img">
                <div class="product-placeholder">
                    <i class="fas fa-gem"></i>
                    <span>非遗好物</span>
                </div>
                <button class="favorite-btn ${isFavorite ? 'active' : ''}" data-id="${product.id}">★</button>
            </div>
            <div class="product-info">
                <div class="product-tags">
                    <span class="product-tag">${product.ethnic}</span>
                </div>
                <h3 class="product-title">${product.title}</h3>
                <div class="product-price">¥${product.price}</div>
                <div class="product-actions">
                    <button class="buy-btn" data-lang-key="buy-now">立即购买</button>
                    <button class="detail-btn" data-id="${product.id}" data-lang-key="view-details">查看详情</button>
                </div>
            </div>
        `;
        
        productGrid.appendChild(productCard);
    });
    
    // 绑定收藏事件
    bindFavoriteEvents();
    
    // 绑定详情按钮事件
    bindDetailEvents();
    
    // 绑定购买按钮事件
    bindBuyEvents();
}

// 绑定分类筛选事件
function bindCategoryEvents() {
    document.querySelectorAll('.category-item').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const category = this.getAttribute('data-category');
            
            if (category === 'all') {
                renderProducts(products);
            } else {
                const filteredProducts = products.filter(product => product.category === category);
                renderProducts(filteredProducts);
            }
        });
    });
}

// 绑定收藏事件
function bindFavoriteEvents() {
    document.querySelectorAll('.favorite-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            const isFavorite = favorites.includes(productId);
            
            if (isFavorite) {
                // 取消收藏
                favorites = favorites.filter(id => id !== productId);
                this.classList.remove('active');
            } else {
                // 添加收藏
                favorites.push(productId);
                this.classList.add('active');
            }
            
            // 保存到localStorage
            localStorage.setItem('shopFavorites', JSON.stringify(favorites));
        });
    });
}

// 绑定详情按钮事件
function bindDetailEvents() {
    document.querySelectorAll('.detail-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            const product = products.find(p => p.id === productId);
            
            if (product) {
                showProductModal(product);
            }
        });
    });
}

// 绑定购买按钮事件
function bindBuyEvents() {
    document.querySelectorAll('.buy-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            // 模拟购买行为，跳转到外部链接
            window.open('#', '_blank');
        });
    });
}

// 显示商品详情弹窗
function showProductModal(product) {
    const modal = document.getElementById('product-modal');
    const modalBody = document.getElementById('modal-body');
    
    modalBody.innerHTML = `
        <div class="modal-img">
            <div class="product-placeholder">
                <i class="fas fa-gem"></i>
                <span>非遗好物</span>
            </div>
        </div>
        <div class="modal-info">
            <h2>${product.title}</h2>
            <div class="product-tags">
                <span class="product-tag">${product.ethnic}</span>
            </div>
            <div class="product-price">¥${product.price}</div>
            <p>${product.description}</p>
            <div class="modal-actions">
                <button class="buy-btn" data-lang-key="buy-now">立即购买</button>
                <button class="detail-btn" data-lang-key="close">关闭</button>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
    
    // 绑定弹窗内的按钮事件
    modalBody.querySelector('.buy-btn').addEventListener('click', function() {
        window.open('#', '_blank');
    });
    
    modalBody.querySelector('.detail-btn').addEventListener('click', function() {
        modal.style.display = 'none';
    });
}

// 绑定弹窗事件
function bindModalEvents() {
    const modal = document.getElementById('product-modal');
    const closeBtn = document.querySelector('.close-btn');
    
    // 点击关闭按钮
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
    });
    
    // 点击弹窗外部关闭
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// 更新商城页面语言
function updateShopPageLanguage() {
    // 扩展语言包
    lang.zh['shop-title'] = '匠心好物 · 非遗商城';
    lang.zh['shop-subtitle'] = '精选非遗手作，传承民族文化';
    lang.zh['ethnic-crafts'] = '民族手作';
    lang.zh['regional-creative'] = '地域文创';
    lang.zh['master-crafts'] = '传承人手作';
    lang.zh['community-joint'] = '共同体联名款';
    lang.zh['product-list'] = '商品列表';
    lang.zh['concentric-goods'] = '同心好物 · 多民族文创组合';
    lang.zh['featured-title'] = '中华民族共同体文创套装';
    lang.zh['featured-desc'] = '融合各民族文化元素的文创套装，包含汉族剪纸、蒙古族银饰、藏族唐卡等多种非遗手作，展现中华民族文化的多样性和统一性。';
    lang.zh['view-details'] = '查看详情';
    lang.zh['buy-now'] = '立即购买';
    lang.zh['close'] = '关闭';
    
    lang.ko['shop-title'] = '장인의 좋은 물건 · 비전승 상점';
    lang.ko['shop-subtitle'] = '선택된 비전승 수공예품, 민족 문화를 전승하다';
    lang.ko['ethnic-crafts'] = '민족 수공예';
    lang.ko['regional-creative'] = '지역 문화 창작';
    lang.ko['master-crafts'] = '전승자 수공예';
    lang.ko['community-joint'] = '공동체 제휴 제품';
    lang.ko['product-list'] = '상품 목록';
    lang.ko['concentric-goods'] = '동심의 좋은 물건 · 다민족 문화 창작 조합';
    lang.ko['featured-title'] = '중화민족 공동체 문화 창작 세트';
    lang.ko['featured-desc'] = '각 민족 문화 요소를 융합한 문화 창작 세트로, 한족 종이 절단, 몽골족 은장식, 차이족 당카 등 다양한 비전승 수공예품을 포함하여 중화민족 문화의 다양성과 통일성을 보여줍니다.';
    lang.ko['view-details'] = '상세 보기';
    lang.ko['buy-now'] = '즉시 구매';
    lang.ko['close'] = '닫기';
    
    // 重新应用语言
    const currentLang = localStorage.getItem('language') || 'zh';
    changeLanguage(currentLang);
}

// 重写changeLanguage函数以支持商城页面
const originalChangeLanguage = changeLanguage;
changeLanguage = function(langCode) {
    originalChangeLanguage(langCode);
    updateShopPageLanguage();
};