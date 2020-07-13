// import { createRoom } from '../../actions/CallActions'
import { JOIN_ROOM_MODAL } from '../../constants'
import { hideModal } from '../../actions/ModalActions'
import { Dispatch } from 'redux'
import { Props } from '../../components/organisms/JoinRoomForm'
import { getMediaStream } from '../../actions/MediaActions'
import { setNickname } from '../../actions/NicknameActions'
import { dial } from '../../actions/CallActions'
import { ME } from '../../constants'
import socket from '../../socket'
import store from '../store'
import { setRoomError } from '../reducers/rooms'
import { SubmissionError } from 'redux-form'

const JOIN_ROOM_FORM = 'joinRoomForm'

interface JoinRoomFormValues {
  nickname: string
  password: string
}

export const joinToRoom=async (currentRoom: any,userData: any,roomId: string)=>{
  const dispatch=store.dispatch
  try {
    await dispatch(getMediaStream({ audio: true, video: { 'facingMode': 'user' } }))
  } catch (err) {
    console.log('getMediaStream error ', err)
  }

  try {
    dispatch(setNickname({
      nickname: userData.nickname,
      userId: ME,
    }))
    await dispatch(dial({ roomId: roomId, nickname: userData.nickname }))
    hideModal(JOIN_ROOM_MODAL)
  } catch (err) {
    console.log('Error dialling ', err)
  }
}

const handleSubmit = (values: JoinRoomFormValues, dispatch: Dispatch, props: Props) => {

  if (props.isOwner) {
    return joinToRoom({}, {nickname: values.nickname}, props.roomId)
  }

  return checkPassword(values.password, props.roomId)
    .then(async (error) => {
      console.log('handleSubmit props', props)
      // const { audio, video } = props //TODO разобраться

      if (error==='BAD_PASSWORD') throw new SubmissionError({
        password: 'Wrong pin code',
        _error: 'Wrong pin code',
      })

      try {
        await dispatch(getMediaStream({ audio: true, video: { 'facingMode': 'user' } }))
      } catch (err) {
        console.log('getMediaStream error ', err)
      }

      try {
        dispatch(setNickname({
          nickname: values.nickname,
          userId: ME,
        }))
        await dispatch(dial({ roomId: props.roomId, nickname: values.nickname }))
        hideModal(JOIN_ROOM_MODAL)
      } catch (err) {
        console.log('Error dialling ', err)
      }
    })
}

export const checkPassword = (password: any, roomId: any) => new Promise((resolve, reject) => {
  socket.emit('checkRoomPassword', { password, roomId },
    ({ error }: { error: string }) => {
        resolve(error)
    })
})

export const checkRoomNickname = (nickname: any, roomId: any) => new Promise((resolve, reject) => {
  socket.emit('checkRoomNickname', { nickname, roomId },
    ({ nicknameFree, error }: { nicknameFree: boolean, error: string }) => {
      if (error) {
        if (error === 'ROOM_NOT_EXIST') {
          hideModal(JOIN_ROOM_MODAL)
          store.dispatch(setRoomError(error))
        }
      } else {
        resolve(nicknameFree)
      }
    })
})

const asyncValidate = (values: JoinRoomFormValues, dispatch: Dispatch, props: Props) => {
  return checkRoomNickname(values.nickname, props.roomId).then((nicknameFree) => {
    if (!nicknameFree) throw { nickname: 'That nickname is taken' }
  })
}


const joinRoomForm = {
  form: JOIN_ROOM_FORM,
  destroyOnUnmount: false,
  enableReinitialize: true,
  asyncValidate,
  asyncChangeFields: ['title'],
  onSubmit: handleSubmit,
  initialValues: {
    nickname: '',
    password: '',
  },
}

export { JOIN_ROOM_FORM, joinRoomForm, JoinRoomFormValues }
