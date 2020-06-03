import '@babel/polyfill'
import 'webrtc-adapter'
import { Room } from './components/page/Room'
import {Home} from './components/page/Home'
import { init } from './actions/CallActions'
import '@fortawesome/fontawesome-free/js/all.js'

import React, { useEffect } from 'react'
import ReactDOM from 'react-dom'
import store from './redux/store'
import { Provider, useDispatch } from 'react-redux'
import {
  Router,
  Switch,
  Route,
} from 'react-router-dom'
import { history } from './history'

const App = () => {
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(init())
  }, [])

  return (
    <Switch>
      <Route exact path="/" component={Home}/>
      <Route path="/room/:roomId" component={Room}/>
    </Switch>
  )
}

const component = (
  <Provider store={store}>
    <Router history={history}>
      <App />
    </Router>
  </Provider >
)

ReactDOM.render(component, document.getElementById('container'))
