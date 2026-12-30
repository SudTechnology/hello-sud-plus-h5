import React, { useRef, useState } from 'react'
import { Popup } from 'antd-mobile'
import { CheckOutline, CloseOutline, DownOutline } from 'antd-mobile-icons'
import styles from './index.module.less'

export interface PickerOption {
  value: string
  label: string
  badge?: string
}

interface OptionPickerProps {
  title: string
  value: string
  options: PickerOption[]
  onChange: (value: string) => void
}

const OptionPicker = ({ title, value, options, onChange }: OptionPickerProps) => {
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const current = options.find(option => option.value === value)

  return (
    <>
      <button
        type='button' className={styles.trigger} ref={trigger}
        aria-label={current ? `${title}，当前为${current.label}` : title}
        aria-haspopup='dialog' aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <span>{current?.label || title}</span>
        <DownOutline />
      </button>
      <Popup
        visible={open} onClose={() => setOpen(false)} closeOnMaskClick destroyOnClose
        afterClose={() => trigger.current?.focus()}
        bodyClassName={styles.sheet}
        style={{ '--z-index': '10010' }}
      >
        <div
          role='dialog' aria-modal='true' aria-label={title}
          onKeyDown={e => { if (e.key === 'Escape') setOpen(false) }}
        >
          <div className={styles.sheetHeader}>
            {title}
            <button type='button' aria-label='关闭' onClick={() => setOpen(false)}><CloseOutline /></button>
          </div>
          <div className={styles.options}>
            {options.map(option => {
              const active = option.value === value
              return (
                <button
                  type='button' key={option.value}
                  aria-pressed={active} autoFocus={active}
                  onClick={() => {
                    onChange(option.value)
                    setOpen(false)
                  }}
                >
                  <span>
                    <span>{option.label}</span>
                    {option.badge && <span className={styles.badge}>{option.badge}</span>}
                  </span>
                  {active && <CheckOutline />}
                </button>
              )
            })}
          </div>
        </div>
      </Popup>
    </>
  )
}

export default OptionPicker
