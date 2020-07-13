import React from 'react'
import { Col, Row, Container, Modal, Form, Button } from 'react-bootstrap'
import { useSelector } from 'react-redux'

import { State } from '../../redux/store'
import { history } from '../../history'
import { connectModal } from 'redux-modal'
import { INVITE_FRIEND_MODAL } from '../../constants'

const InviteFriend = (props: any) => {
  const { show, handleHide } = props
  const currentRoom: any = useSelector((state: State) => state.rooms.currentRoom)
  const { password, privateRoom } = { ...currentRoom } as any
  const roomAddress = `https://${document.location.host}${history.location.pathname}`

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
          Invite person
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Container>
          <Form.Row className={'mb-3 align-items-end'}>
            <Col>
              <Form.Label>{'Copy room address'}</Form.Label>
              <Form.Control
                disabled={true}
                value={roomAddress}
              />
            </Col>
            <Col md="auto">
              <Button
                variant="primary"
                type="submit"
                onClick={() => { navigator.clipboard.writeText(roomAddress) }}
              >
                Copy Room address
                </Button>
            </Col>
          </Form.Row>
          {privateRoom &&
            <Form.Row>
              <Col>
                <Form.Label>{'And inform pin code'}</Form.Label>
                <Form.Control
                  disabled={true}
                  value={password}
                />
              </Col>
            </Form.Row>
          }
        </Container>
      </Modal.Body>
    </Modal>
  )
}

export const InviteFriendModal = connectModal({ name: INVITE_FRIEND_MODAL })(InviteFriend)