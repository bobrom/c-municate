import React, { FunctionComponent, useState, useEffect } from 'react'
import { CreateRoomFormModal } from './CreateRoomFormModal'
import { Button, Col, Row, Container } from 'react-bootstrap';


export interface AppProps {
  init: () => void
}

export const Home: FunctionComponent<AppProps> = ({
  init
}) => {
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    init()
  }, [])

  return (<Container>
    <Row>
      <Col>
        <h1 className="display-1  text-center">C-COMUNICATE</h1>
        <h1 className="display-4 text-center">Description</h1>
      </Col>
    </Row>
    <Row>
      <Col>
        <Button variant="primary" type="submit" onClick={() => { setShowModal(true) }}>
          Create Room
  </Button>
      </Col>
    </Row>
    <CreateRoomFormModal
      show={showModal}
      onHide={() => { setShowModal(false) }}
    />
  </Container>
  )
}
