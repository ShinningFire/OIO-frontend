import { View, Text } from '@tarojs/components'
import Taro, { useLoad } from '@tarojs/taro'
import './index.scss'

const ACTIVITY_URL = 'https://7072-prod-d6gs83yb1b5e62be7-1423355584.tcb.qcloud.la/assets/images/index/advs.jpg'

const GRID_ITEMS = [
  {
    label: '扩列',
    desc: '发现同好，一起玩耍',
    img: 'https://7072-prod-d6gs83yb1b5e62be7-1423355584.tcb.qcloud.la/assets/images/index/friends.jpg',
    url: '/pages/addFriend/index',
  },
  {
    label: '本月寿星',
    desc: '一起祝TA生日快乐',
    img: 'https://7072-prod-d6gs83yb1b5e62be7-1423355584.tcb.qcloud.la/assets/images/index/brithday.jpg',
    url: '/pages/birthday/index',
  },
  {
    label: '活动抢先看',
    desc: '最新活动早知道',
    img: 'https://7072-prod-d6gs83yb1b5e62be7-1423355584.tcb.qcloud.la/assets/images/index/actions.jpg',
    url: '',
  },
]

export default function Index() {
  useLoad(() => {
    const token = Taro.getStorageSync('token')
    if (!token) {
      Taro.reLaunch({ url: '/pages/login/index' })
      return
    }
    console.log('Page loaded.')
  })

  const handleGridTap = (url: string) => {
    if (url) Taro.navigateTo({ url })
  }

  return (
    <View className='home'>

      {/* 顶部 Banner */}
      <View className='home__banner' />

      {/* 三宫格 + 活动区 外层容器 */}
      <View className='home__body'>

        {/* 三宫格功能入口 */}
        <View className='home__grid'>
          {GRID_ITEMS.map((item) => (
            <View key={item.label} className='home__grid-item' onClick={() => handleGridTap(item.url)}>
              <Text className='home__grid-label'>{item.label}</Text>
              <View className='home__grid-desc-box'>{item.desc}</View>
              <View
                className='home__grid-img'
                style={{ backgroundImage: `url(${item.img})` }}
              />
            </View>
          ))}
        </View>

        {/* 限时活动 Banner */}
        <View
          className='home__activity'
          style={{ backgroundImage: `url(${ACTIVITY_URL})` }}
        />

      </View>

    </View>
  )
}
