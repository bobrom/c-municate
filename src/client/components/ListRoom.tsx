import React, { FunctionComponent } from 'react'
import { Button, Container, Card } from 'react-bootstrap';
import { withRouter, RouteComponentProps } from "react-router";


export interface ListRoomProps {
  rooms: any
}

type IProps = RouteComponentProps<any> & ListRoomProps

export const ListRoomComponent: FunctionComponent<IProps> = ({
  rooms,
  history,
}) => {
  return (<Container>
    <h1 className="display-4 text-center">Room list</h1>
    {Object.keys(rooms).map((key) => {
      return (<Card
        bg={'light'}
        key={key}
      >
        <Card.Body>
          <Card.Title>{rooms[key].title}</Card.Title>
          <Card.Text>{rooms[key].description}</Card.Text>
          <Card.Text>
            <small className="text-muted">{rooms[key].createTime}</small>
          </Card.Text>
          <Card.Text>
            <small className="text-muted">{rooms[key].userCount}</small>
          </Card.Text>
          <Card.Text>
            <small className="text-muted">{Object.keys(rooms[key].users).length}</small>
          </Card.Text>
          <Button
            variant="primary"
            onClick={() => {
              history.push(`/room/${key}`)
            }}
          >Join to room</Button>
        </Card.Body>
      </Card>)
    })}
  </Container>)
}

export const ListRoom = withRouter<IProps, any>(ListRoomComponent);