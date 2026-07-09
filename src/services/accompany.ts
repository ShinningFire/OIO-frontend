import { httpRequest } from './request'

declare const __API_BASE_URL__: string

const API_BASE_URL = typeof __API_BASE_URL__ === 'string' ? __API_BASE_URL__ : ''

export interface StartAccompanyActivityPayload {
  accompanyMode: string
  accompanyCharacter: string
  accompanyStartTime: string
}

export interface EndAccompanyActivityPayload {
  activityId: string
  accompanyEndTime: string
}

export interface EndAccompanyActivityResponse {
  code?: number
  message?: string
  data?: Record<string, any>
  [key: string]: any
}

interface StartAccompanyActivityResponse {
  data?: {
    activityId?: string | number
    id?: string | number
  }
  activityId?: string | number
  id?: string | number
}

const ACTIVITY_PATH = '/api/accompany/activity'

export async function startAccompanyActivity(payload: StartAccompanyActivityPayload): Promise<string> {
  const res = await httpRequest<StartAccompanyActivityResponse>({
    url: `${API_BASE_URL}${ACTIVITY_PATH}`,
    method: 'POST',
    data: payload,
    header: {
      'content-type': 'application/json',
    },
  })

  const activityId = res.data?.data?.activityId ?? res.data?.data?.id ?? res.data?.activityId ?? res.data?.id
  return activityId ? String(activityId) : ''
}

export async function endAccompanyActivity(payload: EndAccompanyActivityPayload): Promise<EndAccompanyActivityResponse> {
  const res = await httpRequest<EndAccompanyActivityResponse>({
    url: `${API_BASE_URL}${ACTIVITY_PATH}`,
    method: 'PUT',
    data: payload,
    header: {
      'content-type': 'application/json',
    },
  })

  return res.data || {}
}
