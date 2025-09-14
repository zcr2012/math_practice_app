/**
 * 用户认证系统
 * 提供基本的用户认证功能（简化版）
 */

const UserAuthSystem = (function() {
    'use strict';
    
    // 默认用户数据
    const DEFAULT_USER = {
        id: 'default_user',
        name: '默认用户',
        avatar: '👤',
        isLoggedIn: true,
        loginTime: new Date().toISOString()
    };
    
    let currentUser = null;
    
    /**
     * 初始化认证系统
     */
    function init() {
        console.log('初始化用户认证系统...');
        loadUserData();
        updateUI();
        console.log('用户认证系统初始化完成');
    }
    
    /**
     * 加载用户数据
     */
    function loadUserData() {
        try {
            const savedUser = localStorage.getItem('mathPracticeCurrentUser');
            if (savedUser) {
                currentUser = JSON.parse(savedUser);
                console.log('用户数据加载成功:', currentUser.name);
            } else {
                console.log('没有保存的用户数据，使用默认用户');
                currentUser = JSON.parse(JSON.stringify(DEFAULT_USER));
                saveUserData();
            }
        } catch (error) {
            console.error('加载用户数据失败:', error);
            currentUser = JSON.parse(JSON.stringify(DEFAULT_USER));
            saveUserData();
        }
    }
    
    /**
     * 保存用户数据
     */
    function saveUserData() {
        try {
            localStorage.setItem('mathPracticeCurrentUser', JSON.stringify(currentUser));
            return true;
        } catch (error) {
            console.error('保存用户数据失败:', error);
            return false;
        }
    }
    
    /**
     * 更新UI显示
     */
    function updateUI() {
        try {
            // 更新用户显示
            const userDisplay = document.getElementById('currentUserDisplay');
            if (userDisplay && currentUser) {
                userDisplay.textContent = `${currentUser.avatar} ${currentUser.name}`;
            }
            
            // 更新正确率显示
            updateAccuracyDisplay();
            
            console.log('UI更新完成');
        } catch (error) {
            console.error('更新UI失败:', error);
        }
    }
    
    /**
     * 更新正确率显示
     */
    function updateAccuracyDisplay() {
        try {
            const accuracyDisplay = document.getElementById('currentAccuracy');
            if (accuracyDisplay && typeof userDataManager !== 'undefined') {
                const stats = userDataManager.getStatistics();
                const accuracy = stats.accuracy || 0;
                accuracyDisplay.textContent = `📊 正确率: ${accuracy}%`;
            }
        } catch (error) {
            console.error('更新正确率显示失败:', error);
        }
    }
    
    /**
     * 显示登录对话框
     */
    function showLoginDialog() {
        alert('用户认证功能开发中，当前使用默认用户');
    }
    
    /**
     * 获取当前用户
     */
    function getCurrentUser() {
        return JSON.parse(JSON.stringify(currentUser));
    }
    
    /**
     * 检查是否登录
     */
    function isLoggedIn() {
        return currentUser && currentUser.isLoggedIn;
    }
    
    /**
     * 退出登录
     */
    function logout() {
        try {
            currentUser = JSON.parse(JSON.stringify(DEFAULT_USER));
            saveUserData();
            updateUI();
            console.log('用户已退出登录');
            return true;
        } catch (error) {
            console.error('退出登录失败:', error);
            return false;
        }
    }
    
    // 初始化
    init();
    
    // 公共API
    return {
        init: init,
        updateUI: updateUI,
        updateAccuracyDisplay: updateAccuracyDisplay,
        showLoginDialog: showLoginDialog,
        getCurrentUser: getCurrentUser,
        isLoggedIn: isLoggedIn,
        logout: logout
    };
})();

// 创建全局变量
window.UserAuthSystem = UserAuthSystem;