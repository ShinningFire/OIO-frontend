import { httpRequest } from './request'

declare const __API_BASE_URL__: string

const API_BASE_URL = typeof __API_BASE_URL__ === 'string' ? __API_BASE_URL__ : ''

export interface CharacterItem {
  id: string
  name: string
  tag: string
  desc: string
  avatar: string
}

export async function queryCharacterList(): Promise<CharacterItem[]> {
  const res = await httpRequest<TaroGeneral.IAnyObject>({
    url: `${API_BASE_URL}/api/accompany/characters/queryList`,
    method: 'GET',
  })
  return Array.isArray(res.data.data) ? (res.data.data as CharacterItem[]) : []
}
