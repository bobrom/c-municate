import React, { FC } from 'react'
import { Button, Form } from 'react-bootstrap'
import { Field, reduxForm, InjectedFormProps } from 'redux-form'
import { required, format } from 'redux-form-validators'

import { InputField } from '../atom'
import { joinRoomForm, JoinRoomFormValues } from '../../redux/forms/joinRoomForm'


export type Props = {
  roomId: string
  privateRoom: boolean
  isOwner: string
}

type TProps = Props & InjectedFormProps<JoinRoomFormValues, Props>

const JoinRoomFormComponent: FC<TProps> = (props: TProps) => {
  const { handleSubmit, invalid, submitting, privateRoom, isOwner } = props

  return (
    <Form>
      <Field
        name="nickname"
        label={'Name'}
        type="text"
        component={InputField}
        placeholder={'Enter your name'}
        validate={[required({ message: 'Field is required' }), format({ with: /^[a-zA-Z0-9-_]+$/g, message: 'Invalid characters' })]}
      />
      {privateRoom && !isOwner &&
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
        disabled={invalid || submitting}
        variant="primary"
        type="submit"
        onClick={handleSubmit}
      >
        Join Room
        </Button>
    </Form>
  )
}

const ReduxForm = reduxForm<JoinRoomFormValues, Props>(joinRoomForm)(JoinRoomFormComponent)

export const JoinRoomForm = ReduxForm