import { View, Text } from '@tarojs/components'
import './index.scss'

export default function Note() {
  return (
    <View className='nt'>
      <View className='nt__placeholder'>
        <Text className='nt__placeholder-text'>正在来的路上ing</Text>
      </View>
    </View>
  )
}
