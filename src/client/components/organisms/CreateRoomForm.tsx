import React, { FC } from 'react'
import { Button, Form } from 'react-bootstrap';
import { Field, reduxForm, InjectedFormProps } from "redux-form";
import { InputField } from "../atom"
import { createRoomForm, ICreateRoomFormValues } from "../../redux/forms/createRoomForm"

type Props = {}

type IProps = Props & InjectedFormProps<ICreateRoomFormValues, Props>

const CreateRoomFormComponent: FC<IProps> = (props) => {
  const { handleSubmit } = props

  console.log("props", props)
  return (
    <Form>
      <Field
        name="title"
        label={"Title"}
        type="text"
        component={InputField}
        placeholder={"Enter room title"}
      />
      <Field
        name="description"
        label={"Description"}
        type="text"
        component={InputField}
        placeholder={"Enter room description"}
      />
      <Button variant="primary" type="submit" onClick={handleSubmit}>
        Create Room
        </Button>
    </Form>
  )
}

const ReduxForm = reduxForm<ICreateRoomFormValues, Props>(createRoomForm)(CreateRoomFormComponent);

export const CreateRoomForm = ReduxForm
