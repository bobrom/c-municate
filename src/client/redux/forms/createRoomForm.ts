import { createRoom } from '../../actions/CallActions'
import { CREATE_ROOM_MODAL } from '../../constants'
import { hideModal } from '../../actions/ModalActions'
import socket from '../../socket'


const CREATE_ROOM_FORM = "createRoomForm";

interface ICreateRoomFormValues {
  title: string;
  description: string;
}

const handleSubmit = (values: ICreateRoomFormValues) => {//TODO переделать чтоб возвращал promise
  console.log("handleSubmit")

  try {
    createRoom({
      title: values.title,
      description: values.description
    });
    hideModal(CREATE_ROOM_MODAL)
  } catch (err) {
    // props.logError('Error dialling: {0}', err)
  }
}

export const checkRoomTitle = (title: any) => new Promise((resolve,reject) => {
  socket.emit('checkRoomTitle', {title},
  (titleFree:boolean)=>{
    resolve(titleFree)
  })
})

const asyncValidate = (values:ICreateRoomFormValues) => {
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
    title: "",
    description: "",
  },
};

export { CREATE_ROOM_FORM, createRoomForm, ICreateRoomFormValues };
