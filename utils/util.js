/**
 * 房源管理小程序工具函数
 */

/**
 * 格式化时间
 * @param {Date} date 日期对象
 * @returns {string} 格式化后的日期字符串
 */
function formatTime(date) {
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()
  const hour = date.getHours()
  const minute = date.getMinutes()
  const second = date.getSeconds()

  return `${[year, month, day].map(formatNumber).join('-')} ${[hour, minute, second].map(formatNumber).join(':')}`
}

/**
 * 格式化日期（仅日期部分）
 * @param {Date} date 日期对象
 * @returns {string} 格式化后的日期字符串
 */
function formatDate(date) {
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()

  return `${[year, month, day].map(formatNumber).join('-')}`
}

/**
 * 补零函数
 * @param {number} n 数字
 * @returns {string} 补零后的字符串
 */
const formatNumber = n => {
  n = n.toString()
  return n[1] ? n : `0${n}`
}

/**
 * 格式化价格显示
 * @param {number} price 价格
 * @returns {string} 格式化后的价格字符串
 */
function formatPrice(price) {
  if (price >= 10000) {
    return `${(price / 10000).toFixed(1)}万`
  }
  return price.toString()
}

/**
 * 验证手机号码
 * @param {string} phone 手机号码
 * @returns {boolean} 是否有效
 */
function validatePhone(phone) {
  const phoneRegex = /^1[3-9]\d{9}$/
  return phoneRegex.test(phone)
}

/**
 * 验证邮箱地址
 * @param {string} email 邮箱地址
 * @returns {boolean} 是否有效
 */
function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * 计算两个坐标点之间的距离（米）
 * @param {number} lat1 纬度1
 * @param {number} lng1 经度1
 * @param {number} lat2 纬度2
 * @param {number} lng2 经度2
 * @returns {number} 距离（米）
 */
function getDistance(lat1, lng1, lat2, lng2) {
  const R = 6371000 // 地球半径（米）
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLng = (lng2 - lng1) * Math.PI / 180
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLng / 2) * Math.sin(dLng / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  const distance = R * c
  return distance
}

/**
 * 防抖函数
 * @param {Function} fn 要执行的函数
 * @param {number} delay 延迟时间（毫秒）
 * @returns {Function} 防抖后的函数
 */
function debounce(fn, delay) {
  let timer = null
  return function(...args) {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      fn.apply(this, args)
    }, delay)
  }
}

/**
 * 节流函数
 * @param {Function} fn 要执行的函数
 * @param {number} interval 时间间隔（毫秒）
 * @returns {Function} 节流后的函数
 */
function throttle(fn, interval) {
  let lastTime = 0
  return function(...args) {
    const now = Date.now()
    if (now - lastTime >= interval) {
      lastTime = now
      fn.apply(this, args)
    }
  }
}

/**
 * 深拷贝对象
 * @param {any} obj 要拷贝的对象
 * @returns {any} 深拷贝后的对象
 */
function deepClone(obj) {
  if (obj === null || typeof obj !== 'object') return obj
  if (obj instanceof Date) return new Date(obj)
  if (obj instanceof Array) return obj.map(item => deepClone(item))
  if (typeof obj === 'object') {
    const copy = {}
    Object.keys(obj).forEach(key => {
      copy[key] = deepClone(obj[key])
    })
    return copy
  }
}

/**
 * 生成唯一ID
 * @returns {string} 唯一ID
 */
function generateId() {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

/**
 * 压缩图片
 * @param {string} src 图片路径
 * @param {number} quality 压缩质量 0-1
 * @param {number} maxWidth 最大宽度
 * @returns {Promise<string>} 压缩后的图片路径
 */
function compressImage(src, quality = 0.8, maxWidth = 800) {
  return new Promise((resolve, reject) => {
    wx.getImageInfo({
      src: src,
      success: (res) => {
        const canvas = wx.createCanvasContext('compressCanvas')
        const { width, height } = res
        
        let newWidth = width
        let newHeight = height
        
        if (width > maxWidth) {
          newWidth = maxWidth
          newHeight = (height * maxWidth) / width
        }
        
        canvas.drawImage(src, 0, 0, newWidth, newHeight)
        canvas.draw(false, () => {
          wx.canvasToTempFilePath({
            canvasId: 'compressCanvas',
            width: newWidth,
            height: newHeight,
            quality: quality,
            success: (canvasRes) => {
              resolve(canvasRes.tempFilePath)
            },
            fail: reject
          })
        })
      },
      fail: reject
    })
  })
}

/**
 * 获取房源状态对应的颜色
 * @param {string} status 房源状态
 * @returns {string} 颜色值
 */
function getStatusColor(status) {
  const colorMap = {
    '可租': '#34c759',
    '已租': '#ff9500',
    '维护中': '#ff3b30'
  }
  return colorMap[status] || '#666'
}

/**
 * 计算房源评分（基于面积、价格等因素）
 * @param {Object} property 房源对象
 * @returns {number} 评分 1-5
 */
function calculatePropertyScore(property) {
  let score = 3 // 基础分
  
  // 面积因素
  if (property.area > 100) score += 0.5
  else if (property.area < 50) score -= 0.5
  
  // 设施因素
  const facilitiesCount = property.facilities ? property.facilities.length : 0
  score += facilitiesCount * 0.1
  
  // 图片因素
  const imagesCount = property.images ? property.images.length : 0
  if (imagesCount >= 3) score += 0.3
  else if (imagesCount === 0) score -= 0.5
  
  // 描述因素
  if (property.description && property.description.length > 50) {
    score += 0.2
  }
  
  return Math.max(1, Math.min(5, Math.round(score * 10) / 10))
}

/**
 * 存储管理类
 */
class Storage {
  /**
   * 设置存储
   * @param {string} key 键
   * @param {any} value 值
   */
  static set(key, value) {
    try {
      wx.setStorageSync(key, value)
    } catch (e) {
      console.error('Storage set error:', e)
    }
  }

  /**
   * 获取存储
   * @param {string} key 键
   * @param {any} defaultValue 默认值
   * @returns {any} 存储的值
   */
  static get(key, defaultValue = null) {
    try {
      return wx.getStorageSync(key) || defaultValue
    } catch (e) {
      console.error('Storage get error:', e)
      return defaultValue
    }
  }

  /**
   * 移除存储
   * @param {string} key 键
   */
  static remove(key) {
    try {
      wx.removeStorageSync(key)
    } catch (e) {
      console.error('Storage remove error:', e)
    }
  }

  /**
   * 清空存储
   */
  static clear() {
    try {
      wx.clearStorageSync()
    } catch (e) {
      console.error('Storage clear error:', e)
    }
  }
}

module.exports = {
  formatTime,
  formatDate,
  formatPrice,
  validatePhone,
  validateEmail,
  getDistance,
  debounce,
  throttle,
  deepClone,
  generateId,
  compressImage,
  getStatusColor,
  calculatePropertyScore,
  Storage
}