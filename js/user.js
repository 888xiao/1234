// 用户系统管理

class UserSystem {
    constructor() {
        this.currentUser = null;
        this.users = JSON.parse(localStorage.getItem('users')) || [];
        this.init();
    }

    init() {
        // 检查是否有已登录用户
        const savedUser = localStorage.getItem('currentUser');
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
            this.updateUserInterface();
        }
    }

    // 注册新用户
    register(username, password, nickname, ethnic, hometown, avatar) {
        // 检查用户名是否已存在
        if (this.users.some(user => user.username === username)) {
            return { success: false, message: '用户名已存在' };
        }

        // 创建新用户
        const newUser = {
            id: Date.now().toString(),
            username,
            password,
            nickname,
            ethnic,
            hometown,
            avatar: avatar || 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=traditional%20Chinese%20style%20avatar%20placeholder&image_size=square',
            level: 1,
            experience: 0,
            points: 0,
            posts: [],
            comments: [],
            favorites: [],
            followers: [],
            following: [],
            lastLogin: new Date().toISOString(),
            createdAt: new Date().toISOString(),
            dailyCheckin: null
        };

        this.users.push(newUser);
        localStorage.setItem('users', JSON.stringify(this.users));
        return { success: true, user: newUser };
    }

    // 用户登录
    login(username, password) {
        const user = this.users.find(user => user.username === username && user.password === password);
        if (user) {
            user.lastLogin = new Date().toISOString();
            this.currentUser = user;
            localStorage.setItem('currentUser', JSON.stringify(user));
            localStorage.setItem('users', JSON.stringify(this.users));
            this.updateUserInterface();
            return { success: true, user };
        }
        return { success: false, message: '用户名或密码错误' };
    }

    // 用户登出
    logout() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
        this.updateUserInterface();
    }

    // 更新用户信息
    updateUser(userId, updates) {
        const index = this.users.findIndex(user => user.id === userId);
        if (index !== -1) {
            this.users[index] = { ...this.users[index], ...updates };
            localStorage.setItem('users', JSON.stringify(this.users));
            if (this.currentUser && this.currentUser.id === userId) {
                this.currentUser = this.users[index];
                localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
            }
            return { success: true, user: this.users[index] };
        }
        return { success: false, message: '用户不存在' };
    }

    // 上传头像
    uploadAvatar(userId, base64Image) {
        return this.updateUser(userId, { avatar: base64Image });
    }

    // 获取用户信息
    getUser(userId) {
        return this.users.find(user => user.id === userId);
    }

    // 获取当前用户
    getCurrentUser() {
        return this.currentUser;
    }

    // 检查用户是否登录
    isLoggedIn() {
        return this.currentUser !== null;
    }

    // 更新用户界面
    updateUserInterface() {
        const loginBtn = document.getElementById('login-btn');
        const registerBtn = document.getElementById('register-btn');
        const userMenu = document.getElementById('user-menu');
        const userAvatar = document.getElementById('user-avatar');
        const userName = document.getElementById('user-name');

        if (this.isLoggedIn()) {
            if (loginBtn) loginBtn.style.display = 'none';
            if (registerBtn) registerBtn.style.display = 'none';
            if (userMenu) userMenu.style.display = 'block';
            if (userAvatar) userAvatar.src = this.currentUser.avatar;
            if (userName) userName.textContent = this.currentUser.nickname;
        } else {
            if (loginBtn) loginBtn.style.display = 'block';
            if (registerBtn) registerBtn.style.display = 'block';
            if (userMenu) userMenu.style.display = 'none';
        }
    }

    // 计算用户等级
    calculateLevel(experience) {
        if (experience < 100) return 1;
        if (experience < 500) return 2;
        if (experience < 1000) return 3;
        if (experience < 2000) return 4;
        if (experience < 3000) return 5;
        if (experience < 5000) return 6;
        if (experience < 8000) return 7;
        if (experience < 12000) return 8;
        if (experience < 18000) return 9;
        return 10;
    }

    // 获取等级称号
    getLevelTitle(level) {
        if (level < 5) return '非遗爱好者';
        if (level < 10) return '文化传承人';
        return '文脉守护者';
    }

    // 增加用户经验和积分
    addExperienceAndPoints(userId, experience, points) {
        const user = this.getUser(userId);
        if (user) {
            user.experience += experience;
            user.points += points;
            user.level = this.calculateLevel(user.experience);
            this.updateUser(userId, user);
        }
    }

    // 每日签到
    dailyCheckin(userId) {
        const user = this.getUser(userId);
        if (user) {
            const today = new Date().toDateString();
            if (user.dailyCheckin !== today) {
                user.dailyCheckin = today;
                this.addExperienceAndPoints(userId, 10, 5);
                return { success: true, message: '签到成功，获得10经验和5积分' };
            }
            return { success: false, message: '今日已签到' };
        }
        return { success: false, message: '用户不存在' };
    }

    // 关注用户
    followUser(followerId, followingId) {
        const follower = this.getUser(followerId);
        const following = this.getUser(followingId);

        if (follower && following) {
            if (!follower.following.includes(followingId)) {
                follower.following.push(followingId);
                this.updateUser(followerId, follower);
            }

            if (!following.followers.includes(followerId)) {
                following.followers.push(followerId);
                this.updateUser(followingId, following);
            }

            return { success: true };
        }
        return { success: false, message: '用户不存在' };
    }

    // 取消关注
    unfollowUser(followerId, followingId) {
        const follower = this.getUser(followerId);
        const following = this.getUser(followingId);

        if (follower && following) {
            follower.following = follower.following.filter(id => id !== followingId);
            this.updateUser(followerId, follower);

            following.followers = following.followers.filter(id => id !== followerId);
            this.updateUser(followingId, following);

            return { success: true };
        }
        return { success: false, message: '用户不存在' };
    }

    // 检查是否已关注
    isFollowing(followerId, followingId) {
        const follower = this.getUser(followerId);
        return follower ? follower.following.includes(followingId) : false;
    }

    // 获取用户列表（用于搜索）
    getUsers() {
        return this.users.map(user => ({
            id: user.id,
            username: user.username,
            nickname: user.nickname,
            avatar: user.avatar,
            level: user.level,
            ethnic: user.ethnic
        }));
    }
}

// 初始化用户系统
const userSystem = new UserSystem();

