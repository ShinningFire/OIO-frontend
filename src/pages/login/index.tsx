import { View, Image, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState } from 'react'
import { userAtom } from '../../store/user'
import { store } from '../../store'
import { wechatLogin, WechatProfile } from '../../services/auth'
import './index.scss'

// 云存储 fileID
const BG_IMAGE    = 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/login/jpg/background.jpg'
const TITLE_IMAGE = 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/login/png/words.png'
const ROLE_IMAGE  = 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/login/png/bgPerson.png'
const BTN_IMAGE   = 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/login/png/button.png'

export default function Login() {
  const [agreed, setAgreed] = useState(false)
  const [isLoggingIn, setIsLoggingIn] = useState(false)

  const handleWechatLogin = async () => {
    if (!agreed) {
      Taro.showToast({ title: '请先阅读并同意协议', icon: 'none' })
      return
    }
    if (isLoggingIn) return

    try {
      setIsLoggingIn(true)

      const loginRes = await Taro.login()
      if (!loginRes.code) throw new Error('未获取到微信登录 code')

      let profile: WechatProfile | undefined
      try {
        const profileRes = await Taro.getUserProfile({ desc: '用于完善个人资料' })
        profile = profileRes.userInfo as WechatProfile
      } catch (e) {
        profile = undefined
      }

      const authRes = await wechatLogin({ code: loginRes.code, userInfo: profile })

      const finalUserInfo = authRes.userInfo || {
        nickname: profile?.nickName || '微信用户',
        avatarUrl: profile?.avatarUrl || '',
      }

      store.set(userAtom, {
        isLoggedIn: true,
        token: authRes.token,
        openId: authRes.openId || '',
        userInfo: finalUserInfo,
      })

      Taro.setStorageSync('userInfo', {
        isLoggedIn: true,
        token: authRes.token,
        openId: authRes.openId || '',
        userInfo: finalUserInfo,
      })

      Taro.showToast({ title: '登录成功', icon: 'success' })
      setTimeout(() => Taro.navigateTo({ url: '/pages/profile-setup/index' }), 600)
    } catch (err) {
      console.error('微信登录失败', err)
      Taro.showToast({ title: '登录失败，请稍后重试', icon: 'none' })
    } finally {
      setIsLoggingIn(false)
    }
  }

  return (
    <View className='login'>
      {BG_IMAGE
        ? <Image className='login__bg' src={BG_IMAGE} mode='aspectFill' />
        : <View className='login__bg login__bg--placeholder' />
      }

      <View className='login__body'>
        <View className='login__title-wrap'>
          {TITLE_IMAGE
            ? <Image className='login__title' src={TITLE_IMAGE} mode='widthFix' />
            : <View className='login__title--placeholder' />
          }
        </View>

        <View className='login__role-wrap'>
          {ROLE_IMAGE
            ? <Image className='login__role' src={ROLE_IMAGE} mode='widthFix' />
            : <View className='login__role--placeholder' />
          }
        </View>

        <View className='login__btn-wrap'>
          <Image
            className={`login__btn-img${isLoggingIn ? ' login__btn-img--loading' : ''}`}
            src={BTN_IMAGE}
            mode='widthFix'
          />
          <View className='login__btn-hit' onClick={handleWechatLogin} />
        </View>

        <View className='login__footer'>
          <View
            className={`login__checkbox${agreed ? ' login__checkbox--checked' : ''}`}
            onClick={() => setAgreed(!agreed)}
          />
          <Text className='login__footer-text'>我已阅读并同意</Text>
          <Text className='login__link' onClick={() => Taro.navigateTo({ url: '/pages/privacy/index' })}>《隐私政策》</Text>
          <Text className='login__footer-text'>及</Text>
          <Text className='login__link' onClick={() => Taro.navigateTo({ url: '/pages/agreement/index' })}>《用户协议》</Text>
        </View>
      </View>
    </View>
  )
}
