import Taro from '@tarojs/taro'
import { httpRequest } from './request'

declare const __API_BASE_URL__: string

const API_BASE_URL = typeof __API_BASE_URL__ === 'string' ? __API_BASE_URL__ : ''

export interface FriendCharacterItem {
  characterId: string
  bgUrl: string
  summaryUrl: string
  addUrl: string
  placeholderColor?: string
}

interface ApiResponse {
  code?: number
  message?: string
  data?: any
}

const toStringSafe = (value: any) => (value == null ? '' : String(value))

const pickUrl = (item: any, keys: string[]) => {
  for (const key of keys) {
    const v = item?.[key]
    if (typeof v === 'string' && v.trim()) return v
  }
  return ''
}

export async function queryFriendList(): Promise<FriendCharacterItem[]> {
  const res = await httpRequest<ApiResponse>({
    url: `${API_BASE_URL}/api/user/friends/queryList`,
    method: 'GET',
  })

  const rawList = Array.isArray(res.data?.data)
    ? res.data.data
    : Array.isArray(res.data?.data?.list)
      ? res.data.data.list
      : []

  return rawList.map((item: any) => ({
    characterId: toStringSafe(item?.characterId ?? item?.id),
    bgUrl: pickUrl(item, ['bgUrl', 'backgroundUrl', 'coverUrl', 'imageUrl', 'avatarUrl']),
    summaryUrl: pickUrl(item, ['summaryUrl', 'summaryImage', 'summaryImageUrl']),
    addUrl: pickUrl(item, ['addUrl', 'addImage', 'addImageUrl']),
    placeholderColor: toStringSafe(item?.placeholderColor || item?.bgColor),
  }))
}

export async function addFriend(payload: { characterId: string }): Promise<void> {
  const token = Taro.getStorageSync('token') || ''

  await httpRequest<ApiResponse>({
    url: `${API_BASE_URL}/api/user/friends/addFriend`,
    method: 'POST',
    data: payload,
    header: {
      'content-type': 'application/json',
      ...(token ? { Authorization: token } : {}),
    },
  })
}
