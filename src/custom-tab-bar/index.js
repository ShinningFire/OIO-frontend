Component({
  data: {
    selected: -1,
    list: [
      { pagePath: '/pages/index/index',     text: '首页', icon: '/assets/images/tabbar/index.png',   iconActive: '/assets/images/tabbar/indexAct.png' },
      { pagePath: '/pages/companion/index', text: '陪伴', icon: '/assets/images/tabbar/company.png',  iconActive: '/assets/images/tabbar/companyAct.png' },
      { pagePath: '/pages/messages/index',  text: '消息', icon: '/assets/images/tabbar/message.png',  iconActive: '/assets/images/tabbar/messageAct.png' },
      { pagePath: '/pages/note/index',      text: '空间', icon: '/assets/images/tabbar/moment.png',   iconActive: '/assets/images/tabbar/momentAct.png' },
      { pagePath: '/pages/my/index',        text: '我的', icon: '/assets/images/tabbar/mine.png',     iconActive: '/assets/images/tabbar/mineAct.png' },
    ],
  },
  pageLifetimes: {
    show() {
      this._updateSelected()
    },
  },
  methods: {
    _updateSelected() {
      const pages = getCurrentPages()
      if (!pages.length) return
      const currentPage = pages[pages.length - 1]
      const currentPath = '/' + currentPage.route
      const index = this.data.list.findIndex(item => item.pagePath === currentPath)
      if (index !== -1 && index !== this.data.selected) {
        this.setData({ selected: index })
      }
    },
    switchTab(e) {
      const index = parseInt(e.currentTarget.dataset.index)
      const item = this.data.list[index]
      wx.switchTab({ url: item.pagePath })
    },
  },
})
