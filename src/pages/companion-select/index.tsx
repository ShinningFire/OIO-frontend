import { View, Text, Image, Input, ScrollView } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState, useRef, useCallback } from 'react'

const isChinese = /[\u4e00-\u9fa5]/
import './index.scss'

const BACK_ICON = 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/company/png/back.png'

const BASE = 'https://7072-prod-d6gs83yb1b5e62be7-1423355584.tcb.qcloud.la/assets/images'

// Mock 角色列表，后续替换为真实数据
const CHAR_LIST = [
  {
    id: 'tangru',
    name: '唐蓿',
    tag: '陪伴中',
    desc: '阳光活泼的元气少女，热爱生活，擅长治愈与鼓励。',
    avatar: `${BASE}/唐蓓.jpg`,
  },
  {
    id: 'zwx',
    name: '张无限',
    tag: '陪伴中',
    desc: '聪明机智的策划师，思维敏捷，总能找到解决问题的关键。',
    avatar: `${BASE}/张无限.jpg`,
  },
  {
    id: 'skss',
    name: '司空闪闪',
    tag: '陪伴中',
    desc: '超能好奇的冒险家，喜欢探索新鲜事物，充满活力与想象力。',
    avatar: `${BASE}/司空闪闪.jpg`,
  },
  {
    id: 'zql',
    name: '周期律',
    tag: '陪伴中',
    desc: '温柔专注的科学家，热衷研究，讨伐浪费任何时间。',
    avatar: `${BASE}/周期律.jpg`,
  },
  {
    id: 'yl',
    name: '杨麟',
    tag: '陪伴中',
    desc: '沉稳内敛的设计师，注重细节，用创意打动人心。',
    avatar: `${BASE}/杨麟.jpg`,
  },
  {
    id: 'kemick',
    name: 'Kemick',
    tag: '陪伴中',
    desc: '来自远方的神秘旅人，博闻强识，擅长跨文化交流与倾听。',
    avatar: `${BASE}/Kemick.jpg`,
  },
  {
    id: 'rosetta',
    name: 'Rosetta',
    tag: '陪伴中',
    desc: '温暖优雅的语言学家，善于表达情感，总能说到心坎里。',
    avatar: `${BASE}/Rosetta.jpg`,
  },
  {
    id: 'wenxin',
    name: '文心',
    tag: '陪伴中',
    desc: '才思敏捷的文学创作者，以文字为桥，连接彼此的灵魂。',
    avatar: `${BASE}/文心.jpg`,
  },
  {
    id: 'qincen',
    name: '秦岑',
    tag: '陪伴中',
    desc: '冷静睿智的战略家，逻辑清晰，在迷雾中为你指引方向。',
    avatar: `${BASE}/秦岺.jpg`,
  },
]

export default function CompanionSelect() {
  const [selected, setSelected] = useState('zwx')
  const [keyword, setKeyword] = useState('')
  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const handleBack = () => Taro.navigateBack()

  const handleConfirm = () => {
    const char = CHAR_LIST.find(c => c.id === selected)
    // companion 是 tabbar 页面，不能用 navigateTo，先把参数存到 storage 再 switchTab
    Taro.setStorageSync('companionSelected', { id: selected, name: char?.name ?? '' })
    Taro.switchTab({ url: '/pages/companion/index' })
  }

  // 每次输入都触发，但只有当前值包含中文（或已清空）时才更新 keyword 触发重渲染
  const handleInput = useCallback((e: any) => {
    const val = e.detail.value as string
    if (val === '' || isChinese.test(val)) {
      if (debounceTimer.current) clearTimeout(debounceTimer.current)
      debounceTimer.current = setTimeout(() => {
        setKeyword(val)
      }, 150)
    }
  }, [])

  const filtered = keyword
    ? CHAR_LIST.filter(c => c.name.includes(keyword) || c.desc.includes(keyword))
    : CHAR_LIST

  return (
    <View className='cs'>
      {/* 导航栏 */}
      <View className='cs__nav'>
        <View className='cs__back-btn' onClick={handleBack}>
          <Image className='cs__back-icon' src={BACK_ICON} mode='aspectFit' />
        </View>
        <Text className='cs__nav-title'>选择角色</Text>
      </View>

      {/* 搜索栏 */}
      <View className='cs__search'>
        <View className='cs__search-icon-placeholder' />
        <Input
          className='cs__search-input'
          placeholder='搜索角色名称、介绍'
          placeholderClass='cs__search-placeholder'
          onInput={handleInput}
        />
      </View>

      {/* 角色列表 */}
      <ScrollView className='cs__list' scrollY enableFlex>
        {filtered.map((char) => (
          <View
            key={char.id}
            className={`cs__item${selected === char.id ? ' cs__item--active' : ''}`}
            onClick={() => setSelected(char.id)}
          >
            {/* 单选圆 */}
            <View className={`cs__radio${selected === char.id ? ' cs__radio--checked' : ''}`}>
              {selected === char.id && <View className='cs__radio-check' />}
            </View>

            {/* 头像 */}
            <View className='cs__avatar-wrap'>
              {char.avatar
                ? <Image className='cs__avatar' src={char.avatar} mode='aspectFill' />
                : <View className='cs__avatar-placeholder' />}
            </View>

            {/* 信息 */}
            <View className='cs__info'>
              <View className='cs__name-row'>
                <Text className='cs__name'>{char.name}</Text>
                <View className='cs__tag'>
                  <Text className='cs__tag-text'>{char.tag}</Text>
                </View>
              </View>
              <Text className='cs__desc'>{char.desc}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
      <View className='cs__confirm-btn' onClick={handleConfirm}>
        <Text className='cs__confirm-text'>确认选择</Text>
      </View>
    </View>
  )
}
