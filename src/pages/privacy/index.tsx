import { View, Text } from '@tarojs/components'
import './index.scss'

export default function Privacy() {
  return (
    <View className='privacy'>
      <View className='privacy__title'>隐私政策</View>
      <View className='privacy__content'>
        <Text className='privacy__text'>
          本隐私政策旨在向您说明我们如何收集、使用、存储和保护您的个人信息。
        </Text>
        <Text className='privacy__subtitle'>一、信息收集</Text>
        <Text className='privacy__text'>
          我们可能会收集您的以下信息：
          {'\n'}1. 您在注册或使用服务时提供的信息，如手机号码、微信账号等；
          {'\n'}2. 您使用服务时产生的信息，如日志信息、设备信息等；
          {'\n'}3. 第三方分享的您的信息。
        </Text>
        <Text className='privacy__subtitle'>二、信息使用</Text>
        <Text className='privacy__text'>
          我们收集您的信息用于：
          {'\n'}1. 提供、维护和改进我们的服务；
          {'\n'}2. 向您发送通知、提醒等；
          {'\n'}3. 保障账户安全。
        </Text>
        <Text className='privacy__subtitle'>三、信息保护</Text>
        <Text className='privacy__text'>
          我们会采取合理的安全措施来保护您的个人信息，防止未经授权的访问、使用或泄露。
        </Text>
        <Text className='privacy__subtitle'>四、联系我们</Text>
        <Text className='privacy__text'>
          如您对本隐私政策有任何疑问，请通过应用内的客服功能联系我们。
        </Text>
      </View>
    </View>
  )
}
