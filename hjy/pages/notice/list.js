// 公告列表页逻辑
Page({
  data: {
    noticeList: [], // 公告列表数据
    sortType: 'desc', // 排序方式：desc-最新优先，asc-最早优先
    loading: false, // 加载状态
    noMore: false, // 是否没有更多数据
    page: 1, // 当前页码
    pageSize: 5 // 每页数量
  },

  onLoad() {
    // 页面加载时获取数据
    this.loadNoticeData();
  },

  onPullDownRefresh() {
    // 下拉刷新
    this.setData({
      page: 1,
      noticeList: [],
      noMore: false
    });
    this.loadNoticeData(() => {
      wx.stopPullDownRefresh();
    });
  },

  onReachBottom() {
    // 上拉加载更多
    if (!this.data.loading && !this.data.noMore) {
      this.setData({
        page: this.data.page + 1
      });
      this.loadNoticeData();
    }
  },

  // 加载公告数据
  loadNoticeData(callback) {
    const app = getApp();
    const { page, pageSize, sortType } = this.data;
    
    this.setData({ loading: true });
    
    // 模拟网络请求延迟
    setTimeout(() => {
      // 获取全局数据并排序
      let data = [...app.globalData.noticeData];
      
      // 根据排序方式排序
      data.sort((a, b) => {
        if (sortType === 'desc') {
          return new Date(b.publishTime) - new Date(a.publishTime);
        } else {
          return new Date(a.publishTime) - new Date(b.publishTime);
        }
      });
      
      // 分页处理
      const start = (page - 1) * pageSize;
      const end = start + pageSize;
      const newData = data.slice(start, end);
      
      // 更新数据
      this.setData({
        noticeList: page === 1 ? newData : [...this.data.noticeList, ...newData],
        loading: false,
        noMore: newData.length < pageSize
      });
      
      if (callback) callback();
    }, 500);
  },

  // 切换排序方式
  switchSort() {
    const newSortType = this.data.sortType === 'desc' ? 'asc' : 'desc';
    this.setData({
      sortType: newSortType,
      page: 1,
      noticeList: [],
      noMore: false
    });
    this.loadNoticeData();
  },

  // 跳转到详情页
  goToDetail(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `../notice/detail?id=${id}`
    });
  }
})