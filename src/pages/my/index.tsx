import { View, Text, Image } from '@tarojs/components'
// import Taro from '@tarojs/taro'
import './index.scss'

// Mock 用户数据，后续接入真实接口
const USER = {
  avatar: '', // 后续替换为真实头像
  name: '乌贼',
  candy: 50,
}

export default function My() {
  // const handleCompanion = () => {
  //   Taro.navigateTo({ url: '/pages/companion/index' })
  // }

  return (
    <View className='my'>
      {/* 顶部头像区 */}
      <View className='my__header'>
        <View className='my__avatar-wrap'>
          {USER.avatar
            ? <Image className='my__avatar' src={USER.avatar} mode='aspectFill' />
            : <View className='my__avatar-placeholder' />}
        </View>
        <Text className='my__name'>{USER.name}</Text>
      </View>

      {/* 会员横幅 */}
      <View className='my__vip-banner'>
        <View className='my__vip-icon-placeholder' />
        <Text className='my__vip-text'>升级会员，解锁更多功能</Text>
      </View>

      {/* 功能列表 第一组 */}
      <View className='my__card'>
        <View className='my__item'>
          <View className='my__item-left'>
            <View className='my__item-icon-placeholder' />
            <Text className='my__item-label'>我的糖果</Text>
          </View>
          <View className='my__item-right'>
            <Text className='my__item-value'>{USER.candy}</Text>
            <View className='my__candy-icon-placeholder' />
            <Text className='my__item-arrow'>›</Text>
          </View>
        </View>

        <View className='my__divider' />

        <View className='my__item'>
          <View className='my__item-left'>
            <View className='my__item-icon-placeholder' />
            <Text className='my__item-label'>每日签到</Text>
          </View>
          <View className='my__item-right'>
            <Text className='my__item-value my__item-value--link'>领糖果</Text>
            <Text className='my__item-arrow'>›</Text>
          </View>
        </View>

        <View className='my__divider' />

        <View className='my__item'>
          <View className='my__item-left'>
            <View className='my__item-icon-placeholder' />
            <Text className='my__item-label'>邀请同伴</Text>
          </View>
          <View className='my__item-right'>
            <Text className='my__item-value my__item-value--link'>送糖果</Text>
            <Text className='my__item-arrow'>›</Text>
          </View>
        </View>
      </View>

      {/* 功能列表 第二组 */}
      <View className='my__card'>
        {/* 个性化偏好 暂时注释
        <View className='my__item' onClick={handleCompanion}>
          <View className='my__item-left'>
            <View className='my__item-icon-placeholder' />
            <Text className='my__item-label'>个性化偏好</Text>
          </View>
          <View className='my__item-right'>
            <Text className='my__item-value my__item-value--link'>多模型可选</Text>
            <Text className='my__item-arrow'>›</Text>
          </View>
        </View>

        <View className='my__divider' />

        系统设置 暂时注释
        <View className='my__item'>
          <View className='my__item-left'>
            <View className='my__item-icon-placeholder' />
            <Text className='my__item-label'>系统设置</Text>
          </View>
          <View className='my__item-right'>
            <Text className='my__item-arrow'>›</Text>
          </View>
        </View>

        <View className='my__divider' />
        */}

        <View className='my__item'>
          <View className='my__item-left'>
            <View className='my__item-icon-placeholder' />
            <Text className='my__item-label'>联系客服</Text>
          </View>
          <View className='my__item-right'>
            <Text className='my__item-arrow'>›</Text>
          </View>
        </View>
      </View>

      {/* 底部分享按钮 */}
      <View className='my__share-btn'>
        <Text className='my__share-text'>分享MoMood 送糖果啦 🍬</Text>
      </View>
    </View>
  )
}
