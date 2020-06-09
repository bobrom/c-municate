import { NICKNAME_SET, PEER_REMOVE, ME } from '../../constants'
import { NicknameActions } from '../../actions/NicknameActions'
import { RemovePeerAction } from '../../actions/PeerActions'
import omit from 'lodash/omit'

const generateColor = () => {
  return '#' + Math.random().toString(16).substr(-6)
}

export interface Nicknames {
  [name: string]: { nickname: string, avatarColor: string }
}

const defaultState: Nicknames = {
  [ME]: {
    nickname: '',
    avatarColor: '#000',
  },
}

export default function nicknames(
  state = defaultState,
  action: NicknameActions | RemovePeerAction,
) {
  switch (action.type) {
    // case PEER_REMOVE:
    //   return omit(state, [action.payload.userId])
    case NICKNAME_SET:
      return {
        ...state,
        [action.payload.userId]: {
          nickname: action.payload.nickname,
          avatarColor: generateColor(),
        },
      }
    default:
      return state
  }
}
