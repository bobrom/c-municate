import React, { FC } from 'react'
import { Button, Card, Row, Col, Navbar, Nav } from 'react-bootstrap';
import { useSelector } from 'react-redux'

import { State } from '../../redux/store'
import {Timer} from '../molecules'
 

export type Props = {
}

export const RoomInfo: FC<Props> = (props) => {
  const currentRoom: any = useSelector((state: State) => state.rooms.currentRoom);

  console.log('currentRoom', currentRoom)

  if (!!currentRoom) {
    return (<Row className="bg-white">
      <Col>
        <h1 className="display-4 align-text-start">{currentRoom.title}</h1>
        <small className="text-muted">{currentRoom.description}</small>
      </Col>
      <Col>
        <h3 className="text-muted">Users: {Object.keys(currentRoom.users).length}/{currentRoom.userCount}</h3>
        <Timer
        Component={(props:any)=><h6 className="text-muted">{props.children}</h6>}
        startTime={currentRoom.createTime}
        />
      </Col>
      <Col>
        <Row className="h-100 justify-content-end align-items-center">
          <Button
            className="mx-2"
            variant="primary"
            onClick={() => {
            }}
          >Invite a friend</Button>
          <Button
            className="mx-2"
            variant="danger"
            onClick={() => {
            }}
          >Leave room</Button>
        </Row>
      </Col>
    </Row>)
  }
  return <></>
}
