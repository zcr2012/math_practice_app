/**
 * 用户数据管理器
 * 负责管理用户的答题记录、错题本、收藏等数据
 * 使用localStorage进行数据持久化
 */

const UserDataManager = (function() {
    'use strict';
    
    // 数据版本号，用于数据迁移
    const DATA_VERSION = '1.0';
    
    // 默认数据结构
    const DEFAULT_USER_DATA = {
        version: DATA_VERSION,
        userAnswers: [],      // 用户答题记录
        favorites: [],        // 收藏题目
        errorBook: [],        // 错题本
        statistics: {
            totalQuestions: 0,
            correctAnswers: 0,
            accuracy: 0,
            lastPracticeTime: null
        },
        settings: {
            theme: 'default',
            practiceMode: 'random',
            questionCount: 20,
            autoNext: true,
            immediateFeedback: true,
            enableTimer: false,
            soundEffects: true,
            animations: true,
            showTooltips: true
        },
        importedProblems: {
            low: [],
            medium: [],
            high: []
        }
    };
    
    // 私有变量
    let userData = null;
    let dataLoaded = false;
    
    /**
     * 初始化用户数据管理器
     */
    function init() {
        console.log('初始化用户数据管理器...');
        loadUserData();
        validateDataIntegrity();
        dataLoaded = true;
        console.log('用户数据管理器初始化完成');
    }
    
    /**
     * 从localStorage加载用户数据
     */
    function loadUserData() {
        try {
            const savedData = localStorage.getItem('mathPracticeUserData');
            if (savedData) {
                userData = JSON.parse(savedData);
                console.log('从localStorage加载用户数据成功');
            } else {
                console.log('没有找到保存的用户数据，使用默认数据');
                userData = JSON.parse(JSON.stringify(DEFAULT_USER_DATA));
                saveUserData();
            }
        } catch (error) {
            console.error('加载用户数据失败:', error);
            userData = JSON.parse(JSON.stringify(DEFAULT_USER_DATA));
            saveUserData();
        }
    }
    
    /**
     * 保存用户数据到localStorage
     */
    function saveUserData() {
        try {
            localStorage.setItem('mathPracticeUserData', JSON.stringify(userData));
            console.log('用户数据保存成功');
            return true;
        } catch (error) {
            console.error('保存用户数据失败:', error);
            return false;
        }
    }
    
    /**
     * 验证数据完整性
     */
    function validateDataIntegrity() {
        if (!userData) {
            userData = JSON.parse(JSON.stringify(DEFAULT_USER_DATA));
            return;
        }
        
        // 检查必需的属性
        const requiredProps = ['userAnswers', 'favorites', 'errorBook', 'statistics', 'settings'];
        for (const prop of requiredProps) {
            if (!userData.hasOwnProperty(prop)) {
                userData[prop] = JSON.parse(JSON.stringify(DEFAULT_USER_DATA[prop]));
                console.warn(`数据完整性检查：缺少属性 ${prop}，已使用默认值`);
            }
        }
        
        // 验证统计数据
        updateStatistics();
        
        // 保存修复后的数据
        saveUserData();
    }
    
    /**
     * 更新统计数据
     */
    function updateStatistics() {
        const total = userData.userAnswers.length;
        const correct = userData.userAnswers.filter(answer => answer.isCorrect).length;
        const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
        
        userData.statistics = {
            totalQuestions: total,
            correctAnswers: correct,
            accuracy: accuracy,
            lastPracticeTime: total > 0 ? new Date().toISOString() : null
        };
    }
    
    /**
     * 添加答题记录
     */
    function addAnswerRecord(record) {
        if (!record || !record.questionId) {
            console.error('无效的答题记录:', record);
            return false;
        }
        
        try {
            // 检查是否已存在相同题目的记录
            const existingIndex = userData.userAnswers.findIndex(
                answer => answer.questionId === record.questionId
            );
            
            if (existingIndex >= 0) {
                // 更新现有记录
                userData.userAnswers[existingIndex] = {
                    ...record,
                    timestamp: new Date().toISOString()
                };
            } else {
                // 添加新记录
                userData.userAnswers.push({
                    ...record,
                    timestamp: new Date().toISOString()
                });
            }
            
            // 处理错题
            if (!record.isCorrect) {
                addToErrorBook(record);
            }
            
            // 更新统计数据
            updateStatistics();
            
            // 保存数据
            saveUserData();
            
            console.log('答题记录添加成功:', record.questionId);
            return true;
        } catch (error) {
            console.error('添加答题记录失败:', error);
            return false;
        }
    }
    
    /**
     * 添加到错题本
     */
    function addToErrorBook(errorRecord) {
        try {
            const existingError = userData.errorBook.find(
                error => error.questionId === errorRecord.questionId
            );
            
            if (existingError) {
                // 更新现有错题记录
                existingError.errorCount = (existingError.errorCount || 1) + 1;
                existingError.lastErrorTime = new Date().toISOString();
                existingError.userAnswer = errorRecord.userAnswer;
            } else {
                // 添加新的错题记录
                userData.errorBook.push({
                    questionId: errorRecord.questionId,
                    questionType: errorRecord.questionType,
                    content: errorRecord.content,
                    correctAnswer: errorRecord.correctAnswer,
                    userAnswer: errorRecord.userAnswer,
                    explanation: errorRecord.explanation,
                    knowledgePoint: errorRecord.knowledgePoint,
                    difficulty: errorRecord.difficulty,
                    errorCount: 1,
                    firstErrorTime: new Date().toISOString(),
                    lastErrorTime: new Date().toISOString(),
                    isCorrect: false
                });
            }
            
            console.log('错题记录添加成功:', errorRecord.questionId);
        } catch (error) {
            console.error('添加到错题本失败:', error);
        }
    }
    
    /**
     * 从错题本中移除
     */
    function removeFromErrorBook(questionId) {
        try {
            const index = userData.errorBook.findIndex(
                error => error.questionId === questionId
            );
            
            if (index >= 0) {
                userData.errorBook.splice(index, 1);
                saveUserData();
                console.log('从错题本移除成功:', questionId);
                return true;
            }
            
            return false;
        } catch (error) {
            console.error('从错题本移除失败:', error);
            return false;
        }
    }
    
    /**
     * 清空错题本
     */
    function clearErrorBook() {
        try {
            userData.errorBook = [];
            updateStatistics();
            saveUserData();
            console.log('错题本已清空');
            return true;
        } catch (error) {
            console.error('清空错题本失败:', error);
            return false;
        }
    }
    
    /**
     * 添加收藏
     */
    function addFavorite(favoriteRecord) {
        if (!favoriteRecord || !favoriteRecord.id) {
            console.error('无效的收藏记录:', favoriteRecord);
            return false;
        }
        
        try {
            // 检查是否已收藏
            const existingIndex = userData.favorites.findIndex(
                fav => fav.id === favoriteRecord.id
            );
            
            if (existingIndex >= 0) {
                console.log('题目已在收藏中:', favoriteRecord.id);
                return false;
            }
            
            // 添加收藏
            userData.favorites.push({
                ...favoriteRecord,
                favoritedTime: new Date().toISOString()
            });
            
            saveUserData();
            console.log('收藏添加成功:', favoriteRecord.id);
            return true;
        } catch (error) {
            console.error('添加收藏失败:', error);
            return false;
        }
    }
    
    /**
     * 移除收藏
     */
    function removeFavorite(questionId) {
        try {
            const index = userData.favorites.findIndex(
                fav => fav.id === questionId
            );
            
            if (index >= 0) {
                userData.favorites.splice(index, 1);
                saveUserData();
                console.log('收藏移除成功:', questionId);
                return true;
            }
            
            return false;
        } catch (error) {
            console.error('移除收藏失败:', error);
            return false;
        }
    }
    
    /**
     * 清空收藏
     */
    function clearFavorites() {
        try {
            userData.favorites = [];
            saveUserData();
            console.log('收藏已清空');
            return true;
        } catch (error) {
            console.error('清空收藏失败:', error);
            return false;
        }
    }
    
    /**
     * 清空答题记录
     */
    function clearUserAnswers() {
        try {
            userData.userAnswers = [];
            updateStatistics();
            saveUserData();
            console.log('答题记录已清空');
            return true;
        } catch (error) {
            console.error('清空答题记录失败:', error);
            return false;
        }
    }
    
    /**
     * 获取用户数据
     */
    function getUserData() {
        if (!dataLoaded) {
            init();
        }
        return JSON.parse(JSON.stringify(userData));
    }
    
    /**
     * 获取答题记录
     */
    function getUserAnswers() {
        return JSON.parse(JSON.stringify(userData.userAnswers));
    }
    
    /**
     * 获取收藏
     */
    function getFavorites() {
        return JSON.parse(JSON.stringify(userData.favorites));
    }
    
    /**
     * 获取错题本
     */
    function getErrorBook() {
        return JSON.parse(JSON.stringify(userData.errorBook));
    }
    
    /**
     * 获取统计数据
     */
    function getStatistics() {
        return JSON.parse(JSON.stringify(userData.statistics));
    }
    
    /**
     * 获取设置
     */
    function getSettings() {
        return JSON.parse(JSON.stringify(userData.settings));
    }
    
    /**
     * 更新设置
     */
    function updateSettings(newSettings) {
        try {
            userData.settings = {
                ...userData.settings,
                ...newSettings
            };
            saveUserData();
            console.log('设置更新成功');
            return true;
        } catch (error) {
            console.error('更新设置失败:', error);
            return false;
        }
    }
    
    /**
     * 获取导入的题目
     */
    function getImportedProblems() {
        return JSON.parse(JSON.stringify(userData.importedProblems));
    }
    
    /**
     * 添加导入的题目
     */
    function addImportedProblems(problems, difficulty) {
        try {
            if (!userData.importedProblems[difficulty]) {
                userData.importedProblems[difficulty] = [];
            }
            
            // 避免重复导入
            const existingIds = userData.importedProblems[difficulty].map(p => p.id);
            const newProblems = problems.filter(p => !existingIds.includes(p.id));
            
            userData.importedProblems[difficulty].push(...newProblems);
            saveUserData();
            
            console.log(`导入题目添加成功: ${newProblems.length} 道题目`);
            return newProblems.length;
        } catch (error) {
            console.error('添加导入题目失败:', error);
            return 0;
        }
    }
    
    /**
     * 清空导入的题目
     */
    function clearImportedProblems() {
        try {
            userData.importedProblems = {
                low: [],
                medium: [],
                high: []
            };
            saveUserData();
            console.log('导入题目已清空');
            return true;
        } catch (error) {
            console.error('清空导入题目失败:', error);
            return false;
        }
    }
    
    /**
     * 导出用户数据
     */
    function exportUserData() {
        try {
            const exportData = {
                version: DATA_VERSION,
                exportTime: new Date().toISOString(),
                userData: getUserData()
            };
            
            const dataStr = JSON.stringify(exportData, null, 2);
            const dataBlob = new Blob([dataStr], { type: 'application/json' });
            const url = URL.createObjectURL(dataBlob);
            
            const link = document.createElement('a');
            link.href = url;
            link.download = `math_practice_user_data_${new Date().toISOString().split('T')[0]}.json`;
            link.click();
            
            URL.revokeObjectURL(url);
            console.log('用户数据导出成功');
            return true;
        } catch (error) {
            console.error('导出用户数据失败:', error);
            return false;
        }
    }
    
    /**
     * 导入用户数据
     */
    async function importUserData(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            
            reader.onload = function(e) {
                try {
                    const importData = JSON.parse(e.target.result);
                    
                    // 验证数据格式
                    if (!importData.userData || !importData.version) {
                        throw new Error('无效的导入文件格式');
                    }
                    
                    // 版本兼容性检查
                    if (importData.version !== DATA_VERSION) {
                        console.warn(`数据版本不匹配: 导入版本 ${importData.version}，当前版本 ${DATA_VERSION}`);
                    }
                    
                    // 备份当前数据
                    const backupData = getUserData();
                    
                    try {
                        // 导入数据
                        userData = JSON.parse(JSON.stringify(importData.userData));
                        validateDataIntegrity();
                        saveUserData();
                        
                        console.log('用户数据导入成功');
                        resolve(true);
                    } catch (importError) {
                        // 恢复备份数据
                        userData = backupData;
                        saveUserData();
                        throw new Error(`数据导入失败: ${importError.message}`);
                    }
                } catch (error) {
                    console.error('导入用户数据失败:', error);
                    reject(error);
                }
            };
            
            reader.onerror = function() {
                reject(new Error('文件读取失败'));
            };
            
            reader.readAsText(file);
        });
    }
    
    /**
     * 重置所有数据
     */
    function resetAllData() {
        try {
            userData = JSON.parse(JSON.stringify(DEFAULT_USER_DATA));
            saveUserData();
            console.log('所有数据已重置为默认值');
            return true;
        } catch (error) {
            console.error('重置数据失败:', error);
            return false;
        }
    }
    
    // 初始化数据管理器
    init();
    
    // 公共API
    return {
        // 数据获取
        getUserData: getUserData,
        getUserAnswers: getUserAnswers,
        getFavorites: getFavorites,
        getErrorBook: getErrorBook,
        getStatistics: getStatistics,
        getSettings: getSettings,
        getImportedProblems: getImportedProblems,
        
        // 数据修改
        addAnswerRecord: addAnswerRecord,
        addFavorite: addFavorite,
        removeFavorite: removeFavorite,
        clearFavorites: clearFavorites,
        removeFromErrorBook: removeFromErrorBook,
        clearErrorBook: clearErrorBook,
        clearUserAnswers: clearUserAnswers,
        updateSettings: updateSettings,
        addImportedProblems: addImportedProblems,
        clearImportedProblems: clearImportedProblems,
        
        // 数据导入导出
        exportUserData: exportUserData,
        importUserData: importUserData,
        resetAllData: resetAllData,
        
        // 工具函数
        updateStatistics: updateStatistics,
        validateDataIntegrity: validateDataIntegrity
    };
})();

// 创建全局变量，供HTML文件使用
var userDataManager = UserDataManager;