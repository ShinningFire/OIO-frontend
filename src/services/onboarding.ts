import Taro from '@tarojs/taro'
import { httpRequest } from './request'

declare const __API_BASE_URL__: string

const API_BASE_URL = typeof __API_BASE_URL__ === 'string' ? __API_BASE_URL__ : ''

export interface OnboardingProfilePayload {
  nickname: string
  birthday: string
  gender: string
  avatarUrl: string
  personality: string
  daily: string
  hobbies: string
  selfPortrait: string
}

export async function submitOnboardingProfile(payload: OnboardingProfilePayload) {
  const token = Taro.getStorageSync('token') || ''
  return httpRequest<TaroGeneral.IAnyObject>({
    url: `${API_BASE_URL}/api/user/onboarding/profile`,
    method: 'POST',
    data: payload,
    header: {
      'content-type': 'application/json',
      Authorization: token,
    },
  })
}

export interface OnboardingInfo {
  nickname: string
  avatarUrl: string
  gender: string
  birthday: string
  personality: string
  daily: string
  hobbies: string
  selfPortrait: string
  [key: string]: any
}

export async function getOnboardingInfo(): Promise<OnboardingInfo | null> {
  const token = Taro.getStorageSync('token') || ''
  const res = await httpRequest<TaroGeneral.IAnyObject>({
    url: `${API_BASE_URL}/api/user/onboarding/info`,
    method: 'GET',
    header: {
      Authorization: token,
    },
  })
  return (res.data?.data as OnboardingInfo) ?? null
}
