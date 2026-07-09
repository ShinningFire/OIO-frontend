import { atom } from 'jotai'

export interface CompanionSelectedState {
  id: string
  name: string
}

export interface CompanionSoundState {
  id: string
  name: string
}

export interface CompanionActivityResultState {
  activityId: string
  accompanyMode: string
  companionID: string
  accompanyStartTime: string
  accompanyEndTime: string
  durationSeconds: number
  apiResponse: Record<string, any> | null
}

export const companionSelectedAtom = atom<CompanionSelectedState>({
  id: '',
  name: '',
})

export const companionChoiceTypeAtom = atom<string>('study')

export const companionSoundAtom = atom<CompanionSoundState>({
  id: '',
  name: '静音',
})

export const companionActivityResultAtom = atom<CompanionActivityResultState>({
  activityId: '',
  accompanyMode: '',
  companionID: '',
  accompanyStartTime: '',
  accompanyEndTime: '',
  durationSeconds: 0,
  apiResponse: null,
})
