import Taro from '@tarojs/taro'

const isLocalhost80 = (url: string) => {
  try {
    const u = new URL(url)
    const isHttp = u.protocol === 'http:'
    const isLocalhost = u.hostname === 'localhost'
    const isPort80 = u.port === '' || u.port === '80' || u.port === '27081' 
    return isHttp && isLocalhost && isPort80
  } catch {
    return false
  }
}

export async function httpRequest<T extends string | TaroGeneral.IAnyObject | ArrayBuffer>(options: {
  url: string
  method?: 'OPTIONS' | 'GET' | 'HEAD' | 'POST' | 'PUT' | 'DELETE' | 'TRACE' | 'CONNECT'
  data?: any
  header?: Record<string, any>
}): Promise<Taro.request.SuccessCallbackResult<T>> {
  const LOCALHOST_AUTH = Taro.getStorageSync('token') || ''
  const header = {
    ...(options.header || {}),
  }

  if (isLocalhost80(options.url) && LOCALHOST_AUTH) {
    header.Authorization = LOCALHOST_AUTH
  }

  return Taro.request<T>({
    url: options.url,
    method: options.method,
    data: options.data,
    header,
  })
}
