import { View, Image, Swiper, SwiperItem } from '@tarojs/components'
import { useState } from 'react'
import Taro from '@tarojs/taro'
import './index.scss'

const BASE_URL = 'https://7072-prod-d6gs83yb1b5e62be7-1423355584.tcb.qcloud.la'

const ICON_BACK = 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/companyChoice/png/back.png'

const BG_IMAGES = [
  `${BASE_URL}/assets/images/personChoice/skss/jpg/bgSkss.jpg`,
  `${BASE_URL}/assets/images/personChoice/yl/jpg/bgYl.jpg`,
  `${BASE_URL}/assets/images/personChoice/zwx/jpg/bgZwx.jpg`,
]

// 每个角色背景图未加载前的占位主色调
const BG_PLACEHOLDER_COLORS = [
  '#f5e6a3', // 司空闪闪 - 暖黄
  '#c6f600', // 依澜     - 黄绿
  '#a8d8e8', // 卓问心   - 浅蓝
]

const PERSONS = [
  {
    summary: 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/personChoice/skss/png/summary.png',
    add:     'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/personChoice/skss/png/add.png',
  },
  {
    summary: 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/personChoice/yl/png/summary.png',
    add:     'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/personChoice/skss/png/add.png',
  },
  {
    summary: 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/personChoice/zwx/png/summary.png',
    add:     'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/personChoice/skss/png/add.png',
  },
]

export default function PersonChoice() {
  const [current, setCurrent] = useState(0)
  // 每张背景图是否已加载完成
  const [bgLoaded, setBgLoaded] = useState<boolean[]>(BG_IMAGES.map(() => false))

  const handleBgLoad = (index: number) => {
    setBgLoaded((prev) => {
      const next = [...prev]
      next[index] = true
      return next
    })
  }

  return (
    <View className='pc' style={{ background: BG_PLACEHOLDER_COLORS[current] }}>
      {/* 返回按钮 */}
      <Image className='pc__back-icon' src={ICON_BACK} mode='aspectFit' onClick={() => Taro.navigateBack()} />

      {/* 背景图：加载完成前透明（占位色透出），加载后淡入 */}
      <Image
        className={`pc__bg${bgLoaded[current] ? ' pc__bg--loaded' : ''}`}
        src={BG_IMAGES[current]}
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
        {PERSONS.map((p, i) => (
          <SwiperItem key={i} className='pc__swiper-item'>
            <View className='pc__panel'>
              <Image className='pc__summary' src={p.summary} mode='widthFix' />
              <Image className='pc__add' src={p.add} mode='widthFix' />
            </View>
          </SwiperItem>
        ))}
      </Swiper>
    </View>
  )
}
