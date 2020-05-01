import React, { FunctionComponent, useState, useEffect } from 'react'
import { CreateRoomFormModal } from './CreateRoomFormModal'
import { Button, Col, Row, Container } from 'react-bootstrap';
import { ListRoom } from './ListRoom'


export interface AppProps {
  init: () => void
  rooms: any
}

export const Home: FunctionComponent<AppProps> = ({
  init,
  rooms
}) => {
  const [showModal, setShowModal] = useState(false)
  console.log('component rooms', rooms)
  useEffect(() => {
    init()
  }, [])

  return (<Container>
    <Row>
      <Col>
        <h1 className="display-1  text-center">C-COMUNICATE</h1>
        <h1 className="display-4 text-center">Create new room or join to room</h1>
      </Col>
    </Row>
    <Row>
      <Col>
        <Button variant="primary" type="submit" onClick={() => { setShowModal(true) }}>
          Create new Room
        </Button>
      </Col>
    </Row>
    <CreateRoomFormModal
      show={showModal}
      onHide={() => { setShowModal(false) }}
    />
    <Row>
      <Col>
        <ListRoom
          rooms={rooms}
        />
      </Col>
    </Row>
  </Container>
  )
}
