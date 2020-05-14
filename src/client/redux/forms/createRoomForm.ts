import { createRoom } from '../../actions/CallActions'
import {CREATE_ROOM_MODAL} from '../../constants'
import { hideModal } from '../../actions/ModalActions'

const CREATE_ROOM_FORM = "createRoomForm";

interface ICreateRoomFormValues {
  title: string;
  description: string;
}

  const handleSubmit = (values: ICreateRoomFormValues) => {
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

const createRoomForm = {
  form: CREATE_ROOM_FORM,
  destroyOnUnmount: false,
  enableReinitialize: true,
  onSubmit: handleSubmit,
  initialValues: {
    title: "",
    description: "",
  },
};

export { CREATE_ROOM_FORM, createRoomForm, ICreateRoomFormValues };
