import { Room } from '../../../shared'

const ROOMS_SET = 'ROOMS_SET'
const CURRENT_ROOM_SET = 'CURRENT_ROOM_SET'
const ROOM_NOT_EXIST = 'ROOM_NOT_EXIST'
const LOCAL_USER_ID_SET = 'LOCAL_USER_ID_SET'
const ROOM_ERROR_SET = 'ROOM_ERROR_SET'

export type Rooms = {
  localUserId: string | null
  rooms: any
  currentRoom: Room | null
  roomError: string|null
}

const defaultState: Rooms = {
  localUserId: null,
  rooms: {},
  currentRoom: null,
  roomError: null,
}

export default function rooms(
  state = defaultState,
  action: any,
) {
  switch (action.type) {
    case ROOMS_SET:
      return {
        ...state,
        rooms: action.rooms,
      }
    case CURRENT_ROOM_SET:
      return {
        ...state,
        currentRoom: action.room,
      }
    case ROOM_ERROR_SET:
      return {
        ...state,
        roomError: action.roomError,
      }
    case LOCAL_USER_ID_SET:
      return {
        ...state,
        localUserId: action.userId,
      }
    default:
      return state
  }
}

export function setRooms(rooms: any) {
  return {
    type: ROOMS_SET,
    rooms,
  }
}

export function setCurrentRoom(room: Room | null) {
  return {
    type: CURRENT_ROOM_SET,
    room,
  }
}

export function setLocalUserId(userId: string | null) {
  return {
    type: LOCAL_USER_ID_SET,
    userId,
  }
}

export function setRoomError(roomError: string|null) {
  return {
    type: ROOM_ERROR_SET,
    roomError,
  }
}