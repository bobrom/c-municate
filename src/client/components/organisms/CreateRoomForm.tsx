import React, { FC } from 'react'
import { Button, Form } from 'react-bootstrap'
import { Field, reduxForm, InjectedFormProps } from 'redux-form'
import { required, format } from 'redux-form-validators'

import { InputField } from '../atom'
import { createRoomForm, CreateRoomFormValues } from '../../redux/forms/createRoomForm'

type Props = {}

type TProps = Props & InjectedFormProps<CreateRoomFormValues, Props>

const CreateRoomFormComponent: FC<TProps> = (props: TProps) => {
  const { handleSubmit, submitting, invalid } = props

  console.log('props', props)
  return (
    <Form>
      <Field
        name="title"
        label={'Title'}
        type="text"
        component={InputField}
        placeholder={'Enter room title'}
        validate={[required({ message: 'Field is required' }), format({ with: /^[a-zA-Z0-9-_]+$/g, message: 'Invalid characters' })]}
      />
      <Field
        name="description"
        label={'Description'}
        type="text"
        component={InputField}
        placeholder={'Enter room description'}
        validate={[required({ message: 'Field is required' }), format({ with: /^[a-zA-Z0-9-_]+$/g, message: 'Invalid characters' })]}
      />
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
