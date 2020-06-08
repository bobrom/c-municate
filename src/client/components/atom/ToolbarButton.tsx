import classnames from 'classnames'
import React, { useState } from 'react'
import '@fortawesome/fontawesome-free/js/all.js'

export interface ToolbarButtonProps {
  className?: string
  badge?: string | number
  blink?: boolean
  onClick: () => void
  icon: string
  offIcon?: string
  on?: boolean
  title: string
  offTitle?: string
  fa?: boolean
  tooltipClassname?: string
  toggle?: boolean
}


export const ToolbarButton = (props: ToolbarButtonProps) => {
  const { blink, on, fa, tooltipClassname = 'tooltip-left', toggle } = props
  const icon = !toggle && props.offIcon ? props.offIcon : props.icon
  const title = !toggle && props.offTitle ? props.offTitle : props.title

  return (
    <a
      className={classnames('button', props.className, { blink, on })}
      onClick={props.onClick}
      href='#'
    >
      {fa
        ? <span className={classnames('icon', 'flex-center')}>
          <i key={icon}>
            <span className={icon} />
          </i>
        </span>
        : <span className={classnames('icon', icon)}>
          {!!props.badge && <span className='badge'>{props.badge}</span>}
        </span>
      }
      <span className={classnames('tooltip', tooltipClassname)}>{title}</span>
    </a>
  )
}

export const ToolbarButtonOn = (props: ToolbarButtonProps) => {
  const [toggle, setToggle] = useState(false)
  const onClick = () => {
    setToggle(!toggle)
    props.onClick()
  }

  return (
    <ToolbarButton
      {...props}
      toggle={toggle}
      onClick={onClick}
    />
  )
}