import { View, Text, Image, ScrollView } from '@tarojs/components'
import Taro, { useDidShow } from '@tarojs/taro'
import { useState } from 'react'
import { store } from '../../store'
import { companionSoundAtom } from '../../store/companion'
import './index.scss'

interface SoundItem {
  id: string
  name: string
  tag: string
  desc: string
}

const BACK_ICON = 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/company/png/back.png'

const SOUND_LIST: SoundItem[] = [
  {
    id: 's-001',
    name: '清晨森林',
    tag: '推荐',
    desc: 'xxx曲子',
  },
  {
    id: 's-002',
    name: '夜雨微光',
    tag: '推荐',
    desc: 'xxx曲子',
  },
  {
    id: 's-003',
    name: '城市白噪',
    tag: '常用',
    desc: 'xxx曲子',
  },
  {
    id: 's-004',
    name: '静默',
    tag: '无声',
    desc: 'xxx曲子',
  },
]

export default function SoundSelect() {
  const [selected, setSelected] = useState('')

  useDidShow(() => {
    const currentSound = store.get(companionSoundAtom)
    if (currentSound?.id) {
      setSelected(currentSound.id)
      return
    }

    if (!selected && SOUND_LIST.length > 0) {
      setSelected(SOUND_LIST[0].id)
    }
  })

  const handleBack = () => Taro.navigateBack()

  const handleSelectSound = (id: string) => {
    setSelected(id)
  }

  const handleConfirm = () => {
    const sound = SOUND_LIST.find((item) => item.id === selected)
    if (!sound) {
      Taro.showToast({ title: '请选择背景音', icon: 'none' })
      return
    }

    store.set(companionSoundAtom, {
      id: sound.id,
      name: sound.name,
    })
    Taro.navigateBack()
  }

  return (
    <View className='ss'>
      <View className='ss__nav'>
        <View className='ss__back-btn' onClick={handleBack}>
          <Image className='ss__back-icon' src={BACK_ICON} mode='aspectFit' />
        </View>
        <Text className='ss__nav-title'>背景音选择</Text>
      </View>

      <ScrollView className='ss__list' scrollY enableFlex>
        {SOUND_LIST.map((sound) => (
          <View
            key={sound.id}
            className={`ss__item${selected === sound.id ? ' ss__item--active' : ''}`}
            onClick={() => handleSelectSound(sound.id)}
          >
            <View className={`ss__radio${selected === sound.id ? ' ss__radio--checked' : ''}`}>
              {selected === sound.id && <View className='ss__radio-check' />}
            </View>

            <View className='ss__info'>
              <View className='ss__name-row'>
                <Text className='ss__name'>{sound.name}</Text>
                <View className='ss__tag'>
                  <Text className='ss__tag-text'>{sound.tag}</Text>
                </View>
              </View>
              <Text className='ss__desc'>{sound.desc}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      <View className='ss__confirm-btn' onClick={handleConfirm}>
        <Text className='ss__confirm-text'>确认选择</Text>
      </View>
    </View>
  )
}
