import React, {
  ReactElement,
  FC,
  FunctionComponent,
  useCallback,
  useState,
} from "react";
import { useInterval } from "../../hooks";
import moment from "moment"

export const getTimerValue = (startTime: number = 0) => (moment().valueOf()- startTime);

export const getTimerText = (time: number = 0) => {
  const b = moment();
  const a = moment().add(time, "milliseconds");
  const hour = (a.diff(b, 'hours'));
  const min = (a.diff(b, 'minutes')) % 60;
  const sec = (a.diff(b, 'seconds')) % 60;

  const timeText = `${hour}:${min}:${sec}`;

  return timeText;
};


interface Props {
  Component:any,
  startTime:number
 }

const Timer: FunctionComponent<Props> = ({
  Component,
  startTime
 }): ReactElement => {
  const [timeLeftMiliseconds, setTimeLeftMiliseconds] = useState(
    getTimerValue(startTime),
  );

  useInterval(() => {
    setTimeLeftMiliseconds(getTimerValue(startTime));
  }, 1000);

  return (
      <Component>
        {`${getTimerText(timeLeftMiliseconds)}`}
      </Component>
  );
};

export { Timer };
