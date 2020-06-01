import React, { FC, ReactElement } from 'react'
import { Form } from 'react-bootstrap'
import { WrappedFieldProps } from 'redux-form'

interface PropsType extends WrappedFieldProps {
  label: string
}

export const InputField: FC<PropsType> = (props: PropsType): ReactElement => {

  const {
    input,
    label,
    meta: { error, warning, visited },
  } = props

  let message
  const invalid = visited && (error || warning)

  if (invalid) {
    message = <Form.Control.Feedback type="invalid">{error || warning}</Form.Control.Feedback>
  }

  return (
    <Form.Group controlId={input.name} >
      {!!label && <Form.Label>{label}</Form.Label>}
      <Form.Control
        {...input}
        {...props}
        isInvalid={invalid}
      />
      {message}
    </Form.Group>
  )
}

export const SwitchField: FC<PropsType> = (props: PropsType): ReactElement => {

  const {
    input,
    label,
  } = props

  let message
  

  return (
    <Form.Group controlId={input.name} >
      <Form.Check
        type="switch"
        id="custom-switch"
        label={label}
        {...input}
        {...props}
      ></Form.Check>
    </Form.Group>
  )
}