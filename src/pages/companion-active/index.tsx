import { View, Text } from '@tarojs/components'
import Taro, { useDidShow, useDidHide } from '@tarojs/taro'
import { useState, useEffect, useRef } from 'react'
import './index.scss'

const MOCK_USER_ID = 'user_001'
const API_URL = 'https://mock.example.com/api/companion/action'

export default function CompanionActive() {
  const [seconds, setSeconds] = useState(0)
  const [paused, setPaused] = useState(false)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const secondsRef = useRef(0)

  const startTimer = () => {
    if (timerRef.current) return
    timerRef.current = setInterval(() => {
      secondsRef.current += 1
      setSeconds(secondsRef.current)
    }, 1000)
  }

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
  }

  useEffect(() => {
    startTimer()
    return () => stopTimer()
  }, [])

  useDidHide(() => stopTimer())
  useDidShow(() => { if (!paused) startTimer() })

  const handlePause = () => {
    if (paused) {
      // 恢复
      setPaused(false)
      startTimer()
    } else {
      // 暂停：停止计时，上报暂停时间点
      stopTimer()
      setPaused(true)
      Taro.request({
        url: API_URL,
        method: 'POST',
        data: {
          action: 'pause',
          userId: MOCK_USER_ID,
          pauseAt: secondsRef.current,
        },
        fail: () => { /* 静默失败 */ },
      })
    }
  }

  const handleEnd = () => {
    stopTimer()
    Taro.request({
      url: API_URL,
      method: 'POST',
      data: {
        action: 'end',
        userId: MOCK_USER_ID,
        endAt: secondsRef.current,
      },
      complete: () => {
        Taro.navigateBack()
      },
    })
  }

  const formatTime = (s: number) => {
    const h = Math.floor(s / 3600)
    const m = Math.floor((s % 3600) / 60)
    const sec = s % 60
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
  }

  return (
    <View className='ca'>
      {/* 两张背景图层同时存在，通过 opacity 切换，避免重新加载白屏 */}
      <View className='ca__bg ca__bg--study' style={{ opacity: paused ? 0 : 1 }} />
      <View className='ca__bg ca__bg--read' style={{ opacity: paused ? 1 : 0 }} />

      {/* 卡片框架 */}
      <View className='ca__card-wrap'>
        {/* 上方：计时数字，毛玻璃，嵌在绿色切角卡片内 */}
        <View className='ca__card'>
          <Text className='ca__timer-text'>{formatTime(seconds)}</Text>
        </View>
        {/* 下方：两个按钮，共用绿色切角底板 */}
        <View className='ca__btns'>
          <View className='ca__btn ca__btn--pause' onClick={handlePause}>
            <Text className='ca__btn-text'>{paused ? '恢复' : '暂停'}</Text>
          </View>
          <View className='ca__btn ca__btn--end' onClick={handleEnd}>
            <Text className='ca__btn-text'>结束</Text>
          </View>
        </View>
      </View>
    </View>
  )
}
