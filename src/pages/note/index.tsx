import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import './index.scss'

const MOCK_AI_NOTIFY = { name: '张无限', text: '发布了一条新笔记', unread: 3 }

const MOCK_NOTES = [
  {
    id: '1',
    relTime: '1 天前',
    content: '今天下了一天的雨',
    comments: 2,
    time: '',
  },
  {
    id: '2',
    relTime: '',
    content: '今天下雨了',
    comments: 1,
    time: '2026-04-09 14:25:30',
  },
]

export default function Note() {
  const goNoteEdit = () => {
    Taro.navigateTo({ url: '/pages/note-edit/index' })
  }

  return (
    <View className='nt'>
      {/* 顶部栏 */}
      <View className='nt__nav'>
        {/* logo 色块占位 */}
        <View className='nt__logo-block'>
          <Text className='nt__logo-text'>独孤</Text>
        </View>
        <View className='nt__nav-right'>
          {/* 签到色块占位 */}
          <View className='nt__icon-block' />
          {/* 通讯色块占位 */}
          <View className='nt__icon-block' />
        </View>
      </View>

      {/* AI 动态 */}
      <View className='nt__ai-section'>
        <Text className='nt__ai-label'>AI动态</Text>
        <View className='nt__ai-item'>
          <View className='nt__ai-avatar' />
          <Text className='nt__ai-text'>
            <Text className='nt__ai-name'>{MOCK_AI_NOTIFY.name}</Text>
            {' '}{MOCK_AI_NOTIFY.text}
          </Text>
          <View className='nt__ai-badge'>
            <Text className='nt__ai-badge-text'>{MOCK_AI_NOTIFY.unread}</Text>
          </View>
          <Text className='nt__ai-arrow'>{'>'}</Text>
        </View>
      </View>

      {/* 笔记列表 */}
      <View className='nt__note-section'>
        <View className='nt__note-header'>
          <Text className='nt__note-label'>笔记</Text>
          <View className='nt__note-search-icon' />
        </View>
        {MOCK_NOTES.map(note => (
          <View className='nt__note-item' key={note.id}>
            {note.relTime ? (
              <Text className='nt__note-reltime'>{note.relTime}</Text>
            ) : (
              <Text className='nt__note-time'>{note.time}</Text>
            )}
            <Text className='nt__note-content'>{note.content}</Text>
            <View className='nt__note-footer'>
              <View className='nt__note-comment-wrap'>
                <View className='nt__note-comment-icon' />
                <Text className='nt__note-comment-count'>{note.comments}</Text>
              </View>
            </View>
          </View>
        ))}
      </View>

      {/* 发布笔记按钮 */}
      <View className='nt__publish-btn' onClick={goNoteEdit}>
        <Text className='nt__publish-text'>发布笔记</Text>
      </View>
    </View>
  )
}
