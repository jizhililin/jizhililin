const app = getApp()

Page({
  data: {
    images: [],
    formData: {
      title: '',
      location: '',
      price: '',
      type: '',
      area: '',
      orientation: '',
      floor: '',
      description: '',
      contact: ''
    },
    typeOptions: ['一室一厅', '两室一厅', '两室两厅', '三室一厅', '三室两厅', '四室两厅', '别墅', '公寓', '商铺'],
    typeIndex: -1,
    orientationOptions: ['南向', '北向', '东向', '西向', '南北通透', '东西通透', '东南', '西南', '东北', '西北'],
    orientationIndex: -1,
    facilityOptions: [
      { name: '空调', selected: false },
      { name: '洗衣机', selected: false },
      { name: '冰箱', selected: false },
      { name: '热水器', selected: false },
      { name: '电视', selected: false },
      { name: 'WiFi', selected: false },
      { name: '床', selected: false },
      { name: '衣柜', selected: false },
      { name: '沙发', selected: false },
      { name: '餐桌', selected: false },
      { name: '燃气', selected: false },
      { name: '电梯', selected: false },
      { name: '停车位', selected: false },
      { name: '健身房', selected: false },
      { name: '游泳池', selected: false }
    ]
  },

  onLoad() {
    // 可以从草稿中恢复数据
    this.loadDraft()
  },

  // 选择图片
  chooseImage() {
    const maxCount = 9 - this.data.images.length
    
    wx.chooseMedia({
      count: maxCount,
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
      maxDuration: 30,
      camera: 'back',
      success: (res) => {
        const tempFiles = res.tempFiles.map(file => file.tempFilePath)
        this.setData({
          images: [...this.data.images, ...tempFiles]
        })
      },
      fail: (err) => {
        wx.showToast({
          title: '选择图片失败',
          icon: 'none'
        })
      }
    })
  },

  // 删除图片
  deleteImage(e) {
    const index = e.currentTarget.dataset.index
    const images = [...this.data.images]
    images.splice(index, 1)
    
    wx.showModal({
      title: '确认删除',
      content: '确定要删除这张图片吗？',
      success: (res) => {
        if (res.confirm) {
          this.setData({ images })
        }
      }
    })
  },

  // 选择位置
  chooseLocation() {
    wx.chooseLocation({
      success: (res) => {
        this.setData({
          'formData.location': res.address + res.name
        })
      },
      fail: (err) => {
        if (err.errMsg.indexOf('denied') !== -1) {
          wx.showModal({
            title: '权限提示',
            content: '需要获取您的位置信息，请在设置中开启位置权限',
            confirmText: '去设置',
            success: (modalRes) => {
              if (modalRes.confirm) {
                wx.openSetting()
              }
            }
          })
        }
      }
    })
  },

  // 输入框变化
  onInputChange(e) {
    const field = e.currentTarget.dataset.field
    const value = e.detail.value
    
    this.setData({
      [`formData.${field}`]: value
    })
  },

  // 选择器变化
  onPickerChange(e) {
    const field = e.currentTarget.dataset.field
    const index = parseInt(e.detail.value)
    
    if (field === 'type') {
      this.setData({
        typeIndex: index,
        'formData.type': this.data.typeOptions[index]
      })
    } else if (field === 'orientation') {
      this.setData({
        orientationIndex: index,
        'formData.orientation': this.data.orientationOptions[index]
      })
    }
  },

  // 切换配套设施
  toggleFacility(e) {
    const name = e.currentTarget.dataset.name
    const facilities = this.data.facilityOptions.map(item => {
      if (item.name === name) {
        return { ...item, selected: !item.selected }
      }
      return item
    })
    
    this.setData({
      facilityOptions: facilities
    })
  },

  // 表单验证
  validateForm() {
    const { formData, images } = this.data
    
    if (images.length === 0) {
      wx.showToast({
        title: '请至少上传一张图片',
        icon: 'none'
      })
      return false
    }
    
    if (!formData.title.trim()) {
      wx.showToast({
        title: '请输入房源标题',
        icon: 'none'
      })
      return false
    }
    
    if (!formData.location.trim()) {
      wx.showToast({
        title: '请输入房源位置',
        icon: 'none'
      })
      return false
    }
    
    if (!formData.price || formData.price <= 0) {
      wx.showToast({
        title: '请输入正确的租金',
        icon: 'none'
      })
      return false
    }
    
    if (!formData.type) {
      wx.showToast({
        title: '请选择房源类型',
        icon: 'none'
      })
      return false
    }
    
    if (!formData.area || formData.area <= 0) {
      wx.showToast({
        title: '请输入正确的面积',
        icon: 'none'
      })
      return false
    }
    
    if (!formData.orientation) {
      wx.showToast({
        title: '请选择房源朝向',
        icon: 'none'
      })
      return false
    }
    
    if (!formData.contact.trim()) {
      wx.showToast({
        title: '请输入联系方式',
        icon: 'none'
      })
      return false
    }
    
    return true
  },

  // 提交表单
  onSubmit() {
    if (!this.validateForm()) {
      return
    }
    
    wx.showLoading({
      title: '发布中...'
    })
    
    // 模拟上传图片和保存数据
    setTimeout(() => {
      this.saveProperty()
    }, 1500)
  },

  // 保存房源
  saveProperty() {
    const properties = app.globalData.properties || []
    const selectedFacilities = this.data.facilityOptions
      .filter(item => item.selected)
      .map(item => item.name)
    
    const newProperty = {
      id: Date.now(), // 简单的ID生成
      title: this.data.formData.title,
      price: parseFloat(this.data.formData.price),
      area: parseFloat(this.data.formData.area),
      orientation: this.data.formData.orientation,
      type: this.data.formData.type,
      floor: this.data.formData.floor,
      location: this.data.formData.location,
      images: this.data.images, // 实际应用中需要上传到服务器
      description: this.data.formData.description,
      facilities: selectedFacilities,
      contact: this.data.formData.contact,
      status: '可租',
      publishTime: new Date().toISOString().split('T')[0]
    }
    
    properties.unshift(newProperty)
    app.globalData.properties = properties
    
    wx.hideLoading()
    wx.showToast({
      title: '发布成功',
      icon: 'success'
    })
    
    // 清除草稿
    this.clearDraft()
    
    // 返回列表页
    setTimeout(() => {
      wx.switchTab({
        url: '/pages/property-list/property-list'
      })
    }, 1500)
  },

  // 保存草稿
  saveDraft() {
    const draftData = {
      formData: this.data.formData,
      images: this.data.images,
      facilityOptions: this.data.facilityOptions,
      typeIndex: this.data.typeIndex,
      orientationIndex: this.data.orientationIndex
    }
    
    wx.setStorageSync('propertyDraft', draftData)
    wx.showToast({
      title: '草稿已保存',
      icon: 'success'
    })
  },

  // 加载草稿
  loadDraft() {
    try {
      const draftData = wx.getStorageSync('propertyDraft')
      if (draftData) {
        this.setData({
          formData: draftData.formData || {},
          images: draftData.images || [],
          facilityOptions: draftData.facilityOptions || this.data.facilityOptions,
          typeIndex: draftData.typeIndex || -1,
          orientationIndex: draftData.orientationIndex || -1
        })
      }
    } catch (e) {
      console.error('加载草稿失败', e)
    }
  },

  // 清除草稿
  clearDraft() {
    wx.removeStorageSync('propertyDraft')
  },

  // 页面卸载时自动保存草稿
  onUnload() {
    // 检查是否有内容变化
    const hasContent = this.data.formData.title || 
                      this.data.formData.location || 
                      this.data.images.length > 0
    
    if (hasContent) {
      this.saveDraft()
    }
  }
})