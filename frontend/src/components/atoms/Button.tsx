import React from 'react'

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  label?: string
}

export default function Button({ label, children, ...rest }: Props) {
  return (
    <button {...rest} style={{ padding: '8px 12px', fontSize: 14 }}>
      {label ?? children}
    </button>
  )
}
