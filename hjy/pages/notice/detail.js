// 公告详情页逻辑
Page({
  data: {
    notice: {} // 公告详情数据
  },

  onLoad(options) {
    // 接收列表页传递的id参数
    const id = parseInt(options.id);
    // 获取公告详情数据
    this.getNoticeDetail(id);
  },

  // 获取公告详情数据
  getNoticeDetail(id) {
    const app = getApp();
    const noticeData = app.globalData.noticeData;
    
    // 根据id匹配公告
    const notice = noticeData.find(item => item.id === id);
    
    if (notice) {
      this.setData({ notice });
    } else {
      wx.showToast({
        title: '公告不存在',
        icon: 'none'
      });
      setTimeout(() => {
        wx.navigateBack();
      }, 1000);
    }
  },

  // 返回列表页
  goBack() {
    wx.navigateBack();
  },

  // 分享公告
  shareNotice() {
    wx.showShareMenu({
      withShareTicket: true,
      menus: ['shareAppMessage', 'shareTimeline']
    });
  },

  // 分享到好友
  onShareAppMessage() {
    return {
      title: this.data.notice.title,
      path: `/pages/notice/detail?id=${this.data.notice.id}`,
      imageUrl: ''
    };
  },

  // 分享到朋友圈
  onShareTimeline() {
    return {
      title: this.data.notice.title,
      query: `id=${this.data.notice.id}`,
      imageUrl: ''
    };
  }
})