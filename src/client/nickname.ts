import { Nicknames } from './redux/reducers/nicknames'
import { ME } from './constants'
import get from 'lodash/get'

export function getNickname(nicknames: Nicknames, userId: string): string {
  const nickname = get(nicknames,`${userId}.nickname`,'') as string
  if (userId === ME) {
    return `${nickname} (you)`
  }
  if (nickname) {
    return nickname
  }
  return userId
}

export function getAvatarColor(nicknames: Nicknames, userId: string): string {
  return get(nicknames,`${userId}.avatarColor`,'#000') as string
}