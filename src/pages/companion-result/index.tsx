import { View, Text, Image } from '@tarojs/components'
import Taro, { useDidShow } from '@tarojs/taro'
import { useState } from 'react'
import { store } from '../../store'
import {
  companionActivityResultAtom,
  CompanionActivityResultState,
  companionSelectedAtom,
  companionChoiceTypeAtom,
  companionSoundAtom,
} from '../../store/companion'
import './index.scss'

const END_ICON = 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/acompany/png/end.png'
const START_ICON = 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/acompany/png/start.png'

const calcDurationSeconds = (result: CompanionActivityResultState) => {
  if (result.durationSeconds > 0) return result.durationSeconds

  const start = new Date(result.accompanyStartTime.replace(' ', 'T')).getTime()
  const end = new Date(result.accompanyEndTime.replace(' ', 'T')).getTime()

  if (Number.isFinite(start) && Number.isFinite(end) && end > start) {
    return Math.floor((end - start) / 1000)
  }

  return 0
}

const formatDuration = (s: number) => {
  const safeSeconds = Math.max(0, Math.floor(s || 0))
  const h = Math.floor(safeSeconds / 3600)
  const m = Math.floor((safeSeconds % 3600) / 60)
  const sec = safeSeconds % 60
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
}

const formatDisplayTime = (value: string) => {
  if (!value) return '--'

  // 例如：2026-05-24T14:16:27.000Z -> 2026-05-24 14:16:27
  const normalized = value.replace('T', ' ').replace(/\.\d+Z?$/, '').replace(/Z$/, '')
  return normalized
}

export default function CompanionResult() {
  const [result, setResult] = useState<CompanionActivityResultState>(store.get(companionActivityResultAtom))

  const handleComplete = () => {
    store.set(companionSelectedAtom, {
      id: '',
      name: '',
    })
    store.set(companionChoiceTypeAtom, 'study')
    store.set(companionSoundAtom, {
      id: '',
      name: '静音',
    })
    store.set(companionActivityResultAtom, {
      activityId: '',
      accompanyMode: '',
      companionID: '',
      accompanyStartTime: '',
      accompanyEndTime: '',
      durationSeconds: 0,
      apiResponse: null,
    })

    Taro.switchTab({ url: '/pages/companion/index' })
  }

  useDidShow(() => {
    setResult(store.get(companionActivityResultAtom))
  })

  const durationText = formatDuration(calcDurationSeconds(result))

  return (
    <View className='cr'>
      <View className='cr__banner'>
        <View className='cr__illustration' />
      </View>

      <View className='cr__card'>
        <View className='cr__card-inner'>
          <View className='cr__title-row'>
            <Text className='cr__leaf'>❁</Text>
            <Text className='cr__title'>本次陪伴时长</Text>
            <Text className='cr__leaf'>❁</Text>
          </View>

          <View className='cr__duration-wrap'>
            <Text className='cr__duration'>{durationText}</Text>
          </View>

          <View className='cr__time-tree-box'>
            <View className='cr__time-row'>
              <Image className='cr__time-icon' src={START_ICON} mode='aspectFit' />
              <Text className='cr__label'>开始时间</Text>
              <Text className='cr__value'>{formatDisplayTime(result.accompanyStartTime)}</Text>
            </View>
            <View className='cr__time-row'>
              <Image className='cr__time-icon' src={END_ICON} mode='aspectFit' />
              <Text className='cr__label'>结束时间</Text>
              <Text className='cr__value'>{formatDisplayTime(result.accompanyEndTime)}</Text>
            </View>
          </View>

          <Text className='cr__tips'>每一次专注，都是成长的积累！期待下次再和你一起进步哦～</Text>
        </View>
      </View>

      <View className='cr__btn' onClick={handleComplete}>
        <Text className='cr__btn-text'>完成</Text>
      </View>
    </View>
  )
}
