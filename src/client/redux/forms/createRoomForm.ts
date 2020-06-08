import { createRoom } from '../../actions/CallActions'
import { CREATE_ROOM_MODAL } from '../../constants'
import { hideModal } from '../../actions/ModalActions'
import { NewRoom } from '../../../shared'

const CREATE_ROOM_FORM = 'createRoomForm'

type CreateRoomFormValues = NewRoom

const handleSubmit = (values: CreateRoomFormValues) => createRoom({
      title: values.title,
      description: values.description,
      privateRoom: values.privateRoom,
      password: values.password,
    })
    .then(()=>{
      hideModal(CREATE_ROOM_MODAL)
    })
    .catch(
      (e)=>{
        console.log(e)
      },
    )

const createRoomForm = {
  form: CREATE_ROOM_FORM,
  destroyOnUnmount: false,
  enableReinitialize: true,
  asyncChangeFields: ['title'],
  onSubmit: handleSubmit,
  initialValues: {
    title: '',
    description: '',
    privateRoom: false,
    password: '',
  },
}

export { CREATE_ROOM_FORM, createRoomForm, CreateRoomFormValues }
