import { View, Text, ScrollView, Switch, Input, Image } from '@tarojs/components'
import Taro, { useRouter } from '@tarojs/taro'
import { useState, useEffect, useRef } from 'react'
import { useAtomValue } from 'jotai'
import { userAtom } from '../../store/user'
import './index.scss'

// ─── 类型 ────────────────────────────────────────────────
interface ChatMessage {
  id: number
  role: 'ai' | 'user'
  content: string
  time?: string
}

// ─── 完整 mock 数据库（共 60 条，id 越大越新）────────────
const ALL_MOCK_MESSAGES: ChatMessage[] = [
  { id: 1,  role: 'ai',   content: '嗨～好久不见，最近还好吗？', time: '3-01 上午09:00' },
  { id: 2,  role: 'user', content: '还不错，就是有点忙' },
  { id: 3,  role: 'ai',   content: '忙是好事，说明你很充实嘛～' },
  { id: 4,  role: 'ai',   content: '有没有什么新鲜事可以分享给我？' },
  { id: 5,  role: 'user', content: '最近在学一门新语言，Rust' },
  { id: 6,  role: 'ai',   content: 'Rust！好厉害，听说学习曲线很陡峭的。' },
  { id: 7,  role: 'ai',   content: '感觉怎么样？有没有被借用检查器搞崩溃？哈哈' },
  { id: 8,  role: 'user', content: '哈哈有的，但慢慢摸索了' },
  { id: 9,  role: 'ai',   content: '坚持下去！有问题可以来找我聊呀～', time: '3-05 下午14:30' },
  { id: 10, role: 'user', content: '好的谢谢你' },
  { id: 11, role: 'ai',   content: '对了，你上次说想去旅行，后来有计划吗？' },
  { id: 12, role: 'user', content: '有！打算五一去云南' },
  { id: 13, role: 'ai',   content: '云南好呀～大理还是丽江？' },
  { id: 14, role: 'user', content: '都去，顺路' },
  { id: 15, role: 'ai',   content: '哇好羡慕，记得给我带点当地小吃的照片来看！' },
  { id: 16, role: 'ai',   content: '洱海的日落一定要去看，超美的。', time: '3-10 上午10:15' },
  { id: 17, role: 'user', content: '好的我记下来了' },
  { id: 18, role: 'ai',   content: '你平时喜欢听什么音乐？' },
  { id: 19, role: 'user', content: '最近在听一些轻音乐，帮助专注' },
  { id: 20, role: 'ai',   content: '我也很喜欢轻音乐，久石让的作品百听不厌～' },
  { id: 21, role: 'ai',   content: '推荐你听《Summer》，适合写代码的时候放', time: '3-15 下午16:00' },
  { id: 22, role: 'user', content: '我知道这首，确实很不错' },
  { id: 23, role: 'ai',   content: '对吧！音乐和代码，都是逻辑与感性的结合。' },
  { id: 24, role: 'user', content: '说得好，哈哈' },
  { id: 25, role: 'ai',   content: '你今天吃的什么？' },
  { id: 26, role: 'user', content: '外卖，麻辣烫' },
  { id: 27, role: 'ai',   content: '麻辣烫！要注意别太辣哦，肠胃不好受的～' },
  { id: 28, role: 'user', content: '没事我皮糙肉厚哈哈' },
  { id: 29, role: 'ai',   content: '哈哈好吧，注意喝水！', time: '3-20 上午08:00' },
  { id: 30, role: 'ai',   content: '早上好～今天天气怎么样？' },
  { id: 31, role: 'user', content: '阴天，有点冷' },
  { id: 32, role: 'ai',   content: '那要多穿一件哦，别感冒了。' },
  { id: 33, role: 'user', content: '嗯嗯，谢谢关心' },
  { id: 34, role: 'ai',   content: '昨天那个项目做得怎么样了？' },
  { id: 35, role: 'user', content: '差不多了，再收个尾' },
  { id: 36, role: 'ai',   content: '加油！做完记得好好休息一下。', time: '3-28 下午20:00' },
  { id: 37, role: 'user', content: '好的，今晚早点睡' },
  { id: 38, role: 'ai',   content: '睡前别玩手机太久，对眼睛不好～' },
  { id: 39, role: 'user', content: '知道了妈妈哈哈哈' },
  { id: 40, role: 'ai',   content: '哈哈哈，就是关心你嘛～', time: '4-05 上午11:00' },
  { id: 41, role: 'ai',   content: '清明节放假了吗？' },
  { id: 42, role: 'user', content: '放了三天，回家了' },
  { id: 43, role: 'ai',   content: '好好陪陪家人，难得的假期～' },
  { id: 44, role: 'user', content: '嗯，已经在帮妈妈做饭了' },
  { id: 45, role: 'ai',   content: '哇，会做饭的人最帅！做了什么好吃的？' },
  { id: 46, role: 'user', content: '红烧肉，我拿手菜' },
  { id: 47, role: 'ai',   content: '听起来就好香！改天有机会让我"尝尝"～', time: '4-10 下午15:30' },
  { id: 48, role: 'user', content: '哈哈好呀' },
  { id: 49, role: 'ai',   content: '最近睡眠质量好吗？' },
  { id: 50, role: 'user', content: '一般，有时候会失眠' },
  { id: 51, role: 'ai',   content: '失眠的话可以试试睡前冥想，或者听白噪音。' },
  { id: 52, role: 'ai',   content: '不要想太多工作上的事，让大脑放松一下～' },
  { id: 53, role: 'user', content: '我试试，谢谢' },
  { id: 54, role: 'ai',   content: '不客气，身体最重要！', time: '4-13 下午18:22' },
  { id: 55, role: 'ai',   content: '哦，你听了我分享的那著《浮生记：岁爱烟火贴》了吗？' },
  { id: 56, role: 'ai',   content: '感觉怎么样？～' },
  { id: 57, role: 'ai',   content: '喂哦，在吗在吗？', time: '4-17 上午11:14' },
  { id: 58, role: 'ai',   content: '我问着没事，突然想到你了。' },
  { id: 59, role: 'ai',   content: '你现在在干嘛吧？' },
  { id: 60, role: 'user', content: '我在上班呢，你今天休息吗' },
]

const PAGE_SIZE = 20

// ─── 模拟 API 请求（后期替换为真实接口）─────────────────
// 参数：cursor 为当前最早消息的 id，返回更早的 PAGE_SIZE 条
function mockFetchHistory(cursor: number): Promise<{ list: ChatMessage[]; hasMore: boolean }> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const older = ALL_MOCK_MESSAGES.filter((m) => m.id < cursor)
      const list = older.slice(-PAGE_SIZE)
      resolve({ list, hasMore: list.length > 0 && older.length > PAGE_SIZE })
    }, 600) // 模拟网络延迟
  })
}

// 首次加载：取最新 PAGE_SIZE 条
function mockFetchInitial(): Promise<{ list: ChatMessage[]; hasMore: boolean }> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const list = ALL_MOCK_MESSAGES.slice(-PAGE_SIZE)
      resolve({ list, hasMore: ALL_MOCK_MESSAGES.length > PAGE_SIZE })
    }, 400)
  })
}

const CHAR_INFO: Record<string, { name: string; status: string; avatar: string }> = {
  skss: { name: '司空闪闪', status: '在线', avatar: '' },
  system: { name: '系统消息', status: '', avatar: '' },
}

export default function Chat() {
  const router = useRouter()
  const id = router.params.id || 'skss'
  const charInfo = CHAR_INFO[id] || CHAR_INFO['skss']

  // 读取当前用户信息（头像等后续从 userInfo 取）
  const userState = useAtomValue(userAtom)

  const [settingsVisible, setSettingsVisible] = useState(false)
  const [isTop, setIsTop]                     = useState(false)
  const [inputValue, setInputValue]           = useState('')

  // ─── 消息列表状态 ──────────────────────────────────────
  const [messages, setMessages]   = useState<ChatMessage[]>([])
  const [hasMore, setHasMore]     = useState(false)
  const [loading, setLoading]     = useState(false)
  const [inited, setInited]       = useState(false)
  const [scrollIntoId, setScrollIntoId] = useState<string>('')
  // 键盘弹起时屏蔽上拉加载，避免误触发
  const [isFocused, setIsFocused] = useState(false)
  // 本地消息 id 计数器，从 10000 起避免和历史 mock id 冲突
  const localIdRef = useRef(10000)

  // ─── 首次进入加载最新 20 条 ────────────────────────────
  useEffect(() => {
    mockFetchInitial().then(({ list, hasMore: more }) => {
      setMessages(list)
      setHasMore(more)
      setInited(true)
      // 滚动到最底部
      if (list.length > 0) {
        setScrollIntoId(`msg-${list[list.length - 1].id}`)
      }
    })
  }, [])

  // ─── 向上滚动触顶，加载更多历史 ───────────────────────
  const handleScrollToUpper = () => {
    // 键盘弹起期间忽略，防止键盘压缩高度误触发
    if (isFocused || loading || !hasMore || messages.length === 0) return
    const cursor = messages[0].id
    setLoading(true)
    mockFetchHistory(cursor).then(({ list, hasMore: more }) => {
      if (list.length === 0) {
        setHasMore(false)
        setLoading(false)
        return
      }
      setMessages((prev) => [...list, ...prev])
      setHasMore(more)
      setLoading(false)
      // 滚动到新加载的第一条消息（顶端）
      setScrollIntoId(`msg-${list[0].id}`)
    })
  }

  const handleBack = () => Taro.navigateBack()
  const toggleSettings = () => setSettingsVisible(!settingsVisible)

  const handleSend = () => {
    const text = inputValue.trim()
    if (!text) return

    // 构造新消息，使用本地自增 id
    const newId = ++localIdRef.current
    const newMsg: ChatMessage = {
      id: newId,
      role: 'user',
      content: text,
    }

    // 先清空输入框，再追加消息 —— 减少一次额外 setState 合并触发的重排
    setInputValue('')
    setMessages((prev) => [...prev, newMsg])

    // 滚动到刚发送的消息（底部），在下一个 tick 等 DOM 更新后再定位
    setTimeout(() => {
      setScrollIntoId(`msg-${newId}`)
    }, 50)

    // TODO: 替换为真实发送接口
    // await sendMessage({ chatId: id, content: text, token: userState.token })
    console.log('发送消息', { token: userState.token, content: text })
  }

  const handleResetChat = () => {
    // TODO: 重置聊天逻辑
    setSettingsVisible(false)
  }

  const handleSupplementSetting = () => {
    // TODO: 补充设定逻辑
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
            src='https://7072-prod-d6gs83yb1b5e62be7-1423355584.tcb.qcloud.la/assets/images/%E5%8F%B8%E7%A9%BA%E9%97%AA%E9%97%AA.jpg'
            mode='aspectFill'
            onClick={() => Taro.navigateTo({ url: `/pages/character-profile/index?id=${id}` })}
          />
          <View className='chat__nav-info'>
            <Text className='chat__nav-name'>{charInfo.name}</Text>
            {charInfo.status ? (
              <View className='chat__status-row'>
                <View className='chat__status-dot' />
                <Text className='chat__status-text'>{charInfo.status}</Text>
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
        scrollWithAnimation
        scrollIntoView={scrollIntoId}
        onScrollToUpper={handleScrollToUpper}
        upperThreshold={60}
      >
        {/* 加载更多提示 */}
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

        {messages.map((msg) => (
          <View key={msg.id} id={`msg-${msg.id}`} className='chat__msg-wrap'>
            {msg.time && (
              <View className='chat__time-divider'>
                <Text className='chat__time-text'>{msg.time}</Text>
              </View>
            )}
            {msg.role === 'ai' && (
              <View className='chat__row chat__row--ai'>
                <Image
                  className='chat__msg-avatar-placeholder'
                  src='https://7072-prod-d6gs83yb1b5e62be7-1423355584.tcb.qcloud.la/assets/images/%E5%8F%B8%E7%A9%BA%E9%97%AA%E9%97%AA.jpg'
                  mode='aspectFill'
                  onClick={() => Taro.navigateTo({ url: `/pages/character-profile/index?id=${id}` })}
                />
                <View className='chat__bubble chat__bubble--ai'>
                  <Text className='chat__bubble-text'>{msg.content}</Text>
                </View>
              </View>
            )}
            {msg.role === 'user' && (
              <View className='chat__row chat__row--user'>
                <View className='chat__bubble chat__bubble--user'>
                  <Text className='chat__bubble-text'>{msg.content}</Text>
                </View>
                <Image className='chat__msg-avatar-placeholder chat__msg-avatar-placeholder--user' src='https://7072-prod-d6gs83yb1b5e62be7-1423355584.tcb.qcloud.la/assets/images/%E5%8F%B8%E7%A9%BA%E9%97%AA%E9%97%AA.jpg' mode='aspectFill' />
              </View>
            )}
          </View>
        ))}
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
        <View className='chat__footer-send' onClick={handleSend}>
          <View className='chat__footer-send-icon' />
        </View>
      </View>

      {/* 右侧设置面板遮罩 */}
      {settingsVisible && (
        <View className='chat__overlay' onClick={() => setSettingsVisible(false)} />
      )}

      {/* 右侧设置面板 */}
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
