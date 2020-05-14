// import { createRoom } from '../../actions/CallActions'
import { JOIN_ROOM_MODAL } from '../../constants'
import { hideModal } from '../../actions/ModalActions'
import { Dispatch } from 'redux';
import { Props } from '../../components/organisms/JoinRoomForm'
import { getMediaStream } from '../../actions/MediaActions'
import { setNickname } from '../../actions/NicknameActions'
import { dial } from '../../actions/CallActions'
import { ME } from '../../constants'

const JOIN_ROOM_FORM = "joinRoomForm";

interface IJoinRoomFormValues {
  nickname: string;
}

const handleSubmit = async (values: IJoinRoomFormValues, dispatch: Dispatch, props: Props) => {
  console.log("handleSubmit props", props)
  // const { audio, video } = props //TODO разобраться
  try {
    await dispatch(getMediaStream({ audio: true, video: { "facingMode": "user" } }))
  } catch (err) {
    console.log('getMediaStream error ', err)
  }

  try {
    dispatch(setNickname({
      nickname: values.nickname,
      userId: ME,
    }))
    await dispatch(dial({ roomId: props.roomId, userName: values.nickname }))
    hideModal(JOIN_ROOM_MODAL)
  } catch (err) {
    console.log('Error dialling ', err)
  }
}


const joinRoomForm = {
  form: JOIN_ROOM_FORM,
  destroyOnUnmount: false,
  enableReinitialize: true,
  onSubmit: handleSubmit,
  initialValues: {
    nickname: "",
  },
};

export { JOIN_ROOM_FORM, joinRoomForm, IJoinRoomFormValues };
