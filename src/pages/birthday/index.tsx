import { View, Image } from '@tarojs/components'
import Taro from '@tarojs/taro'
import './index.scss'

const BACK_ICON = 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/companyChoice/png/back.png'
const ACTION_PIC = 'cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/actionPic.jpg'

export default function Birthday() {
  return (
    <View className='bday'>
      {/* 返回按钮 */}
      <Image
        className='bday__back'
        src={BACK_ICON}
        mode='aspectFit'
        onClick={() => Taro.navigateBack()}
      />

      {/* 主图 */}
      <Image
        className='bday__pic'
        src={ACTION_PIC}
        mode='widthFix'
      />
    </View>
  )
}
