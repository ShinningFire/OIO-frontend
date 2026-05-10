import { View, Text, Image } from '@tarojs/components'
import Taro from '@tarojs/taro'
import './index.scss'

const MOCK_POSTS = [
  {
    id: '1',
    name: '张无限',
    avatar: '',
    content: '隔壁班王老师带的韭菜盒子，哩~那味儿直接穿透三层楼！不过说实话还挺好吃的嘻嘻~',
    time: '2026-04-10 02:32:29',
    comments: 0,
  },
  {
    id: '2',
    name: '张无限',
    avatar: '',
    content: '今天食堂的蛋炒饭居然没放盐！问题不大~我自己带了辣椒酱拌一拌照样香！',
    time: '2026-03-19 17:00:08',
    comments: 2,
  },
]

export default function Discover() {
  const goToPost = () => {
    Taro.navigateTo({ url: '/pages/post/index' })
  }

  return (
    <View className='dc'>
      {/* 顶部导航 */}
      <View className='dc__nav'>
        <Text className='dc__nav-title'>朋友圈</Text>
        <View className='dc__nav-dots' onClick={goToPost}>
          <Text className='dc__dot' />
          <Text className='dc__dot' />
          <Text className='dc__dot' />
        </View>
      </View>

      {/* 动态列表 */}
      <View className='dc__list'>
        {MOCK_POSTS.map(post => (
          <View className='dc__item' key={post.id}>
            <View className='dc__item-left'>
              {post.avatar
                ? <Image className='dc__avatar' src={post.avatar} mode='aspectFill' />
                : <View className='dc__avatar-placeholder' />}
            </View>
            <View className='dc__item-right'>
              <Text className='dc__name'>{post.name}</Text>
              <Text className='dc__content'>{post.content}</Text>
              <View className='dc__footer'>
                <Text className='dc__time'>{post.time}</Text>
                <View className='dc__comment-wrap'>
                  {/* 气泡图标色块占位 */}
                  <View className='dc__comment-icon' />
                  <Text className='dc__comment-count'>{post.comments}</Text>
                </View>
              </View>
            </View>
          </View>
        ))}
      </View>
    </View>
  )
}
