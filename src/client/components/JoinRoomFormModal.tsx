import React from 'react'
import { JoinRoomForm } from './JoinRoomForm'
import { Button, Col, Row, Container, Modal } from 'react-bootstrap';

export const JoinRoomFormModal = (props: any) => {
  return (
    <Modal
      {...props}
      size="lg"
      aria-labelledby="contained-modal-title-vcenter"
      centered
    >
      <Modal.Header closeButton onHide={()=>{}}>
        <Modal.Title id="contained-modal-title-vcenter">
          Join Room
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Container>
          <Row>
            <Col>
              <JoinRoomForm
                roomId={props.roomId}
                onCloseModal={props.onHide}
              />
            </Col>
          </Row>
        </Container>
      </Modal.Body>
      {/* <Modal.Footer>
        <Button onClick={props.onHide}>Close</Button>
      </Modal.Footer> */}
    </Modal>
  )
}