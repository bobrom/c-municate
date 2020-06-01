import { Middleware } from 'redux'
import logger from 'redux-logger'
import thunk from 'redux-thunk'
import { middleware as asyncMiddleware } from '../async'

const loggerRedux = (store: any) => (next: any) => (action: any) => {
  console.group(action.type)
  console.info('dispatching', action)
  const result = next(action)
  console.log('next state', store.getState())
  console.groupEnd()
  return result
}

export const middlewares: Middleware[] = [thunk, asyncMiddleware, loggerRedux]
export const create = (log = false) => {
  const m = middlewares.slice()
  log && m.push(logger)
  return m
}
