import { View, Text, Textarea } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState } from 'react'
import './index.scss'

export default function Post() {
  const [content, setContent] = useState('')

  const handlePublish = () => {
    if (!content.trim()) {
      Taro.showToast({ title: '请输入内容', icon: 'none' })
      return
    }
    Taro.showToast({ title: '发布成功', icon: 'success' })
    setTimeout(() => Taro.navigateBack(), 1200)
  }

  return (
    <View className='post'>
      <Textarea
        className='post__textarea'
        value={content}
        onInput={e => setContent(e.detail.value)}
        placeholder='分享新鲜事...'
        placeholderClass='post__placeholder'
        maxlength={500}
      />
      <View className='post__footer'>
        <Text className='post__count'>{content.length}/500</Text>
        <View className='post__btn' onClick={handlePublish}>
          <Text className='post__btn-text'>确认发布</Text>
        </View>
      </View>
    </View>
  )
}
