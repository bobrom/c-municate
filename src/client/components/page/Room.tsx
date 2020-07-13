import React, { FunctionComponent, useState, useEffect } from 'react'
import { JoinRoomFormModal, RoomInfo, InviteFriendModal, UsersListSidebar } from '../organisms'
import { Col, Row, Container } from 'react-bootstrap'
import { useSelector, useDispatch } from 'react-redux'

import { State } from '../../redux/store'
import App from '../App'
import { useParams } from 'react-router-dom'
import socket from '../../socket'
import { JOIN_ROOM_MODAL } from '../../constants'
import { showModal } from '../../actions/ModalActions'
import { setRoomError } from '../../redux/reducers/rooms'
import { joinToRoom } from '../../redux/forms/joinRoomForm'

const getDescription = (key: string): string => {
  switch (key) {
    case 'ROOM_NOT_EXIST':
      return 'The room does not exist or has been abandoned by all participants.'
    case 'USER_DUBLICATE':
      return 'You are already connected to this room, please check other browser tabs.'
    default:
      return ''
  }
}

export interface RoomProps { }

export const Room: FunctionComponent<RoomProps> = () => {
  const roomError = useSelector((state: State) => state.rooms.roomError)
  const [pending, setPending] = useState(true)
  const { roomId } = useParams()
  const localUserId = useSelector((state: State) => state.rooms.localUserId)

  const dispatch = useDispatch()

  useEffect(() => {
    if (localUserId) {
      socket.emit('checkRoom', { roomId: roomId, userId: localUserId }, ({ error, privateRoom, userData, currentRoom }: any): void => {
        console.log('currentRoom',currentRoom)
        if (error === 'ROOM_NOT_EXIST') dispatch(setRoomError(error))
        if (error === 'USER_DUBLICATE') dispatch(setRoomError(error))

        if (error === 'USER_EXIST_IN_ROOM') {
          joinToRoom(currentRoom, userData, roomId)
        }

        if (!error) {
          showModal(JOIN_ROOM_MODAL, { roomId, privateRoom, isOwner: currentRoom.owner===localUserId  })
        }
        setPending(false)
      })
    }
  }, [localUserId])

  if (roomError) {
    return (<Container fluid>
      <Row>
        <Col>
          <h1 className="display-1  text-center">C-COMUNICATE</h1>
          {pending
            ? <h1 className="display-4  text-center">Connecting ...</h1>
            : <h1 className="display-4  text-center">{getDescription(roomError)}</h1>
          }
        </Col>
      </Row>
    </Container>
    )
  }

  return (<>
    <Container fluid>
      <Row className="bg-white">
        <RoomInfo />
        <UsersListSidebar />
      </Row>
    </Container>
    <InviteFriendModal />
    <JoinRoomFormModal />
    <App />
  </>
  )
}
