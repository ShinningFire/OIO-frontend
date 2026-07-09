import { View, Text, ScrollView, Switch, Input, Image } from '@tarojs/components'
import Taro, { useRouter } from '@tarojs/taro'
import { useEffect, useRef, useState } from 'react'
import { getConversationListDetail, sendChatMessage, ConversationDetailMessage } from '../../services/chat'
import './index.scss'

interface UiMessage {
  id: string
  role: string
  content: string
  createdAt: string
  timeAgo: string
  avatarIcon: string
}

const PAGE_LIMIT = 10
const SCROLL_CACHE_EXTENT = 300
const DEFAULT_AI_AVATAR = 'https://7072-prod-d6gs83yb1b5e62be7-1423355584.tcb.qcloud.la/assets/images/%E5%8F%B8%E7%A9%BA%E9%97%AA%E9%97%AA.jpg'

const CHAR_INFO: Record<string, { name: string; status: string }> = {
  skss: { name: '司空闪闪', status: '在线' },
  yl: { name: '杨麟', status: '在线' },
  zwx: { name: '张无限', status: '在线' },
  system: { name: '系统消息', status: '' },
}

const normalizeMessage = (msg: ConversationDetailMessage, index: number): UiMessage => ({
  id: String(msg.id ?? `m-${index}`),
  role: msg.role ?? '',
  content: msg.content ?? '',
  createdAt: msg.createdAt ?? '',
  timeAgo: msg.timeAgo ?? '',
  avatarIcon: msg.avatarIcon ?? '',
})

export default function Chat() {
  const router = useRouter()
  const conversationId = router.params.conversationId || ''
  const characterId = router.params.characterId || router.params.id || 'skss'
  const routeAvatarIcon = router.params.avatarIcon ? decodeURIComponent(router.params.avatarIcon) : ''
  const charInfo = CHAR_INFO[characterId] || { name: characterId, status: '' }

  const [settingsVisible, setSettingsVisible] = useState(false)
  const [isTop, setIsTop] = useState(false)
  const [inputValue, setInputValue] = useState('')

  const [messages, setMessages] = useState<UiMessage[]>([])
  const [hasMore, setHasMore] = useState(true)
  const [loading, setLoading] = useState(false)
  const [inited, setInited] = useState(false)
  const [scrollIntoId, setScrollIntoId] = useState('')
  const [isFocused, setIsFocused] = useState(false)
  const [aiAvatarIcon, setAiAvatarIcon] = useState(routeAvatarIcon)

  const fromRef = useRef(0)
  const localIdRef = useRef(10000)

  const handleBack = () => Taro.navigateBack()
  const toggleSettings = () => setSettingsVisible(!settingsVisible)

  const scrollToMessage = (messageId: string) => {
    if (!messageId) return
    setScrollIntoId(`msg-${messageId}`)
  }

  const loadInitial = async () => {
    if (!conversationId) {
      Taro.showToast({ title: '缺少会话ID', icon: 'none' })
      return
    }

    setLoading(true)
    fromRef.current = 0

    try {
      const { list, hasMore: more } = await getConversationListDetail({
        conversationId,
        from: 0,
        limit: PAGE_LIMIT,
      })

      const uiList = list.map(normalizeMessage)
      setMessages(uiList)
      setHasMore(more)
      const firstAvatar = uiList.find((m) => !!m.avatarIcon)?.avatarIcon || ''
      if (firstAvatar) setAiAvatarIcon(firstAvatar)

      if (uiList.length > 0) {
        setTimeout(() => {
          scrollToMessage(uiList[uiList.length - 1].id)
        }, 30)
      }
    } catch (err) {
      console.error('加载会话详情失败', err)
      Taro.showToast({ title: '会话加载失败', icon: 'none' })
    } finally {
      setLoading(false)
      setInited(true)
    }
  }

  useEffect(() => {
    loadInitial()
  }, [conversationId])

  const aiDisplayAvatar = aiAvatarIcon || routeAvatarIcon || DEFAULT_AI_AVATAR

  const handleScrollToUpper = async () => {
    if (isFocused || loading || !hasMore || !conversationId) return

    const nextFrom = fromRef.current + PAGE_LIMIT
    const anchorId = messages[0]?.id
    setLoading(true)

    try {
      const { list, hasMore: more } = await getConversationListDetail({
        conversationId,
        from: nextFrom,
        limit: PAGE_LIMIT,
      })

      const olderList = list.map(normalizeMessage)
      const olderAvatar = olderList.find((m) => !!m.avatarIcon)?.avatarIcon || ''
      if (olderAvatar) setAiAvatarIcon(olderAvatar)

      if (olderList.length === 0) {
        setHasMore(false)
        return
      }

      fromRef.current = nextFrom
      setMessages((prev) => [...olderList, ...prev])
      setHasMore(more)

      if (anchorId) {
        setTimeout(() => {
          scrollToMessage(anchorId)
        }, 30)
      }
    } catch (err) {
      console.error('加载历史消息失败', err)
      Taro.showToast({ title: '历史消息加载失败', icon: 'none' })
    } finally {
      setLoading(false)
    }
  }

  const handleSend = async () => {
    const text = inputValue.trim()
    if (!text) return

    if (!conversationId) {
      Taro.showToast({ title: '缺少会话ID', icon: 'none' })
      return
    }

    const localId = `local-${++localIdRef.current}`
    const localMsg: UiMessage = {
      id: localId,
      role: 'user',
      content: text,
      createdAt: '',
      timeAgo: '',
      avatarIcon: '',
    }

    setInputValue('')
    setMessages((prev) => [...prev, localMsg])

    setTimeout(() => {
      scrollToMessage(localId)
    }, 30)

    try {
      const reply = await sendChatMessage({
        characterId,
        conversationId,
        content: text,
      })

      if (reply) {
        const replyUi = normalizeMessage(reply, messages.length + 1)
        setMessages((prev) => [...prev, replyUi])
        if (replyUi.avatarIcon) setAiAvatarIcon(replyUi.avatarIcon)
        setTimeout(() => {
          scrollToMessage(replyUi.id)
        }, 30)
      }
    } catch (err) {
      console.error('发送消息失败', err)
      Taro.showToast({ title: '发送失败，请稍后重试', icon: 'none' })
    }
  }

  const handleResetChat = () => {
    setSettingsVisible(false)
  }

  const handleSupplementSetting = () => {
    setSettingsVisible(false)
  }

  return (
    <View className='chat'>
      {/* 顶部导航栏 */}
      <View className='chat__nav'>
        <View className='chat__back' onClick={handleBack}>
          <Image className='chat__back-icon' src='cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/company/png/back.png' mode='aspectFit' />
        </View>
        <View className='chat__nav-center'>
          <Image
            className='chat__nav-avatar'
            src={aiDisplayAvatar}
            mode='aspectFill'
            onClick={() => Taro.navigateTo({ url: `/pages/character-profile/index?id=${characterId}` })}
          />
          <View className='chat__nav-info'>
            <Text className='chat__nav-name'>{charInfo.name}</Text>
            {charInfo.status ? (
              <View className='chat__status-row'>
                <View className='chat__status-dot' />
                <Text className='chat__status-text'>{charInfo.status}</Text>
                <Image className='chat__spark-icon' src='cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/chat/png/fire.png' mode='aspectFit' />
                <Text className='chat__duration-text'>3天</Text>
              </View>
            ) : null}
          </View>
        </View>
        <View className='chat__more' onClick={toggleSettings}>
          <Text className='chat__more-icon'>···</Text>
        </View>
      </View>

      {/* 消息列表 */}
      <ScrollView
        className='chat__scroll'
        scrollY
        type='list'
        cacheExtent={SCROLL_CACHE_EXTENT}
        scrollIntoViewWithinExtent
        scrollWithAnimation
        scrollIntoView={scrollIntoId}
        onScrollToUpper={handleScrollToUpper}
        upperThreshold={60}
      >
        {loading && (
          <View className='chat__load-tip'>
            <Text className='chat__load-tip-text'>加载中…</Text>
          </View>
        )}
        {!hasMore && inited && (
          <View className='chat__load-tip'>
            <Text className='chat__load-tip-text'>已加载全部消息</Text>
          </View>
        )}

        {messages.map((msg) => {
          const isAi = msg.role === characterId || msg.role === 'assistant' || msg.role === 'ai'

          return (
            <View key={msg.id} id={`msg-${msg.id}`} className='chat__msg-wrap'>
              {msg.timeAgo && (
                <View className='chat__time-divider'>
                  <Text className='chat__time-text'>{msg.timeAgo}</Text>
                </View>
              )}
              {isAi && (
                <View className='chat__row chat__row--ai'>
                  <Image
                    className='chat__msg-avatar-placeholder'
                    src={msg.avatarIcon || aiDisplayAvatar}
                    mode='aspectFill'
                    onClick={() => Taro.navigateTo({ url: `/pages/character-profile/index?id=${characterId}` })}
                  />
                  <View className='chat__bubble chat__bubble--ai'>
                    <Text className='chat__bubble-text'>{msg.content}</Text>
                  </View>
                </View>
              )}
              {!isAi && (
                <View className='chat__row chat__row--user'>
                  <View className='chat__bubble chat__bubble--user'>
                    <Text className='chat__bubble-text'>{msg.content}</Text>
                  </View>
                  <Image className='chat__msg-avatar-placeholder chat__msg-avatar-placeholder--user' src='https://7072-prod-d6gs83yb1b5e62be7-1423355584.tcb.qcloud.la/assets/images/%E5%8F%B8%E7%A9%BA%E9%97%AA%E9%97%AA.jpg' mode='aspectFill' />
                </View>
              )}
            </View>
          )
        })}
      </ScrollView>

      {/* 底部输入区 */}
      <View className='chat__footer'>
        <Input
          className='chat__input'
          value={inputValue}
          placeholder='输入消息…'
          placeholderClass='chat__input-placeholder'
          confirmType='send'
          adjustPosition
          onInput={(e) => setInputValue(e.detail.value)}
          onConfirm={handleSend}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
        <Image
          className='chat__footer-send-icon'
          src='cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/chat/png/send.png'
          mode='aspectFit'
          onClick={handleSend}
        />
      </View>

      {settingsVisible && (
        <View className='chat__overlay' onClick={() => setSettingsVisible(false)} />
      )}

      <View className={`chat__settings${settingsVisible ? ' chat__settings--visible' : ''}`}>
        <Text className='chat__settings-title' />

        <View className='chat__settings-item'>
          <Text className='chat__settings-label'>置顶聊天</Text>
          <Switch
            checked={isTop}
            color='#c6f600'
            onChange={(e) => setIsTop(e.detail.value)}
          />
        </View>

        <View className='chat__settings-item' onClick={handleResetChat}>
          <Text className='chat__settings-label'>重置聊天</Text>
          <View className='chat__settings-icon-placeholder' />
        </View>

        <View className='chat__settings-item' onClick={handleSupplementSetting}>
          <Text className='chat__settings-label'>补充设定</Text>
          <Image className='chat__settings-arrow' src='cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/company/png/next.png' mode='aspectFit' />
        </View>
      </View>
    </View>
  )
}
