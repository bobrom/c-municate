import classnames from 'classnames'
import React from 'react'
import screenfull from 'screenfull'
import { removeStream } from '../../actions/StreamActions'
import { getDesktopStream } from '../../actions/MediaActions'
import { StreamWithURL } from '../../redux/reducers/streams'
import { ME, DIAL_STATE_IN_CALL, DialState } from '../../constants'
import { toggleModal } from '../../actions/ModalActions'
import { SIDEBAR_MODAL } from '../../constants'
import { ToolbarButton } from '../atom'

const hidden = {
  display: 'none',
}

export interface ToolbarProps {
  dialState: DialState
  messagesCount: number
  stream: StreamWithURL
  desktopStream: StreamWithURL | undefined
  onToggleChat: () => void
  onGetDesktopStream: typeof getDesktopStream
  onRemoveStream: typeof removeStream
  onSendFile: (file: File) => void
  onHangup: () => void
  chatVisible: boolean
}

export interface ToolbarState {
  readMessages: number
  camDisabled: boolean
  micMuted: boolean
  fullScreenEnabled: boolean
}

export interface ToolbarButtonProps {
  className?: string
  badge?: string | number
  blink?: boolean
  onClick: () => void
  icon: string
  offIcon?: string
  on?: boolean
  title: string
  fa?: boolean
  tooltipClassname?: string
}


export class Toolbar
  extends React.PureComponent<ToolbarProps, ToolbarState> {
  file = React.createRef<HTMLInputElement>()

  constructor(props: ToolbarProps) {
    super(props)
    this.state = {
      readMessages: props.messagesCount,
      camDisabled: false,
      micMuted: false,
      fullScreenEnabled: false,
    }
  }

  handleMicClick = () => {
    const { stream } = this.props
    stream.stream.getAudioTracks().forEach(track => {
      track.enabled = !track.enabled
    })
    this.setState({
      ...this.state,
      micMuted: !this.state.micMuted,
    })
  }
  handleCamClick = () => {
    const { stream } = this.props
    stream.stream.getVideoTracks().forEach(track => {
      track.enabled = !track.enabled
    })
    this.setState({
      ...this.state,
      camDisabled: !this.state.camDisabled,
    })
  }
  handleFullscreenClick = () => {
    if (screenfull.isEnabled) {
      screenfull.toggle()
      this.setState({
        ...this.state,
        fullScreenEnabled: !screenfull.isFullscreen,
      })
    }
  }

  handleUserListClick = () => {
    toggleModal(SIDEBAR_MODAL)
  }

  handleHangoutClick = () => {
    window.location.href = '/'
  }
  handleSendFile = () => {
    this.file.current!.click()
  }
  handleSelectFiles = (event: React.ChangeEvent<HTMLInputElement>) => {
    Array
      .from(event.target!.files!)
      .forEach(file => this.props.onSendFile(file))
  }
  handleToggleChat = () => {
    this.setState({
      readMessages: this.props.messagesCount,
    })
    this.props.onToggleChat()
  }
  handleToggleShareDesktop = () => {
    if (this.props.desktopStream) {
      this.props.onRemoveStream(ME, this.props.desktopStream.stream)
    } else {
      this.props.onGetDesktopStream().catch(() => { })
    }
  }
  render() {
    const { messagesCount, stream } = this.props
    const unreadCount = messagesCount - this.state.readMessages
    const hasUnread = unreadCount > 0

    return (
      <div className="toolbar active">
        {this.props.dialState === DIAL_STATE_IN_CALL
          ? <>
            {/* <input
          style={hidden}
          type="file"
          multiple
          ref={this.file}
          onChange={this.handleSelectFiles}
        /> */}
            <div className="users-list-button-wrapper">
              <ToolbarButton
                onClick={this.handleUserListClick}
                className='users-list'
                icon='fas fa-users'
                title='Toggle Users List'
                fa
              />
            </div>
            <div className="chat-button-wrapper">
              <ToolbarButton
                badge={unreadCount}
                className='chat'
                icon='icon-question_answer'
                blink={!this.props.chatVisible && hasUnread}
                onClick={this.handleToggleChat}
                on={this.props.chatVisible}
                title='Toggle Chat'
                tooltipClassname='tooltip-right'
              />
            </div>
            <div className="fullscreen-button-wrapper">
              <ToolbarButton
                onClick={this.handleFullscreenClick}
                className='fullscreen'
                icon='icon-fullscreen_exit'
                offIcon='icon-fullscreen'
                on={this.state.fullScreenEnabled}
                toggle={this.state.fullScreenEnabled}
                title='Toggle Fullscreen'
                tooltipClassname='tooltip-right'
              />
            </div>
            {/* <ToolbarButton
          className='send-file'
          icon='icon-file-text2'
          onClick={this.handleSendFile}
          title='Send File'
        /> */}
            <div className="other-button-wrapper">
              <ToolbarButton
                className='stream-desktop'
                icon='icon-display'
                onClick={this.handleToggleShareDesktop}
                on={!!this.props.desktopStream}
                title='Share Desktop'
              />

              {stream && (
                <React.Fragment>
                  <ToolbarButton
                    onClick={this.handleMicClick}
                    className='mute-audio'
                    on={this.state.micMuted}
                    toggle={this.state.micMuted}
                    icon='icon-mic_off'
                    offIcon='icon-mic'
                    title='Toggle Microphone'
                  />
                  <ToolbarButton
                    onClick={this.handleCamClick}
                    className='mute-video'
                    on={this.state.camDisabled}
                    toggle={this.state.camDisabled}
                    icon='icon-videocam_off'
                    offIcon='icon-videocam'
                    title='Toggle Camera'
                  />
                </React.Fragment>
              )}

              {this.props.dialState === DIAL_STATE_IN_CALL && (
                <ToolbarButton
                  onClick={this.props.onHangup}
                  className='hangup'
                  icon='icon-call_end'
                  title="Hang Up"
                />
              )}
            </div>
          </>
          : null
        }
      </div>
    )
  }
}
