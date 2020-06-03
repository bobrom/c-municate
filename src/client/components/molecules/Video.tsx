import React, { ReactEventHandler } from 'react'
import classnames from 'classnames'
import { StreamWithURL } from '../../redux/reducers/streams'
import { NicknameMessage } from '../../actions/PeerActions'
import { Nickname } from '../Nickname'
import { Dropdown } from '../Dropdown'
import { WindowState } from '../../redux/reducers/windowStates'
import { MinimizeTogglePayload } from '../../actions/StreamActions'
import { ToolbarButton, ToolbarButtonOn } from '../atom'

export interface VideoProps {
  onMinimizeToggle: (payload: MinimizeTogglePayload) => void
  onChangeNickname: (message: NicknameMessage) => void
  nickname: string
  windowState: WindowState
  stream?: StreamWithURL
  userId: string
  muted: boolean
  mirrored: boolean
  play: () => void
  localUser?: boolean
}

export class Video extends React.PureComponent<VideoProps> {
  videoRef = React.createRef<HTMLVideoElement>()

  static defaultProps = {
    muted: false,
    mirrored: false,
  }
  handleClick: ReactEventHandler<HTMLVideoElement> = e => {
    this.props.play()
  }
  componentDidMount() {
    this.componentDidUpdate()
  }
  componentDidUpdate() {
    const { stream } = this.props
    const video = this.videoRef.current!
    const mediaStream = stream && stream.stream || null
    const url = stream && stream.url
    if ('srcObject' in video as unknown) {
      if (video.srcObject !== mediaStream) {
        video.srcObject = mediaStream
      }
    } else if (video.src !== url) {
      video.src = url || ''
    }
  }
  handleMinimize = () => {
    this.props.onMinimizeToggle({
      userId: this.props.userId,
      streamId: this.props.stream && this.props.stream.stream.id,
    })
  }
  handleToggleCover = () => {
    const v = this.videoRef.current
    if (v) {
      v.style.objectFit = v.style.objectFit ? '' : 'contain'
    }
  }
  render() {
    const { mirrored, muted, userId, windowState } = this.props
    const minimized=windowState === 'minimized'
    const className = classnames('video-container', {
      minimized: minimized,
      mirrored,
    })

    if (minimized) {
      return (
        <div className={className}>
        <video
          id={`video-${userId}`}
          autoPlay
          onClick={this.handleClick}
          onLoadedMetadata={() => this.props.play()}
          playsInline
          ref={this.videoRef}
          muted={muted}
        />
        <div className='button-wrapper'>
          <ToolbarButtonOn
            onClick={this.handleMinimize}
            className='toggle-minimize'
            icon='fas fa-search-plus'
            title='Toggle Maximize'
            fa
            tooltipClassname='tooltip-bottom'
          />
          <ToolbarButtonOn
            onClick={this.handleToggleCover}
            className='toggle-fit'
            icon='fas fa-arrows-alt'
            offIcon='fas fa-compress-arrows-alt'
            title='Toggle Fit'
            offTitle='Toggle Cover'
            fa
            tooltipClassname='tooltip-bottom'
          />
        </div >
        <div className='video-footer'>
          <Nickname
            value={this.props.nickname}
            onChange={this.props.onChangeNickname}
            localUser={this.props.localUser}
          />
        </div>
      </div>
      )
    }

    return (
      <div className={className}>
        <video
          id={`video-${userId}`}
          autoPlay
          onClick={this.handleClick}
          onLoadedMetadata={() => this.props.play()}
          playsInline
          ref={this.videoRef}
          muted={muted}
        />
        <div className='button-wrapper'>
          <ToolbarButtonOn
            onClick={this.handleMinimize}
            className='toggle-minimize'
            icon='fas fa-search-minus'
            title='Toggle Minimize'
            fa
            tooltipClassname='tooltip-bottom'
          />
          <ToolbarButtonOn
            onClick={this.handleToggleCover}
            className='toggle-fit'
            icon='fas fa-arrows-alt'
            offIcon='fas fa-compress-arrows-alt'
            title='Toggle Fit'
            offTitle='Toggle Cover'
            fa
            tooltipClassname='tooltip-bottom'
          />
        </div >
        <div className='video-footer'>
          <Nickname
            value={this.props.nickname}
            onChange={this.props.onChangeNickname}
            localUser={this.props.localUser}
          />
        </div>
      </div>
    )
  }
}
