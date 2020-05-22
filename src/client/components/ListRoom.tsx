import React, { FunctionComponent } from 'react'
import { Button, Container, Card, Row, Col } from 'react-bootstrap'
import { useSelector } from 'react-redux'

import { history } from '../history'
import { State } from '../redux/store'

import { Timer } from './molecules'

export interface ListRoomProps {}

export const ListRoomComponent: FunctionComponent<ListRoomProps> = () => {
  const rooms: any = useSelector((state: State) => state.rooms.rooms) as any

  return (<Container>
    <h1 className="display-4 text-center">Room list</h1>
    {Object.keys(rooms).map((key) => {
      return (<Card
        bg={'light'}
        key={key}
      >
        <Card.Body>
          <Row className="bg-white">
            <Col>
              <Card.Title>{rooms[key].title}</Card.Title>
              <Card.Text>{rooms[key].description}</Card.Text>
            </Col>
            <Col>
              <h3 className="text-muted">Users: {Object.keys(rooms[key].users).length}/{rooms[key].userCount}</h3>
              <Timer
                Component={(props: any) => <h6 className="text-muted">{props.children}</h6>}
                startTime={rooms[key].createTime}
              />
            </Col>
            <Col>
              <Row className="h-100 justify-content-end align-items-center">
                <Button
                  variant="primary"
                  onClick={() => {
                    history.push(`/room/${key}`)
                  }}
                >Join to room</Button>
              </Row>
            </Col>
          </Row>
        </Card.Body>
      </Card>)
    })}
  </Container>)
}

export const ListRoom = ListRoomComponent