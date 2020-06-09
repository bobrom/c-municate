import classnames from 'classnames'
import React from 'react'

interface AvatarProps {
  title: string
  backgroundColor: string
  online?: boolean
}

export const Avatar = (props: AvatarProps) => {
  const {
    online,
    backgroundColor,
    title,
  } = props

  return (
    <div
      className={classnames('avatar')}
      style={{ backgroundColor }}
    >
      <span className={classnames('title')} >
        {title.slice(0, 1).toUpperCase()}
      </span>
      {online !== undefined &&
        <div
          className={classnames('status', { 'status-online':online })}
        ></div>
      }
    </div>
  )
}
