import classnames from 'classnames'
import React from 'react'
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
  fa?: boolean
  tooltipClassname?: string
}


export const ToolbarButton=(props: ToolbarButtonProps)=> {
  const { blink, on, fa, tooltipClassname='tooltip-left' } = props
  const icon = !on && props.offIcon ? props.offIcon : props.icon

  return (
    <a
      className={classnames('button', props.className, { blink, on })}
      onClick={props.onClick}
      href='#'
    >
      {fa
        ? <span className={classnames('icon', 'flex-center')}>
          <i className={classnames(icon)}></i>
        </span>
        : <span className={classnames('icon', icon)}>
          {!!props.badge && <span className='badge'>{props.badge}</span>}
        </span>
      }
      <span className={classnames("tooltip", tooltipClassname)}>{props.title}</span>
    </a>
  )
}
