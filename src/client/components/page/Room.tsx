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
import { setRoomNotExist } from '../../redux/reducers/rooms'

export interface RoomProps { }

export const Room: FunctionComponent<RoomProps> = () => {
  const roomNotExist: any = useSelector((state: State) => state.rooms.roomNotExist)
  const [pending, setPending] = useState(true)
  const { roomId } = useParams()

  const dispatch = useDispatch()

  useEffect(() => {
    socket.emit('checkRoom', { roomId: roomId }, ({ roomIsExist, privateRoom }: any): void => {
      if (roomIsExist) showModal(JOIN_ROOM_MODAL, { roomId, privateRoom })
      dispatch(setRoomNotExist(!roomIsExist))
      setPending(false)
    })
  }, [])

  if (roomNotExist) {
    return (<Container fluid>
      <Row>
        <Col>
          <h1 className="display-1  text-center">C-COMUNICATE</h1>
          {pending
            ? <h1 className="display-4  text-center">Connecting ...</h1>
            : <h1 className="display-4  text-center">The room does not exist or has been abandoned by all participants.</h1>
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
