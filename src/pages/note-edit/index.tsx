import { View, Text, Textarea, Image } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState } from 'react'
import './index.scss'

const ICON_BACK = 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/companyChoice/png/back.png'

export default function NoteEdit() {
  const [content, setContent] = useState('')

  const handleBack = () => {
    Taro.navigateBack()
  }

  const handlePublish = () => {
    if (!content.trim()) {
      Taro.showToast({ title: '请输入内容', icon: 'none' })
      return
    }
    Taro.showToast({ title: '发布成功', icon: 'success' })
    setTimeout(() => Taro.navigateBack(), 1200)
  }

  const handleClear = () => {
    setContent('')
  }

  return (
    <View className='ne'>
      {/* 顶部导航 */}
      <View className='ne__nav'>
        <Image className='ne__back-icon' src={ICON_BACK} mode='aspectFit' onClick={handleBack} />
      </View>

      {/* 引号装饰 */}
      <View className='ne__quote-icon'>
        <Text className='ne__quote-text'>“</Text>
      </View>

      {/* 输入卡片 */}
      <View className='ne__card'>
        <Textarea
          className='ne__textarea'
          value={content}
          onInput={e => setContent(e.detail.value)}
          placeholder='Hi~'
          placeholderClass='ne__placeholder'
          maxlength={1000}
          autoFocus
        />
      </View>

      {/* 发布按钮 */}
      <View className='ne__publish-btn' onClick={handlePublish}>
        <Text className='ne__publish-text'>发布</Text>
      </View>

    </View>
  )
}
