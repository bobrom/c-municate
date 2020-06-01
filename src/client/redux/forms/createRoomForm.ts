import { createRoom } from '../../actions/CallActions'
import { CREATE_ROOM_MODAL } from '../../constants'
import { hideModal } from '../../actions/ModalActions'
import socket from '../../socket'


const CREATE_ROOM_FORM = 'createRoomForm'

interface CreateRoomFormValues {
  title: string
  description: string
  privateRoom: boolean
  password: string
}

const handleSubmit = (values: CreateRoomFormValues) => {//TODO переделать чтоб возвращал promise (submitting заработает)
  console.log('handleSubmit')

  try {
    createRoom({
      title: values.title,
      description: values.description,
      privateRoom: values.privateRoom,
      password: values.password,
    })
    hideModal(CREATE_ROOM_MODAL)
  } catch (err) {
    // props.logError('Error dialling: {0}', err)
  }
}

export const checkRoomTitle = (title: any) => new Promise((resolve, reject) => {
  socket.emit('checkRoomTitle', { title },
    (titleFree: boolean) => {
      resolve(titleFree)
    })
})

const asyncValidate = (values: CreateRoomFormValues) => {
  return checkRoomTitle(values.title).then((titleFree) => {
    if (!titleFree) throw { title: 'That title is taken' }
  })
}

const createRoomForm = {
  form: CREATE_ROOM_FORM,
  destroyOnUnmount: false,
  enableReinitialize: true,
  asyncValidate,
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
