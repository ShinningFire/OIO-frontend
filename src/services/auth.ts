import { httpRequest } from './request'

declare const __API_BASE_URL__: string

export interface WechatProfile {
  nickName?: string
  avatarUrl?: string
  gender?: number
  country?: string
  province?: string
  city?: string
  language?: string
}

export interface WechatLoginRequest {
  code: string
  userInfo?: WechatProfile
}

export interface WechatLoginResponse {
  data:{
    token: string
    isNew?: boolean
  }
}

const API_BASE_URL = typeof __API_BASE_URL__ === 'string' ? __API_BASE_URL__ : ''
const WECHAT_LOGIN_PATH = '/api/auth/login'
console.log('请求微信登录接口，URL:', API_BASE_URL + WECHAT_LOGIN_PATH)
export async function wechatLogin(req: WechatLoginRequest): Promise<WechatLoginResponse> {
  const url = `${API_BASE_URL}${WECHAT_LOGIN_PATH}`
  console.log('请求微信登录接口，URL:', url, '请求数据:', req)
  const res = await httpRequest<WechatLoginResponse>({
    url,
    method: 'POST',
    data: req,
    header: {
      'content-type': 'application/json',
    },
  })

  if (res.statusCode < 200 || res.statusCode >= 300) {
    console.error('登录接口返回异常', res)
  }

  return res.data
}
