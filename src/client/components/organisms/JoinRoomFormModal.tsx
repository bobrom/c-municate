import React from 'react'
import { JoinRoomForm } from './JoinRoomForm'
import { Col, Row, Container, Modal } from 'react-bootstrap'
import { history } from '../../history'
import { connectModal } from 'redux-modal'
import { JOIN_ROOM_MODAL } from '../../constants'

const JoinRoom = (props: any) => {
  const { show, handleHide, roomId, privateRoom, isOwner } = props

  return (
    <Modal
      show={show}
      onHide={handleHide}
      size="lg"
      aria-labelledby="contained-modal-title-vcenter"
      centered
    >
      <Modal.Header closeButton onHide={() => {
        history.push(`/`)
      }}>
        <Modal.Title id="contained-modal-title-vcenter">
          Join Room
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Container>
          <Row>
            <Col>
              <JoinRoomForm
                roomId={roomId}
                privateRoom={privateRoom}
                isOwner={isOwner}
              />
            </Col>
          </Row>
        </Container>
      </Modal.Body>
    </Modal>
  )
}

export const JoinRoomFormModal = connectModal({ name: JOIN_ROOM_MODAL })(JoinRoom)