import { readConfig } from './readConfig'
import { hostname } from 'os'

export type ICEServer = {
  url: string
  urls: string[] | string
  auth: 'secret'
  username: string
  secret: string
} | {
  url: string
  urls: string[] | string
  auth: undefined
  username: string
  credential: string
}

export interface Config {
  baseUrl: string
  iceServers: ICEServer[]
  ssl?: {
    cert: string
    key: string
  }
  store?: StoreConfig
  port: string
  hostname?: string
  timeoutRemoveRoom?: number
}

export interface StoreRedisConfig {
  host: string
  port: number
  prefix: string
  type: 'redis'
}

export interface StoreMemoryConfig {
  type: 'memory'
}

export type StoreConfig = StoreRedisConfig | StoreMemoryConfig

const cfg = readConfig()

export const config: Config = {
  baseUrl: cfg.get('baseUrl', ''),
  iceServers: cfg.get('iceServers'),
  ssl: cfg.get('ssl', undefined),
  store: cfg.get('store', { type: 'memory' }),
  port: cfg.get('port', 3000),
  hostname: cfg.get('hostname', undefined),
  timeoutRemoveRoom: cfg.get('timeoutRemoveRoom', 10000),
}
