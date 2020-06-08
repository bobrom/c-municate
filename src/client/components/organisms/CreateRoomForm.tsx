import React, { FC, SyntheticEvent } from 'react'
import { Button, Form, FormCheck } from 'react-bootstrap'
import { Field, reduxForm, InjectedFormProps } from 'redux-form'
import { required, format } from 'redux-form-validators'
import { useSelector, useDispatch } from 'react-redux'

import { State } from '../../redux/store'
import { InputField, SwitchField } from '../atom'
import { createRoomForm, CreateRoomFormValues } from '../../redux/forms/createRoomForm'

type Props = {}

type TProps = Props & InjectedFormProps<CreateRoomFormValues, Props>

const CreateRoomFormComponent: FC<TProps> = (props: TProps) => {
  const { handleSubmit, submitting, invalid } = props

  const formValues: any = useSelector((state: State) => state.form.createRoomForm.values)
  const { privateRoom = false } = { ...formValues }

  console.log('props', props)
  return (
    <Form>
      <Field
        name="privateRoom"
        label={'Private room'}
        component={SwitchField}
      />
      <Field
        name="title"
        label={'Title'}
        type="text"
        component={InputField}
        placeholder={'Enter room title'}
        validate={[required({ message: 'Field is required' }), format({ with: /^[a-zA-Z0-9-_ ]+$/g, message: 'Invalid characters' })]}
      />
      <Field
        name="description"
        label={'Description'}
        type="text"
        component={InputField}
        placeholder={'Enter room description'}
        validate={[required({ message: 'Field is required' })]}
      />
      {privateRoom &&
        <Field
          name="password"
          label={'Pin code'}
          type="text"
          component={InputField}
          placeholder={'Enter pin code'}
          validate={[required({ message: 'Field is required' })]}
        />
      }
      <Button
        variant="primary"
        type="submit"
        onClick={handleSubmit}
        disabled={invalid || submitting}
      >
        Create Room
        </Button>
    </Form>
  )
}

const ReduxForm = reduxForm<CreateRoomFormValues, Props>(createRoomForm)(CreateRoomFormComponent)

export const CreateRoomForm = ReduxForm
