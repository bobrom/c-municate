'use strict'
import _debug from 'debug'
import { ServerSocket, TypedIO } from '../shared'
import { Store } from './store'
import { v4 } from 'uuid'

const rooms: any = {}

const debug = _debug('peercalls:socket')

export interface Stores {
  userIdBySocketId: Store
  socketIdByUserId: Store
}

export default function handleSocket(
  socket: ServerSocket,
  io: TypedIO,
  stores: Stores,
) {
  socket.once('disconnect', async () => {
    const userId = await stores.userIdBySocketId.get(socket.id)

    if (userId) {

      await Promise.all([
        stores.userIdBySocketId.remove(socket.id),
        stores.socketIdByUserId.remove(userId),
      ])

      Object.keys(rooms).map((roomId)=>{ //TODO почему то socket.rooms пустой, надо придумать как удалять юзеров не перебирая все румы
        console.log('disconnect roomId', roomId)
        let users=rooms[roomId].users
        delete users[userId]
        rooms[roomId].users=users

        io.to(roomId).emit('currentRoom', {
          currentRoom:rooms[roomId]
        })
      })

      io.sockets.emit('rooms', rooms)
    }
  })

  socket.on('signal', async payload => {
    // debug('signal: %s, payload: %o', socket.userId, payload)
    const socketId = await stores.socketIdByUserId.get(payload.userId)
    const userId = await stores.userIdBySocketId.get(socket.id)
    if (socketId) {
      io.to(socketId).emit('signal', {
        userId,
        signal: payload.signal,
      })
    }
  })

  socket.on('ready', async (payload, fn?) => {
    const { userId, room, nickname } = payload
    debug('ready: %s, room: %s', userId, room)
    // no need to leave rooms because there will be only one room for the
    // duration of the socket connection
    await Promise.all([
      stores.socketIdByUserId.set(userId, socket.id),
      stores.userIdBySocketId.set(socket.id, userId),
    ])

    if (!rooms[room]) {
      console.log('room not find')
      fn();
      return;
    }

    socket.join(room)

    rooms[room].users[userId]={nickname,joinTime:new Date().getTime()}
    rooms[room].userCount=rooms[room].userCount+1

    io.sockets.emit('rooms', rooms)
    
    const users = await getUsers(room)

    debug('ready: %s, room: %s, users: %o', userId, room, users)

    io.to(room).emit('users', {
      initiator: userId,
      users,
    })

    io.to(room).emit('currentRoom', {
      currentRoom:rooms[room]
    })
  })

  socket.on('leaveRoom', async (payload, fn?) => {
    const { userId, roomId } = payload

    socket.leave(roomId)

    let users=rooms[roomId].users
    delete users[userId]
    rooms[roomId].users=users
    
    io.sockets.emit('rooms', rooms)

    fn()

    io.to(roomId).emit('currentRoom', {
      currentRoom:rooms[roomId]
    })


  })

  socket.on('createRoom', (payload, fn?) => {
    const roomId = v4()
    rooms[roomId] = { ...payload, createTime: new Date().getTime(), users:{}, userCount:0 }
    
    fn(roomId)
    io.sockets.emit('rooms', rooms)
  })

  socket.on('checkRoom', (payload, fn?) => {
    const { roomId } = payload
    // no need to leave rooms because there will be only one room for the
    // duration of the socket connection

    if (!!rooms[roomId]) {
      fn(true);
    } else {
      fn(false);
    }
  })

  socket.on('checkRoomTitle', (payload, fn?) => {
    const { title } = payload
    const titleFree = !Object.values(rooms).some((room: any) => room.title === title)
    if (titleFree) {
      fn(true);
    } else {
      fn(false);
    }
  })

  socket.on('checkRoomNickname', (payload, fn?) => {
    const { nickname, roomId } = payload
    const nicknameFree = !Object.values(rooms[roomId].users).some((user: any) => user.nickname === nickname)
    if (nicknameFree) {
      fn(true);
    } else {
      fn(false);
    }
  })

  //TODO сделать обычный гет запрос после переноса rooms в базу
  socket.on('getRooms', async payload => {
    socket.emit('rooms', rooms)
  })

  async function getUsers(room: string) {
    const socketIds = await getClientsInRoom(room)
    const userIds = await stores.userIdBySocketId.getMany(socketIds)
    return socketIds.map((socketId, i) => ({
      socketId,
      userId: userIds[i],
    }))
  }

  async function getClientsInRoom(room: string): Promise<string[]> {
    return new Promise((resolve, reject) => {
      io.in(room).clients((err: Error, clients: string[]) => {
        if (err) {
          reject(err)
        } else {
          resolve(clients)
        }
      })
    })
  }
}

