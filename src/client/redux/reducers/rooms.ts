const ROOMS_SET = 'ROOMS_SET'
const CURRENT_ROOM_SET = 'CURRENT_ROOM_SET'

export type Rooms = {
  rooms: any
  currentRoom: any
}

const defaultState: Rooms = {
  rooms: {},
  currentRoom: null,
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

export function setCurrentRoom(room: any) {
  return {
    type: CURRENT_ROOM_SET,
    room,
  }
}