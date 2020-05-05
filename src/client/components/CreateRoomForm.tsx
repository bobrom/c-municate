import React, { ChangeEvent } from 'react'
import { connect } from 'react-redux'
import { info, warning, error } from '../actions/NotifyActions'
import { dial, createRoom } from '../actions/CallActions'
import { withRouter, RouteComponentProps } from "react-router";
import { Button, Form } from 'react-bootstrap';

// Type whatever you expect in 'this.props.match.params.*'
type MediaProps = {
  logInfo: typeof info
  logWarning: typeof warning
  logError: typeof error
  onCloseModal:()=>void
}

type IProps = RouteComponentProps<any> & MediaProps

class CreateRoomFormComponent extends React.Component<IProps, any> {
  state: any = {
    title: "",
    description: "",
  }

  onChangeInputValue = (name: string) => (event: ChangeEvent<HTMLSelectElement>): void => {
    this.setState({
      [name]: event.target.value,
    })
  }

  handleSubmit = async (event: any) => {
    console.log("handleSubmit")
    event.preventDefault()
    const { props } = this

    try {
      const { match, location, history } = this.props;
      // history.push("/room/1")
      createRoom({
        title:this.state.title,
        description:this.state.description
      });
      props.onCloseModal()
    } catch (err) {
      props.logError('Error dialling: {0}', err)
    }
  }

  render() {
    console.log("props", this.props)
    return (
      <Form>
        <Form.Group controlId="formBasicEmail">
          <Form.Label>Title</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter room title"
            onChange={this.onChangeInputValue('title')}
            value={this.state.title}
          />
        </Form.Group>

        <Form.Group controlId="formBasicEmail">
          <Form.Label>Description</Form.Label>
          <Form.Control 
          type="text" 
          placeholder="Enter room description" 
          onChange={this.onChangeInputValue('description')}
            value={this.state.description}
          />
        </Form.Group>

        <Button variant="primary" type="submit" onClick={this.handleSubmit}>
          Create Room
        </Button>
      </Form>
    )
  }
}

const CreateRoomFormWithRouter = withRouter<IProps, any>(CreateRoomFormComponent);

const mapDispatchToProps = {
  logInfo: info,
  logWarning: warning,
  logError: error,
}

const c = connect(null, mapDispatchToProps)

export const CreateRoomForm = c(CreateRoomFormWithRouter)
