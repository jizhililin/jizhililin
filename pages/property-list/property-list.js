const app = getApp()

Page({
  data: {
    searchKeyword: '',
    filterType: 'all',
    sortBy: 'publishTime',
    sortText: '按发布时间',
    viewMode: 'list', // list or grid
    showSortModal: false,
    properties: [],
    filteredProperties: []
  },

  onLoad() {
    this.loadProperties()
  },

  onShow() {
    this.loadProperties()
  },

  loadProperties() {
    const properties = app.globalData.properties || []
    this.setData({
      properties: properties
    })
    this.filterAndSortProperties()
  },

  onSearchInput(e) {
    this.setData({
      searchKeyword: e.detail.value
    })
    this.filterAndSortProperties()
  },

  onFilterChange(e) {
    const filterType = e.currentTarget.dataset.type
    this.setData({
      filterType: filterType
    })
    this.filterAndSortProperties()
  },

  filterAndSortProperties() {
    let filtered = [...this.data.properties]

    // 搜索过滤
    if (this.data.searchKeyword) {
      const keyword = this.data.searchKeyword.toLowerCase()
      filtered = filtered.filter(item => 
        item.title.toLowerCase().includes(keyword) ||
        item.location.toLowerCase().includes(keyword) ||
        item.description.toLowerCase().includes(keyword)
      )
    }

    // 状态过滤
    if (this.data.filterType !== 'all') {
      filtered = filtered.filter(item => item.status === this.data.filterType)
    }

    // 排序
    filtered.sort((a, b) => {
      switch (this.data.sortBy) {
        case 'publishTime':
          return new Date(b.publishTime) - new Date(a.publishTime)
        case 'price':
          return b.price - a.price
        case 'area':
          return b.area - a.area
        default:
          return 0
      }
    })

    this.setData({
      filteredProperties: filtered
    })
  },

  toggleViewMode() {
    this.setData({
      viewMode: this.data.viewMode === 'list' ? 'grid' : 'list'
    })
  },

  showSortOptions() {
    this.setData({
      showSortModal: true
    })
  },

  hideSortOptions() {
    this.setData({
      showSortModal: false
    })
  },

  preventClose() {
    // 阻止事件冒泡，防止关闭弹窗
  },

  changeSortBy(e) {
    const sortBy = e.currentTarget.dataset.sort
    let sortText = ''
    
    switch (sortBy) {
      case 'publishTime':
        sortText = '按发布时间'
        break
      case 'price':
        sortText = '按价格'
        break
      case 'area':
        sortText = '按面积'
        break
    }

    this.setData({
      sortBy: sortBy,
      sortText: sortText,
      showSortModal: false
    })
    
    this.filterAndSortProperties()
  },

  navigateToDetail(e) {
    const propertyId = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/property-detail/property-detail?id=${propertyId}`
    })
  },

  navigateToAdd() {
    wx.navigateTo({
      url: '/pages/property-add/property-add'
    })
  },

  editProperty(e) {
    e.stopPropagation() // 阻止冒泡到父元素
    const propertyId = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/property-edit/property-edit?id=${propertyId}`
    })
  },

  // 下拉刷新
  onPullDownRefresh() {
    this.loadProperties()
    wx.stopPullDownRefresh()
  },

  // 触底加载更多（如果有分页需求）
  onReachBottom() {
    // 可以在这里实现加载更多数据
    wx.showToast({
      title: '已加载全部数据',
      icon: 'none'
    })
  }
})