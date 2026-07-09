import { httpRequest } from './request'

declare const __API_BASE_URL__: string

const API_BASE_URL = typeof __API_BASE_URL__ === 'string' ? __API_BASE_URL__ : ''

export interface ConversationItem {
  conversationId: string
  characterId: string
  avatarIcon: string
  createdAt: string
  updatedAt: string
  lastMessage: {
    id: number
    role: string
    content: string
    createdAt: string
    timeAgo: string
  }
}

export interface ConversationDetailMessage {
  id: number
  role: string
  content: string
  createdAt: string
  timeAgo: string
  avatarIcon: string
}

interface ConversationApiItem {
  conversationId?: string | number
  characterId?: string
  avatarIcon?: string
  createdAt?: string
  updatedAt?: string
  lastMessage?: {
    id?: number
    role?: string
    content?: string
    createdAt?: string
    timeAgo?: string
  }
}

interface ConversationApiResponse {
  code?: number
  message?: string
  data?: {
    conversations?: ConversationApiItem[]
  }
}

interface ConversationDetailApiResponse {
  code?: number
  message?: string
  data?: {
    list?: Array<{
      id?: number
      role?: string
      content?: string
      createdAt?: string
      timeAgo?: string
      avatarIcon?: string
    }>
    messages?: Array<{
      id?: number
      role?: string
      content?: string
      createdAt?: string
      timeAgo?: string
      avatarIcon?: string
    }>
    total?: number
  }
}

interface SendChatRequest {
  characterId: string
  conversationId: string
  content: string
}

interface SendChatApiResponse {
  code?: number
  message?: string
  data?: {
    id?: number
    role?: string
    content?: string
    createdAt?: string
    timeAgo?: string
    avatarIcon?: string
    reply?: string
    response?: string
    message?: string
  }
  reply?: string
  response?: string
}

export async function getConversationList(): Promise<{ conversations: ConversationItem[] }> {
  const res = await httpRequest<ConversationApiResponse>({
    url: `${API_BASE_URL}/api/chat/getConversationList`,
    method: 'GET',
  })

  const list = Array.isArray(res.data?.data?.conversations) ? res.data.data.conversations : []

  return {
    conversations: list.map((item) => ({
      conversationId: String(item.conversationId ?? ''),
      characterId: item.characterId ?? '',
  avatarIcon: item.avatarIcon ?? '',
      createdAt: item.createdAt ?? '',
      updatedAt: item.updatedAt ?? '',
      lastMessage: {
        id: Number(item.lastMessage?.id ?? 0),
        role: item.lastMessage?.role ?? '',
        content: item.lastMessage?.content ?? '',
        createdAt: item.lastMessage?.createdAt ?? '',
        timeAgo: item.lastMessage?.timeAgo ?? '',
      },
    })),
  }
}

export async function getConversationListDetail(params: {
  conversationId: string
  from: number
  limit: number
}): Promise<{ list: ConversationDetailMessage[]; hasMore: boolean }> {
  const { conversationId, from, limit } = params
  const qs = `conversationId=${encodeURIComponent(conversationId)}&from=${from}&limit=${limit}`
  const res = await httpRequest<ConversationDetailApiResponse>({
    url: `${API_BASE_URL}/api/chat/getConversationListDetail?${qs}`,
    method: 'GET',
  })

  const rawList = Array.isArray(res.data?.data?.list)
    ? res.data?.data?.list
    : (Array.isArray(res.data?.data?.messages) ? res.data?.data?.messages : [])

  const list = rawList.map((item, index) => ({
    id: Number(item.id ?? from + index + 1),
    role: item.role ?? '',
    content: item.content ?? '',
    createdAt: item.createdAt ?? '',
    timeAgo: item.timeAgo ?? '',
    avatarIcon: item.avatarIcon ?? '',
  }))

  const total = res.data?.data?.total
  const hasMore = typeof total === 'number'
    ? from + limit < total
    : list.length >= limit

  return { list, hasMore }
}

export async function sendChatMessage(payload: SendChatRequest): Promise<ConversationDetailMessage | null> {
  const res = await httpRequest<SendChatApiResponse>({
    url: `${API_BASE_URL}/api/chat/send`,
    method: 'POST',
    data: payload,
    header: {
      'content-type': 'application/json',
    },
  })

  const data = res.data?.data
  const content = data?.content || data?.reply || data?.response || data?.message || res.data?.reply || res.data?.response

  if (!content) return null

  return {
    id: Number(data?.id ?? Date.now()),
    role: data?.role ?? payload.characterId,
    content,
    createdAt: data?.createdAt ?? '',
    timeAgo: data?.timeAgo ?? '',
    avatarIcon: data?.avatarIcon ?? '',
  }
}
