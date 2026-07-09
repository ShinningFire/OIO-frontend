export default defineAppConfig({
  pages: [
    'pages/index/index',
    'pages/discover/index',
    'pages/note/index',
    'pages/messages/index',
    'pages/my/index',
    'pages/login/index',
    'pages/profile-setup/index',
    'pages/profile-tags/index',
    'pages/addFriend/index',
    'pages/chat/index',
    'pages/character-profile/index',
    'pages/privacy/index',
    'pages/agreement/index',
    'pages/companion/index',
    'pages/companion-select/index',
    'pages/sound-select/index',
    'pages/companion-active/index',
    'pages/companion-result/index',
    'pages/post/index',
    'pages/note-edit/index',
    'pages/birthday/index',
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#fff',
    navigationBarTitleText: '物侵',
    navigationBarTextStyle: 'black'
  },
  tabBar: {
    custom: true,
    color: '#999999',
    selectedColor: '#111111',
    backgroundColor: '#ffffff',
    borderStyle: 'white',
    list: [
      { pagePath: 'pages/index/index',     text: '首页' },
      { pagePath: 'pages/companion/index', text: '陪伴' },
      { pagePath: 'pages/messages/index',  text: '消息' },
      { pagePath: 'pages/note-edit/index', text: '空间' },
      { pagePath: 'pages/my/index',        text: '我的' },
    ]
  }
})
