import React from 'react'
import { Modal } from 'react-bootstrap'
import { connectModal } from 'redux-modal'
import { SIDEBAR_MODAL } from '../../constants'

const Sidebar = (props: any) => {
  const { show, handleHide, children, title } = props

  return (
    <Modal className='Sidebar right' show={show} onHide={handleHide}
      autoFocus keyboard
    >
      <Modal.Header closeButton>
        <Modal.Title>{title}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {children}
      </Modal.Body>
    </Modal>
  )
}

export const SidebarModal = connectModal({ name: SIDEBAR_MODAL })(Sidebar)