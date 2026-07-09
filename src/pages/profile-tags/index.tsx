import { View, Text, ScrollView, Image } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState } from 'react'
import { profileAtom } from '../../store/profile'
import { store } from '../../store'
import { submitOnboardingProfile } from '../../services/onboarding'
import './index.scss'

// 图标云存储地址
const ICON_BACK        = 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/companyChoice/png/back.png'
const ICON_PERSONALITY = 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/infoSet/png/personality.png'
const ICON_DAILY       = 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/infoSet/png/daily.png'
const ICON_HOBBIES     = 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/infoSet/png/hobbies.png'
const ICON_AVATAR      = 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/infoSet/png/avatar.png'

// 标签数据
const TAG_DATA = {
  personality: {
    title: '性格',
    icon: ICON_PERSONALITY,
    items: ['外向', '内向', '爱幻想', '务实', '感性', '理性', '计划', '随性', '果断', '谨慎'],
  },
  daily: {
    title: '日常',
    icon: ICON_DAILY,
    items: ['夜猫子', '规律', '宅家', '出门'],
  },
  hobby: {
    title: '爱好',
    icon: ICON_HOBBIES,
    items: ['萌宠', '健身', '穿搭', '美食', '旅行', '游戏', '乐器', '唱歌', '追剧', '看书'],
  },
  selfImage: {
    title: '自画像',
    icon: ICON_AVATAR,
    items: ['二次元', '文艺', '搞笑女', '萌妹', '女汉子', '搞笑男'],
  },
}

type TagCategory = keyof typeof TAG_DATA

export default function ProfileTags() {
  const profile = store.get(profileAtom)
  
  const [selectedTags, setSelectedTags] = useState<Record<TagCategory, string[]>>({
    personality: profile.tags?.personality || [],
    daily: profile.tags?.daily || [],
    hobby: profile.tags?.hobby || [],
    selfImage: profile.tags?.selfImage || [],
  })

  // 计算已选标签总数
  const totalSelected = Object.values(selectedTags).reduce((sum, arr) => sum + arr.length, 0)

  // 切换标签选中状态
  const toggleTag = (category: TagCategory, tag: string) => {
    setSelectedTags((prev) => {
      const current = prev[category]
      const isSelected = current.includes(tag)

      if (isSelected) {
        // 取消选中
        return {
          ...prev,
          [category]: current.filter((t) => t !== tag),
        }
      } else {
        // 选中（限制总数 3-5 个）
        if (totalSelected >= 5) {
          Taro.showToast({ title: '最多选择5个标签', icon: 'none' })
          return prev
        }
        return {
          ...prev,
          [category]: [...current, tag],
        }
      }
    })
  }

  // 判断标签是否选中
  const isTagSelected = (category: TagCategory, tag: string) => {
    return selectedTags[category].includes(tag)
  }

  // 完成
  const handleComplete = async () => {
    const missingCategories = (Object.keys(TAG_DATA) as TagCategory[])
      .filter((category) => selectedTags[category].length === 0)
      .map((category) => TAG_DATA[category].title)

    if (missingCategories.length > 0) {
      Taro.showToast({ title: `${missingCategories.join('、')}至少选1项`, icon: 'none' })
      return
    }

    if (totalSelected < 4) {
      Taro.showToast({ title: '请至少选择4个标签', icon: 'none' })
      return
    }

    const latestProfile = store.get(profileAtom)

    const newProfile = {
      ...latestProfile,
      tags: selectedTags,
    }

    // 更新 Jotai 状态
    store.set(profileAtom, newProfile)

    try {
      await submitOnboardingProfile({
        nickname: String(newProfile.nickname || ''),
        birthday: String(newProfile.birthday || ''),
        gender: String(newProfile.gender || ''),
        avatarUrl: String(newProfile.avatar || ''),
        personality: selectedTags.personality.join(','),
        daily: selectedTags.daily.join(','),
        hobbies: selectedTags.hobby.join(','),
        selfPortrait: selectedTags.selfImage.join(','),
      })
    } catch (e) {
      console.error('提交 onboarding 资料失败', e)
      Taro.showToast({ title: '提交失败，请稍后重试', icon: 'none' })
      return
    }

    Taro.showToast({ title: '设置完成', icon: 'success' })

    // 提前预加载 addFriend 页的背景图，写入微信本地缓存
    const BASE_URL = 'https://7072-prod-d6gs83yb1b5e62be7-1423355584.tcb.qcloud.la'
    const BG_IMAGES = [
      `${BASE_URL}/assets/images/personChoice/skss/jpg/bgSkss.jpg`,
      `${BASE_URL}/assets/images/personChoice/yl/jpg/bgYl.jpg`,
      `${BASE_URL}/assets/images/personChoice/zwx/jpg/bgZwx.jpg`,
    ]
    BG_IMAGES.forEach((src) => Taro.getImageInfo({ src }))

    // 跳转到首页（清除页面栈）
    setTimeout(() => {
      Taro.reLaunch({ url: '/pages/index/index' })
    }, 1000)
  }

  return (
    <View className='pt'>
      {/* 顶部导航 */}
      <View className='pt__nav'>
        <Image className='pt__back-icon' src={ICON_BACK} mode='aspectFit' onClick={() => Taro.navigateBack()} />
      </View>

      {/* 可滚动主体 */}
      <ScrollView className='pt__scroll' scrollY>
        {/* 标题栏 */}
        <View className='pt__title-bar'>
          <View className='pt__title-left'>
            <Text className='pt__title'>性格和喜好</Text>
            <Text className='pt__subtitle'>每个分类至少选1项，共选择4-5个标签</Text>
          </View>
          <View className='pt__step'>
            <Text className='pt__step-cur'>2</Text>
            <Text className='pt__step-total'>/2</Text>
          </View>
        </View>

        {/* 各分类 */}
        {(Object.keys(TAG_DATA) as TagCategory[]).map((category) => (
          <View key={category} className='pt__section'>
            {/* 左侧：图标 + 分类名，上下排列 */}
            <View className='pt__section-side'>
              <Image className='pt__section-icon' src={TAG_DATA[category].icon} mode='aspectFit' />
              <Text className='pt__section-title'>{TAG_DATA[category].title}</Text>
            </View>
            {/* 右侧：标签列表 */}
            <View className='pt__section-body'>
              <View className='pt__items'>
                {TAG_DATA[category].items.map((tag) => (
                  <View
                    key={tag}
                    className={`pt__tag${isTagSelected(category, tag) ? ' pt__tag--active' : ''}`}
                    onClick={() => toggleTag(category, tag)}
                  >
                    <Text className='pt__tag-text'>{tag}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* 底部完成按钮 */}
      <View className='pt__footer'>
        <View className='pt__btn' onClick={handleComplete}>
          <Text className='pt__btn-text'>完成</Text>
        </View>
      </View>
    </View>
  )
}
