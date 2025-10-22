App({
  onLaunch() {
    // 展示本地存储能力
    const logs = wx.getStorageSync('logs') || []
    logs.unshift(Date.now())
    wx.setStorageSync('logs', logs)

    // 登录
    wx.login({
      success: res => {
        // 发送 res.code 到后台换取 openId, sessionKey, unionId
      }
    })
  },
  globalData: {
    userInfo: null,
    properties: [
      {
        id: 1,
        title: "阳光花园三室两厅",
        price: 5200,
        area: 120,
        orientation: "南北通透",
        type: "三室两厅",
        floor: "15/20",
        location: "朝阳区望京",
        images: [
          "/images/property1.jpg",
          "/images/property1-2.jpg"
        ],
        description: "房源描述：精装修，家具家电齐全，拎包入住。小区环境优美，交通便利。",
        facilities: ["空调", "洗衣机", "冰箱", "WiFi", "电视"],
        contact: "张先生 138****8888",
        status: "可租",
        publishTime: "2024-01-15"
      },
      {
        id: 2,
        title: "CBD核心区两室一厅",
        price: 8800,
        area: 85,
        orientation: "南向",
        type: "两室一厅",
        floor: "22/30",
        location: "朝阳区CBD",
        images: [
          "/images/property2.jpg"
        ],
        description: "CBD核心地段，高端商务公寓，视野开阔。",
        facilities: ["空调", "洗衣机", "冰箱", "WiFi", "电视", "健身房"],
        contact: "李女士 139****9999",
        status: "可租",
        publishTime: "2024-01-20"
      }
    ]
  }
})