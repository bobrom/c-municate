import React, { FunctionComponent, useState, useEffect } from 'react'

import { CreateRoomFormModal } from '../organisms'
import { Button, Col, Row, Container } from 'react-bootstrap'
import { ListRoom } from '../ListRoom'
import { CREATE_ROOM_MODAL } from '../../constants'
import { showModal } from '../../actions/ModalActions'

export interface HomeProps { }

export const Home: FunctionComponent<HomeProps> = () => {

  return (<Container>
    <Row className="mb-3">
      <Col>
        <h1 className="display-1  text-center">C-COMUNICATE</h1>
        <h1 className="display-4 text-center">Create new room or join to room</h1>
      </Col>
    </Row>
    <Row>
      <Col>
      <h1 className="display-4 text-center">Room list</h1>
      </Col>
    </Row>
    <Row className="justify-content-center mb-3">
        <Button variant="primary" type="submit" onClick={() => { showModal(CREATE_ROOM_MODAL) }}>
          Create new Room
        </Button>
    </Row>
    <Row>
      <Col>
        <ListRoom />
      </Col>
    </Row>
    <CreateRoomFormModal />
  </Container>
  )
}
