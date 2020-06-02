import { Nicknames } from './redux/reducers/nicknames'
import { ME } from './constants'

export function getNickname(nicknames: Nicknames, userId: string): string {
  const nickname = nicknames[userId]
  if (userId === ME) {
    return `${nickname} (you)`
  }
  if (nickname) {
    return nickname
  }
  return userId
}
