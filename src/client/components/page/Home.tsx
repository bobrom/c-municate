import React, { FunctionComponent, useState, useEffect } from 'react'
import { useSelector } from 'react-redux'

import { CreateRoomFormModal } from '../organisms'
import { Button, Col, Row, Container } from 'react-bootstrap';
import { ListRoom } from '../ListRoom'
import { State } from '../../redux/store'
import { CREATE_ROOM_MODAL } from '../../constants'
import { showModal } from '../../actions/ModalActions'


export interface HomeProps { }

export const Home: FunctionComponent<HomeProps> = () => {
  const rooms: string = useSelector((state: State) => state.rooms.rooms) as string;

  return (<Container>
    <Row>
      <Col>
        <h1 className="display-1  text-center">C-COMUNICATE</h1>
        <h1 className="display-4 text-center">Create new room or join to room</h1>
      </Col>
    </Row>
    <Row>
      <Col>
        <Button variant="primary" type="submit" onClick={() => { showModal(CREATE_ROOM_MODAL) }}>
          Create new Room
        </Button>
      </Col>
    </Row>
    <Row>
      <Col>
        <ListRoom
          rooms={rooms}
        />
      </Col>
    </Row>
    <CreateRoomFormModal />
  </Container>
  )
}
