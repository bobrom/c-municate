import keyBy from 'lodash/keyBy'
import forEach from 'lodash/forEach'

import { GetAsyncAction, makeAction } from '../async'
import {
  DIAL,
  HANG_UP,
  SOCKET_EVENT_USERS,
  SOCKET_EVENT_ROOMS,
  SOCKET_EVENT_GET_ROOMS,
  SOCKET_EVENT_CREATE_ROOM,
} from '../constants'
import socket from '../socket'
import store, { ThunkResult } from '../redux/store'
import { userId } from '../window'
import * as NotifyActions from './NotifyActions'
import * as SocketActions from './SocketActions'
import { setRooms, setCurrentRoom, setLocalUserId } from '../redux/reducers/rooms'
import { history } from '../history'
import * as constants from '../constants'
import { removeStream } from '../actions/StreamActions'
import { NewRoom } from '../../shared'

let currentRoomId = '' //TODO писать в редукс

export interface InitAction {
  type: 'INIT'
  payload: Promise<void>
}

interface InitializeAction {
  type: 'INIT'
}

interface DialActionProps {
  roomId: string
  nickname: string
}

const initialize = (): InitializeAction => ({
  type: 'INIT',
})

export const init = (): ThunkResult<Promise<void>> => async dispatch => {
  return new Promise(resolve => {

    const localUserId=localStorage.getItem('userId')
    if (!localUserId) {
      localStorage.setItem('userId',userId) 
      dispatch(setLocalUserId(userId))
    }else {
      dispatch(setLocalUserId(localUserId))
    }

    socket.on('connect', () => {
      dispatch(NotifyActions.warning('Connected to server socket'))
      dispatch(initialize())
      resolve()
    })
    socket.on(SOCKET_EVENT_ROOMS, (rooms) => {
      store.dispatch(setRooms(rooms))
    })
    socket.on('disconnect', () => {
      dispatch(NotifyActions.error('Server socket disconnected'))
    })

    socket.on('currentRoom', (res) => {
      store.dispatch(setCurrentRoom(res.currentRoom))
    })

    socket.emit(SOCKET_EVENT_GET_ROOMS, {})
  })
}

export const dial = makeAction(
  DIAL,
  ({ roomId, nickname }: DialActionProps) => new Promise<void>((resolve, reject) => {
    const state = store.getState()
    const localUserId=state.rooms.localUserId

    currentRoomId = roomId
    SocketActions.handshake({
      socket,
      roomName: roomId,
      nickname,
      userId:localUserId,
      store,
    })
    socket.once(SOCKET_EVENT_USERS, () => resolve())
    setTimeout(reject, 10000, new Error('Dial timed out!'))
  }),
)

export const createRoom = (room: NewRoom) => new Promise<void>((resolve, reject)=>{//TODO разобраться как организовать со статусами запросов через makeAction
  const state = store.getState()

  const localUserId:string=state.rooms.localUserId;

  socket.emit(SOCKET_EVENT_CREATE_ROOM, {...room, owner: localUserId}, (roomId: string) => {
    console.log('roomCreated', roomId)
    history.push(`/room/${roomId}`)
    resolve()
  })
  setTimeout(reject, 10000, new Error('CREATE_ROOM_ERROR_TIMEOUT'))
})

export type HangUpAction = {
  type: 'HANG_UP'
}

export const hangUp = (): HangUpAction => {
  const state = store.getState()

  const ls = state.streams[constants.ME]
  const localStreams = ls ? keyBy(ls.streams, 'type') : {}

  const localUserId=state.rooms.localUserId

  forEach(localStreams, s => {
    store.dispatch(removeStream(constants.ME, s.stream))
  })

  SocketActions.removeEventListeners(socket)
  socket.emit('leaveRoom', { userId:localUserId, roomId: currentRoomId }, () => {
    store.dispatch(setCurrentRoom(null))
    history.push(`/`)
  })
  return {
    type: HANG_UP,
  }
}

export type DialAction = GetAsyncAction<ReturnType<typeof dial>>
