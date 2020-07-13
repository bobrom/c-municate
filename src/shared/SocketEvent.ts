import { TypedEmitter, TypedEmitterKeys } from './TypedEmitter'
import { SignalData } from 'simple-peer'

export interface User {
  socketId: string
  userId?: string
}

export interface Ready {
  room: string
  userId: string
  nickname?: string
}

export interface NewRoom {
  title: string
  description: string
  privateRoom: boolean
  password: string
  owner?: string
}

export interface Room extends  NewRoom {
  users: any//TODO 
  userCount: number
  createTime: number
}

export interface Rooms  {
  [roomId: string]: Room
}

export interface SocketEvent {
  users: {
    initiator: string
    users: User[]
  }
  signal: {
    userId: string
    // eslint-disable-next-line
    signal: SignalData
  }
  connect: undefined
  disconnect: undefined
  ready: Ready
  createRoom: NewRoom
  rooms: any
  getRooms: any
  checkRoom: any
  checkRoomNickname: any
  checkRoomPassword: any
  leaveRoom: any
  currentRoom: any
}

export type ServerSocket =
  Omit<SocketIO.Socket, TypedEmitterKeys> &
  TypedEmitter<SocketEvent>

export type TypedIO = SocketIO.Server & {
  to(roomName: string): TypedEmitter<SocketEvent>
}
