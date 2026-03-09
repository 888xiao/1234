// 全局交互函数

// 显示提示消息
function showMessage(text, bgColor) {
    // 创建提示元素
    const message = document.createElement('div');
    message.className = 'message-toast';
    message.textContent = text;
    message.style.backgroundColor = bgColor;
    
    // 添加到页面
    document.body.appendChild(message);
    
    // 显示动画
    setTimeout(() => {
        message.style.opacity = '1';
        message.style.transform = 'translate(-50%, 0)';
    }, 10);
    
    // 2秒后消失
    setTimeout(() => {
        message.style.opacity = '0';
        message.style.transform = 'translate(-50%, -20px)';
        setTimeout(() => {
            document.body.removeChild(message);
        }, 300);
    }, 2000);
}

// 收藏功能
function initFavoriteButtons() {
    document.addEventListener('click', function(e) {
        if (e.target.closest('.favorite-btn')) {
            const btn = e.target.closest('.favorite-btn');
            const id = btn.getAttribute('data-id');
            
            // 缩放动画
            btn.style.transform = 'scale(0.9)';
            setTimeout(() => {
                btn.style.transform = 'scale(1)';
            }, 150);
            
            // 切换收藏状态
            const isActive = btn.classList.contains('active');
            
            if (isActive) {
                // 取消收藏
                btn.classList.remove('active');
                showMessage('❌ 已取消', '#C91F37');
            } else {
                // 收藏成功
                btn.classList.add('active');
                showMessage('✅ 收藏成功', '#D4AF37');
            }
        }
    });
}

// 点赞功能
function initLikeButtons() {
    document.addEventListener('click', function(e) {
        if (e.target.closest('.like-btn')) {
            const btn = e.target.closest('.like-btn');
            const id = btn.getAttribute('data-id');
            
            // 检查是否已点赞（使用localStorage记录）
            const likedItems = JSON.parse(localStorage.getItem('likedItems')) || [];
            const isLiked = likedItems.includes(id);
            
            if (isLiked) {
                return; // 已点赞，不再处理
            }
            
            // 心形跳动动画
            const likeIcon = btn.querySelector('.like-icon') || btn.querySelector('.icon');
            if (likeIcon) {
                likeIcon.style.animation = 'heartBeat 0.6s ease-in-out';
                setTimeout(() => {
                    likeIcon.style.animation = '';
                }, 600);
            }
            
            // 标记为已点赞
            likedItems.push(id);
            localStorage.setItem('likedItems', JSON.stringify(likedItems));
            
            // 更新点赞数
            const likeCount = btn.querySelector('.like-count') || btn.querySelector('.count');
            if (likeCount) {
                let count = parseInt(likeCount.textContent);
                likeCount.textContent = count + 1;
            }
            
            // 更新按钮状态
            btn.classList.add('active');
        }
    });
}

// 为所有卡片添加悬停效果
function initCardHoverEffects() {
    const cards = document.querySelectorAll('.course-card, .discussion-card, .product-card, .post-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 4px 15px rgba(0,0,0,0.05)';
        });
    });
}

// 为所有按钮添加点击涟漪效果
function initButtonRippleEffects() {
    const buttons = document.querySelectorAll('button, .buy-btn, .detail-btn, .featured-btn');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // 简单实现：点击时背景变深
            const originalBg = this.style.backgroundColor;
            this.style.backgroundColor = '#C91F37';
            setTimeout(() => {
                this.style.backgroundColor = originalBg;
            }, 200);
        });
    });
}

// 初始化所有交互
function initGlobalInteractions() {
    initFavoriteButtons();
    initLikeButtons();
    initCardHoverEffects();
    initButtonRippleEffects();
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', initGlobalInteractions);

// 添加CSS样式
const style = document.createElement('style');
style.textContent = `
    /* 提示消息样式 */
    .message-toast {
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translate(-50%, -20px);
        padding: 12px 24px;
        border-radius: 25px;
        color: white;
        font-size: 14px;
        font-weight: 500;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        opacity: 0;
        transition: all 0.3s ease;
        z-index: 10000;
    }
    
    /* 心形跳动动画 */
    @keyframes heartBeat {
        0% {
            transform: scale(1);
        }
        14% {
            transform: scale(1.3);
        }
        28% {
            transform: scale(1);
        }
        42% {
            transform: scale(1.3);
        }
        70% {
            transform: scale(1);
        }
    }
    
    /* 已点赞状态 */
    .like-btn.active .like-icon,
    .like-btn.active .icon {
        color: #C91F37;
    }
    
    /* 未点赞状态 */
    .like-btn .like-icon,
    .like-btn .icon {
        color: #999;
    }
`;
document.head.appendChild(style);
