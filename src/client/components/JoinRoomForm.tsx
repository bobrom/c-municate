import React, { ChangeEvent } from 'react'
import { connect } from 'react-redux'
import { info, warning, error } from '../actions/NotifyActions'
import { AudioConstraint, MediaDevice, setAudioConstraint, setVideoConstraint, VideoConstraint, getMediaStream, enumerateDevices, play } from '../actions/MediaActions'
import { setNickname } from '../actions/NicknameActions'
import { dial, createRoom } from '../actions/CallActions'
import { withRouter, RouteComponentProps } from "react-router";
import { Button, Form } from 'react-bootstrap';
import { ME, DialState, DIAL_STATE_HUNG_UP } from '../constants'
import { State } from '../redux/store'

// Type whatever you expect in 'this.props.match.params.*'
type MediaProps = {
  dial: typeof dial
  dialState: DialState
  visible: boolean
  enumerateDevices: typeof enumerateDevices
  onSetVideoConstraint: typeof setVideoConstraint
  onSetAudioConstraint: typeof setAudioConstraint
  getMediaStream: typeof getMediaStream
  play: typeof play
  logInfo: typeof info
  logWarning: typeof warning
  logError: typeof error
  onSetNickname: typeof setNickname
  nickname?: string
  roomId:string
  onCloseModal:()=>void
}

type IProps = RouteComponentProps<any> & MediaProps

class JoinRoomFormComponent extends React.Component<IProps, any> {
  state: any = {
    name: "",
    description: "",
  }

  onChangeInputValue = (name: string) => (event: ChangeEvent<HTMLSelectElement>): void => {
    this.setState({
      [name]: event.target.value,
    })
  }

  handleSubmit = async (event: any) => {
    event.preventDefault()
    const { props,state } = this
    // const { audio, video } = props //TODO разобраться
    try {
      await props.getMediaStream({ audio:true, video:{"facingMode":"user"} })
    } catch (err) {
      props.logError('Error getting media stream: {0}', err)
    }

    props.logInfo('Dialling...')
    try {
      props.onSetNickname({
        nickname: state.name,
        userId: ME,
      })
      await props.dial({roomId:props.roomId,userName:state.name})
      props.onCloseModal()
    } catch (err) {
      props.logError('Error dialling: {0}', err)
    }
  }

  render() {
    console.log("props", this.props)
    return (
      <Form>
        <Form.Group controlId="formBasicEmail">
          <Form.Label>Name</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter your name"
            onChange={this.onChangeInputValue('name')}
            value={this.state.name}
          />
        </Form.Group>

        <Button variant="primary" type="submit" onClick={this.handleSubmit}>
          Join Room
        </Button>
      </Form>
    )
  }
}

const JoinRoomFormWithRouter = withRouter<IProps, any>(JoinRoomFormComponent);

function mapStateToProps(state: State) {
  return {
    ...state.media,
    nickname: state.nicknames[ME],
    visible: state.media.dialState === DIAL_STATE_HUNG_UP,
  }
}

const mapDispatchToProps = {
  enumerateDevices,
  dial,
  onSetVideoConstraint: setVideoConstraint,
  onSetAudioConstraint: setAudioConstraint,
  onSetNickname: setNickname,
  getMediaStream,
  play,
  logInfo: info,
  logWarning: warning,
  logError: error,
}

const c = connect(mapStateToProps, mapDispatchToProps)

export const JoinRoomForm = c(JoinRoomFormWithRouter)
