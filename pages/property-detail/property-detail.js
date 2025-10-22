const app = getApp()

Page({
  data: {
    propertyId: null,
    property: null
  },

  onLoad(options) {
    if (options.id) {
      this.setData({
        propertyId: parseInt(options.id)
      })
      this.loadPropertyDetail()
    }
  },

  loadPropertyDetail() {
    const properties = app.globalData.properties || []
    const property = properties.find(item => item.id === this.data.propertyId)
    
    if (property) {
      this.setData({
        property: property
      })
      
      // 设置页面标题
      wx.setNavigationBarTitle({
        title: property.title
      })
    } else {
      wx.showToast({
        title: '房源不存在',
        icon: 'none'
      })
      setTimeout(() => {
        wx.navigateBack()
      }, 1500)
    }
  },

  // 图片预览
  previewImage(e) {
    const src = e.currentTarget.dataset.src
    const images = this.data.property.images || []
    
    wx.previewImage({
      current: src,
      urls: images
    })
  },

  // 拨打电话
  makePhoneCall() {
    const contact = this.data.property.contact
    // 提取电话号码（假设格式为 "姓名 手机号"）
    const phoneMatch = contact.match(/(\d{3})\*{4}(\d{4})/)
    
    if (phoneMatch) {
      wx.showModal({
        title: '拨打电话',
        content: `确定要拨打 ${contact} 吗？`,
        success: (res) => {
          if (res.confirm) {
            // 这里应该是完整的手机号，演示用假号码
            wx.makePhoneCall({
              phoneNumber: '13800138000',
              fail: () => {
                wx.showToast({
                  title: '拨号失败',
                  icon: 'none'
                })
              }
            })
          }
        }
      })
    } else {
      wx.showToast({
        title: '联系方式格式错误',
        icon: 'none'
      })
    }
  },

  // 编辑房源
  editProperty() {
    wx.navigateTo({
      url: `/pages/property-edit/property-edit?id=${this.data.propertyId}`
    })
  },

  // 分享房源
  shareProperty() {
    wx.showActionSheet({
      itemList: ['生成房源海报', '复制房源链接', '分享给好友'],
      success: (res) => {
        switch (res.tapIndex) {
          case 0:
            this.generatePoster()
            break
          case 1:
            this.copyLink()
            break
          case 2:
            this.shareToFriend()
            break
        }
      }
    })
  },

  // 生成房源海报
  generatePoster() {
    wx.showToast({
      title: '海报生成功能开发中',
      icon: 'none'
    })
  },

  // 复制链接
  copyLink() {
    const property = this.data.property
    const linkText = `【房源推荐】${property.title}\n📍 ${property.location}\n💰 ¥${property.price}/月\n🏠 ${property.area}㎡ · ${property.orientation} · ${property.floor}层\n联系方式：${property.contact}`
    
    wx.setClipboardData({
      data: linkText,
      success: () => {
        wx.showToast({
          title: '已复制到剪贴板',
          icon: 'success'
        })
      }
    })
  },

  // 分享给好友
  shareToFriend() {
    // 微信小程序分享功能
    const property = this.data.property
    return {
      title: property.title,
      path: `/pages/property-detail/property-detail?id=${property.id}`,
      imageUrl: property.images[0]
    }
  },

  // 页面分享
  onShareAppMessage() {
    const property = this.data.property
    if (property) {
      return {
        title: `${property.title} - ${property.price}元/月`,
        path: `/pages/property-detail/property-detail?id=${property.id}`,
        imageUrl: property.images[0]
      }
    }
    return {}
  },

  // 分享到朋友圈
  onShareTimeline() {
    const property = this.data.property
    if (property) {
      return {
        title: `${property.title} - ${property.price}元/月`,
        query: `id=${property.id}`,
        imageUrl: property.images[0]
      }
    }
    return {}
  }
})