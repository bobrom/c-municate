import React, { ReactEventHandler, ChangeEventHandler, KeyboardEventHandler, MouseEventHandler, FC, ReactElement } from 'react'
import { Form } from 'react-bootstrap'
import { WrappedFieldMetaProps, WrappedFieldProps } from "redux-form";

interface PropsType extends WrappedFieldProps {
  label: string;
  type: string;
}

export const InputField: FC<PropsType> = (props): ReactElement => {

  const {
    input,
    label,
    type,
    meta: { error, warning, touched },
    meta,
  } = props;

  let message;
  const invalid = touched && (error || warning);

  if (invalid) {
    message = <Form.Control.Feedback type="invalid">{error || warning}</Form.Control.Feedback>;
  }

  return (
    <Form.Group controlId={input.name} >
      {!!label && <Form.Label>{label}</Form.Label>}
      <Form.Control
        {...input}
        type={type}
        {...props}
        isInvalid={invalid}
      />
      {message}
    </Form.Group>
  );
}
