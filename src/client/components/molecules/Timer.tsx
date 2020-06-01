import React, {
  ReactElement,
  FC,
  FunctionComponent,
  useCallback,
  useState,
} from 'react'
import { useInterval } from '../../hooks'
import moment from 'moment'

export const getTimerValue = (startTime = 0) => (moment().valueOf()- startTime)

const getTime2Char = (time: number) => {
  return time > 9 ? time : '0' + time
}

export const getTimerText = (time = 0) => {
  const b = moment()
  const a = moment().add(time, 'milliseconds')
  const hour = (a.diff(b, 'hours'))
  const min = (a.diff(b, 'minutes')) % 60
  const sec = (a.diff(b, 'seconds')) % 60

  const timeText = `${getTime2Char(hour)}:${getTime2Char(min)}:${getTime2Char(sec)}`

  return timeText
}


interface Props {
  Component: any
  startTime: number
 }

const Timer: FunctionComponent<Props> = ({
  Component,
  startTime,
 }: Props): ReactElement => {
  const [timeLeftMiliseconds, setTimeLeftMiliseconds] = useState(
    getTimerValue(startTime),
  )

  useInterval(() => {
    setTimeLeftMiliseconds(getTimerValue(startTime))
  }, 1000)

  return (
      <Component>
        {`${getTimerText(timeLeftMiliseconds)}`}
      </Component>
  )
}

export { Timer }
