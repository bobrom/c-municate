const ROOMS_SET="ROOMS_SET"

export type Rooms = {
  rooms:any
}

const defaultState: Rooms = {
  rooms:{},
}

export default function rooms(
  state = defaultState,
    action: any,
) {
  switch (action.type) {
    case ROOMS_SET:
      return {
        ...state,
        rooms: action.rooms
      }
    default:
      return state
  }
}

export function setRooms(rooms:any) {
  console.log('setRooms')
  return {
    type: ROOMS_SET,
    rooms,
  }
}