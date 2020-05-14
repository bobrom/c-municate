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
  const validationState = touched && (error && "error") || (warning && "warning") || null;

  if (touched && (error || warning)) {
    message = <span className="help-block">{error || warning}</span>;
  }

  return (
    <Form.Group controlId={input.name} >
      {!!label && <Form.Label>{label}</Form.Label>}
      <Form.Control
        {...input}
        type={type}
        {...props}
      />
      {message}
    </Form.Group>
  );
}
