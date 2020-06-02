import React, { FunctionComponent } from 'react'
import { Button, Container, Card, Row, Col } from 'react-bootstrap'
import { useSelector } from 'react-redux'
import reduce from 'lodash/reduce'

import { State } from '../../redux/store'

import { Timer } from '../molecules'
import { SidebarModal } from './Sidebar'

export interface ListUsersProps { }

export const UsersList: FunctionComponent<ListUsersProps> = () => {
  const currentRoom: any = useSelector((state: State) => state.rooms.currentRoom)
  const { users = null } = { ...currentRoom }

  return (<Container className="bg-white">
    {users
      ? reduce(users, (result: any, user: any, key) => {

        const comp = (<Card
          bg={'light'}
          key={key}
          className="mb-3"
        >
          <Card.Body>
            <Row className="bg-white">
              <Col>
                <Card.Title>{user.nickname}</Card.Title>
              </Col>
              <Col>
                <Timer
                  Component={(props: any) => <h6 className="text-muted">{props.children}</h6>}
                  startTime={user.joinTime}
                />
              </Col>
              <Col>
              </Col>
            </Row>
          </Card.Body>
        </Card>)

        result.push(comp)
        return result
      }, [])
      : null
    }
  </Container>)
}

export const UsersListSidebar = () => <SidebarModal title="Users list"><UsersList /></SidebarModal>