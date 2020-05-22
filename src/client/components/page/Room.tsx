import React, { FunctionComponent, useState, useEffect } from 'react'
import { JoinRoomFormModal, RoomInfo, InviteFriendModal, UsersListSidebar } from '../organisms'
import { Col, Row, Container } from 'react-bootstrap'
import App from '../App'
import { useParams } from 'react-router-dom'
import socket from '../../socket'
import { JOIN_ROOM_MODAL } from '../../constants'
import { showModal } from '../../actions/ModalActions'

export interface RoomProps { }

export const Room: FunctionComponent<RoomProps> = () => {
  const [roomIsExist, setRoomIsExist] = useState(false)
  const [pending, setPending] = useState(true)

  const { roomId } = useParams()

  useEffect(() => {
    socket.emit('checkRoom', { roomId: roomId }, (roomIsExist: any): void => {
      if (roomIsExist) showModal(JOIN_ROOM_MODAL, { roomId })
      setRoomIsExist(roomIsExist)
      setPending(false)
    })
  }, [])

  if (!roomIsExist) {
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


  return (<Container fluid>
    <Row>
      <Col>
        <RoomInfo />
        <UsersListSidebar />
      </Col>
    </Row>
    <InviteFriendModal/>
    <JoinRoomFormModal />
    <App />
  </Container>
  )
}
