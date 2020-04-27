import '@babel/polyfill'
import 'webrtc-adapter'
import App from './containers/App'
import Home from './containers/Home'

import React from 'react'
import ReactDOM from 'react-dom'
import store from './store'
import { Provider } from 'react-redux'
import {
  BrowserRouter as Router,
  Switch,
  Route,
  Link
} from "react-router-dom";

const component = (
  <Provider store={store}>
    <Router>
      <Switch>
        <Route exact path="/" component={Home}>
          {/* <div>
            <Link to="/room/1">About</Link>
          </div> */}
        </Route>
        <Route path="/room/:roomId" component={App}>
          {/* <App /> */}
        </Route>
      </Switch>
    </Router>

  </Provider >
)

ReactDOM.render(component, document.getElementById('container'))
