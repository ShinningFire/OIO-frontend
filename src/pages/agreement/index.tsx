import { View, Text } from '@tarojs/components'
import './index.scss'

export default function Agreement() {
  return (
    <View className='agreement'>
      <View className='agreement__title'>用户协议</View>
      <View className='agreement__content'>
        <Text className='agreement__text'>
          欢迎您使用物侵APP！请您仔细阅读以下条款。
        </Text>
        <Text className='agreement__subtitle'>一、服务条款的确认</Text>
        <Text className='agreement__text'>
          您在使用本服务前，应当仔细阅读本协议。如您不同意本协议的任何条款，请勿使用本服务。您一旦使用本服务，即视为您已理解并同意本协议的全部内容。
        </Text>
        <Text className='agreement__subtitle'>二、用户行为规范</Text>
        <Text className='agreement__text'>
          您在使用本服务时，应当遵守中华人民共和国相关法律法规，不得利用本服务从事任何违法违规活动。
        </Text>
        <Text className='agreement__subtitle'>三、知识产权</Text>
        <Text className='agreement__text'>
          本服务所包含的所有内容，包括但不限于文字、图片、音频、视频、软件等，均为本平台所有或经授权使用，受著作权法等知识产权法律法规保护。
        </Text>
        <Text className='agreement__subtitle'>四、免责声明</Text>
        <Text className='agreement__text'>
          本平台不对因网络状况、通讯线路等任何技术原因导致的服务中断或故障承担责任。
        </Text>
        <Text className='agreement__subtitle'>五、协议修改</Text>
        <Text className='agreement__text'>
          本平台有权根据需要修改本协议，修改后的协议将在本平台公布。如您继续使用本服务，即视为您接受修改后的协议。
        </Text>
      </View>
    </View>
  )
}
