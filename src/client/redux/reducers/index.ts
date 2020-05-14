import windowStates from './windowStates'
import notifications from './notifications'
import messages from './messages'
import peers from './peers'
import media from './media'
import streams from './streams'
import nicknames from './nicknames'
import rooms from './rooms'
import { reducer as form } from 'redux-form'
import { reducer as modal } from 'redux-modal'
import { combineReducers } from 'redux'

export default combineReducers({
  notifications,
  messages,
  media,
  nicknames,
  peers,
  streams,
  windowStates,
  rooms,
  form,
  modal,
})
