import React from 'react'
import { Col, Row, Container, Modal, Form, Button } from 'react-bootstrap';
import { history } from '../../history'
import { connectModal } from 'redux-modal'
import { INVITE_FRIEND_MODAL } from '../../constants'

const InviteFriend = (props: any) => {
  const { show, handleHide } = props

  const roomAddress=`${document.location.host}${history.location.pathname}`;

  return (
    <Modal
      show={show}
      onHide={handleHide}
      size="lg"
      aria-labelledby="contained-modal-title-vcenter"
      centered
    >
      <Modal.Header closeButton onHide={() => { }}>
        <Modal.Title id="contained-modal-title-vcenter">
          Invite Friend
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p>Copy room address and send your friends</p>
        <Container>
            <Form.Row>
              <Col>
                <Form.Control
                  disabled={true}
                  value={roomAddress}
                />
              </Col>
              <Col md="auto">
                <Button
                  variant="primary"
                  type="submit"
                  onClick={() => {navigator.clipboard.writeText(roomAddress)}}
                >
                  Copy Room address
                </Button>
              </Col>
            </Form.Row>
        </Container>
      </Modal.Body>
    </Modal>
  )
}

export const InviteFriendModal = connectModal({ name: INVITE_FRIEND_MODAL })(InviteFriend)