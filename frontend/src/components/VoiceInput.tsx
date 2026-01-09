import React from 'react'

type Props = {
  disabled?: boolean
  onStatusChange?: (s: any) => void
  onResult?: (imageUrl: string) => void
}

export default function VoiceInput({ disabled, onStatusChange, onResult }: Props) {
  // Placeholder: implement Whisper/Web Speech API speech-to-text here.
  const handleClick = async () => {
    if (onStatusChange) onStatusChange('LISTENING')
    // Simulate flow
    setTimeout(() => onStatusChange && onStatusChange('TRANSCRIBING'), 800)
    setTimeout(() => onStatusChange && onStatusChange('PROCESSING'), 1600)
    setTimeout(() => {
      // In real app: call backend /api/generate and set result
      if (onResult) onResult('https://via.placeholder.com/1024.png?text=Generated+Image')
    }, 2600)
  }

  return (
    <div style={{ marginTop: 16 }}>
      <button onClick={handleClick} disabled={disabled} aria-label="Start voice input">
        🎤 Hold to speak (placeholder)
      </button>
    </div>
  )
}
