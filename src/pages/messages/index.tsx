import { View, Text, ScrollView, Image } from '@tarojs/components'
import Taro, { useDidShow } from '@tarojs/taro'
import { useState } from 'react'
import { getConversationList, ConversationItem } from '../../services/chat'
import './index.scss'

const ROLE_NAME_MAP: Record<string, string> = {
  skss: '司空闪闪',
  yl: '杨麟',
  zwx: '张无限',
}

export default function Messages() {
  const [chatList, setChatList] = useState<ConversationItem[]>([])

  useDidShow(() => {
    getConversationList()
      .then((data) => {
        setChatList(data.conversations)
      })
      .catch((err) => {
        console.error('获取会话列表失败', err)
        Taro.showToast({ title: '会话加载失败', icon: 'none' })
      })
  })

  const goToChat = (conversationId: string, characterId: string, avatarIcon: string) => {
    const avatarQuery = avatarIcon ? `&avatarIcon=${encodeURIComponent(avatarIcon)}` : ''
    Taro.navigateTo({
      url: `/pages/chat/index?conversationId=${encodeURIComponent(conversationId)}&characterId=${encodeURIComponent(characterId)}${avatarQuery}`,
    })
  }

  const goToProfile = (id: string) => {
    Taro.navigateTo({ url: `/pages/character-profile/index?id=${id}` })
  }

  return (
    <View className='msg'>
      {/* 顶部导航 */}
      <View className='msg__nav'>
        <Text className='msg__title'>消息</Text>
      </View>

      {/* 聊天列表 */}
      <ScrollView className='msg__list' scrollY>
        {chatList.map((item) => (
          <View
            key={item.conversationId}
            className='msg__item'
            onClick={() => goToChat(item.conversationId, item.characterId, item.avatarIcon)}
          >
            {/* 头像 */}
            <View className='msg__avatar-wrap' onClick={(e) => { e.stopPropagation(); goToProfile(item.characterId) }}>
              {item.avatarIcon
                ? <Image className='msg__avatar-placeholder' src={item.avatarIcon} mode='aspectFill' />
                : <View className='msg__avatar-placeholder' />}
            </View>

            {/* 内容区 */}
            <View className='msg__content'>
              <View className='msg__row'>
                <Text className='msg__name'>
                  {ROLE_NAME_MAP[item.lastMessage.role] || item.lastMessage.role || item.characterId}
                </Text>
                <Text className='msg__time'>{item.lastMessage.timeAgo}</Text>
              </View>
              <View className='msg__row'>
                <Text className='msg__last-msg' numberOfLines={1}>{item.lastMessage.content}</Text>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  )
}
