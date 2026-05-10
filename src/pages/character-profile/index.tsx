import { View, Text, ScrollView, Image } from '@tarojs/components'
import Taro, { useRouter } from '@tarojs/taro'
import './index.scss'

const CHAR_DATA: Record<string, {
  name: string
  origin: string
  avatar: string
  banner: string
  desc: string
  tags: string[]
  days: number
  familiarity: number
  affection: number
}> = {
  skss: {
    name: '司空闪闪',
    origin: '斯巴鲁',
    avatar: 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/司空闪闪.jpg',
    banner: '',
    desc: '一个顶看乱发、头氲棱镜、懒款但对待学生又很笛语的初中教学老师',
    tags: ['#原创角色'],
    days: 29,
    familiarity: 1,
    affection: 7,
  },
  yl: {
    name: '雅零',
    origin: '斯巴鲁',
    avatar: '',
    banner: '',
    desc: '角色简介暂未填写',
    tags: ['#原创角色'],
    days: 0,
    familiarity: 0,
    affection: 0,
  },
  zwx: {
    name: '张无限',
    origin: '斯巴鲁',
    avatar: '',
    banner: '',
    desc: '角色简介暂未填写',
    tags: ['#原创角色'],
    days: 0,
    familiarity: 0,
    affection: 0,
  },
}

export default function CharacterProfile() {
  const router = useRouter()
  const id = router.params.id || 'skss'
  const char = CHAR_DATA[id] || CHAR_DATA['skss']

  const handleBack = () => {
    const pages = Taro.getCurrentPages()
    if (pages.length > 1) {
      Taro.navigateBack()
    } else {
      Taro.reLaunch({ url: '/pages/messages/index' })
    }
  }
  const handleChat = () => {
    const pages = Taro.getCurrentPages()
    if (pages.length > 1) {
      Taro.navigateBack()
    } else {
      Taro.reLaunch({ url: '/pages/messages/index' })
    }
  }

  return (
    <View className='cp'>
      {/* Banner 区域 */}
      <View className='cp__banner'>
        {char.avatar
          ? <Image className='cp__banner-img' src={char.avatar} mode='aspectFill' style='object-position: center 30%' />
          : <View className='cp__banner-placeholder' />
        }
        <View className='cp__banner-nav'>
          <View className='cp__nav-btn' onClick={handleBack}>
            <Image className='cp__nav-icon' src='cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/company/png/back.png' mode='aspectFit' />
          </View>
        </View>
      </View>

      <ScrollView className='cp__scroll' scrollY>
        {/* 角色信息头 */}
        <View className='cp__header'>
          <View className='cp__avatar-wrap'>
            {char.avatar
              ? <Image className='cp__avatar' src={char.avatar} mode='aspectFill' />
              : <View className='cp__avatar-placeholder' />
            }
          </View>
          <View className='cp__info'>
            <Text className='cp__name'>{char.name}</Text>
            <Text className='cp__origin'>来自·{char.origin}</Text>
          </View>
        </View>

        {/* 操作按钮 */}
        <View className='cp__actions'>
          <View className='cp__action-btn cp__action-btn--active' onClick={handleChat}>
            <Image className='cp__action-icon' src='cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/moments/png/headLink.png' mode='aspectFit' />
            <Text className='cp__action-text'>已启用</Text>
          </View>
          <View className='cp__action-btn' onClick={handleChat}>
            <Image className='cp__action-icon' src='cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/moments/png/message.png' mode='aspectFit' />
            <Text className='cp__action-text'>发消息</Text>
          </View>
          <View className='cp__fav-btn'>
            <Image className='cp__fav-icon' src='cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/moments/png/start.png' mode='aspectFit' />
          </View>
        </View>

        {/* 角色描述 */}
        <Text className='cp__desc'>{char.desc}</Text>

        {/* 标签 */}
        <View className='cp__tags'>
          {char.tags.map((tag) => (
            <View key={tag} className='cp__tag'>
              <Text className='cp__tag-text'>{tag}</Text>
            </View>
          ))}
        </View>

        {/* 我们 */}
        <Text className='cp__section-title'>我们</Text>
        <View className='cp__relation'>
          <View className='cp__lock-row'>
            <Image className='cp__lock-icon' src='cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/moments/png/linksDay.png' mode='aspectFit' />
            <View className='cp__lock-info'>
              <Text className='cp__lock-label'>已经链接</Text>
              <Text className='cp__lock-days'>
                {char.days}<Text className='cp__lock-days-unit'> 天</Text>
              </Text>
            </View>
            <View className='cp__mini-trio'>
              <View className='cp__mini-avatar'>
                {char.avatar
                  ? <Image className='cp__mini-avatar-img' src={char.avatar} mode='aspectFill' />
                  : <View className='cp__mini-avatar-ph' />}
              </View>
              <View className='cp__mini-link'>
                <Image className='cp__mini-link-icon' src='cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/moments/png/linksDay.png' mode='aspectFit' />
              </View>
              <View className='cp__mini-avatar'>
                <View className='cp__mini-avatar-ph' />
              </View>
            </View>
          </View>

          <View className='cp__stat-row'>
            <Image className='cp__stat-icon' src='cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/moments/png/linksDay.png' mode='aspectFit' />
            <Text className='cp__stat-label'>熟悉度</Text>
            <View className='cp__stat-bar-wrap'>
              <View className='cp__stat-bar' style={{ width: `${Math.min(char.familiarity * 10, 100)}%` }} />
            </View>
            <Text className='cp__stat-value'>{char.familiarity}</Text>
          </View>

          <View className='cp__stat-row'>
            <Image className='cp__stat-icon' src='cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/moments/png/heart.png' mode='aspectFit' />
            <Text className='cp__stat-label'>好感度</Text>
            <View className='cp__stat-bar-wrap'>
              <View className='cp__stat-bar' style={{ width: `${Math.min(char.affection * 10, 100)}%` }} />
            </View>
            <Text className='cp__stat-value'>{char.affection}</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  )
}
