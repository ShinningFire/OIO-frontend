import { atom } from 'jotai'

export interface UserState {
  isLoggedIn: boolean
  token: string
  openId: string
  userInfo: object
}

export const userAtom = atom<UserState>({
  isLoggedIn: false,
  token: '',
  openId: '',
  userInfo: {},
})
