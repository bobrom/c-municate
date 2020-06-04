import classnames from 'classnames'
import React, { useState } from 'react'

interface AvatarProps {
  title: string
}

const generateColor = () => {
  return '#' + Math.random().toString(16).substr(-6);
}

export const Avatar = (props: AvatarProps) => {

  return (
    <div
      className={classnames('avatar')}
      style={{ backgroundColor: generateColor() }}
    >
      {/* <a
        className={classnames('button')}
      > */}
      <span
        className={classnames('title')}
      >
        {props.title.slice(0, 1).toUpperCase()}
      </span>
      {/* </a> */}
    </div>
  )
}

// export const ToolbarButtonOn = (props: ToolbarButtonProps) => {
//   const [toggle, setToggle] = useState(false)
//   const onClick = () => {
//     setToggle(!toggle)
//     props.onClick()
//   }

//   return (
//     <ToolbarButton
//       {...props}
//       toggle={toggle}
//       onClick={onClick}
//     />
//   )
// }