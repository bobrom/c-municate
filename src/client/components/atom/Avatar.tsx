import classnames from 'classnames'
import React from 'react'

interface AvatarProps {
  title: string
  backgroundColor: string
}

export const Avatar = (props: AvatarProps) => {

  return (
    <div
      className={classnames('avatar')}
      style={{ backgroundColor: props.backgroundColor }}
    >
      <span className={classnames('title')} >
        {props.title.slice(0, 1).toUpperCase()}
      </span>
    </div>
  )
}
