import { View, Text, Image, MovableArea, MovableView } from '@tarojs/components'
import Taro, { useDidShow } from '@tarojs/taro'
import { useState, useRef } from 'react'
import './index.scss'

const MODES = [
  { id: 'study', label: '专注学习', desc: '专注学习，练巧班', icon: 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/company/png/study.png' },
  { id: 'work', label: '高效工作', desc: '高效操作，工业赞高效工作', icon: 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/company/png/files.png' },
  { id: 'sport', label: '运动伴行', desc: '运动伴行，拒伴', icon: 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/company/png/sport.png' },
  { id: 'eat', label: '愉悦用餐', desc: '愉悦用餐，营饰', icon: 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/company/png/rice.png' },
]

const SETTINGS = [
  { id: 'bg', label: '背景图', value: '默认' },
  { id: 'sound', label: '背景音', value: '静音' },
  { id: 'timer', label: '正计时', value: '当前' },
]

const BACK_ICON = 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/company/png/back.png'
const NEXT_ICON = 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/company/png/next.png'
const PERSON_ICON = 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/company/png/personChoice.png'
const SLIDE_BG = 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/company/jpg/peoples.jpg'

export default function Companion() {
  const [companionName, setCompanionName] = useState('')

  useDidShow(() => {
    try {
      const stored = Taro.getStorageSync('companionSelected')
      if (stored?.name) setCompanionName(stored.name)
    } catch (e) {}
  })

  const [slideX, setSlideX] = useState(0)
  const [trailWidth, setTrailWidth] = useState(0)
  const slideXRef = useRef(0)
  const trailTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const systemInfo = Taro.getSystemInfoSync()
  const rpxToPx = (rpx: number) => rpx * (systemInfo.windowWidth / 750)
  const THUMB_W = rpxToPx(165)
  const TRACK_W = rpxToPx(750 - 32 * 2 - 22 * 2 - 16 * 2)
  const THRESHOLD = TRACK_W - THUMB_W

  const handleBack = () => Taro.navigateBack()
  const handleSelectChar = () => Taro.navigateTo({ url: '/pages/companion-select/index' })

  const handleSlideChange = (e) => {
    const x = e.detail.x
    slideXRef.current = x
    // 节流：每 16ms 最多更新一次 trail，避免高频 setState 卡顿
    if (!trailTimer.current) {
      trailTimer.current = setTimeout(() => {
        setTrailWidth(slideXRef.current)
        trailTimer.current = null
      }, 16)
    }
  }

  const handleSlideTouchEnd = () => {
    if (trailTimer.current) {
      clearTimeout(trailTimer.current)
      trailTimer.current = null
    }
    if (slideXRef.current >= THRESHOLD) {
      Taro.navigateTo({ url: '/pages/companion-active/index' })
    } else {
      // 未到底，回弹到原点
      slideXRef.current = 0
      setSlideX(0)
      setTrailWidth(0)
    }
  }

  return (
    <View className='cmp'>
      {/* 导航栏 */}
      <View className='cmp__nav'>
        <View className='cmp__back-btn' onClick={handleBack}>
          <Image className='cmp__back-icon' src={BACK_ICON} mode='aspectFit' />
        </View>
        <Text className='cmp__nav-title'>陪伴模式</Text>
      </View>

      {/* 主插图区 + 开始按钮 */}
      <View className='cmp__banner-wrap'>
        <View className='cmp__banner'>
          <View className='cmp__start-btn'>
            <Text className='cmp__start-text'>立即开始今日陪伴</Text>
          </View>
        </View>
      </View>

      {/* 模式网格 - 田字格布局 */}
      <View className='cmp__modes'>
        {MODES.map((m) => (
          <View key={m.id} className='cmp__mode-item'>
            <Image className='cmp__mode-icon' src={m.icon} mode='aspectFit' />
            <View className='cmp__mode-text'>
              <Text className='cmp__mode-label'>{m.label}</Text>
              <Text className='cmp__mode-desc'>{m.desc}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* 设置行 */}
      <View className='cmp__settings'>
        {SETTINGS.map((s) => (
          <View key={s.id} className='cmp__setting-item'>
            <Text className='cmp__setting-label'>{s.label}</Text>
            <Text className='cmp__setting-value'>{s.value}</Text>
          </View>
        ))}
      </View>

      {/* 选择角色 + 滑块 包裹卡片 */}
      <View className='cmp__bottom-card'>
        {/* 选择角色行 */}
        <View className='cmp__select-row' onClick={handleSelectChar}>
          <Image className='cmp__select-icon' src={PERSON_ICON} mode='aspectFit' />
          <View className='cmp__select-divider' />
          <Text className='cmp__select-text'>
            {companionName ? `当前陪伴人：${companionName}` : '选择陪伴角色'}
          </Text>
          <Image className='cmp__select-arrow-icon' src={NEXT_ICON} mode='aspectFit' />
        </View>

        {/* 滑动开始陪伴 */}
        <View className='cmp__slide-wrap'>
          {/* 已滑过区域灰色遮罩，右边缘与滑块右边缘对齐 */}
          {trailWidth > 0 && (
            <View
              className='cmp__slide-trail'
              style={{ width: `${trailWidth + THUMB_W}px` }}
            />
          )}
          <Text className='cmp__slide-hint'>滑动开始陪伴</Text>
          <Image className='cmp__slide-hint-arrow' src={NEXT_ICON} mode='aspectFit' />
          <MovableArea className='cmp__slide-track'>
            <MovableView
              className='cmp__slide-thumb'
              direction='horizontal'
              x={slideX}
              damping={50}
              friction={8}
              onChange={handleSlideChange}
              onTouchEnd={handleSlideTouchEnd}
            >
              <Image className='cmp__slide-icon' src={SLIDE_BG} mode='aspectFill' />
            </MovableView>
          </MovableArea>
        </View>
      </View>
    </View>
  )
}
