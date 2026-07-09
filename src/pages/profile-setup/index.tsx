import { View, Text, Image, Input, Picker } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState, useEffect } from 'react'
import { profileAtom, ProfileState } from '../../store/profile'
import { store } from '../../store'
import { uploadImage } from '../../services/upload'
import './index.scss'

// 云存储 fileID  后续替换
const HEADER_BG    = 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/infoSet/png/header.png'

function saveField(patch: Partial<ProfileState>) {
  const current = store.get(profileAtom)
  const next = { ...current, ...patch }
  store.set(profileAtom, next)
}

function commitProfile(payload: Pick<ProfileState, 'avatar' | 'nickname' | 'birthday' | 'gender'>) {
  const current = store.get(profileAtom)
  const next = {
    ...current,
    ...payload,
  }
  store.set(profileAtom, next)
}

export default function ProfileSetup() {
  const [avatar, setAvatar] = useState('')
  const [nickname, setNickname] = useState('')
  const [birthday, setBirthday] = useState('2000-01-01')
  const [gender, setGender] = useState<'male' | 'female'>('male')

  useEffect(() => {
    const source = store.get(profileAtom)
    if (source.avatar) setAvatar(source.avatar)
    if (source.nickname) setNickname(source.nickname)
    if (source.birthday) setBirthday(source.birthday)
    if (source.gender) setGender(source.gender as 'male' | 'female')
  }, [])

  const handleChooseAvatar = async () => {
    try {
      const res = await Taro.chooseImage({ count: 1, sizeType: ['compressed'], sourceType: ['album', 'camera'] })
      const localPath = res.tempFilePaths?.[0]
      if (!localPath) return
      setAvatar(localPath)
      Taro.showLoading({ title: '上传中...' })
      try {
  const openId = Taro.getStorageSync('token') || ''
        const fileID = await uploadImage(localPath, openId)
        setAvatar(fileID)
        saveField({ avatar: fileID })
      } catch {
        saveField({ avatar: localPath })
        // Taro.showToast({ title: '上传失败，已暂存本地', icon: 'none' })
      } finally {
        Taro.hideLoading()
      }
    } catch {
      // 用户取消
    }
  }

  const handleNicknameChange = (val: string) => { setNickname(val); saveField({ nickname: val }) }
  const handleDateChange = (e) => { const v = e.detail.value; setBirthday(v); saveField({ birthday: v }) }
  const handleGenderChange = (val: 'male' | 'female') => { setGender(val); saveField({ gender: val }) }

  const handleNext = () => {
    if (!nickname.trim()) { Taro.showToast({ title: '请输入昵称', icon: 'none' }); return }

    // 下一步前将当前编辑信息一次性写入状态管理，确保下个页面读取到最新值
    commitProfile({
      avatar,
      nickname: nickname.trim(),
      birthday,
      gender,
    })

    Taro.navigateTo({ url: '/pages/profile-tags/index' })
  }

  return (
    <View className='ps'>
      {/*  顶部绿色区域  */}
      <View className='ps__top'>
        {HEADER_BG && <Image className='ps__top-bg' src={HEADER_BG} mode='widthFix' />}
        <View className='ps__header'>
          <Text className='ps__title'>完善信息</Text>
          <Text className='ps__step'><Text className='ps__step-cur'>1</Text><Text className='ps__step-total'>/2</Text></Text>
        </View>
        <View className='ps__wave' />
      </View>

      {/*  主体内容  */}
      <View className='ps__body'>

        {/* 头像 */}
        <View className='ps__avatar-wrap' onClick={handleChooseAvatar}>
          <View className='ps__avatar-ring'>
            {avatar
              ? <Image className='ps__avatar-img' src={avatar} mode='aspectFill' />
              : <View className='ps__avatar-empty'><Text className='ps__avatar-tip'>上传头像</Text></View>
            }
            <View className='ps__avatar-plus'><Text className='ps__avatar-plus-text'>+</Text></View>
          </View>
        </View>

        {/* 昵称 */}
        <View className='ps__field'>
          <Text className='ps__label'>昵称</Text>
          <View className='ps__input-wrap'>
            <Input
              className='ps__input'
              placeholder='请输入昵称'
              placeholderClass='ps__placeholder'
              value={nickname}
              onInput={(e) => handleNicknameChange(e.detail.value)}
              maxlength={12}
            />
          </View>
        </View>

        {/* 生日 */}
        <View className='ps__field'>
          <Text className='ps__label'>生日</Text>
          <Picker mode='date' value={birthday} start='1950-01-01' end='2020-12-31' onChange={handleDateChange}>
            <View className='ps__input-wrap'>
              <Text className='ps__date-text'>{birthday.replace(/-/g, '/')}</Text>
            </View>
          </Picker>
        </View>

        {/* 性别 */}
        <View className='ps__field'>
          <Text className='ps__label'>性别</Text>
          <View className='ps__gender'>
            <View className={`ps__gender-btn${gender === 'male' ? ' ps__gender-btn--active' : ''}`} onClick={() => handleGenderChange('male')}>
              <Text className='ps__gender-emoji'>🧑</Text>
              <Text className='ps__gender-text'>男</Text>
            </View>
            <View className={`ps__gender-btn${gender === 'female' ? ' ps__gender-btn--active' : ''}`} onClick={() => handleGenderChange('female')}>
              <Text className='ps__gender-emoji'>👩</Text>
              <Text className='ps__gender-text'>女</Text>
            </View>
          </View>
        </View>
      </View>

      {/*  下一步  */}
      <View className='ps__footer'>
        <View className='ps__btn' onClick={handleNext}>
          <Text className='ps__btn-text'>下一步</Text>
        </View>
      </View>
    </View>
  )
}