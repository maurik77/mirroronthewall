import React from 'react'
import Button from '../atoms/Button'

type Props = {
  disabled?: boolean
  onStatusChange?: (s: string) => void
  onResult?: (imageUrl: string) => void
}

export default function VoiceControl({ disabled, onStatusChange, onResult }: Props) {
  const handleClick = async () => {
    onStatusChange && onStatusChange('LISTENING')
    setTimeout(() => onStatusChange && onStatusChange('TRANSCRIBING'), 800)
    setTimeout(() => onStatusChange && onStatusChange('PROCESSING'), 1600)
    setTimeout(() => {
      if (onResult) onResult('https://via.placeholder.com/1024.png?text=Generated+Image')
    }, 2600)
  }

  return (
    <div style={{ marginTop: 16 }}>
      <Button onClick={handleClick} disabled={disabled} label="🎤 Start" />
    </div>
  )
}
