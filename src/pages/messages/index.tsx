import { View, Text, Image, ScrollView } from '@tarojs/components'
import Taro from '@tarojs/taro'
import './index.scss'

// 临时 mock 数据，后续替换为真实数据
const CHAT_LIST = [
  {
    id: 'skss',
    name: '司空闪闪',
    avatar: '',
    lastMessage: '你还要上多久的班啊？',
    time: '32 分钟前',
    unread: 0,
  },
  {
    id: 'system',
    name: '系统消息',
    avatar: '',
    lastMessage: '🔔 这里是独响团队的一封信',
    time: '1 天前',
    unread: 2,
  },
  {
    id: 'yl',
    name: '语落',
    avatar: '',
    lastMessage: '今天天气不错，要出去走走吗？',
    time: '2 天前',
    unread: 0,
  },
  {
    id: 'zwx',
    name: '折无邪',
    avatar: '',
    lastMessage: '上次你推荐的那本书我看完了！',
    time: '3 天前',
    unread: 5,
  },
  {
    id: 'lx',
    name: '陆巡',
    avatar: '',
    lastMessage: '周末要不要一起打游戏？',
    time: '4 天前',
    unread: 0,
  },
  {
    id: 'xy',
    name: '夏沿',
    avatar: '',
    lastMessage: '哈哈哈那个表情包太搞笑了',
    time: '5 天前',
    unread: 1,
  },
  {
    id: 'mc',
    name: '暮辰',
    avatar: '',
    lastMessage: '晚安～',
    time: '6 天前',
    unread: 0,
  },
  {
    id: 'qy',
    name: '千屿',
    avatar: '',
    lastMessage: '刚才那首歌好好听，叫什么名字？',
    time: '7 天前',
    unread: 3,
  },
  {
    id: 'hn',
    name: '槐南',
    avatar: '',
    lastMessage: '下次一起去那家咖啡店吧',
    time: '8 天前',
    unread: 0,
  },
  {
    id: 'cy',
    name: '辰曳',
    avatar: '',
    lastMessage: '哈哈哈你发的那个视频我笑死了',
    time: '9 天前',
    unread: 0,
  },
  {
    id: 'lm',
    name: '黎暮',
    avatar: '',
    lastMessage: '今天吃了什么好吃的？',
    time: '10 天前',
    unread: 7,
  },
  {
    id: 'sx',
    name: '舒巡',
    avatar: '',
    lastMessage: '终于下班了，累死我了',
    time: '11 天前',
    unread: 0,
  },
  {
    id: 'wy',
    name: '温衍',
    avatar: '',
    lastMessage: '周末有空吗，想找你聊聊',
    time: '12 天前',
    unread: 1,
  },
]
export default function Messages() {
  const goToChat = (id: string) => {
    Taro.navigateTo({ url: `/pages/chat/index?id=${id}` })
  }

  const goToProfile = (id: string) => {
    Taro.navigateTo({ url: `/pages/character-profile/index?id=${id}` })
  }

  return (
    <View className='msg'>
      {/* 顶部导航 */}
      <View className='msg__nav'>
        <Text className='msg__title'>消息</Text>
      </View>

      {/* 聊天列表 */}
      <ScrollView className='msg__list' scrollY>
        {CHAT_LIST.map((item) => (
          <View key={item.id} className='msg__item' onClick={() => goToChat(item.id)}>
            {/* 头像 */}
            <View className='msg__avatar-wrap' onClick={(e) => { e.stopPropagation(); goToProfile(item.id) }}>
              {item.avatar
                ? <Image className='msg__avatar' src={item.avatar} mode='aspectFill' />
                : <View className='msg__avatar-placeholder' />
              }
            </View>

            {/* 内容区 */}
            <View className='msg__content'>
              <View className='msg__row'>
                <Text className='msg__name'>{item.name}</Text>
                <Text className='msg__time'>{item.time}</Text>
              </View>
              <View className='msg__row'>
                <Text className='msg__last-msg' numberOfLines={1}>{item.lastMessage}</Text>
                {item.unread > 0 && (
                  <View className='msg__badge'>
                    <Text className='msg__badge-text'>{item.unread}</Text>
                  </View>
                )}
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  )
}
