import { View, Image, Swiper, SwiperItem } from '@tarojs/components'
import { useState } from 'react'
import Taro from '@tarojs/taro'
import { useDidShow } from '@tarojs/taro'
import { addFriend, queryFriendList } from '../../services/friends'
import './index.scss'

const BASE_URL = 'https://7072-prod-d6gs83yb1b5e62be7-1423355584.tcb.qcloud.la'

const ICON_BACK = 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/companyChoice/png/back.png'
const DEFAULT_ADD_BTN = 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/personChoice/skss/png/add.png'

const DEFAULT_BG_IMAGES = [
  `${BASE_URL}/assets/images/personChoice/skss/jpg/bgSkss.jpg`,
  `${BASE_URL}/assets/images/personChoice/yl/jpg/bgYl.jpg`,
  `${BASE_URL}/assets/images/personChoice/zwx/jpg/bgZwx.jpg`,
]

// 每个角色背景图未加载前的占位主色调
const DEFAULT_BG_PLACEHOLDER_COLORS = [
  '#f5e6a3', // 司空闪闪 - 暖黄
  '#c6f600', // 依澜     - 黄绿
  '#a8d8e8', // 卓问心   - 浅蓝
]

const DEFAULT_PERSONS = [
  {
    characterId: 'skss',
    bg: `${BASE_URL}/assets/images/personChoice=/skss/jpg/bgSkss.jpg`,
    summary: 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/personChoice/skss/png/summary.png',
    add: DEFAULT_ADD_BTN,
    color: '#f5e6a3',
  },
  {
    characterId: 'yl',
    bg: `${BASE_URL}/assets/images/personChoice/yl/jpg/bgYl.jpg`,
    summary: 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/personChoice/yl/png/summary.png',
    add: DEFAULT_ADD_BTN,
    color: '#c6f600',
  },
  {
    characterId: 'zwx',
    bg: `${BASE_URL}/assets/images/personChoice/zwx/jpg/bgZwx.jpg`,
    summary: 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/personChoice/zwx/png/summary.png',
    add: DEFAULT_ADD_BTN,
    color: '#a8d8e8',
  },
]

export default function PersonChoice() {
  const [current, setCurrent] = useState(0)
  const [persons, setPersons] = useState(DEFAULT_PERSONS)
  // 每张背景图是否已加载完成
  const [bgLoaded, setBgLoaded] = useState<boolean[]>(DEFAULT_BG_IMAGES.map(() => false))

  useDidShow(() => {
    const fetchCharacters = async () => {
      try {
        const list = await queryFriendList()
        if (list.length === 0) return

        const mapped = list
          .filter((item) => item.characterId && item.bgUrl)
          .map((item, index) => ({
            characterId: item.characterId,
            bg: item.bgUrl,
            summary: item.summaryUrl || DEFAULT_PERSONS[index % DEFAULT_PERSONS.length].summary,
            add: item.addUrl || DEFAULT_ADD_BTN,
            color: item.placeholderColor || DEFAULT_BG_PLACEHOLDER_COLORS[index % DEFAULT_BG_PLACEHOLDER_COLORS.length],
          }))

        if (mapped.length > 0) {
          setPersons(mapped)
          setCurrent(0)
          setBgLoaded(mapped.map(() => false))
        }
      } catch (e) {
        console.error('查询好友角色列表失败', e)
      }
    }

    fetchCharacters()
  })

  const handleBgLoad = (index: number) => {
    setBgLoaded((prev) => {
      const next = [...prev]
      next[index] = true
      return next
    })
  }

  const handleAddFriend = async () => {
    const activePerson = persons[current]
    if (!activePerson?.characterId) {
      Taro.showToast({ title: '角色信息缺失', icon: 'none' })
      return
    }

    try {
      await addFriend({ characterId: activePerson.characterId })
      Taro.showToast({ title: '添加成功', icon: 'success' })
    } catch (e) {
      console.error('添加好友失败', e)
      Taro.showToast({ title: '添加失败，请稍后重试', icon: 'none' })
    }
  }

  return (
    <View className='pc' style={{ background: persons[current]?.color || DEFAULT_BG_PLACEHOLDER_COLORS[0] }}>
      {/* 返回按钮 */}
      <Image className='pc__back-icon' src={ICON_BACK} mode='aspectFit' onClick={() => Taro.navigateBack()} />

      {/* 背景图：加载完成前透明（占位色透出），加载后淡入 */}
      <Image
        className={`pc__bg${bgLoaded[current] ? ' pc__bg--loaded' : ''}`}
        src={persons[current]?.bg || DEFAULT_BG_IMAGES[0]}
        mode='aspectFill'
        onLoad={() => handleBgLoad(current)}
      />
      {/* 毛玻璃遮罩：仅在背景图未加载完时显示 */}
      {!bgLoaded[current] && <View className='pc__blur-overlay' />}

      {/* 第二层：Swiper 信息卡片，悬浮在底部，滑动驱动背景切换 */}
      <Swiper
        className='pc__swiper'
        current={current}
        circular={false}
        duration={300}
        indicatorDots={false}
        onChange={(e) => setCurrent(e.detail.current)}
      >
        {persons.map((p, i) => (
          <SwiperItem key={i} className='pc__swiper-item'>
            <View className='pc__panel'>
              <Image className='pc__summary' src={p.summary} mode='widthFix' />
              <Image className='pc__add' src={p.add} mode='widthFix' onClick={handleAddFriend} />
            </View>
          </SwiperItem>
        ))}
      </Swiper>
    </View>
  )
}
