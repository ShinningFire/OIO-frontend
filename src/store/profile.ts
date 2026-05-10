import { atom } from 'jotai'

export interface ProfileState {
  avatar: string
  nickname: string
  birthday: string
  gender: 'male' | 'female' | ''
  tags: {
    personality: string[]
    daily: string[]
    hobby: string[]
    selfImage: string[]
  }
}

export const profileAtom = atom<ProfileState>({
  avatar: '',
  nickname: '',
  birthday: '',
  gender: '',
  tags: {
    personality: [],
    daily: [],
    hobby: [],
    selfImage: [],
  },
})
