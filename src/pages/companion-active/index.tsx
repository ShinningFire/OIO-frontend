import { View, Text } from '@tarojs/components'
import Taro, { useDidShow, useDidHide } from '@tarojs/taro'
import { useState, useEffect, useRef } from 'react'
import { startAccompanyActivity, endAccompanyActivity } from '../../services/accompany'
import { store } from '../../store'
import { companionActivityResultAtom } from '../../store/companion'
import './index.scss'

const formatDateTime = (date: Date) => {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  const h = String(date.getHours()).padStart(2, '0')
  const min = String(date.getMinutes()).padStart(2, '0')
  const s = String(date.getSeconds()).padStart(2, '0')
  return `${y}-${m}-${d} ${h}:${min}:${s}`
}

export default function CompanionActive() {
  const router = Taro.getCurrentInstance().router
  const choiceType = router?.params?.choiceType || 'study'
  const companionID = router?.params?.companionID || ''

  const [seconds, setSeconds] = useState(0)
  const [paused, setPaused] = useState(false)
  const [activityId, setActivityId] = useState('')
  const [activityStartTime, setActivityStartTime] = useState('')
  const [ending, setEnding] = useState(false)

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

  useEffect(() => {
    const createActivity = async () => {
      if (!choiceType || !companionID) {
        Taro.showToast({ title: '缺少陪伴参数', icon: 'none' })
        return
      }

      try {
        const startTime = formatDateTime(new Date())
        const id = await startAccompanyActivity({
          accompanyMode: choiceType,
          accompanyCharacter: companionID,
          accompanyStartTime: startTime,
        })
        setActivityId(id)
        setActivityStartTime(startTime)
      } catch (e) {
        Taro.showToast({ title: '开始陪伴失败', icon: 'none' })
      }
    }

    createActivity()
  }, [choiceType, companionID])

  useDidHide(() => stopTimer())
  useDidShow(() => { if (!paused) startTimer() })

  const handlePause = () => {
    if (paused) {
      // 恢复
      setPaused(false)
      startTimer()
    } else {
      // 暂停：停止计时
      stopTimer()
      setPaused(true)
    }
  }

  const handleEnd = async () => {
    if (ending) return

    if (!activityId) {
      Taro.showToast({ title: '活动未创建，请稍后再试', icon: 'none' })
      return
    }

    setEnding(true)
    stopTimer()

    try {
      const endTime = formatDateTime(new Date())
      const apiResponse = await endAccompanyActivity({
        activityId,
        accompanyEndTime: endTime,
      })

      const responseData = (apiResponse?.data || {}) as Record<string, any>

      store.set(companionActivityResultAtom, {
        activityId: String(responseData.activityId ?? activityId ?? ''),
        accompanyMode: String(responseData.accompanyMode ?? choiceType ?? ''),
        companionID: String(responseData.accompanyCharacter ?? companionID ?? ''),
        accompanyStartTime: String(responseData.accompanyStartTime ?? activityStartTime ?? ''),
        accompanyEndTime: String(responseData.accompanyEndTime ?? endTime),
        durationSeconds: Number(responseData.durationSeconds ?? responseData.duration ?? secondsRef.current ?? 0),
        apiResponse,
      })

      Taro.redirectTo({ url: '/pages/companion-result/index' })
    } catch (e) {
      Taro.showToast({ title: '结束陪伴失败', icon: 'none' })
      if (!paused) {
        startTimer()
      }
    } finally {
      setEnding(false)
    }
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
