/**
 * 监控系统
 * 提供应用性能监控和错误追踪功能
 */

const MonitoringSystem = (function() {
    'use strict';
    
    let isInitialized = false;
    let performanceMetrics = {};
    
    /**
     * 初始化监控系统
     */
    function init() {
        if (isInitialized) {
            return;
        }
        
        console.log('初始化监控系统...');
        
        // 监听全局错误
        window.addEventListener('error', handleGlobalError);
        window.addEventListener('unhandledrejection', handleUnhandledRejection);
        
        // 监听性能相关事件
        window.addEventListener('load', collectPerformanceMetrics);
        
        isInitialized = true;
        console.log('监控系统初始化完成');
    }
    
    /**
     * 处理全局错误
     */
    function handleGlobalError(event) {
        const errorInfo = {
            type: 'javascript_error',
            message: event.message,
            filename: event.filename,
            line: event.lineno,
            column: event.colno,
            error: event.error ? event.error.stack : null,
            timestamp: new Date().toISOString(),
            userAgent: navigator.userAgent,
            url: window.location.href
        };
        
        logError(errorInfo);
    }
    
    /**
     * 处理未处理的Promise拒绝
     */
    function handleUnhandledRejection(event) {
        const errorInfo = {
            type: 'promise_rejection',
            message: event.reason ? event.reason.toString() : 'Unknown rejection',
            stack: event.reason && event.reason.stack ? event.reason.stack : null,
            timestamp: new Date().toISOString(),
            userAgent: navigator.userAgent,
            url: window.location.href
        };
        
        logError(errorInfo);
    }
    
    /**
     * 收集性能指标
     */
    function collectPerformanceMetrics() {
        try {
            if (window.performance && window.performance.timing) {
                const timing = window.performance.timing;
                performanceMetrics = {
                    loadTime: timing.loadEventEnd - timing.navigationStart,
                    domReadyTime: timing.domContentLoadedEventEnd - timing.navigationStart,
                    firstPaint: null,
                    firstContentfulPaint: null,
                    timestamp: new Date().toISOString()
                };
                
                // 获取First Paint和First Contentful Paint
                if (window.performance.getEntriesByType) {
                    const paintEntries = window.performance.getEntriesByType('paint');
                    paintEntries.forEach(entry => {
                        if (entry.name === 'first-paint') {
                            performanceMetrics.firstPaint = entry.startTime;
                        } else if (entry.name === 'first-contentful-paint') {
                            performanceMetrics.firstContentfulPaint = entry.startTime;
                        }
                    });
                }
                
                console.log('性能指标收集完成:', performanceMetrics);
            }
        } catch (error) {
            console.error('收集性能指标失败:', error);
        }
    }
    
    /**
     * 记录错误
     */
    function logError(errorInfo) {
        try {
            // 保存到localStorage用于调试
            const errorLogs = JSON.parse(localStorage.getItem('mathPracticeErrorLogs') || '[]');
            errorLogs.push(errorInfo);
            
            // 限制错误日志数量，避免占用过多存储
            if (errorLogs.length > 50) {
                errorLogs.shift();
            }
            
            localStorage.setItem('mathPracticeErrorLogs', JSON.stringify(errorLogs));
            
            console.error('应用错误:', errorInfo);
            
            // 显示用户友好的错误提示（可选）
            if (errorInfo.type === 'javascript_error') {
                // 可以选择显示toast提示，但避免过度打扰用户
                console.warn('发生了一个错误，请查看控制台了解详情');
            }
        } catch (error) {
            console.error('记录错误失败:', error);
        }
    }
    
    /**
     * 记录自定义事件
     */
    function logEvent(eventName, eventData = {}) {
        try {
            const eventInfo = {
                name: eventName,
                data: eventData,
                timestamp: new Date().toISOString(),
                url: window.location.href
            };
            
            // 保存到localStorage
            const eventLogs = JSON.parse(localStorage.getItem('mathPracticeEventLogs') || '[]');
            eventLogs.push(eventInfo);
            
            // 限制事件日志数量
            if (eventLogs.length > 100) {
                eventLogs.shift();
            }
            
            localStorage.setItem('mathPracticeEventLogs', JSON.stringify(eventLogs));
            
            console.log('事件记录:', eventInfo);
        } catch (error) {
            console.error('记录事件失败:', error);
        }
    }
    
    /**
     * 获取错误日志
     */
    function getErrorLogs() {
        try {
            return JSON.parse(localStorage.getItem('mathPracticeErrorLogs') || '[]');
        } catch (error) {
            console.error('获取错误日志失败:', error);
            return [];
        }
    }
    
    /**
     * 获取事件日志
     */
    function getEventLogs() {
        try {
            return JSON.parse(localStorage.getItem('mathPracticeEventLogs') || '[]');
        } catch (error) {
            console.error('获取事件日志失败:', error);
            return [];
        }
    }
    
    /**
     * 获取性能指标
     */
    function getPerformanceMetrics() {
        return JSON.parse(JSON.stringify(performanceMetrics));
    }
    
    /**
     * 清空日志
     */
    function clearLogs() {
        try {
            localStorage.removeItem('mathPracticeErrorLogs');
            localStorage.removeItem('mathPracticeEventLogs');
            performanceMetrics = {};
            console.log('日志已清空');
            return true;
        } catch (error) {
            console.error('清空日志失败:', error);
            return false;
        }
    }
    
    /**
     * 导出监控数据
     */
    function exportMonitoringData() {
        try {
            const monitoringData = {
                errors: getErrorLogs(),
                events: getEventLogs(),
                performance: getPerformanceMetrics(),
                exportTime: new Date().toISOString(),
                userAgent: navigator.userAgent,
                url: window.location.href
            };
            
            const dataStr = JSON.stringify(monitoringData, null, 2);
            const dataBlob = new Blob([dataStr], { type: 'application/json' });
            const url = URL.createObjectURL(dataBlob);
            
            const link = document.createElement('a');
            link.href = url;
            link.download = `math_practice_monitoring_${new Date().toISOString().split('T')[0]}.json`;
            link.click();
            
            URL.revokeObjectURL(url);
            console.log('监控数据导出成功');
            return true;
        } catch (error) {
            console.error('导出监控数据失败:', error);
            return false;
        }
    }
    
    // 初始化
    init();
    
    // 公共API
    return {
        init: init,
        logError: logError,
        logEvent: logEvent,
        getErrorLogs: getErrorLogs,
        getEventLogs: getEventLogs,
        getPerformanceMetrics: getPerformanceMetrics,
        clearLogs: clearLogs,
        exportMonitoringData: exportMonitoringData
    };
})();

// 创建全局变量
window.MonitoringSystem = MonitoringSystem;