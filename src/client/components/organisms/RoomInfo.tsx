import React, { FC } from 'react'
import { Button, Row, Col, OverlayTrigger, Tooltip } from 'react-bootstrap'
import { useSelector, useDispatch } from 'react-redux'

import { State } from '../../redux/store'
import { Timer } from '../molecules'
import { hangUp } from '../../actions/CallActions'
import { showModal } from '../../actions/ModalActions'
import { INVITE_FRIEND_MODAL } from '../../constants'

export type Props = {
}

export const RoomInfo: FC<Props> = (props) => {
  const currentRoom: any = useSelector((state: State) => state.rooms.currentRoom)
  const { privateRoom=false } = { ...currentRoom }
  const dispatch = useDispatch()

  console.log('currentRoom', currentRoom)

  if (currentRoom) {
    return (<>
      <Col>
        <Row>
          <Col md='auto'>
            <h1 className="display-4 align-text-start">{currentRoom.title}</h1>
          </Col>
          {privateRoom &&
            <Col>
              <OverlayTrigger placement={'bottom'} overlay={<Tooltip id="tooltip">This room is private. It requires password to join.</Tooltip>}>
                <span className="d-inline-block">
                  <i className="fas fa-lock"></i>
                </span>
              </OverlayTrigger>
            </Col>
          }

        </Row>
        <small className="text-muted">{currentRoom.description}</small>
      </Col>
      <Col>
        <h3 className="text-muted">Users: {Object.keys(currentRoom.users).length}</h3>
        <Timer
          Component={(props: any) => <h6 className="text-muted">{props.children}</h6>}
          startTime={currentRoom.createTime}
        />
      </Col>
      <Col>
        <Row className="h-100 justify-content-end align-items-center">
          <Button
            className="mx-2"
            variant="primary"
            onClick={() => {
              showModal(INVITE_FRIEND_MODAL)
            }}
          >Invite person</Button>
          <Button
            className="mx-2"
            variant="danger"
            onClick={() => {
              dispatch(hangUp())
            }}
          >Leave room</Button>
        </Row>
      </Col>
    </>)
  }
  return <></>
}
