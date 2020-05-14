import React from 'react'
import { CreateRoomForm } from './CreateRoomForm'
import { Button, Col, Row, Container, Modal } from 'react-bootstrap';
import { connectModal } from 'redux-modal'
import {CREATE_ROOM_MODAL} from '../../constants'

const CreateRoom = (props: any) => {
  const { show, handleHide } = props
  console.log('modal props',props)
  return (
    <Modal
      show={show}
      onHide={handleHide}
      size="lg"
      aria-labelledby="contained-modal-title-vcenter"
      centered
    >
      <Modal.Header closeButton>
        <Modal.Title id="contained-modal-title-vcenter">
          Create Room
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Container>
          <Row>
            <Col>
              <CreateRoomForm/>
            </Col>
          </Row>
        </Container>
      </Modal.Body>
      <Modal.Footer>
        <Button onClick={handleHide}>Close</Button>
      </Modal.Footer>
    </Modal>
  )
}

export const CreateRoomFormModal= connectModal({ name: CREATE_ROOM_MODAL })(CreateRoom)