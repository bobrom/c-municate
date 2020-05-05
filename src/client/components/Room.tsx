import React, { FunctionComponent, useState } from 'react'
import { JoinRoomFormModal } from './JoinRoomFormModal'
import { Col, Row, Container } from 'react-bootstrap';
import App from '../containers/App'
import { useParams } from "react-router-dom";

export interface RoomProps { }

export const Room: FunctionComponent<RoomProps> = ({ }) => {
  const [showModal, setShowModal] = useState(true)

  let { roomId } = useParams();
  return (
    <Col>
      <Row>
        <Col>
          <h1 className="display-1  text-center">C-COMUNICATE</h1>
        </Col>
      </Row>
      <JoinRoomFormModal
        show={showModal}
        onHide={() => { setShowModal(false) }}
        roomId={roomId}
      />
      <App />
    </Col>
  )
}
