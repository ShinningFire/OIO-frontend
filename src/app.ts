import { PropsWithChildren } from 'react'
import Taro, { useLaunch } from '@tarojs/taro'

import './app.scss'

declare const __CLOUD_ENV_ID__: string

function App({ children }: PropsWithChildren<any>) {
  useLaunch(() => {
    console.log('App launched.')
    // 初始化微信云托管，所有云 API 调用前必须执行一次
    Taro.cloud.init({
      env: __CLOUD_ENV_ID__,
    })
  })

  return children
}



export default App
