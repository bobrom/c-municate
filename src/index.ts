#!/usr/bin/env node

if (!process.env.DEBUG) {
  process.env.DEBUG = 'peercalls'
}

import _debug from 'debug'
import app from './server/app'
import { config } from './server/config'

const debug = _debug('peercalls')

const port = parseInt(config.port)
const hostname = config.hostname
const server = app.listen(
  port, hostname, () => debug('Listening on %s', server.address()))


process.on('SIGINT', () => process.exit())
process.on('SIGTERM', () => process.exit())
