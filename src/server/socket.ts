'use strict'
import _debug from 'debug'
import { ServerSocket, TypedIO, Rooms, Room, NewRoom } from '../shared'
import { Store } from './store'
import { config } from './config'
import pickBy from 'lodash/pickBy'
import filter from 'lodash/filter'

const rooms: Rooms = {}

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

      Object.keys(rooms).map((roomId) => { //TODO почему то socket.rooms пустой, надо придумать как удалять юзеров не перебирая все румы

        rooms[roomId].users[userId].online = false

        removeRoom(roomId, rooms[roomId].users)

        io.to(roomId).emit('currentRoom', {
          currentRoom: rooms[roomId],
        })
      })

      io.sockets.emit('rooms', getPublickRooms(rooms))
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

    if (!rooms[room]) {
      fn && fn({ error: 'ROOM_NOT_EXIST' })
      return
    }

    if (rooms[room].users[userId] && rooms[room].users[userId].online) {
      fn && fn({ error: 'USER_DUBLICATE' })
      return
    }

    await Promise.all([
      stores.socketIdByUserId.set(userId, socket.id),
      stores.userIdBySocketId.set(socket.id, userId),
    ])

    socket.join(room)

    if (rooms[room].users[userId]) {
      const joinTimeArray = rooms[room].users[userId].joinTime
      joinTimeArray.push(new Date().getTime())
      rooms[room].users[userId] = { nickname, joinTime: joinTimeArray, online: true }
    } else {
      rooms[room].users[userId] = { nickname, joinTime: [new Date().getTime()], online: true }
    }
    rooms[room].userCount = rooms[room].userCount + 1

    io.sockets.emit('rooms', getPublickRooms(rooms))

    const users = await getUsers(room)

    debug('ready: %s, room: %s, users: %o', userId, room, users)

    io.to(room).emit('users', {
      initiator: userId,
      users,
    })

    io.to(room).emit('currentRoom', {
      currentRoom: rooms[room],
    })
  })

  socket.on('leaveRoom', async (payload, fn?) => {
    const { userId, roomId } = payload

    socket.leave(roomId)

    rooms[roomId].users[userId].online = false

    removeRoom(roomId, rooms[roomId].users)

    io.sockets.emit('rooms', getPublickRooms(rooms))

    fn()

    io.to(roomId).emit('currentRoom', {
      currentRoom: rooms[roomId],
    })

  })

  socket.on('createRoom', (payload, fn?) => {
    try {
      let roomUrl = payload.title.replace(' ', '-')

      if (rooms[roomUrl]) {
        roomUrl = generateUrl(roomUrl)
      }

      rooms[roomUrl] = { ...payload, createTime: new Date().getTime(), users: {}, userCount: 0 }

      fn(roomUrl)
      io.sockets.emit('rooms', getPublickRooms(rooms))
    } catch (e) {
      fn({ error: e })
    }

  })

  socket.on('checkRoom', (payload, fn?) => {
    try {
      const { roomId, userId } = payload
      const currentRoom = rooms[roomId]

      if (!currentRoom) {
        throw 'ROOM_NOT_EXIST'
      }

      const userData = currentRoom.users[userId]

      if (userData && userData.online) {
        throw 'USER_DUBLICATE'
      }

      if (userData && !userData.online) {
        fn({ error: 'USER_EXIST_IN_ROOM', currentRoom: currentRoom, userData: userData })
        return
      }

      fn({ privateRoom: currentRoom.privateRoom, currentRoom: { owner: currentRoom.owner } })
    } catch (e) {
      fn({ error: e })
    }
  })

  socket.on('checkRoomNickname', (payload, fn?) => {
    const { nickname, roomId } = payload

    if (!rooms[roomId]) {
      fn && fn({ error: 'ROOM_NOT_EXIST' })
      return
    }

    const nicknameFree = !Object.values(rooms[roomId].users).some((user: any) => user.nickname === nickname)
    fn({ nicknameFree })
  })

  socket.on('checkRoomPassword', (payload, fn?) => {
    const { password, roomId } = payload

    if (!rooms[roomId]) {
      fn && fn({ error: 'ROOM_NOT_EXIST' })
      return
    }

    if (rooms[roomId].password !== password) fn({ error: 'BAD_PASSWORD' })

    fn({})
  })

  socket.on('getRooms', async payload => {

    socket.emit('rooms', getPublickRooms(rooms))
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

  const removeRoom = (roomId: string, users: any) => {
    //Удаление комнаты после таймаута если все юзеры оффлайн
    if (filter(users, 'online').length === 0) {
      setTimeout((roomId: string) => {
        if (rooms[roomId]) {
          const users = rooms[roomId].users
          if (filter(users, 'online').length === 0) delete rooms[roomId]
          io.sockets.emit('rooms', getPublickRooms(rooms))
        }
      }, config.timeoutRemoveRoom, roomId)
    }
  }

  const getPublickRooms = (rooms: any) => {
    return pickBy(rooms, (room) => !room.privateRoom)
  }

  const generateUrl = (roomUrl: string): string => {
    let n = 1
    while (rooms[`${roomUrl}${n}`]) {
      n++
    }
    return `${roomUrl}${n}`
  }
}

