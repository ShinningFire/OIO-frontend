import { View, Text, Image } from '@tarojs/components'
import { useDidShow } from '@tarojs/taro'
import { useState } from 'react'
import { getOnboardingInfo } from '../../services/onboarding'
import './index.scss'

// Mock 用户数据，后续接入真实接口
const ICON_VIP = 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/mine/png/upMember.png'
const ICON_CANDY = 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/mine/png/candy.png'
const ICON_EACH_DAY = 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/mine/png/eachDay.png'
const ICON_INVITE_MEMBER = 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/mine/png/interviewMember.png'
const ICON_CALL = 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/mine/png/call.png'

export default function My() {
  const [avatar, setAvatar] = useState('')
  const [name, setName] = useState('--')

  useDidShow(() => {
    getOnboardingInfo().then((info) => {
      if (!info) return
      if (info.avatarUrl) setAvatar(info.avatarUrl)
      if (info.nickname) setName(info.nickname)
    }).catch((e) => {
      console.error('获取用户信息失败', e)
    })
  })

  // const handleCompanion = () => {
  //   Taro.navigateTo({ url: '/pages/companion/index' })
  // }

  return (
    <View className='my'>
      {/* 顶部头像区 */}
      <View className='my__header'>
        <View className='my__avatar-wrap'>
          {avatar
            ? <Image className='my__avatar' src={avatar} mode='aspectFill' />
            : <View className='my__avatar-placeholder' />}
        </View>
        <Text className='my__name'>{name}</Text>
      </View>

      {/* 会员横幅 */}
      <View className='my__vip-banner'>
        <Image className='my__vip-icon' src={ICON_VIP} mode='aspectFit' />
        <Text className='my__vip-text'>升级会员，解锁更多功能</Text>
      </View>

      {/* 功能列表 第一组 */}
      <View className='my__card'>
        <View className='my__item'>
          <View className='my__item-left'>
            <Image className='my__item-icon' src={ICON_CANDY} mode='aspectFit' />
            <Text className='my__item-label'>我的糖果</Text>
          </View>
          <View className='my__item-right'>
            {/* <Text className='my__item-value'>{USER.candy}</Text>
            <View className='my__candy-icon-placeholder' /> */}
            
          </View>
        </View>

        <View className='my__divider' />

        <View className='my__item'>
          <View className='my__item-left'>
            <Image className='my__item-icon' src={ICON_EACH_DAY} mode='aspectFit' />
            <Text className='my__item-label'>每日签到</Text>
          </View>
          <View className='my__item-right'>
            <Text className='my__item-value my__item-value--link'>领糖果</Text>
            
          </View>
        </View>

        <View className='my__divider' />

        <View className='my__item'>
          <View className='my__item-left'>
            <Image className='my__item-icon' src={ICON_INVITE_MEMBER} mode='aspectFit' />
            <Text className='my__item-label'>邀请同伴</Text>
          </View>
          <View className='my__item-right'>
            <Text className='my__item-value my__item-value--link'>送糖果</Text>
            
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
            
          </View>
        </View>

        <View className='my__divider' />
        */}

        <View className='my__item'>
          <View className='my__item-left'>
            <Image className='my__item-icon' src={ICON_CALL} mode='aspectFit' />
            <Text className='my__item-label'>联系客服</Text>
          </View>
          <View className='my__item-right'>
            
          </View>
        </View>
      </View>

      {/* 底部分享按钮 */}
      <View className='my__share-btn'>
        <View className='my__share-content'>
          <Text className='my__share-text'>分享MoMood 送糖果啦</Text>
          <Image className='my__share-candy-icon' src={ICON_CANDY} mode='aspectFit' />
        </View>
      </View>
    </View>
  )
}
