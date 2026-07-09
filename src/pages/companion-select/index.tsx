import { View, Text, Image, Input, ScrollView } from '@tarojs/components'
import Taro, { useDidShow } from '@tarojs/taro'
import { useState, useRef, useCallback, useEffect } from 'react'
import { CharacterItem, queryCharacterList } from '../../services/character'
import { store } from '../../store'
import { companionSelectedAtom } from '../../store/companion'

const isChinese = /[\u4e00-\u9fa5]/
import './index.scss'

const BACK_ICON = 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/company/png/back.png'

export default function CompanionSelect() {
  const [selected, setSelected] = useState('')
  const [charList, setCharList] = useState<CharacterItem[]>([])
  const [filteredList, setFilteredList] = useState<CharacterItem[]>([])
  const [keyword, setKeyword] = useState('')
  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useDidShow(() => {
    queryCharacterList()
      .then((list) => {
        setCharList(list)
        setFilteredList(list)
        const currentSelected = store.get(companionSelectedAtom)
        if (currentSelected?.id) {
          setSelected(currentSelected.id)
          return
        }

        if (!selected && list.length > 0) setSelected(list[0].id)
      })
      .catch((err) => {
        console.error('获取角色列表失败', err)
        Taro.showToast({ title: '角色加载失败', icon: 'none' })
      })
  })

  const handleBack = () => Taro.navigateBack()

  const handleConfirm = () => {
    const char = charList.find(c => c.id === selected)
    if (!char) {
      Taro.showToast({ title: '请选择角色', icon: 'none' })
      return
    }
    store.set(companionSelectedAtom, { id: selected, name: char?.name ?? '' })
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

  useEffect(() => {
    const normalized = keyword.trim()
    if (!normalized) {
      setFilteredList(charList)
      return
    }

    setFilteredList(
      charList.filter(c => c.name.includes(normalized) || c.desc.includes(normalized)),
    )
  }, [keyword])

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
        {filteredList.map((char) => (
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
