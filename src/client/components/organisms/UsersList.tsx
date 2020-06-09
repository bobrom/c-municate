import React, { FunctionComponent } from 'react'
import { Button, Container, Card, Row, Col } from 'react-bootstrap'
import { useSelector } from 'react-redux'
import reduce from 'lodash/reduce'

import { State } from '../../redux/store'
import { getAvatarColor } from '../../nickname'
import { ME } from '../../constants'

import { Timer } from '../molecules'
import { SidebarModal } from './Sidebar'
import { Avatar } from '../atom'


export interface ListUsersProps { }

export const UsersList: FunctionComponent<ListUsersProps> = () => {
  const currentRoom: any = useSelector((state: State) => state.rooms.currentRoom)
  const nicknames = useSelector((state: State) => state.nicknames)
  const localUserId = useSelector((state: State) => state.rooms.localUserId)

  const { users = null } = { ...currentRoom }

  return (<Container className="bg-white user-list">
    {users
      ? reduce(users, (result: any, user: any, key) => {
        const avatarColor = getAvatarColor(nicknames, key === localUserId ? ME : key)

        const comp = (<Card
          bg={'light'}
          key={key}
          className="mb-3"
        >
          <Card.Body>
            <Row className="bg-white">
              <Col className='col-md-auto'>
                <Avatar
                  title={user.nickname}
                  backgroundColor={avatarColor}
                  online={user.online}
                />
              </Col>
              <Col className='col-md-auto'>
                <Card.Title>{user.nickname}</Card.Title>
              </Col>
              <Col>
                <Card.Text className='mb-0'>{'All time:'}</Card.Text>
                <Timer
                  Component={(props: any) => <h6 className="text-muted">{props.children}</h6>}
                  startTime={user.joinTime[0]}
                />
                {user.online &&
                  <>
                    <Card.Text className='mb-0'>{'Time online:'}</Card.Text>
                    <Timer
                      Component={(props: any) => <h6 className="text-muted">{props.children}</h6>}
                      startTime={user.joinTime.slice(-1)[0]}
                    />
                  </>
                }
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