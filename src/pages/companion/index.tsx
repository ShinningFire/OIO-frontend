import { View, Text, Image, MovableArea, MovableView } from '@tarojs/components'
import Taro, { useDidShow } from '@tarojs/taro'
import { useState, useRef } from 'react'
import { store } from '../../store'
import {
  companionSelectedAtom,
  companionChoiceTypeAtom,
  companionSoundAtom,
} from '../../store/companion'
import './index.scss'

const MODES = [
  { id: 'study', label: '专注学习', desc: '专注学习，练巧班', icon: 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/company/png/study.png' },
  { id: 'work', label: '高效工作', desc: '高效操作，工业赞高效工作', icon: 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/company/png/files.png' },
  { id: 'sport', label: '运动伴行', desc: '运动伴行，拒伴', icon: 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/company/png/sport.png' },
  { id: 'eat', label: '愉悦用餐', desc: '愉悦用餐，营饰', icon: 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/company/png/rice.png' },
]

const SETTINGS = [
  { id: 'bg', label: '背景图' },
  { id: 'sound', label: '背景音' },
  { id: 'timer', label: '正计时' },
]

const NEXT_ICON = 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/company/png/next.png'
const PERSON_ICON = 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/company/png/personChoice.png'
const SLIDE_BG = 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/company/jpg/peoples.jpg'

const WINDOW_WIDTH = (() => {
  try {
    const info = Taro.getWindowInfo()
    return info?.windowWidth || 375
  } catch {
    return 375
  }
})()

export default function Companion() {
  const [companionID, setCompanionID] = useState('')
  const [choiceType, setChoiceType] = useState('study')
  const [soundName, setSoundName] = useState('静音')
  
  // 🔥 新增：用于强制刷新滑块组件的 key
  const [sliderKey, setSliderKey] = useState(0) 

  const [slideX, setSlideX] = useState(0)
  const slideXRef = useRef(0)
  const canSlideRef = useRef(true)
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  
  const rpxToPx = (rpx: number) => rpx * (WINDOW_WIDTH / 750)
  const THUMB_W = rpxToPx(165)
  const TRACK_W = rpxToPx(750 - 32 * 2 - 22 * 2 - 16 * 2)
  const THRESHOLD = TRACK_W - THUMB_W

  useDidShow(() => {
    const selectedState = store.get(companionSelectedAtom)
    const choiceTypeState = store.get(companionChoiceTypeAtom)
    const soundState = store.get(companionSoundAtom)

  setCompanionID(selectedState?.id || '')
    setChoiceType(choiceTypeState || 'study')
    setSoundName(soundState?.name || '静音')

    // 🔥 核心修复：每次回到页面，让 key 自增，彻底销毁并重建滑块原生节点
    setSliderKey(prev => prev + 1)
    
    // 同时清空所有相关状态
    slideXRef.current = 0
    setSlideX(0)
  })

  const handleBack = () => Taro.navigateBack()
  const handleSelectChar = () => Taro.navigateTo({ url: '/pages/companion-select/index' })

  const handleSettingClick = (id: string) => {
    if (id === 'sound') return
  }

  const getSettingValue = (id: string) => {
    if (id === 'bg') return '默认'
    if (id === 'sound') return soundName
    return '当前'
  }

  const handleChoiceTypeSelect = (id: string) => {
    setChoiceType(id)
    store.set(companionChoiceTypeAtom, id)
  }

  const resetSliderToLeft = () => {
    if (resetTimerRef.current) {
      clearTimeout(resetTimerRef.current)
      resetTimerRef.current = null
    }

    slideXRef.current = 0
    setSlideX(0)

    resetTimerRef.current = setTimeout(() => {
      setSliderKey(prev => prev + 1)
      resetTimerRef.current = null
    }, 500)
  }

  const handleSlideTouchStart = () => {
    if (!companionID) {
      canSlideRef.current = false
      resetSliderToLeft()
      Taro.showToast({ title: '请先选择陪伴角色', icon: 'none' })
      return
    }

    canSlideRef.current = true
  }

  const handleSlideChange = (e) => {
    if (!canSlideRef.current) return

    // 🔥 细节优化：只有用户手指滑动时才触发，防止组件自己回弹时也触发
    if (e.detail.source !== 'touch') return

    const x = e.detail.x
    slideXRef.current = x
  }

  const handleSlideTouchEnd = () => {
    if (!canSlideRef.current) {
      canSlideRef.current = true
      resetSliderToLeft()
      return
    }
    
    if (slideXRef.current >= THRESHOLD) {
      const nextUrl = `/pages/companion-active/index?choiceType=${encodeURIComponent(choiceType || 'study')}&companionID=${encodeURIComponent(companionID || '')}`
      Taro.navigateTo({ url: nextUrl })
    } else {
      // 未到底，手动将 React 状态置 0，触发滑块回弹动画
      resetSliderToLeft()
    }
  }

  return (
    <View className='cmp'>
      {/* 导航栏 */}
      <View className='cmp__nav'>
        <View className='cmp__back-btn' onClick={handleBack}>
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
          <View
            key={m.id}
            className={`cmp__mode-item ${choiceType === m.id ? 'cmp__mode-item--active' : ''}`}
            onClick={() => handleChoiceTypeSelect(m.id)}
          >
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
          <View key={s.id} className='cmp__setting-item' onClick={() => handleSettingClick(s.id)}>
            <Text className='cmp__setting-label'>{s.label}</Text>
            <Text className='cmp__setting-value'>{getSettingValue(s.id)}</Text>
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
            {companionID ? `当前陪伴人ID：${companionID}` : '选择陪伴角色'}
          </Text>
          <Image className='cmp__select-arrow-icon' src={NEXT_ICON} mode='aspectFit' />
        </View>

        {/* 滑动开始陪伴区域 */}
        {/* 🔥 核心修复：在这里绑上 sliderKey */}
        <View className='cmp__slide-wrap' key={sliderKey}>
          <Text className='cmp__slide-hint'>滑动开始陪伴</Text>
          <Image className='cmp__slide-hint-arrow' src={NEXT_ICON} mode='aspectFit' />
          
          <MovableArea className='cmp__slide-track'>
            <MovableView
              className='cmp__slide-thumb'
              direction='horizontal'
              x={slideX}
              damping={50}
              friction={8}
              onTouchStart={handleSlideTouchStart}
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