const app = getApp()

Page({
  data: {
    searchKeyword: '',
    totalProperties: 0,
    availableProperties: 0,
    rentedProperties: 0,
    maintenanceProperties: 0,
    recentProperties: []
  },

  onLoad() {
    this.loadData()
  },

  onShow() {
    this.loadData()
  },

  loadData() {
    const properties = app.globalData.properties || []
    
    // 计算统计数据
    const stats = this.calculateStats(properties)
    
    // 获取最新的3个房源
    const recentProperties = properties
      .sort((a, b) => new Date(b.publishTime) - new Date(a.publishTime))
      .slice(0, 3)

    this.setData({
      totalProperties: properties.length,
      availableProperties: stats.available,
      rentedProperties: stats.rented,
      maintenanceProperties: stats.maintenance,
      recentProperties: recentProperties
    })
  },

  calculateStats(properties) {
    const stats = {
      available: 0,
      rented: 0,
      maintenance: 0
    }

    properties.forEach(property => {
      switch(property.status) {
        case '可租':
          stats.available++
          break
        case '已租':
          stats.rented++
          break
        case '维护中':
          stats.maintenance++
          break
      }
    })

    return stats
  },

  onSearchInput(e) {
    this.setData({
      searchKeyword: e.detail.value
    })
  },

  navigateToAdd() {
    wx.navigateTo({
      url: '/pages/property-add/property-add'
    })
  },

  navigateToList() {
    wx.switchTab({
      url: '/pages/property-list/property-list'
    })
  },

  navigateToDetail(e) {
    const propertyId = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/property-detail/property-detail?id=${propertyId}`
    })
  },

  showStatistics() {
    wx.showModal({
      title: '数据统计',
      content: `总房源: ${this.data.totalProperties}套\n可租: ${this.data.availableProperties}套\n已租: ${this.data.rentedProperties}套\n维护中: ${this.data.maintenanceProperties}套`,
      showCancel: false
    })
  },

  showSettings() {
    wx.showToast({
      title: '设置功能开发中',
      icon: 'none'
    })
  }
})