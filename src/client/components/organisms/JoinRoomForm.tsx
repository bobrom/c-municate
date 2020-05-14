import React, { FC } from 'react'
import { Button, Form } from 'react-bootstrap';
import { Field, reduxForm, InjectedFormProps } from "redux-form";
import { InputField } from "../atom"
import { joinRoomForm, IJoinRoomFormValues } from "../../redux/forms/joinRoomForm"

export type Props = {
  roomId:string;
}

type IProps = Props & InjectedFormProps<IJoinRoomFormValues, Props>

const JoinRoomFormComponent: FC<IProps> = (props) => {
  const { handleSubmit } = props

  return (
    <Form>
      <Field
        name="nickname"
        label={"Name"}
        type="text"
        component={InputField}
        placeholder={"Enter your name"}
      />

      <Button variant="primary" type="submit" onClick={handleSubmit}>
        Join Room
        </Button>
    </Form>
  )
}

const ReduxForm = reduxForm<IJoinRoomFormValues, Props>(joinRoomForm)(JoinRoomFormComponent);

export const JoinRoomForm = ReduxForm