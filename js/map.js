// 地区非遗数据
const regionData = {
    north: {
        name: "华北地区",
        courses: [
            { id: 1, title: "北京景泰蓝制作技艺",民族: "汉族", link: "video.html" },
            { id: 2, title: "河北衡水内画",民族: "汉族", link: "video.html" },
            { id: 3, title: "山西剪纸",民族: "汉族", link: "video.html" }
        ],
        posts: [
            { id: 1, title: "华北地区非遗保护现状", author: "文化学者", link: "post.html" },
            { id: 2, title: "北京老字号的传承与创新", author: "非遗研究者", link: "post.html" }
        ],
        products: [
            { id: 1, name: "北京景泰蓝花瓶", price: "¥880", link: "shop.html" },
            { id: 2, name: "山西剪纸艺术画", price: "¥120", link: "shop.html" }
        ]
    },
    northeast: {
        name: "东北地区",
        courses: [
            { id: 1, title: "满族剪纸",民族: "满族", link: "video.html" },
            { id: 2, title: "东北二人转表演艺术",民族: "汉族", link: "video.html" },
            { id: 3, title: "赫哲族鱼皮制作技艺",民族: "赫哲族", link: "video.html" }
        ],
        posts: [
            { id: 1, title: "东北少数民族非遗文化", author: "民俗专家", link: "post.html" },
            { id: 2, title: "二人转的历史与发展", author: "戏曲研究者", link: "post.html" }
        ],
        products: [
            { id: 1, name: "赫哲族鱼皮画", price: "¥380", link: "shop.html" },
            { id: 2, name: "满族传统服饰", price: "¥1280", link: "shop.html" }
        ]
    },
    east: {
        name: "华东地区",
        courses: [
            { id: 1, title: "苏州评弹",民族: "汉族", link: "video.html" },
            { id: 2, title: "杭州西湖龙井炒制技艺",民族: "汉族", link: "video.html" },
            { id: 3, title: "徽州木雕",民族: "汉族", link: "video.html" }
        ],
        posts: [
            { id: 1, title: "江南地区的非遗保护", author: "文化学者", link: "post.html" },
            { id: 2, title: "苏州园林与传统工艺", author: "建筑专家", link: "post.html" }
        ],
        products: [
            { id: 1, name: "苏州刺绣丝巾", price: "¥280", link: "shop.html" },
            { id: 2, name: "杭州龙井茶礼盒", price: "¥580", link: "shop.html" }
        ]
    },
    central: {
        name: "华中地区",
        courses: [
            { id: 1, title: "武汉汉剧",民族: "汉族", link: "video.html" },
            { id: 2, title: "湖南花鼓戏",民族: "汉族", link: "video.html" },
            { id: 3, title: "河南豫剧",民族: "汉族", link: "video.html" }
        ],
        posts: [
            { id: 1, title: "中原地区的戏曲文化", author: "戏曲专家", link: "post.html" },
            { id: 2, title: "湖湘文化与非遗传承", author: "文化学者", link: "post.html" }
        ],
        products: [
            { id: 1, name: "河南钧瓷茶具", price: "¥680", link: "shop.html" },
            { id: 2, name: "湖南湘绣摆件", price: "¥480", link: "shop.html" }
        ]
    },
    south: {
        name: "华南地区",
        courses: [
            { id: 1, title: "广东粤剧",民族: "汉族", link: "video.html" },
            { id: 2, title: "福建南音",民族: "汉族", link: "video.html" },
            { id: 3, title: "广西壮族绣球制作",民族: "壮族", link: "video.html" }
        ],
        posts: [
            { id: 1, title: "岭南文化与非遗", author: "文化学者", link: "post.html" },
            { id: 2, title: "闽南传统工艺的保护", author: "非遗研究者", link: "post.html" }
        ],
        products: [
            { id: 1, name: "广西壮族绣球", price: "¥180", link: "shop.html" },
            { id: 2, name: "广东广彩瓷瓶", price: "¥780", link: "shop.html" }
        ]
    },
    southwest: {
        name: "西南地区",
        courses: [
            { id: 1, title: "四川变脸",民族: "汉族", link: "video.html" },
            { id: 2, title: "云南傣族孔雀舞",民族: "傣族", link: "video.html" },
            { id: 3, title: "贵州苗族银饰制作",民族: "苗族", link: "video.html" }
        ],
        posts: [
            { id: 1, title: "西南少数民族非遗文化", author: "民族学专家", link: "post.html" },
            { id: 2, title: "川剧的传承与发展", author: "戏曲研究者", link: "post.html" }
        ],
        products: [
            { id: 1, name: "苗族银饰项链", price: "¥580", link: "shop.html" },
            { id: 2, name: "云南傣族织锦", price: "¥380", link: "shop.html" }
        ]
    },
    northwest: {
        name: "西北地区",
        courses: [
            { id: 1, title: "陕西秦腔",民族: "汉族", link: "video.html" },
            { id: 2, title: "新疆维吾尔族木卡姆",民族: "维吾尔族", link: "video.html" },
            { id: 3, title: "甘肃敦煌壁画临摹",民族: "汉族", link: "video.html" }
        ],
        posts: [
            { id: 1, title: "西北丝绸之路非遗文化", author: "历史学者", link: "post.html" },
            { id: 2, title: "新疆少数民族传统音乐", author: "音乐专家", link: "post.html" }
        ],
        products: [
            { id: 1, name: "新疆维吾尔族花帽", price: "¥180", link: "shop.html" },
            { id: 2, title: "陕西凤翔泥塑", price: "¥280", link: "shop.html" }
        ]
    }
};

// 文化交融节点数据
const culturalNodes = {
    "西安": {
        description: "西安是中华文明的重要发祥地，丝绸之路的起点，融合了汉族、回族等多个民族的文化。",
        heritage: ["秦腔", "西安鼓乐", "蓝田玉雕刻"]
    },
    "洛阳": {
        description: "洛阳是中国古代的政治、经济、文化中心，多个朝代的都城，文化交融的重要节点。",
        heritage: ["洛阳龙门石窟", "洛阳牡丹花会", "洛阳水席"]
    },
    "成都": {
        description: "成都历史悠久，是古蜀文明的发祥地，融合了汉族、藏族、羌族等民族文化。",
        heritage: ["川剧", "成都糖画", "蜀绣"]
    },
    "武汉": {
        description: "武汉是华中地区的文化中心，融合了荆楚文化与中原文化。",
        heritage: ["汉剧", "武汉杂技", "热干面制作技艺"]
    },
    "广州": {
        description: "广州是岭南文化的中心，海上丝绸之路的起点，融合了中原文化与海洋文化。",
        heritage: ["粤剧", "广彩瓷", "龙舟竞渡"]
    },
    "兰州": {
        description: "兰州是西北地区的重要城市，丝绸之路的重要节点，融合了汉族、回族等民族文化。",
        heritage: ["兰州拉面制作技艺", "黄河水车制作技艺", "陇剧"]
    },
    "呼和浩特": {
        description: "呼和浩特是内蒙古的首府，融合了蒙古族与汉族文化。",
        heritage: ["蒙古族长调", "蒙古包制作技艺", "马头琴制作"]
    }
};

// DOM元素
const modal = document.getElementById('region-modal');
const modalTitle = document.getElementById('modal-title');
const modalBody = document.getElementById('modal-body');
const closeBtn = document.querySelector('.close-btn');
const regionButtons = document.querySelectorAll('.region-btn');
const mapAreas = document.querySelectorAll('area[data-region]');
const nodes = document.querySelectorAll('.node');

// 打开弹窗
function openModal(region) {
    const data = regionData[region];
    if (!data) return;

    modalTitle.textContent = data.name + '非遗文化';
    
    // 构建弹窗内容
    let content = `
        <div class="modal-section">
            <h3>非遗课程</h3>
            <ul class="heritage-list">
                ${data.courses.map(course => `
                    <li>
                        <a href="${course.link}">${course.title}</a>
                        <span class="民族-tag">${course.民族}</span>
                    </li>
                `).join('')}
            </ul>
        </div>
        <div class="modal-section">
            <h3>文化讨论</h3>
            <ul class="heritage-list">
                ${data.posts.map(post => `
                    <li>
                        <a href="${post.link}">${post.title}</a>
                        <span class="author">${post.author}</span>
                    </li>
                `).join('')}
            </ul>
        </div>
        <div class="modal-section">
            <h3>匠心好物</h3>
            <ul class="heritage-list">
                ${data.products.map(product => `
                    <li>
                        <a href="${product.link}">${product.name}</a>
                        <span class="price">${product.price}</span>
                    </li>
                `).join('')}
            </ul>
        </div>
    `;

    modalBody.innerHTML = content;
    modal.style.display = 'flex';
}

// 关闭弹窗
function closeModal() {
    modal.style.display = 'none';
}

// 点击地图区域
mapAreas.forEach(area => {
    area.addEventListener('click', function(e) {
        e.preventDefault();
        const region = this.getAttribute('data-region');
        openModal(region);
    });
});

// 点击地区快捷按钮
regionButtons.forEach(button => {
    button.addEventListener('click', function() {
        const region = this.getAttribute('data-region');
        openModal(region);
    });
});

// 点击文化交融节点
nodes.forEach(node => {
    node.addEventListener('click', function() {
        const city = this.getAttribute('data-city');
        const nodeData = culturalNodes[city];
        
        if (nodeData) {
            modalTitle.textContent = city + ' - 中华民族文化交融节点';
            
            let content = `
                <div class="node-description">
                    <p>${nodeData.description}</p>
                </div>
                <div class="modal-section">
                    <h3>代表性非遗</h3>
                    <ul class="heritage-list">
                        ${nodeData.heritage.map(item => `
                            <li>${item}</li>
                        `).join('')}
                    </ul>
                </div>
            `;
            
            modalBody.innerHTML = content;
            modal.style.display = 'flex';
        }
    });
});

// 关闭弹窗按钮
closeBtn.addEventListener('click', closeModal);

// 点击弹窗外部关闭
window.addEventListener('click', function(e) {
    if (e.target === modal) {
        closeModal();
    }
});

// 语言切换
function updateMapLanguage() {
    const currentLang = localStorage.getItem('language') || 'zh';
    
    // 更新地区按钮文本
    document.querySelectorAll('.region-btn').forEach(btn => {
        const key = btn.getAttribute('data-lang-key');
        if (key && lang[currentLang][key]) {
            btn.textContent = lang[currentLang][key];
        }
    });
    
    // 更新弹窗标题
    const modalTitle = document.getElementById('modal-title');
    if (modalTitle) {
        // 这里可以根据弹窗内容类型更新标题
    }
}

// 初始化
function initMap() {
    updateMapLanguage();
}

// 页面加载完成后初始化
window.addEventListener('load', initMap);

// 监听语言切换事件
document.addEventListener('languageChanged', updateMapLanguage);