const app = getApp()

Page({
  data: {
    propertyId: null,
    property: null,
    images: [],
    formData: {
      title: '',
      location: '',
      price: '',
      status: '',
      type: '',
      area: '',
      orientation: '',
      floor: '',
      description: '',
      contact: ''
    },
    statusOptions: ['可租', '已租', '维护中'],
    statusIndex: -1,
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

  onLoad(options) {
    if (options.id) {
      this.setData({
        propertyId: parseInt(options.id)
      })
      this.loadPropertyData()
    }
  },

  loadPropertyData() {
    const properties = app.globalData.properties || []
    const property = properties.find(item => item.id === this.data.propertyId)
    
    if (property) {
      // 设置表单数据
      const formData = {
        title: property.title,
        location: property.location,
        price: property.price.toString(),
        status: property.status,
        type: property.type,
        area: property.area.toString(),
        orientation: property.orientation,
        floor: property.floor,
        description: property.description,
        contact: property.contact
      }

      // 设置选择器索引
      const statusIndex = this.data.statusOptions.indexOf(property.status)
      const typeIndex = this.data.typeOptions.indexOf(property.type)
      const orientationIndex = this.data.orientationOptions.indexOf(property.orientation)

      // 设置配套设施
      const facilityOptions = this.data.facilityOptions.map(item => ({
        ...item,
        selected: property.facilities.includes(item.name)
      }))

      this.setData({
        property: property,
        formData: formData,
        images: [...property.images],
        statusIndex: statusIndex,
        typeIndex: typeIndex,
        orientationIndex: orientationIndex,
        facilityOptions: facilityOptions
      })
      
      // 设置页面标题
      wx.setNavigationBarTitle({
        title: '编辑房源'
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
    
    wx.showModal({
      title: '确认删除',
      content: '确定要删除这张图片吗？',
      success: (res) => {
        if (res.confirm) {
          const images = [...this.data.images]
          images.splice(index, 1)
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
    
    if (field === 'status') {
      this.setData({
        statusIndex: index,
        'formData.status': this.data.statusOptions[index]
      })
    } else if (field === 'type') {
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
        title: '请至少保留一张图片',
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
    
    if (!formData.status) {
      wx.showToast({
        title: '请选择房源状态',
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
      title: '保存中...'
    })
    
    setTimeout(() => {
      this.updateProperty()
    }, 1000)
  },

  // 更新房源
  updateProperty() {
    const properties = app.globalData.properties || []
    const selectedFacilities = this.data.facilityOptions
      .filter(item => item.selected)
      .map(item => item.name)
    
    const updatedProperty = {
      ...this.data.property,
      title: this.data.formData.title,
      price: parseFloat(this.data.formData.price),
      area: parseFloat(this.data.formData.area),
      orientation: this.data.formData.orientation,
      type: this.data.formData.type,
      floor: this.data.formData.floor,
      location: this.data.formData.location,
      status: this.data.formData.status,
      images: this.data.images,
      description: this.data.formData.description,
      facilities: selectedFacilities,
      contact: this.data.formData.contact
    }
    
    const index = properties.findIndex(item => item.id === this.data.propertyId)
    if (index !== -1) {
      properties[index] = updatedProperty
      app.globalData.properties = properties
    }
    
    wx.hideLoading()
    wx.showToast({
      title: '保存成功',
      icon: 'success'
    })
    
    setTimeout(() => {
      wx.navigateBack()
    }, 1500)
  },

  // 删除房源
  deleteProperty() {
    wx.showModal({
      title: '确认删除',
      content: '确定要删除这个房源吗？删除后无法恢复。',
      confirmText: '删除',
      confirmColor: '#ff3b30',
      success: (res) => {
        if (res.confirm) {
          this.performDelete()
        }
      }
    })
  },

  // 执行删除
  performDelete() {
    wx.showLoading({
      title: '删除中...'
    })
    
    const properties = app.globalData.properties || []
    const newProperties = properties.filter(item => item.id !== this.data.propertyId)
    app.globalData.properties = newProperties
    
    wx.hideLoading()
    wx.showToast({
      title: '删除成功',
      icon: 'success'
    })
    
    setTimeout(() => {
      wx.switchTab({
        url: '/pages/property-list/property-list'
      })
    }, 1500)
  }
})