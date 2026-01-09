import React, { useState } from 'react'
import VoiceControl from './components/molecules/VoiceControl'
import Status from './components/atoms/Status'
import ImagePanel from './components/organisms/ImagePanel'

type StatusType = 'IDLE' | 'LISTENING' | 'TRANSCRIBING' | 'PROCESSING' | 'GENERATING' | 'COMPLETE' | 'ERROR'

export default function App() {
  const [status, setStatus] = useState<StatusType>('IDLE')
  const [imageUrl, setImageUrl] = useState<string | null>(null)

  return (
    <div style={{ padding: 20 }}>
      <h1>Poste Image Generator (atomic skeleton)</h1>
      <Status status={status} />
      <VoiceControl
        disabled={status !== 'IDLE'}
        onStatusChange={(s) => setStatus(s)}
        onResult={(url) => {
          setImageUrl(url)
          setStatus('COMPLETE')
        }}
      />
      <ImagePanel imageUrl={imageUrl} />
    </div>
  )
}
